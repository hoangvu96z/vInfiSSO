import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { TuviAnnualService } from './tuvi-annual.service';
import { SsoAuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { User } from '../users/user.entity';
import {
  LookupAnnualForecastDto,
  SaveAnnualAiDto,
  SaveDefaultProfileDto,
  UpsertAnnualForecastDto,
} from './dto/tuvi-annual-write.dto';
import { NoStoreCacheInterceptor } from '../security/no-store-cache.interceptor';

@Controller('tuvi-annual')
@UseInterceptors(NoStoreCacheInterceptor)
@UseGuards(SsoAuthGuard, ThrottlerGuard)
export class TuviAnnualController {
  constructor(private readonly tuviAnnualService: TuviAnnualService) {}

  @Get('transport-key')
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  getTransportKey() {
    return this.tuviAnnualService.getTransportPublicKey();
  }

  @Get('default-profile')
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  async getDefaultProfile(@CurrentUser() user: User) {
    const profile = await this.tuviAnnualService.getDefaultProfile(user.id);
    return { profile };
  }

  @Put('default-profile')
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  async saveDefaultProfile(
    @CurrentUser() user: User,
    @Body() body: SaveDefaultProfileDto,
  ) {
    const payload = body.birthProfile ?? body.profile;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new BadRequestException('Thiếu thông tin birthProfile hợp lệ');
    }
    const profile = await this.tuviAnnualService.saveDefaultProfile(
      user.id,
      payload,
    );
    return { profile };
  }

  @Post('lookup')
  @HttpCode(200)
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  async lookup(
    @CurrentUser() user: User,
    @Body() body: LookupAnnualForecastDto,
  ) {
    const forecast = await this.tuviAnnualService.lookupForecast(
      user.id,
      body.chartKey,
      body.targetYear,
    );
    return { forecast };
  }

  @Get()
  @Throttle({ default: { limit: 60, ttl: 60_000 } })
  async list(@CurrentUser() user: User, @Query('year') yearStr?: string) {
    const year =
      yearStr !== undefined ? Math.trunc(Number(yearStr)) : undefined;
    if (
      yearStr !== undefined &&
      (!Number.isInteger(year) || year! < 1900 || year! > 2150)
    ) {
      throw new BadRequestException('Tham số year không hợp lệ');
    }
    const forecasts = await this.tuviAnnualService.listForecasts(user.id, year);
    return { forecasts };
  }

  @Put()
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  async upsert(
    @CurrentUser() user: User,
    @Body() body: UpsertAnnualForecastDto,
  ) {
    const forecast = await this.tuviAnnualService.upsertForecast(user.id, body);
    return { forecast };
  }

  @Patch(':id/ai')
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  async saveAi(
    @CurrentUser() user: User,
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() body: SaveAnnualAiDto,
  ) {
    const forecast = await this.tuviAnnualService.saveAiResult(
      user.id,
      id,
      body,
    );
    return { forecast };
  }

  @Delete(':id')
  @Throttle({ default: { limit: 30, ttl: 60_000 } })
  async remove(
    @CurrentUser() user: User,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    await this.tuviAnnualService.deleteForecast(user.id, id);
    return { success: true };
  }
}
