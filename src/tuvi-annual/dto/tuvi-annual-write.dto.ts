import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class UpsertAnnualForecastDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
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
