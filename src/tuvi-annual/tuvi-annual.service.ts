import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomUUID } from 'node:crypto';
import { In, Repository } from 'typeorm';
import { TuviAnnualForecast } from './tuvi-annual-forecast.entity';
import { User } from '../users/user.entity';
import { AuditLog } from '../users/audit-log.entity';
import { UpsertAnnualForecastDto } from './dto/tuvi-annual-write.dto';
import {
  isEncryptedEnvelope,
  ReadingEncryptionService,
  TransportPublicKeyResponse,
} from '../readings/reading-encryption';
import {
  assertSafeJsonObject,
  MAX_AI_RESULT_BYTES,
  MAX_ANNUAL_FORECASTS_PER_USER,
  MAX_DETERMINISTIC_RESULT_BYTES,
  sanitizeBirthProfile,
  validateCanonicalChartKey,
} from './tuvi-annual-security.util';

function extractPgErrorCode(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null) return undefined;
  const record = error as { code?: unknown; driverError?: { code?: unknown } };
  if (typeof record.code === 'string') return record.code;
  if (typeof record.driverError?.code === 'string') {
    return record.driverError.code;
  }
  return undefined;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function deriveChartKeyFromProfile(
  profile: Record<string, unknown>,
): string | null {
  const year = profile.birthYear ?? profile.year;
  const month = profile.birthMonth ?? profile.month;
  const day = profile.birthDay ?? profile.day;
  const hour = profile.hourIndex ?? profile.hour;
  const rawGenderValue = profile.gender;
  const rawGender =
    typeof rawGenderValue === 'string' || typeof rawGenderValue === 'number'
      ? String(rawGenderValue).trim().toLowerCase()
      : '';
  const gender =
    rawGender === 'm' || rawGender === 'nam'
      ? 'M'
      : rawGender === 'f' || rawGender === 'nu' || rawGender === 'nữ'
        ? 'F'
        : null;
  if (
    typeof year === 'number' &&
    typeof month === 'number' &&
    typeof day === 'number' &&
    typeof hour === 'number' &&
    gender
  ) {
    return `${year}-${month}-${day}-${hour}-${gender}`;
  }
  return null;
}

@Injectable()
export class TuviAnnualService {
  constructor(
    @InjectRepository(TuviAnnualForecast)
    private readonly forecastRepo: Repository<TuviAnnualForecast>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(AuditLog)
    private readonly auditLogRepo: Repository<AuditLog>,
    private readonly encryption: ReadingEncryptionService,
  ) {}

  getTransportPublicKey(): TransportPublicKeyResponse {
    return this.encryption.getTransportPublicKey();
  }

  async lookupForecast(
    userId: string,
    chartKey: string,
    targetYear: number,
  ): Promise<TuviAnnualForecast | null> {
    const canonicalKey = validateCanonicalChartKey(chartKey);
    const lookupKeys = [
      ...new Set([
        ...this.encryption.computeAllTuviChartKeyBlindIndexes(canonicalKey),
        canonicalKey,
      ]),
    ];
    const row = await this.forecastRepo.findOne({
      where: { userId, targetYear, chartKey: In(lookupKeys) },
    });
    return row ? this.decryptForecastRow(row, canonicalKey) : null;
  }

  async listForecasts(
    userId: string,
    targetYear?: number,
  ): Promise<TuviAnnualForecast[]> {
    const where: { userId: string; targetYear?: number } = { userId };
    if (typeof targetYear === 'number' && Number.isInteger(targetYear)) {
      where.targetYear = targetYear;
    }
    const rows = await this.forecastRepo.find({
      where,
      order: { updatedAt: 'DESC' },
    });
    return rows.map((row) => this.decryptForecastRow(row));
  }

  async upsertForecast(
    userId: string,
    dto: UpsertAnnualForecastDto,
  ): Promise<TuviAnnualForecast> {
    const canonicalKey = validateCanonicalChartKey(dto.chartKey);
    const targetYear = Math.trunc(Number(dto.targetYear));
    if (
      !Number.isInteger(targetYear) ||
      targetYear < 1900 ||
      targetYear > 2150
    ) {
      throw new BadRequestException('targetYear không hợp lệ');
    }

    const cleanBirthProfile = sanitizeBirthProfile(dto.birthProfile);
    const cleanDeterministic = assertSafeJsonObject(
      dto.deterministicResult,
      'deterministicResult',
      MAX_DETERMINISTIC_RESULT_BYTES,
    );

    const formulaVersion = String(dto.formulaVersion || 'annual-v1').slice(
      0,
      32,
    );
    const activeBlindIndex =
      this.encryption.computeTuviChartKeyBlindIndex(canonicalKey);
    const lookupKeys = [
      ...new Set([
        ...this.encryption.computeAllTuviChartKeyBlindIndexes(canonicalKey),
        canonicalKey,
      ]),
    ];

    const applyEncryptedFields = (
      target: TuviAnnualForecast,
      forecastId: string,
    ): TuviAnnualForecast => {
      target.chartKey = activeBlindIndex;
      target.formulaVersion = formulaVersion;
      target.birthProfile = this.encryption.encryptTuviAnnualField(
        cleanBirthProfile,
        userId,
        forecastId,
        'birth_profile',
      );
      target.deterministicResult = this.encryption.encryptTuviAnnualField(
        { ...cleanDeterministic, _chartKey: canonicalKey },
        userId,
        forecastId,
        'deterministic_result',
      );
      if (dto.resetAi === true) {
        target.aiResult = null;
        target.aiModel = null;
        target.aiGeneratedAt = null;
      } else if (
        target.aiResult &&
        !isEncryptedEnvelope(target.aiResult) &&
        isPlainRecord(target.aiResult)
      ) {
        target.aiResult = this.encryption.encryptTuviAnnualField(
          target.aiResult,
          userId,
          forecastId,
          'ai_result',
        );
      }
      return target;
    };

    const existing = await this.forecastRepo.findOne({
      where: { userId, targetYear, chartKey: In(lookupKeys) },
    });

    let savedForecast: TuviAnnualForecast;
    if (existing) {
      applyEncryptedFields(existing, existing.id);
      savedForecast = await this.forecastRepo.save(existing);
    } else {
      const existingCount = await this.forecastRepo.count({
        where: { userId },
      });
      if (existingCount >= MAX_ANNUAL_FORECASTS_PER_USER) {
        throw new BadRequestException(
          'Đã đạt giới hạn tối đa lá số năm được lưu trữ',
        );
      }

      const newId = randomUUID();
      const created = this.forecastRepo.create({
        id: newId,
        userId,
        chartKey: activeBlindIndex,
        targetYear,
        formulaVersion,
        birthProfile: this.encryption.encryptTuviAnnualField(
          cleanBirthProfile,
          userId,
          newId,
          'birth_profile',
        ),
        deterministicResult: this.encryption.encryptTuviAnnualField(
          { ...cleanDeterministic, _chartKey: canonicalKey },
          userId,
          newId,
          'deterministic_result',
        ),
        aiResult: null,
        aiModel: null,
        aiGeneratedAt: null,
      });

      try {
        savedForecast = await this.forecastRepo.save(created);
      } catch (err: unknown) {
        if (extractPgErrorCode(err) === '23505') {
          const retryExisting = await this.forecastRepo.findOne({
            where: { userId, targetYear, chartKey: In(lookupKeys) },
          });
          if (retryExisting) {
            applyEncryptedFields(retryExisting, retryExisting.id);
            savedForecast = await this.forecastRepo.save(retryExisting);
          } else {
            throw err;
          }
        } else {
          throw err;
        }
      }
    }

    if (Object.keys(cleanBirthProfile).length > 0) {
      const user = await this.userRepo.findOne({ where: { id: userId } });
      if (user && !user.tuviDefaultProfile) {
        user.tuviDefaultProfile = this.encryption.encryptTuviDefaultProfile(
          cleanBirthProfile,
          userId,
        );
        await this.userRepo.save(user);
      }
    }

    return this.decryptForecastRow(savedForecast, canonicalKey);
  }

  async saveAiResult(
    userId: string,
    forecastId: string,
    dto: { aiResult: Record<string, unknown>; aiModel?: string },
  ): Promise<TuviAnnualForecast> {
    const forecast = await this.forecastRepo.findOne({
      where: { id: forecastId },
    });
    if (!forecast) {
      throw new NotFoundException('Không tìm thấy bản dự báo năm');
    }
    if (forecast.userId !== userId) {
      throw new ForbiddenException('Không có quyền cập nhật bản dự báo này');
    }

    const cleanAiResult = assertSafeJsonObject(
      dto.aiResult,
      'aiResult',
      MAX_AI_RESULT_BYTES,
    );

    if (
      !isEncryptedEnvelope(forecast.birthProfile) &&
      isPlainRecord(forecast.birthProfile)
    ) {
      forecast.birthProfile = this.encryption.encryptTuviAnnualField(
        forecast.birthProfile,
        userId,
        forecast.id,
        'birth_profile',
      );
    }
    if (
      !isEncryptedEnvelope(forecast.deterministicResult) &&
      isPlainRecord(forecast.deterministicResult)
    ) {
      const legacyKey = !forecast.chartKey.startsWith('bk_v1:')
        ? forecast.chartKey
        : null;
      forecast.deterministicResult = this.encryption.encryptTuviAnnualField(
        legacyKey
          ? { ...forecast.deterministicResult, _chartKey: legacyKey }
          : forecast.deterministicResult,
        userId,
        forecast.id,
        'deterministic_result',
      );
      if (legacyKey && CANONICAL_KEY_COMPAT(legacyKey)) {
        forecast.chartKey =
          this.encryption.computeTuviChartKeyBlindIndex(legacyKey);
      }
    }

    forecast.aiResult = this.encryption.encryptTuviAnnualField(
      cleanAiResult,
      userId,
      forecast.id,
      'ai_result',
    );
    forecast.aiModel = dto.aiModel ? String(dto.aiModel).slice(0, 100) : null;
    forecast.aiGeneratedAt = new Date();
    const saved = await this.forecastRepo.save(forecast);

    await this.auditLogRepo.save({
      userId,
      action: 'tuvi_annual_ai',
      app: 'tuvi',
      metadata: {
        forecastId: saved.id,
        targetYear: saved.targetYear,
        aiModel: saved.aiModel,
      },
    });

    return this.decryptForecastRow(saved);
  }

  async deleteForecast(userId: string, forecastId: string): Promise<void> {
    const forecast = await this.forecastRepo.findOne({
      where: { id: forecastId },
    });
    if (!forecast) {
      throw new NotFoundException('Không tìm thấy bản dự báo năm');
    }
    if (forecast.userId !== userId) {
      throw new ForbiddenException('Không có quyền xóa bản dự báo này');
    }
    await this.forecastRepo.delete(forecastId);
  }

  async getDefaultProfile(
    userId: string,
  ): Promise<Record<string, unknown> | null> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('Không tìm thấy người dùng');

    if (user.tuviDefaultProfile) {
      if (isEncryptedEnvelope(user.tuviDefaultProfile)) {
        try {
          return this.encryption.decryptTuviDefaultProfile(
            user.tuviDefaultProfile,
            userId,
          );
        } catch {
          throw new InternalServerErrorException(
            'Không thể giải mã hồ sơ tử vi mặc định',
          );
        }
      }
      if (isPlainRecord(user.tuviDefaultProfile)) {
        return { ...user.tuviDefaultProfile };
      }
    }

    const latestForecast = await this.forecastRepo.findOne({
      where: { userId },
      order: { updatedAt: 'DESC' },
    });
    if (latestForecast) {
      const decrypted = this.decryptForecastRow(latestForecast);
      if (
        isPlainRecord(decrypted.birthProfile) &&
        Object.keys(decrypted.birthProfile).length > 0
      ) {
        user.tuviDefaultProfile = this.encryption.encryptTuviDefaultProfile(
          decrypted.birthProfile,
          userId,
        );
        await this.userRepo.save(user);
        return decrypted.birthProfile;
      }
    }

    return null;
  }

  async saveDefaultProfile(
    userId: string,
    birthProfile: Record<string, unknown>,
  ): Promise<Record<string, unknown>> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('Không tìm thấy người dùng');
    const cleanProfile = sanitizeBirthProfile(birthProfile);
    user.tuviDefaultProfile = this.encryption.encryptTuviDefaultProfile(
      cleanProfile,
      userId,
    );
    await this.userRepo.save(user);
    return cleanProfile;
  }

  private decryptForecastRow(
    row: TuviAnnualForecast,
    fallbackChartKey?: string,
  ): TuviAnnualForecast {
    let decryptedBirthProfile: Record<string, unknown>;
    let decryptedDeterministic: Record<string, unknown>;
    let decryptedAiResult: Record<string, unknown> | null = null;

    try {
      decryptedBirthProfile = isEncryptedEnvelope(row.birthProfile)
        ? this.encryption.decryptTuviAnnualField(
            row.birthProfile,
            row.userId,
            row.id,
            'birth_profile',
          )
        : isPlainRecord(row.birthProfile)
          ? { ...row.birthProfile }
          : (() => {
              throw new Error('Corrupted birthProfile');
            })();

      decryptedDeterministic = isEncryptedEnvelope(row.deterministicResult)
        ? this.encryption.decryptTuviAnnualField(
            row.deterministicResult,
            row.userId,
            row.id,
            'deterministic_result',
          )
        : isPlainRecord(row.deterministicResult)
          ? { ...row.deterministicResult }
          : (() => {
              throw new Error('Corrupted deterministicResult');
            })();

      if (row.aiResult) {
        decryptedAiResult = isEncryptedEnvelope(row.aiResult)
          ? this.encryption.decryptTuviAnnualField(
              row.aiResult,
              row.userId,
              row.id,
              'ai_result',
            )
          : isPlainRecord(row.aiResult)
            ? { ...row.aiResult }
            : (() => {
                throw new Error('Corrupted aiResult');
              })();
      }
    } catch {
      throw new InternalServerErrorException(
        'Không thể giải mã dữ liệu lá số năm',
      );
    }

    const { _chartKey, ...cleanDet } = decryptedDeterministic;
    const resolvedChartKey =
      typeof _chartKey === 'string' && _chartKey
        ? _chartKey
        : fallbackChartKey
          ? fallbackChartKey
          : !row.chartKey.startsWith('bk_v1:')
            ? row.chartKey
            : (deriveChartKeyFromProfile(decryptedBirthProfile) ??
              row.chartKey);

    return {
      ...row,
      chartKey: resolvedChartKey,
      birthProfile: decryptedBirthProfile,
      deterministicResult: cleanDet,
      aiResult: decryptedAiResult,
    };
  }
}

function CANONICAL_KEY_COMPAT(key: string): boolean {
  try {
    validateCanonicalChartKey(key);
    return true;
  } catch {
    return false;
  }
}
