import { MigrationExecutor, type QueryRunner } from 'typeorm';
import migrationDataSource from '../src/database/data-source';

export const TUVI_ANNUAL_MIGRATION_NAME = 'TuviAnnualForecasts1792972800000';

class TuviAnnualMigrationGateError extends Error {
  readonly code = 'TUVI_ANNUAL_MIGRATION_GUARD';

  constructor(message: string) {
    super(message);
    this.name = 'TuviAnnualMigrationGateError';
  }
}

export type SafeTuviAnnualMigrationDiagnostic = {
  name: string;
  code?: string;
  category:
    | 'migration_guard'
    | 'database_connection'
    | 'database_query'
    | 'internal';
  message: string;
};

const CONNECTION_ERROR_CODES = new Set([
  'ECONNABORTED',
  'ECONNREFUSED',
  'ECONNRESET',
  'EHOSTUNREACH',
  'EAI_AGAIN',
  'ENETUNREACH',
  'ENOTFOUND',
  'ETIMEDOUT',
]);

type MigrationExecutorLike = Pick<
  MigrationExecutor,
  'getPendingMigrations' | 'getExecutedMigrations' | 'executeMigration'
>;
type TransactionalQueryRunner = Pick<
  QueryRunner,
  'query' | 'startTransaction' | 'commitTransaction' | 'rollbackTransaction'
>;

function asRecord(value: unknown): Record<string, unknown> | undefined {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : undefined;
}

function isSafeErrorCode(value: string): boolean {
  return /^[0-9A-Z]{5}$/.test(value) || /^E[A-Z0-9_]{3,30}$/.test(value);
}

/** Return only fixed diagnostics and allowlisted error codes; suppress SQL and secrets. */
export function safeTuviAnnualMigrationDiagnostic(
  error: unknown,
): SafeTuviAnnualMigrationDiagnostic {
  if (error instanceof TuviAnnualMigrationGateError) {
    return {
      name: error.name,
      code: error.code,
      category: 'migration_guard',
      message: error.message,
    };
  }

  const root = asRecord(error);
  const driver = asRecord(root?.driverError);
  const rawCode = [root?.code, driver?.code].find(
    (candidate): candidate is string =>
      typeof candidate === 'string' && isSafeErrorCode(candidate),
  );
  if (rawCode && CONNECTION_ERROR_CODES.has(rawCode)) {
    return {
      name: 'DatabaseConnectionError',
      code: rawCode,
      category: 'database_connection',
      message: 'Database connection failed; details suppressed.',
    };
  }

  const rootName = typeof root?.name === 'string' ? root.name : '';
  const driverName = typeof driver?.name === 'string' ? driver.name : '';
  const isQueryError =
    rootName === 'QueryFailedError' ||
    driverName === 'DatabaseError' ||
    (rawCode !== undefined && /^[0-9A-Z]{5}$/.test(rawCode));
  if (isQueryError) {
    return {
      name: 'DatabaseQueryError',
      ...(rawCode && /^[0-9A-Z]{5}$/.test(rawCode) ? { code: rawCode } : {}),
      category: 'database_query',
      message:
        'Database operation failed; query and parameter details suppressed.',
    };
  }

  return {
    name: 'MigrationRunnerError',
    category: 'internal',
    message: 'TuVi Annual migration runner failed; error details suppressed.',
  };
}

function requireOnlyTuviAnnualPending(names: string[]): void {
  const unexpected = names.filter((name) => name !== TUVI_ANNUAL_MIGRATION_NAME);
  if (unexpected.length) {
    throw new TuviAnnualMigrationGateError(
      `Refusing schema change: ${unexpected.length} unexpected pending migration(s).`,
    );
  }
  if (names.filter((name) => name === TUVI_ANNUAL_MIGRATION_NAME).length > 1) {
    throw new TuviAnnualMigrationGateError(
      'Refusing schema change: TuVi Annual migration is duplicated.',
    );
  }
}

export async function verifyTuviAnnualSchema(
  queryRunner: Pick<QueryRunner, 'query'>,
): Promise<void> {
  const columns = (await queryRunner.query(
    `SELECT column_name, udt_name
       FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'tuvi_annual_forecasts'`,
  )) as Array<{ column_name: string; udt_name: string }>;
  const columnTypes = new Map(
    columns.map(({ column_name, udt_name }) => [column_name, udt_name]),
  );
  const expectedColumns: Record<string, string> = {
    id: 'uuid',
    user_id: 'uuid',
    chart_key: 'varchar',
    target_year: 'int4',
    formula_version: 'varchar',
    birth_profile: 'jsonb',
    deterministic_result: 'jsonb',
    ai_result: 'jsonb',
    ai_model: 'varchar',
    ai_generated_at: 'timestamp',
    created_at: 'timestamp',
    updated_at: 'timestamp',
  };
  for (const [name, type] of Object.entries(expectedColumns)) {
    if (columnTypes.get(name) !== type) {
      throw new TuviAnnualMigrationGateError(
        `TuVi Annual schema verification failed: column ${name} is missing or has the wrong type.`,
      );
    }
  }

  const userColumns = (await queryRunner.query(
    `SELECT column_name, udt_name
       FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'users' AND column_name = 'tuvi_default_profile'`,
  )) as Array<{ column_name: string; udt_name: string }>;
  if (userColumns[0]?.udt_name !== 'jsonb') {
    throw new TuviAnnualMigrationGateError(
      'TuVi Annual schema verification failed: users.tuvi_default_profile is missing or has the wrong type.',
    );
  }

  const constraints = (await queryRunner.query(
    `SELECT conname AS name, pg_get_constraintdef(oid) AS definition
       FROM pg_constraint
      WHERE conrelid = to_regclass('public.tuvi_annual_forecasts')`,
  )) as Array<{ name: string; definition: string }>;
  const definitions = constraints.map(({ name, definition }) =>
    `${name} ${definition}`.toLowerCase(),
  );
  if (
    !definitions.some(
      (value) =>
        value.includes('uq_tuvi_annual_user_chart_year') &&
        value.includes('unique (user_id, chart_key, target_year)'),
    )
  ) {
    throw new TuviAnnualMigrationGateError(
      'TuVi Annual schema verification failed: unique (user_id, chart_key, target_year) constraint is missing.',
    );
  }
  if (
    !definitions.some(
      (value) =>
        value.includes('foreign key (user_id)') &&
        value.includes('references users(id)') &&
        value.includes('on delete cascade'),
    )
  ) {
    throw new TuviAnnualMigrationGateError(
      'TuVi Annual schema verification failed: user ownership foreign key is missing.',
    );
  }

  const indexes = (await queryRunner.query(
    `SELECT indexname
       FROM pg_indexes
      WHERE schemaname = 'public' AND tablename = 'tuvi_annual_forecasts'`,
  )) as Array<{ indexname: string }>;
  if (
    !indexes.some(({ indexname }) => indexname === 'IDX_tuvi_annual_user_year')
  ) {
    throw new TuviAnnualMigrationGateError(
      'TuVi Annual schema verification failed: user/year index is missing.',
    );
  }
}

export async function applyOnlyTuviAnnualMigration(
  executor: MigrationExecutorLike,
  queryRunner: TransactionalQueryRunner,
): Promise<'applied' | 'already_applied'> {
  const beforePending = await executor.getPendingMigrations();
  requireOnlyTuviAnnualPending(beforePending.map(({ name }) => name));
  if (beforePending.length > 1) {
    throw new TuviAnnualMigrationGateError(
      'Refusing schema change: more than one migration is pending.',
    );
  }
  const beforeExecuted = await executor.getExecutedMigrations();
  const targetWasExecuted = beforeExecuted.some(
    ({ name }) => name === TUVI_ANNUAL_MIGRATION_NAME,
  );

  let result: 'applied' | 'already_applied' = 'already_applied';
  if (beforePending.length) {
    await queryRunner.startTransaction();
    try {
      const transactionPending = await executor.getPendingMigrations();
      requireOnlyTuviAnnualPending(transactionPending.map(({ name }) => name));
      if (
        transactionPending.length !== 1 ||
        transactionPending[0].name !== TUVI_ANNUAL_MIGRATION_NAME
      ) {
        throw new TuviAnnualMigrationGateError(
          'Refusing schema change: TuVi Annual migration is no longer the only pending migration.',
        );
      }

      const executed = await executor.executeMigration(transactionPending[0]);
      if (executed.name !== TUVI_ANNUAL_MIGRATION_NAME) {
        throw new TuviAnnualMigrationGateError(
          'Migration runner did not execute the expected TuVi Annual migration.',
        );
      }

      const afterPending = await executor.getPendingMigrations();
      if (afterPending.length) {
        throw new TuviAnnualMigrationGateError(
          'TuVi Annual migration verification failed: a migration remains pending.',
        );
      }
      const afterExecuted = await executor.getExecutedMigrations();
      if (
        !afterExecuted.some(({ name }) => name === TUVI_ANNUAL_MIGRATION_NAME)
      ) {
        throw new TuviAnnualMigrationGateError(
          'TuVi Annual migration verification failed: migration is not recorded.',
        );
      }

      await verifyTuviAnnualSchema(queryRunner);
      await queryRunner.commitTransaction();
      result = 'applied';
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    }
  } else {
    if (!targetWasExecuted) {
      throw new TuviAnnualMigrationGateError(
        'TuVi Annual migration verification failed: expected migration is not recorded.',
      );
    }
    await verifyTuviAnnualSchema(queryRunner);
  }

  return result;
}

async function main(): Promise<void> {
  await migrationDataSource.initialize();
  const queryRunner = migrationDataSource.createQueryRunner();
  let locked = false;
  try {
    await queryRunner.connect();
    const lockResult = (await queryRunner.query(
      'SELECT pg_try_advisory_lock($1, $2) AS acquired',
      [1792972800, 972800],
    )) as Array<{ acquired: boolean }>;
    locked = lockResult[0]?.acquired === true;
    if (!locked) {
      throw new TuviAnnualMigrationGateError(
        'Refusing schema change: another TuVi Annual migration runner holds the lock.',
      );
    }
    const executor = new MigrationExecutor(migrationDataSource, queryRunner);
    const result = await applyOnlyTuviAnnualMigration(executor, queryRunner);
    console.log(
      `Backup-gated TuVi Annual migration ${result}; schema verified.`,
    );
  } finally {
    if (locked) {
      await queryRunner.query('SELECT pg_advisory_unlock($1, $2)', [
        1792972800,
        972800,
      ]);
    }
    await queryRunner.release();
    await migrationDataSource.destroy();
  }
}

if (require.main === module) {
  main().catch((error: unknown) => {
    const diagnostic = safeTuviAnnualMigrationDiagnostic(error);
    console.error(JSON.stringify(diagnostic));
    process.exitCode = 1;
  });
}
