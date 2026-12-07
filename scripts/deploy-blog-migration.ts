import { MigrationExecutor, type QueryRunner } from 'typeorm';
import migrationDataSource from '../src/database/data-source';

export const BLOG_MIGRATION_NAME = 'BlogPosts1793059200000';

class BlogMigrationGateError extends Error {
  readonly code = 'BLOG_MIGRATION_GUARD';

  constructor(message: string) {
    super(message);
    this.name = 'BlogMigrationGateError';
  }
}

export type SafeBlogMigrationDiagnostic = {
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

export function safeBlogMigrationDiagnostic(
  error: unknown,
): SafeBlogMigrationDiagnostic {
  if (error instanceof BlogMigrationGateError) {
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
    message: 'Blog migration runner failed; error details suppressed.',
  };
}

function requireOnlyBlogPending(names: string[]): void {
  const unexpected = names.filter((name) => name !== BLOG_MIGRATION_NAME);
  if (unexpected.length) {
    throw new BlogMigrationGateError(
      `Refusing schema change: ${unexpected.length} unexpected pending migration(s).`,
    );
  }
  if (names.filter((name) => name === BLOG_MIGRATION_NAME).length > 1) {
    throw new BlogMigrationGateError(
      'Refusing schema change: Blog migration is duplicated.',
    );
  }
}

export async function verifyBlogSchema(
  queryRunner: Pick<QueryRunner, 'query'>,
): Promise<void> {
  const columns = (await queryRunner.query(
    `SELECT column_name, udt_name
       FROM information_schema.columns
      WHERE table_schema = 'public' AND table_name = 'blog_posts'`,
  )) as Array<{ column_name: string; udt_name: string }>;
  const columnTypes = new Map(
    columns.map(({ column_name, udt_name }) => [column_name, udt_name]),
  );
  const expectedColumns: Record<string, string> = {
    id: 'uuid',
    slug: 'varchar',
    title: 'varchar',
    category: 'varchar',
    status: 'varchar',
    sections: 'jsonb',
    key_takeaways: 'jsonb',
    content_markdown: 'text',
    published_at: 'timestamp',
  };
  for (const [name, type] of Object.entries(expectedColumns)) {
    if (columnTypes.get(name) !== type) {
      throw new BlogMigrationGateError(
        `Blog schema verification failed: column ${name} is missing or has the wrong type.`,
      );
    }
  }

  const constraints = (await queryRunner.query(
    `SELECT conname AS name, pg_get_constraintdef(oid) AS definition
       FROM pg_constraint
      WHERE conrelid = to_regclass('public.blog_posts')`,
  )) as Array<{ name: string; definition: string }>;
  const definitions = constraints.map(({ name, definition }) =>
    `${name} ${definition}`.toLowerCase(),
  );
  if (
    !definitions.some(
      (value) =>
        value.includes('uq_blog_posts_slug') && value.includes('unique (slug)'),
    )
  ) {
    throw new BlogMigrationGateError(
      'Blog schema verification failed: unique (slug) constraint is missing.',
    );
  }

  const indexes = (await queryRunner.query(
    `SELECT indexname
       FROM pg_indexes
      WHERE schemaname = 'public' AND tablename = 'blog_posts'`,
  )) as Array<{ indexname: string }>;
  const indexNames = new Set(indexes.map(({ indexname }) => indexname));
  if (
    !indexNames.has('IDX_blog_posts_status_published') ||
    !indexNames.has('IDX_blog_posts_category')
  ) {
    throw new BlogMigrationGateError(
      'Blog schema verification failed: required blog_posts indexes are missing.',
    );
  }
}

export async function applyOnlyBlogMigration(
  executor: MigrationExecutorLike,
  queryRunner: TransactionalQueryRunner,
): Promise<'applied' | 'already_applied'> {
  const beforePending = await executor.getPendingMigrations();
  requireOnlyBlogPending(beforePending.map(({ name }) => name));
  if (beforePending.length > 1) {
    throw new BlogMigrationGateError(
      'Refusing schema change: more than one migration is pending.',
    );
  }
  const beforeExecuted = await executor.getExecutedMigrations();
  const targetWasExecuted = beforeExecuted.some(
    ({ name }) => name === BLOG_MIGRATION_NAME,
  );

  let result: 'applied' | 'already_applied' = 'already_applied';
  if (beforePending.length) {
    await queryRunner.startTransaction();
    try {
      const transactionPending = await executor.getPendingMigrations();
      requireOnlyBlogPending(transactionPending.map(({ name }) => name));
      if (
        transactionPending.length !== 1 ||
        transactionPending[0].name !== BLOG_MIGRATION_NAME
      ) {
        throw new BlogMigrationGateError(
          'Refusing schema change: Blog migration is no longer the only pending migration.',
        );
      }

      const executed = await executor.executeMigration(transactionPending[0]);
      if (executed.name !== BLOG_MIGRATION_NAME) {
        throw new BlogMigrationGateError(
          'Migration runner did not execute the expected Blog migration.',
        );
      }

      const afterPending = await executor.getPendingMigrations();
      if (afterPending.length) {
        throw new BlogMigrationGateError(
          'Blog migration verification failed: a migration remains pending.',
        );
      }
      const afterExecuted = await executor.getExecutedMigrations();
      if (!afterExecuted.some(({ name }) => name === BLOG_MIGRATION_NAME)) {
        throw new BlogMigrationGateError(
          'Blog migration verification failed: migration is not recorded.',
        );
      }

      await verifyBlogSchema(queryRunner);
      await queryRunner.commitTransaction();
      result = 'applied';
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    }
  } else {
    if (!targetWasExecuted) {
      throw new BlogMigrationGateError(
        'Blog migration verification failed: expected migration is not recorded.',
      );
    }
    await verifyBlogSchema(queryRunner);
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
      [1793059200, 59200],
    )) as Array<{ acquired: boolean }>;
    locked = lockResult[0]?.acquired === true;
    if (!locked) {
      throw new BlogMigrationGateError(
        'Refusing schema change: another Blog migration runner holds the lock.',
      );
    }
    const executor = new MigrationExecutor(migrationDataSource, queryRunner);
    const result = await applyOnlyBlogMigration(executor, queryRunner);
    console.log(`Backup-gated Blog migration ${result}; schema verified.`);
  } finally {
    if (locked) {
      await queryRunner.query(
        'SELECT pg_advisory_unlock($1, $2)',
        [1793059200, 59200],
      );
    }
    await queryRunner.release();
    await migrationDataSource.destroy();
  }
}

if (require.main === module) {
  main().catch((error: unknown) => {
    const diagnostic = safeBlogMigrationDiagnostic(error);
    console.error(JSON.stringify(diagnostic));
    process.exitCode = 1;
  });
}
