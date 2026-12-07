import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { AuditLog } from '../users/audit-log.entity';
import { User } from '../users/user.entity';
import {
  ReadingEncryption,
  isEncryptedEnvelope,
} from '../readings/reading-encryption';
import { TuviAnnualForecast } from './tuvi-annual-forecast.entity';
import { TuviAnnualController } from './tuvi-annual.controller';
import { TuviAnnualService } from './tuvi-annual.service';

describe('TuviAnnualService & TuviAnnualController', () => {
  const TEST_KEY = Buffer.alloc(32, 7).toString('base64');

  let forecastRepo: {
    findOne: jest.Mock;
    find: jest.Mock;
    count: jest.Mock;
    create: jest.Mock;
    save: jest.Mock;
    delete: jest.Mock;
  };
  let userRepo: {
    findOne: jest.Mock;
    save: jest.Mock;
  };
  let auditLogRepo: {
    save: jest.Mock;
  };
  let encryption: ReadingEncryption;
  let service: TuviAnnualService;
  let controller: TuviAnnualController;

  const owner = Object.assign(new User(), { id: 'u-1' });

  beforeEach(() => {
    forecastRepo = {
      findOne: jest.fn(),
      find: jest.fn(),
      count: jest.fn().mockResolvedValue(0),
      create: jest.fn((dto: Partial<TuviAnnualForecast>) => ({
        id: dto.id ?? 'f-1',
        ...dto,
      })),
      save: jest.fn((row: TuviAnnualForecast) => Promise.resolve({ ...row })),
      delete: jest.fn(),
    };
    userRepo = {
      findOne: jest.fn(),
      save: jest.fn((user: User) => Promise.resolve(user)),
    };
    auditLogRepo = {
      save: jest.fn().mockResolvedValue({}),
    };
    encryption = new ReadingEncryption(`k1:${TEST_KEY}`, 'k1', true);
    service = new TuviAnnualService(
      forecastRepo as unknown as Repository<TuviAnnualForecast>,
      userRepo as unknown as Repository<User>,
      auditLogRepo as unknown as Repository<AuditLog>,
      encryption,
    );
    controller = new TuviAnnualController(service);
  });

  it('upsertForecast encrypts birthProfile/deterministicResult/chartKey at rest and auto-seeds encrypted user.tuviDefaultProfile', async () => {
    forecastRepo.findOne.mockResolvedValue(null);
    const user: {
      id: string;
      tuviDefaultProfile: Record<string, unknown> | null;
    } = {
      id: 'u-1',
      tuviDefaultProfile: null,
    };
    userRepo.findOne.mockResolvedValue(user);

    const saved = await service.upsertForecast('u-1', {
      chartKey: 'tv1:1996-08-15:h06:g1:v11',
      targetYear: 2026,
      formulaVersion: 'annual-v1',
      birthProfile: { name: 'Tester', lunarYear: 1996, gender: 1 },
      deterministicResult: { months: [] },
    });

    // Returned view is cleanly decrypted for API response
    expect(saved.userId).toBe('u-1');
    expect(saved.chartKey).toBe('tv1:1996-08-15:h06:g1:v11');
    expect(saved.targetYear).toBe(2026);
    expect(saved.birthProfile).toEqual({
      name: 'Tester',
      lunarYear: 1996,
      gender: 1,
    });
    expect(saved.deterministicResult).toEqual({ months: [] });
    expect(saved.aiResult).toBeNull();

    // Persisted DB row has blind-indexed chartKey and v3 AES-GCM envelopes
    const savedRows = forecastRepo.save.mock.calls as Array<
      [TuviAnnualForecast]
    >;
    const persisted = savedRows[0][0];
    expect(persisted.chartKey).toMatch(/^bk_v1:k1:/);
    expect(isEncryptedEnvelope(persisted.birthProfile)).toBe(true);
    expect(isEncryptedEnvelope(persisted.deterministicResult)).toBe(true);
    expect(isEncryptedEnvelope(user.tuviDefaultProfile)).toBe(true);
    expect(JSON.stringify(persisted)).not.toContain('Tester');
    expect(JSON.stringify(persisted)).not.toContain('tv1:1996-08-15');
    expect(userRepo.save).toHaveBeenCalledWith(user);
  });

  it('upsertForecast does not overwrite an existing user.tuviDefaultProfile', async () => {
    forecastRepo.findOne.mockResolvedValue(null);
    const existingDefault = { name: 'Default Self', lunarYear: 1996 };
    const user = { id: 'u-1', tuviDefaultProfile: existingDefault };
    userRepo.findOne.mockResolvedValue(user);

    await service.upsertForecast('u-1', {
      chartKey: 'tv1:1998-01-01:h00:g0:v11',
      targetYear: 2026,
      formulaVersion: 'annual-v1',
      birthProfile: { name: 'Other Person' },
      deterministicResult: { months: [] },
    });

    expect(user.tuviDefaultProfile).toEqual(existingDefault);
    expect(userRepo.save).not.toHaveBeenCalled();
  });

  it('upsertForecast preserves existing aiResult when refreshing deterministicResult', async () => {
    const existing = {
      id: 'f-1',
      userId: 'u-1',
      chartKey: 'tv1:1996-08-15:h06:g1:v11',
      targetYear: 2026,
      formulaVersion: 'annual-v0',
      birthProfile: { name: 'Old' },
      deterministicResult: { old: true },
      aiResult: { yearHeadline: 'Giữ nguyên AI' },
      aiModel: 'combo1',
      aiGeneratedAt: new Date('2026-01-10T00:00:00Z'),
    };
    forecastRepo.findOne.mockResolvedValue(existing);

    const updated = await service.upsertForecast('u-1', {
      chartKey: 'tv1:1996-08-15:h06:g1:v11',
      targetYear: 2026,
      formulaVersion: 'annual-v1',
      birthProfile: { name: 'New' },
      deterministicResult: { months: [1, 2] },
    });

    expect(updated.formulaVersion).toBe('annual-v1');
    expect(updated.deterministicResult).toEqual({ months: [1, 2] });
    expect(updated.aiResult).toEqual({ yearHeadline: 'Giữ nguyên AI' });
    expect(updated.aiModel).toBe('combo1');
  });

  it('saveAiResult enforces ownership, encrypts aiResult, and omits PII from audit log', async () => {
    forecastRepo.findOne.mockResolvedValueOnce(null);
    await expect(
      service.saveAiResult('u-1', 'missing', { aiResult: {} }),
    ).rejects.toBeInstanceOf(NotFoundException);

    forecastRepo.findOne.mockResolvedValueOnce({
      id: 'f-1',
      userId: 'other-user',
      chartKey: 'tv1:1996-08-15:h06:g1:v11',
      targetYear: 2026,
    });
    await expect(
      service.saveAiResult('u-1', 'f-1', { aiResult: {} }),
    ).rejects.toBeInstanceOf(ForbiddenException);

    forecastRepo.findOne.mockResolvedValueOnce({
      id: 'f-1',
      userId: 'u-1',
      chartKey: 'tv1:1996-08-15:h06:g1:v11',
      targetYear: 2026,
      birthProfile: { name: 'Tester' },
      deterministicResult: { months: [] },
    });

    const saved = await service.saveAiResult('u-1', 'f-1', {
      aiResult: { yearHeadline: 'Năm tốt' },
      aiModel: 'combo1',
    });

    expect(saved.aiResult).toEqual({ yearHeadline: 'Năm tốt' });
    expect(saved.aiGeneratedAt).toBeInstanceOf(Date);
    expect(auditLogRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: 'u-1',
        action: 'tuvi_annual_ai',
        app: 'tuvi',
      }),
    );
    const auditCalls = auditLogRepo.save.mock.calls as Array<
      [{ metadata: Record<string, unknown> }]
    >;
    const auditMetadata = auditCalls[0][0].metadata;
    expect(auditMetadata.chartKey).toBeUndefined();
    expect(JSON.stringify(auditMetadata)).not.toContain('1996');
  });

  it('deleteForecast enforces ownership', async () => {
    forecastRepo.findOne.mockResolvedValueOnce({ id: 'f-1', userId: 'u-2' });
    await expect(service.deleteForecast('u-1', 'f-1')).rejects.toBeInstanceOf(
      ForbiddenException,
    );
    expect(forecastRepo.delete).not.toHaveBeenCalled();

    forecastRepo.findOne.mockResolvedValueOnce({ id: 'f-1', userId: 'u-1' });
    await service.deleteForecast('u-1', 'f-1');
    expect(forecastRepo.delete).toHaveBeenCalledWith('f-1');
  });

  it('getDefaultProfile & saveDefaultProfile read, fallback & encrypt fallback, and save encrypted User.tuviDefaultProfile', async () => {
    userRepo.findOne.mockResolvedValueOnce({
      id: 'u-1',
      tuviDefaultProfile: null,
    });
    forecastRepo.findOne.mockResolvedValueOnce(null);
    expect(await service.getDefaultProfile('u-1')).toBeNull();

    const fallbackUser: {
      id: string;
      tuviDefaultProfile: Record<string, unknown> | null;
    } = { id: 'u-1', tuviDefaultProfile: null };
    userRepo.findOne.mockResolvedValueOnce(fallbackUser);
    forecastRepo.findOne.mockResolvedValueOnce({
      id: 'f-latest',
      userId: 'u-1',
      chartKey: 'tv1:1996-08-15:h06:g1:v11',
      birthProfile: { name: 'Hoang Fallback', gender: 1, lunarYear: 1996 },
      deterministicResult: { months: [] },
      aiResult: null,
    });
    const fallbackResult = await service.getDefaultProfile('u-1');
    expect(fallbackResult).toEqual({
      name: 'Hoang Fallback',
      gender: 1,
      lunarYear: 1996,
    });
    expect(isEncryptedEnvelope(fallbackUser.tuviDefaultProfile)).toBe(true);
    expect(userRepo.save).toHaveBeenCalledWith(fallbackUser);

    const saveUser: {
      id: string;
      tuviDefaultProfile: Record<string, unknown> | null;
    } = {
      id: 'u-1',
      tuviDefaultProfile: null,
    };
    userRepo.findOne.mockResolvedValueOnce(saveUser);
    const saved = await service.saveDefaultProfile('u-1', {
      name: 'Hoang',
      gender: 1,
      lunarYear: 1996,
    });
    expect(saved).toEqual({ name: 'Hoang', gender: 1, lunarYear: 1996 });
    expect(isEncryptedEnvelope(saveUser.tuviDefaultProfile)).toBe(true);
    expect(userRepo.save).toHaveBeenCalled();
  });

  it('controller exposes transport-key and validates lookup and default-profile payloads', async () => {
    const keyResp = controller.getTransportKey();
    expect(keyResp.v).toBe('ecdh-v1');
    expect(keyResp.keyId).toBe('k1');
    expect(keyResp.publicKeyJwk.crv).toBe('P-256');

    await expect(
      controller.lookup(owner, { chartKey: '', targetYear: 2026 }),
    ).rejects.toBeInstanceOf(BadRequestException);

    await expect(
      controller.saveDefaultProfile(owner, {}),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
