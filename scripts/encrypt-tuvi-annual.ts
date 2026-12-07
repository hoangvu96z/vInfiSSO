import { existsSync } from 'node:fs';
import { DataSource, Repository } from 'typeorm';
import { getEnvFiles } from '../src/config/env-files';
import {
  getReadingEnvelopeVersion,
  isEncryptedEnvelope,
  ReadingEncryption,
} from '../src/readings/reading-encryption';
import { TuviAnnualForecast } from '../src/tuvi-annual/tuvi-annual-forecast.entity';
import { User } from '../src/users/user.entity';
import { OAuthAccount } from '../src/users/oauth-account.entity';
import { Session } from '../src/users/session.entity';
import { CANONICAL_CHART_KEY_REGEX } from '../src/tuvi-annual/tuvi-annual-security.util';

const DEFAULT_BATCH_SIZE = 200;

export interface TuviMigrationOptions {
  apply: boolean;
  reencrypt: boolean;
  batchSize: number;
}

export interface TuviMigrationSummary {
  forecastsScanned: number;
  forecastsAlreadyEncrypted: number;
  forecastsUpdated: number;
  usersScanned: number;
  usersAlreadyEncrypted: number;
  usersUpdated: number;
}

export function parseTuviMigrationOptions(
  args: string[],
): TuviMigrationOptions {
  const apply = args.includes('--apply');
  const dryRun = args.includes('--dry-run');
  if (apply && dryRun) {
    throw new Error('Specify at most one of --apply or --dry-run');
  }
  const reencrypt = args.includes('--reencrypt');
  let batchSize = DEFAULT_BATCH_SIZE;
  for (const arg of args) {
    if (arg.startsWith('--batch-size=')) {
      const parsed = Number(arg.slice('--batch-size='.length));
      if (!Number.isInteger(parsed) || parsed < 1 || parsed > 500) {
        throw new Error('Invalid --batch-size');
      }
      batchSize = parsed;
    }
  }
  return { apply, reencrypt, batchSize };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function deriveCanonicalKey(
  currentChartKey: string,
  birthProfile: Record<string, unknown>,
  deterministicResult: Record<string, unknown>,
): string {
  if (typeof deterministicResult._chartKey === 'string') {
    return deterministicResult._chartKey;
  }
  if (!currentChartKey.startsWith('bk_v1:')) {
    return currentChartKey;
  }
  const year = birthProfile.birthYear ?? birthProfile.year;
  const month = birthProfile.birthMonth ?? birthProfile.month;
  const day = birthProfile.birthDay ?? birthProfile.day;
  const hour = birthProfile.hourIndex ?? birthProfile.hour;
  const rawGender = String(birthProfile.gender ?? '')
    .trim()
    .toLowerCase();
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
  return currentChartKey;
}

export async function migrateTuviAnnualRecords(
  forecastRepo: Repository<TuviAnnualForecast>,
  userRepo: Repository<User>,
  encryption: ReadingEncryption,
  options: TuviMigrationOptions,
): Promise<TuviMigrationSummary> {
  const summary: TuviMigrationSummary = {
    forecastsScanned: 0,
    forecastsAlreadyEncrypted: 0,
    forecastsUpdated: 0,
    usersScanned: 0,
    usersAlreadyEncrypted: 0,
    usersUpdated: 0,
  };

  let forecastOffset = 0;
  while (true) {
    const rows = await forecastRepo.find({
      order: { id: 'ASC' },
      skip: forecastOffset,
      take: options.batchSize,
    });
    if (rows.length === 0) break;
    forecastOffset += rows.length;

    const toSave: TuviAnnualForecast[] = [];
    for (const row of rows) {
      summary.forecastsScanned += 1;

      const bpEnc = getReadingEnvelopeVersion(row.birthProfile) === 'v3';
      const detEnc =
        getReadingEnvelopeVersion(row.deterministicResult) === 'v3';
      const aiNeedsEncrypt =
        row.aiResult !== null &&
        getReadingEnvelopeVersion(row.aiResult) !== 'v3';
      const keyIsBlind = row.chartKey.startsWith('bk_v1:');

      if (
        bpEnc &&
        detEnc &&
        !aiNeedsEncrypt &&
        keyIsBlind &&
        !options.reencrypt
      ) {
        encryption.decryptTuviAnnualField(
          row.birthProfile,
          row.userId,
          row.id,
          'birth_profile',
        );
        encryption.decryptTuviAnnualField(
          row.deterministicResult,
          row.userId,
          row.id,
          'deterministic_result',
        );
        if (row.aiResult) {
          encryption.decryptTuviAnnualField(
            row.aiResult,
            row.userId,
            row.id,
            'ai_result',
          );
        }
        summary.forecastsAlreadyEncrypted += 1;
        continue;
      }

      const plainBp = isEncryptedEnvelope(row.birthProfile)
        ? encryption.decryptTuviAnnualField(
            row.birthProfile,
            row.userId,
            row.id,
            'birth_profile',
          )
        : isPlainRecord(row.birthProfile)
          ? row.birthProfile
          : null;
      const plainDet = isEncryptedEnvelope(row.deterministicResult)
        ? encryption.decryptTuviAnnualField(
            row.deterministicResult,
            row.userId,
            row.id,
            'deterministic_result',
          )
        : isPlainRecord(row.deterministicResult)
          ? row.deterministicResult
          : null;

      if (!plainBp || !plainDet) {
        throw new Error(`Invalid TuVi annual record format for row ${row.id}`);
      }

      const canonicalKey = deriveCanonicalKey(row.chartKey, plainBp, plainDet);
      const nextChartKey = CANONICAL_CHART_KEY_REGEX.test(canonicalKey)
        ? encryption.computeTuviChartKeyBlindIndex(canonicalKey)
        : keyIsBlind
          ? row.chartKey
          : encryption.computeTuviChartKeyBlindIndex(canonicalKey);

      const plainAi = row.aiResult
        ? isEncryptedEnvelope(row.aiResult)
          ? encryption.decryptTuviAnnualField(
              row.aiResult,
              row.userId,
              row.id,
              'ai_result',
            )
          : isPlainRecord(row.aiResult)
            ? row.aiResult
            : null
        : null;

      toSave.push({
        ...row,
        chartKey: nextChartKey,
        birthProfile: encryption.encryptTuviAnnualField(
          plainBp,
          row.userId,
          row.id,
          'birth_profile',
        ),
        deterministicResult: encryption.encryptTuviAnnualField(
          { ...plainDet, _chartKey: canonicalKey },
          row.userId,
          row.id,
          'deterministic_result',
        ),
        aiResult: plainAi
          ? encryption.encryptTuviAnnualField(
              plainAi,
              row.userId,
              row.id,
              'ai_result',
            )
          : null,
      });
      summary.forecastsUpdated += 1;
    }

    if (options.apply && toSave.length > 0) {
      await forecastRepo.save(toSave);
    }
  }

  let userOffset = 0;
  while (true) {
    const users = await userRepo.find({
      order: { id: 'ASC' },
      skip: userOffset,
      take: options.batchSize,
    });
    if (users.length === 0) break;
    userOffset += users.length;

    const usersToSave: User[] = [];
    for (const user of users) {
      if (!user.tuviDefaultProfile) continue;
      summary.usersScanned += 1;

      const isV3 = getReadingEnvelopeVersion(user.tuviDefaultProfile) === 'v3';
      if (isV3 && !options.reencrypt) {
        encryption.decryptTuviDefaultProfile(user.tuviDefaultProfile, user.id);
        summary.usersAlreadyEncrypted += 1;
        continue;
      }

      const plainProfile = isEncryptedEnvelope(user.tuviDefaultProfile)
        ? encryption.decryptTuviDefaultProfile(user.tuviDefaultProfile, user.id)
        : isPlainRecord(user.tuviDefaultProfile)
          ? user.tuviDefaultProfile
          : null;
      if (!plainProfile) {
        throw new Error(
          `Invalid tuviDefaultProfile format for user ${user.id}`,
        );
      }

      usersToSave.push({
        ...user,
        tuviDefaultProfile: encryption.encryptTuviDefaultProfile(
          plainProfile,
          user.id,
        ),
      });
      summary.usersUpdated += 1;
    }

    if (options.apply && usersToSave.length > 0) {
      await userRepo.save(usersToSave);
    }
  }

  return summary;
}

function loadEnv(): void {
  for (const envFile of getEnvFiles()) {
    if (existsSync(envFile)) process.loadEnvFile(envFile);
  }
}

async function main(): Promise<void> {
  loadEnv();
  const options = parseTuviMigrationOptions(process.argv.slice(2));
  const encryption = new ReadingEncryption(
    process.env.DATA_ENCRYPTION_KEYS,
    process.env.DATA_ENCRYPTION_ACTIVE_KEY_ID,
    true,
  );
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DATABASE_HOST || 'localhost',
    port: Number(process.env.DATABASE_PORT || 5432),
    username: process.env.DATABASE_USER || 'postgres',
    password: process.env.DATABASE_PASSWORD || '',
    database: process.env.DATABASE_NAME || 'vinfi_sso',
    entities: [TuviAnnualForecast, User, OAuthAccount, Session],
    synchronize: false,
    migrationsRun: false,
    logging: false,
  });

  await dataSource.initialize();
  try {
    const summary = await migrateTuviAnnualRecords(
      dataSource.getRepository(TuviAnnualForecast),
      dataSource.getRepository(User),
      encryption,
      options,
    );
    console.log(
      JSON.stringify({
        mode: options.apply ? 'apply' : 'dry-run',
        reencrypt: options.reencrypt,
        ...summary,
      }),
    );
  } finally {
    await dataSource.destroy();
  }
}

if (require.main === module) {
  main().catch(() => {
    console.error(
      'TuVi annual encryption migration failed. No user data or keys were logged.',
    );
    process.exitCode = 1;
  });
}
