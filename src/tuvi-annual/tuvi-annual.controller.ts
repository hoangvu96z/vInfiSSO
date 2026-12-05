import {
  Controller,
  Get,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  BadRequestException,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { TuviAnnualService } from './tuvi-annual.service';
import { SsoAuthGuard } from '../auth/auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';
import { User } from '../users/user.entity';
import {
  SaveAnnualAiDto,
  SaveDefaultProfileDto,
  UpsertAnnualForecastDto,
} from './dto/tuvi-annual-write.dto';

@Controller('tuvi-annual')
@UseGuards(SsoAuthGuard)
export class TuviAnnualController {
  constructor(private readonly tuviAnnualService: TuviAnnualService) {}

  @Get('default-profile')
  async getDefaultProfile(@CurrentUser() user: User) {
    const profile = await this.tuviAnnualService.getDefaultProfile(user.id);
    return { profile };
  }

  @Put('default-profile')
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

  @Get('lookup')
  async lookup(
    @CurrentUser() user: User,
    @Query('chartKey') chartKey?: string,
    @Query('year') yearStr?: string,
  ) {
    const cleanKey = String(chartKey || '').trim();
    const year = Math.trunc(Number(yearStr));
    if (!cleanKey || !Number.isInteger(year) || year < 1900 || year > 2150) {
      throw new BadRequestException('Thiếu chartKey hoặc year hợp lệ');
    }
    const forecast = await this.tuviAnnualService.lookupForecast(
      user.id,
      cleanKey,
      year,
    );
    return { forecast };
  }

  @Get()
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
  async upsert(
    @CurrentUser() user: User,
    @Body() body: UpsertAnnualForecastDto,
  ) {
    const forecast = await this.tuviAnnualService.upsertForecast(user.id, body);
    return { forecast };
  }

  @Patch(':id/ai')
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
  async remove(
    @CurrentUser() user: User,
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    await this.tuviAnnualService.deleteForecast(user.id, id);
    return { success: true };
  }
}
