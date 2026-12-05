import {
  applyOnlyTuviAnnualMigration,
  safeTuviAnnualMigrationDiagnostic,
  TUVI_ANNUAL_MIGRATION_NAME,
  verifyTuviAnnualSchema,
} from '../../scripts/deploy-tuvi-annual-migration';

const annualMigration = {
  name: TUVI_ANNUAL_MIGRATION_NAME,
  timestamp: 1792972800000,
  instance: { up: jest.fn() },
};

function createSchemaRunner(
  overrides: {
    columns?: unknown[];
    userColumns?: unknown[];
    constraints?: unknown[];
    indexes?: unknown[];
  } = {},
) {
  const query = jest.fn<Promise<unknown[]>, [string, unknown[]?]>(
    (sql: string) => {
      if (sql.includes("table_name = 'tuvi_annual_forecasts'")) {
        return Promise.resolve(
          overrides.columns ?? [
            { column_name: 'id', udt_name: 'uuid' },
            { column_name: 'user_id', udt_name: 'uuid' },
            { column_name: 'chart_key', udt_name: 'varchar' },
            { column_name: 'target_year', udt_name: 'int4' },
            { column_name: 'formula_version', udt_name: 'varchar' },
            { column_name: 'birth_profile', udt_name: 'jsonb' },
            { column_name: 'deterministic_result', udt_name: 'jsonb' },
            { column_name: 'ai_result', udt_name: 'jsonb' },
            { column_name: 'ai_model', udt_name: 'varchar' },
            { column_name: 'ai_generated_at', udt_name: 'timestamp' },
            { column_name: 'created_at', udt_name: 'timestamp' },
            { column_name: 'updated_at', udt_name: 'timestamp' },
          ],
        );
      }
      if (sql.includes("table_name = 'users'")) {
        return Promise.resolve(
          overrides.userColumns ?? [
            { column_name: 'tuvi_default_profile', udt_name: 'jsonb' },
          ],
        );
      }
      if (sql.includes('FROM pg_constraint')) {
        return Promise.resolve(
          overrides.constraints ?? [
            {
              name: 'UQ_tuvi_annual_user_chart_year',
              definition: 'UNIQUE (user_id, chart_key, target_year)',
            },
            {
              name: 'tuvi_annual_forecasts_user_id_fkey',
              definition:
                'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE',
            },
          ],
        );
      }
      if (sql.includes('FROM pg_indexes')) {
        return Promise.resolve(
          overrides.indexes ?? [{ indexname: 'IDX_tuvi_annual_user_year' }],
        );
      }
      return Promise.resolve([]);
    },
  );

  return {
    query,
    startTransaction: jest.fn().mockResolvedValue(undefined),
    commitTransaction: jest.fn().mockResolvedValue(undefined),
    rollbackTransaction: jest.fn().mockResolvedValue(undefined),
  };
}

describe('TuVi Annual migration runner', () => {
  it('refuses unexpected pending migrations before starting a transaction', async () => {
    const executor = {
      getPendingMigrations: jest
        .fn()
        .mockResolvedValue([annualMigration, { name: 'OtherMigration' }]),
      getExecutedMigrations: jest.fn(),
      executeMigration: jest.fn(),
    };
    const runner = createSchemaRunner();

    await expect(
      applyOnlyTuviAnnualMigration(executor as never, runner as never),
    ).rejects.toThrow('1 unexpected pending migration');
    expect(runner.startTransaction).not.toHaveBeenCalled();
    expect(executor.executeMigration).not.toHaveBeenCalled();
  });

  it('executes only the TuVi Annual migration transactionally and verifies schema', async () => {
    const executor = {
      getPendingMigrations: jest
        .fn()
        .mockResolvedValueOnce([annualMigration])
        .mockResolvedValueOnce([annualMigration])
        .mockResolvedValueOnce([]),
      getExecutedMigrations: jest
        .fn()
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce([annualMigration]),
      executeMigration: jest.fn().mockResolvedValue(annualMigration),
    };
    const runner = createSchemaRunner();

    await expect(
      applyOnlyTuviAnnualMigration(executor as never, runner as never),
    ).resolves.toBe('applied');
    expect(executor.executeMigration).toHaveBeenCalledWith(annualMigration);
    expect(runner.startTransaction).toHaveBeenCalledTimes(1);
    expect(runner.commitTransaction).toHaveBeenCalledTimes(1);
    expect(runner.rollbackTransaction).not.toHaveBeenCalled();
  });

  it('verifies already-applied migration without opening a transaction', async () => {
    const executor = {
      getPendingMigrations: jest.fn().mockResolvedValue([]),
      getExecutedMigrations: jest.fn().mockResolvedValue([annualMigration]),
      executeMigration: jest.fn(),
    };
    const runner = createSchemaRunner();

    await expect(
      applyOnlyTuviAnnualMigration(executor as never, runner as never),
    ).resolves.toBe('already_applied');
    expect(runner.startTransaction).not.toHaveBeenCalled();
  });

  it('rejects incomplete users.tuvi_default_profile column', async () => {
    const runner = createSchemaRunner({ userColumns: [] });
    await expect(verifyTuviAnnualSchema(runner as never)).rejects.toThrow(
      'tuvi_default_profile is missing',
    );
  });

  it('suppresses connection secrets in diagnostics', () => {
    const diagnostic = safeTuviAnnualMigrationDiagnostic(
      Object.assign(
        new Error('postgres://secret-user:secret-pass@db.internal/vinfi_sso'),
        { code: 'ECONNREFUSED' },
      ),
    );
    expect(diagnostic).toEqual({
      name: 'DatabaseConnectionError',
      code: 'ECONNREFUSED',
      category: 'database_connection',
      message: 'Database connection failed; details suppressed.',
    });
  });
});
