import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Add tuvi_annual_forecasts table for yearly 12-month forecast & AI caching,
 * plus nullable users.tuvi_default_profile for cross-device default birth profile sync.
 */
export class TuviAnnualForecasts1792972800000 implements MigrationInterface {
  name = 'TuviAnnualForecasts1792972800000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS tuvi_annual_forecasts (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        chart_key varchar(128) NOT NULL,
        target_year integer NOT NULL,
        formula_version varchar(32) NOT NULL DEFAULT 'annual-v1',
        birth_profile jsonb NOT NULL,
        deterministic_result jsonb NOT NULL,
        ai_result jsonb,
        ai_model varchar(100),
        ai_generated_at timestamp,
        created_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "UQ_tuvi_annual_user_chart_year" UNIQUE (user_id, chart_key, target_year)
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_tuvi_annual_user_year"
      ON tuvi_annual_forecasts (user_id, target_year)
    `);
    await queryRunner.query(`
      ALTER TABLE public.users
      ADD COLUMN IF NOT EXISTS tuvi_default_profile jsonb
    `);
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'vinfi_sso') THEN
          EXECUTE 'GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.tuvi_annual_forecasts TO vinfi_sso';
        END IF;
      END
      $$
    `);
  }

  down(): Promise<void> {
    return Promise.reject(
      new Error(
        'This migration is forward-only to preserve cached annual forecasts and AI interpretations; restore from a verified backup if rollback is required.',
      ),
    );
  }
}
