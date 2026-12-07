import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { CANONICAL_CHART_KEY_REGEX } from '../tuvi-annual-security.util';

export class LookupAnnualForecastDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  @Matches(CANONICAL_CHART_KEY_REGEX, {
    message: 'chartKey không đúng định dạng chuẩn',
  })
  chartKey: string;

  @IsInt()
  @Min(1900)
  @Max(2150)
  targetYear: number;
}

export class UpsertAnnualForecastDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  @Matches(CANONICAL_CHART_KEY_REGEX, {
    message: 'chartKey không đúng định dạng chuẩn',
  })
  chartKey: string;

  @IsInt()
  @Min(1900)
  @Max(2150)
  targetYear: number;

  @IsOptional()
  @IsString()
  @MaxLength(32)
  formulaVersion?: string;

  @IsObject()
  birthProfile: Record<string, unknown>;

  @IsObject()
  deterministicResult: Record<string, unknown>;

  @IsOptional()
  @IsBoolean()
  resetAi?: boolean;
}

export class SaveAnnualAiDto {
  @IsObject()
  aiResult: Record<string, unknown>;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  aiModel?: string;
}

export class SaveDefaultProfileDto {
  @IsOptional()
  @IsObject()
  birthProfile?: Record<string, unknown>;

  @IsOptional()
  @IsObject()
  profile?: Record<string, unknown>;
}
