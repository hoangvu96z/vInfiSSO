import { BadRequestException } from '@nestjs/common';

export const CANONICAL_CHART_KEY_REGEX =
  /^(?:tv1:\d{4}-\d{2}-\d{2}L?:h\d{2}:g[01]:[A-Za-z0-9_-]{1,24}|\d{4}-\d{1,2}-\d{1,2}-\d{1,2}-[MF])$/;

export const MAX_BIRTH_PROFILE_BYTES = 8 * 1024;
export const MAX_DETERMINISTIC_RESULT_BYTES = 256 * 1024;
export const MAX_AI_RESULT_BYTES = 128 * 1024;
export const MAX_JSON_DEPTH = 10;
export const MAX_ANNUAL_FORECASTS_PER_USER = 200;

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

export function validateCanonicalChartKey(chartKey: string): string {
  const trimmed = typeof chartKey === 'string' ? chartKey.trim() : '';
  if (!CANONICAL_CHART_KEY_REGEX.test(trimmed)) {
    throw new BadRequestException('Invalid canonical chartKey format');
  }

  let year: number;
  let month: number;
  let day: number;
  let hour: number;

  if (trimmed.startsWith('tv1:')) {
    const match = trimmed.match(
      /^tv1:(\d{4})-(\d{2})-(\d{2})L?:h(\d{2}):g[01]:[A-Za-z0-9_-]{1,24}$/,
    );
    if (!match) {
      throw new BadRequestException('Invalid canonical chartKey format');
    }
    year = Number(match[1]);
    month = Number(match[2]);
    day = Number(match[3]);
    hour = Number(match[4]);
  } else {
    const [yearStr, monthStr, dayStr, hourStr] = trimmed.split('-');
    year = Number(yearStr);
    month = Number(monthStr);
    day = Number(dayStr);
    hour = Number(hourStr);
  }

  if (
    !Number.isInteger(year) ||
    year < 1850 ||
    year > 2150 ||
    !Number.isInteger(month) ||
    month < 1 ||
    month > 12 ||
    !Number.isInteger(day) ||
    day < 1 ||
    day > 31 ||
    !Number.isInteger(hour) ||
    hour < 0 ||
    hour > 23
  ) {
    throw new BadRequestException('Birth coordinates in chartKey out of range');
  }
  return trimmed;
}

function scanJsonNode(
  value: unknown,
  label: string,
  depth: number,
  maxDepth: number,
): void {
  if (depth > maxDepth) {
    throw new BadRequestException(`${label} exceeds maximum nesting depth`);
  }
  if (value === null || value === undefined) return;
  if (typeof value === 'number' && !Number.isFinite(value)) {
    throw new BadRequestException(`${label} contains non-finite numbers`);
  }
  if (typeof value !== 'object') return;

  if (Array.isArray(value)) {
    for (const item of value) {
      scanJsonNode(item, label, depth + 1, maxDepth);
    }
    return;
  }

  const obj = value as Record<string, unknown>;
  for (const key of Object.getOwnPropertyNames(obj)) {
    if (DANGEROUS_KEYS.has(key)) {
      throw new BadRequestException(`${label} contains forbidden property`);
    }
    scanJsonNode(obj[key], label, depth + 1, maxDepth);
  }
}

export function assertSafeJsonObject(
  value: unknown,
  label: string,
  maxBytes: number,
  maxDepth = MAX_JSON_DEPTH,
): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new BadRequestException(`${label} must be a JSON object`);
  }

  scanJsonNode(value, label, 0, maxDepth);

  const serialized = JSON.stringify(value);
  if (Buffer.byteLength(serialized, 'utf8') > maxBytes) {
    throw new BadRequestException(`${label} exceeds maximum allowed size`);
  }

  return value as Record<string, unknown>;
}

function assertOptionalIntRange(
  obj: Record<string, unknown>,
  key: string,
  min: number,
  max: number,
): void {
  const val = obj[key];
  if (val === undefined || val === null) return;
  if (
    typeof val !== 'number' ||
    !Number.isInteger(val) ||
    val < min ||
    val > max
  ) {
    throw new BadRequestException(`birthProfile.${key} is out of valid range`);
  }
}

export function sanitizeBirthProfile(value: unknown): Record<string, unknown> {
  const profile = assertSafeJsonObject(
    value,
    'birthProfile',
    MAX_BIRTH_PROFILE_BYTES,
    6,
  );
  assertOptionalIntRange(profile, 'year', 1850, 2150);
  assertOptionalIntRange(profile, 'birthYear', 1850, 2150);
  assertOptionalIntRange(profile, 'lunarYear', 1850, 2150);
  assertOptionalIntRange(profile, 'month', 1, 12);
  assertOptionalIntRange(profile, 'birthMonth', 1, 12);
  assertOptionalIntRange(profile, 'lunarMonth', 1, 12);
  assertOptionalIntRange(profile, 'day', 1, 31);
  assertOptionalIntRange(profile, 'birthDay', 1, 31);
  assertOptionalIntRange(profile, 'lunarDay', 1, 31);
  assertOptionalIntRange(profile, 'hour', 0, 23);
  assertOptionalIntRange(profile, 'hourIndex', 0, 23);
  assertOptionalIntRange(profile, 'hourValue', 0, 23);
  assertOptionalIntRange(profile, 'lunarHourIndex', 0, 23);
  if (profile.gender !== undefined && profile.gender !== null) {
    if (typeof profile.gender === 'number') {
      if (profile.gender !== 0 && profile.gender !== 1) {
        throw new BadRequestException(
          'birthProfile.gender numeric value out of range',
        );
      }
    } else if (
      typeof profile.gender !== 'string' ||
      profile.gender.length > 16
    ) {
      throw new BadRequestException(
        'birthProfile.gender must be a valid short value',
      );
    }
  }
  return profile;
}
