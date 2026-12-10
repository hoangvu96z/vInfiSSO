import { MigrationExecutor, type QueryRunner } from 'typeorm';
import migrationDataSource from '../src/database/data-source';

export const MCP_TOKENS_MIGRATION_NAME = 'McpTokens1793145600000';

class McpTokensMigrationGateError extends Error {
  readonly code = 'MCP_TOKENS_MIGRATION_GUARD';

  constructor(message: string) {
    super(message);
    this.name = 'McpTokensMigrationGateError';
  }
}

export type SafeMcpTokensMigrationDiagnostic = {
  name: string;
  code?: string;
  category:
    'migration_guard' | 'database_connection' | 'database_query' | 'internal';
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

export function safeMcpTokensMigrationDiagnostic(
  error: unknown,
): SafeMcpTokensMigrationDiagnostic {
  if (error instanceof McpTokensMigrationGateError) {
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
    message: 'MCP tokens migration runner failed; error details suppressed.',
  };
}

function requireOnlyMcpTokensPending(names: string[]): void {
  const unexpected = names.filter((name) => name !== MCP_TOKENS_MIGRATION_NAME);
  if (unexpected.length) {
    throw new McpTokensMigrationGateError(
      `Refusing schema change: ${unexpected.length} unexpected pending migration(s).`,
    );
  }
  if (names.filter((name) => name === MCP_TOKENS_MIGRATION_NAME).length > 1) {
    throw new McpTokensMigrationGateError(
      'Refusing schema change: MCP tokens migration is duplicated.',
    );
  }
}

export async function verifyMcpTokensSchema(
  queryRunner: Pick<QueryRunner, 'query'>,
): Promise<void> {
  const columns = (await queryRunner.query(
    `SELECT column_name, udt_name
       FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'mcp_tokens'`,
  )) as Array<{ column_name: string; udt_name: string }>;
  const columnTypes = new Map(
    columns.map(({ column_name, udt_name }) => [column_name, udt_name]),
  );
  const expectedColumns: Record<string, string> = {
    id: 'uuid',
    user_id: 'uuid',
    name: 'varchar',
    token_prefix: 'varchar',
    token_hash: 'varchar',
    scopes: '_text',
    expires_at: 'timestamp',
    last_used_at: 'timestamp',
    revoked_at: 'timestamp',
    created_at: 'timestamp',
  };
  for (const [name, type] of Object.entries(expectedColumns)) {
    if (columnTypes.get(name) !== type) {
      throw new McpTokensMigrationGateError(
        `MCP tokens schema verification failed: column ${name} is missing or has the wrong type.`,
      );
    }
  }

  const constraints = (await queryRunner.query(
    `SELECT conname AS name, pg_get_constraintdef(oid) AS definition
       FROM pg_constraint
      WHERE conrelid = to_regclass('public.mcp_tokens')`,
  )) as Array<{ name: string; definition: string }>;
  const definitions = constraints.map(({ name, definition }) =>
    `${name} ${definition}`.toLowerCase(),
  );
  if (
    !definitions.some(
      (value) =>
        value.includes('uq_mcp_tokens_token_hash') &&
        value.includes('unique (token_hash)'),
    )
  ) {
    throw new McpTokensMigrationGateError(
      'MCP tokens schema verification failed: unique (token_hash) constraint is missing.',
    );
  }

  const indexes = (await queryRunner.query(
    `SELECT indexname
       FROM pg_indexes
      WHERE schemaname = 'public' AND tablename = 'mcp_tokens'`,
  )) as Array<{ indexname: string }>;
  const indexNames = new Set(indexes.map(({ indexname }) => indexname));
  if (!indexNames.has('IDX_mcp_tokens_user_created')) {
    throw new McpTokensMigrationGateError(
      'MCP tokens schema verification failed: IDX_mcp_tokens_user_created index is missing.',
    );
  }
}

export async function applyOnlyMcpTokensMigration(
  executor: MigrationExecutorLike,
  queryRunner: TransactionalQueryRunner,
): Promise<'applied' | 'already_applied'> {
  const beforePending = await executor.getPendingMigrations();
  requireOnlyMcpTokensPending(beforePending.map(({ name }) => name));
  if (beforePending.length > 1) {
    throw new McpTokensMigrationGateError(
      'Refusing schema change: more than one migration is pending.',
    );
  }
  const beforeExecuted = await executor.getExecutedMigrations();
  const targetWasExecuted = beforeExecuted.some(
    ({ name }) => name === MCP_TOKENS_MIGRATION_NAME,
  );

  let result: 'applied' | 'already_applied' = 'already_applied';
  if (beforePending.length) {
    await queryRunner.startTransaction();
    try {
      const transactionPending = await executor.getPendingMigrations();
      requireOnlyMcpTokensPending(transactionPending.map(({ name }) => name));
      if (
        transactionPending.length !== 1 ||
        transactionPending[0].name !== MCP_TOKENS_MIGRATION_NAME
      ) {
        throw new McpTokensMigrationGateError(
          'Refusing schema change: MCP tokens migration is no longer the only pending migration.',
        );
      }

      const executed = await executor.executeMigration(transactionPending[0]);
      if (executed.name !== MCP_TOKENS_MIGRATION_NAME) {
        throw new McpTokensMigrationGateError(
          'Migration runner did not execute the expected MCP tokens migration.',
        );
      }

      const afterPending = await executor.getPendingMigrations();
      if (afterPending.length) {
        throw new McpTokensMigrationGateError(
          'MCP tokens migration verification failed: a migration remains pending.',
        );
      }
      const afterExecuted = await executor.getExecutedMigrations();
      if (
        !afterExecuted.some(({ name }) => name === MCP_TOKENS_MIGRATION_NAME)
      ) {
        throw new McpTokensMigrationGateError(
          'MCP tokens migration verification failed: migration is not recorded.',
        );
      }

      await verifyMcpTokensSchema(queryRunner);
      await queryRunner.commitTransaction();
      result = 'applied';
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    }
  } else {
    if (!targetWasExecuted) {
      throw new McpTokensMigrationGateError(
        'MCP tokens migration verification failed: expected migration is not recorded.',
      );
    }
    await verifyMcpTokensSchema(queryRunner);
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
      [1793145600, 45600],
    )) as Array<{ acquired: boolean }>;
    locked = lockResult[0]?.acquired === true;
    if (!locked) {
      throw new McpTokensMigrationGateError(
        'Refusing schema change: another MCP tokens migration runner holds the lock.',
      );
    }
    const executor = new MigrationExecutor(migrationDataSource, queryRunner);
    const result = await applyOnlyMcpTokensMigration(executor, queryRunner);
    console.log(
      `Backup-gated MCP tokens migration ${result}; schema verified.`,
    );
  } finally {
    if (locked) {
      await queryRunner.query(
        'SELECT pg_advisory_unlock($1, $2)',
        [1793145600, 45600],
      );
    }
    await queryRunner.release();
    await migrationDataSource.destroy();
  }
}

if (require.main === module) {
  main().catch((error: unknown) => {
    const diagnostic = safeMcpTokensMigrationDiagnostic(error);
    console.error(JSON.stringify(diagnostic));
    process.exitCode = 1;
  });
}
