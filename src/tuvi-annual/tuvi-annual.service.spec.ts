import {
  BadRequestException,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { AuditLog } from '../users/audit-log.entity';
import { User } from '../users/user.entity';
import { TuviAnnualForecast } from './tuvi-annual-forecast.entity';
import { TuviAnnualController } from './tuvi-annual.controller';
import { TuviAnnualService } from './tuvi-annual.service';

describe('TuviAnnualService & TuviAnnualController', () => {
  let forecastRepo: {
    findOne: jest.Mock;
    find: jest.Mock;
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
  let service: TuviAnnualService;
  let controller: TuviAnnualController;

  const owner = Object.assign(new User(), { id: 'u-1' });

  beforeEach(() => {
    forecastRepo = {
      findOne: jest.fn(),
      find: jest.fn(),
      create: jest.fn((dto: Partial<TuviAnnualForecast>) => ({
        id: 'f-1',
        ...dto,
      })),
      save: jest.fn((row: TuviAnnualForecast) => Promise.resolve(row)),
      delete: jest.fn(),
    };
    userRepo = {
      findOne: jest.fn(),
      save: jest.fn((user: User) => Promise.resolve(user)),
    };
    auditLogRepo = {
      save: jest.fn().mockResolvedValue({}),
    };
    service = new TuviAnnualService(
      forecastRepo as unknown as Repository<TuviAnnualForecast>,
      userRepo as unknown as Repository<User>,
      auditLogRepo as unknown as Repository<AuditLog>,
    );
    controller = new TuviAnnualController(service);
  });

  it('upsertForecast creates a new record and auto-seeds user.tuviDefaultProfile when empty', async () => {
    forecastRepo.findOne.mockResolvedValue(null);
    const user = { id: 'u-1', tuviDefaultProfile: null };
    userRepo.findOne.mockResolvedValue(user);

    const saved = await service.upsertForecast('u-1', {
      chartKey: 'tv1:1996-08-15:h06:g1:v11',
      targetYear: 2026,
      formulaVersion: 'annual-v1',
      birthProfile: { name: 'Tester' },
      deterministicResult: { months: [] },
    });

    expect(saved.userId).toBe('u-1');
    expect(saved.chartKey).toBe('tv1:1996-08-15:h06:g1:v11');
    expect(saved.targetYear).toBe(2026);
    expect(saved.aiResult).toBeNull();
    expect(user.tuviDefaultProfile).toEqual({ name: 'Tester' });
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

  it('saveAiResult enforces ownership and logs audit entry', async () => {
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

  it('getDefaultProfile & saveDefaultProfile read, fallback to latest forecast, and update User.tuviDefaultProfile', async () => {
    userRepo.findOne.mockResolvedValueOnce({
      id: 'u-1',
      tuviDefaultProfile: null,
    });
    forecastRepo.findOne.mockResolvedValueOnce(null);
    expect(await service.getDefaultProfile('u-1')).toBeNull();

    const fallbackUser = { id: 'u-1', tuviDefaultProfile: null };
    userRepo.findOne.mockResolvedValueOnce(fallbackUser);
    forecastRepo.findOne.mockResolvedValueOnce({
      id: 'f-latest',
      birthProfile: { name: 'Hoang Fallback', gender: 1, lunarYear: 1996 },
    });
    const fallbackResult = await service.getDefaultProfile('u-1');
    expect(fallbackResult).toEqual({
      name: 'Hoang Fallback',
      gender: 1,
      lunarYear: 1996,
    });
    expect(fallbackUser.tuviDefaultProfile).toEqual(fallbackResult);
    expect(userRepo.save).toHaveBeenCalledWith(fallbackUser);

    userRepo.findOne.mockResolvedValueOnce({
      id: 'u-1',
      tuviDefaultProfile: null,
    });
    const saved = await service.saveDefaultProfile('u-1', {
      name: 'Hoang',
      gender: 1,
      lunarYear: 1996,
    });
    expect(saved).toEqual({ name: 'Hoang', gender: 1, lunarYear: 1996 });
    expect(userRepo.save).toHaveBeenCalled();
  });

  it('controller validates lookup and default-profile payloads', async () => {
    await expect(controller.lookup(owner, '', '2026')).rejects.toBeInstanceOf(
      BadRequestException,
    );

    await expect(
      controller.saveDefaultProfile(owner, {}),
    ).rejects.toBeInstanceOf(BadRequestException);
  });
});
