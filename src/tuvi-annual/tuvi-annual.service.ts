import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TuviAnnualForecast } from './tuvi-annual-forecast.entity';
import { User } from '../users/user.entity';
import { AuditLog } from '../users/audit-log.entity';
import { UpsertAnnualForecastDto } from './dto/tuvi-annual-write.dto';

function extractPgErrorCode(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null) return undefined;
  const record = error as { code?: unknown; driverError?: { code?: unknown } };
  if (typeof record.code === 'string') return record.code;
  if (typeof record.driverError?.code === 'string') {
    return record.driverError.code;
  }
  return undefined;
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
  ) {}

  async lookupForecast(
    userId: string,
    chartKey: string,
    targetYear: number,
  ): Promise<TuviAnnualForecast | null> {
    return this.forecastRepo.findOne({
      where: { userId, chartKey, targetYear },
    });
  }

  async listForecasts(
    userId: string,
    targetYear?: number,
  ): Promise<TuviAnnualForecast[]> {
    const where: { userId: string; targetYear?: number } = { userId };
    if (typeof targetYear === 'number' && Number.isInteger(targetYear)) {
      where.targetYear = targetYear;
    }
    return this.forecastRepo.find({
      where,
      order: { updatedAt: 'DESC' },
    });
  }

  async upsertForecast(
    userId: string,
    dto: UpsertAnnualForecastDto,
  ): Promise<TuviAnnualForecast> {
    const cleanKey = String(dto.chartKey || '').trim();
    const targetYear = Math.trunc(Number(dto.targetYear));
    if (!cleanKey || cleanKey.length > 128) {
      throw new BadRequestException('chartKey không hợp lệ');
    }
    if (
      !Number.isInteger(targetYear) ||
      targetYear < 1900 ||
      targetYear > 2150
    ) {
      throw new BadRequestException('targetYear không hợp lệ');
    }

    const formulaVersion = String(dto.formulaVersion || 'annual-v1').slice(
      0,
      32,
    );
    const applyFields = (target: TuviAnnualForecast): TuviAnnualForecast => {
      target.formulaVersion = formulaVersion;
      target.birthProfile = dto.birthProfile;
      target.deterministicResult = dto.deterministicResult;
      if (dto.resetAi === true) {
        target.aiResult = null;
        target.aiModel = null;
        target.aiGeneratedAt = null;
      }
      return target;
    };

    const existing = await this.forecastRepo.findOne({
      where: { userId, chartKey: cleanKey, targetYear },
    });
    let savedForecast: TuviAnnualForecast;
    if (existing) {
      applyFields(existing);
      savedForecast = await this.forecastRepo.save(existing);
    } else {
      const created = this.forecastRepo.create({
        userId,
        chartKey: cleanKey,
        targetYear,
        formulaVersion,
        birthProfile: dto.birthProfile,
        deterministicResult: dto.deterministicResult,
        aiResult: null,
        aiModel: null,
        aiGeneratedAt: null,
      });

      try {
        savedForecast = await this.forecastRepo.save(created);
      } catch (err: unknown) {
        if (extractPgErrorCode(err) === '23505') {
          const retryExisting = await this.forecastRepo.findOne({
            where: { userId, chartKey: cleanKey, targetYear },
          });
          if (retryExisting) {
            applyFields(retryExisting);
            savedForecast = await this.forecastRepo.save(retryExisting);
          } else {
            throw err;
          }
        } else {
          throw err;
        }
      }
    }

    if (
      dto.birthProfile &&
      typeof dto.birthProfile === 'object' &&
      !Array.isArray(dto.birthProfile) &&
      Object.keys(dto.birthProfile).length > 0
    ) {
      const user = await this.userRepo.findOne({ where: { id: userId } });
      if (user && !user.tuviDefaultProfile) {
        user.tuviDefaultProfile = dto.birthProfile;
        await this.userRepo.save(user);
      }
    }

    return savedForecast;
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

    forecast.aiResult = dto.aiResult;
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
        chartKey: saved.chartKey,
        aiModel: saved.aiModel,
      },
    });

    return saved;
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
      return user.tuviDefaultProfile;
    }

    const latestForecast = await this.forecastRepo.findOne({
      where: { userId },
      order: { updatedAt: 'DESC' },
    });
    if (
      latestForecast?.birthProfile &&
      typeof latestForecast.birthProfile === 'object' &&
      !Array.isArray(latestForecast.birthProfile) &&
      Object.keys(latestForecast.birthProfile).length > 0
    ) {
      user.tuviDefaultProfile = latestForecast.birthProfile;
      await this.userRepo.save(user);
      return latestForecast.birthProfile;
    }

    return null;
  }

  async saveDefaultProfile(
    userId: string,
    birthProfile: Record<string, unknown>,
  ): Promise<Record<string, unknown>> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('Không tìm thấy người dùng');
    user.tuviDefaultProfile = birthProfile;
    await this.userRepo.save(user);
    return user.tuviDefaultProfile;
  }
}
