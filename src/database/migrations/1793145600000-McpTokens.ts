import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Create mcp_tokens table for Personal Access Tokens used by HuyenHocApp MCP clients.
 */
export class McpTokens1793145600000 implements MigrationInterface {
  name = 'McpTokens1793145600000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS mcp_tokens (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        name varchar(120) NOT NULL,
        token_prefix varchar(24) NOT NULL,
        token_hash varchar(64) NOT NULL,
        scopes text[] NOT NULL DEFAULT ARRAY['divination:cast','readings:read','readings:write','notes:read','notes:write','overview:read','journal:read','journal:write']::text[],
        expires_at timestamp NULL,
        last_used_at timestamp NULL,
        revoked_at timestamp NULL,
        created_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "UQ_mcp_tokens_token_hash" UNIQUE (token_hash)
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_mcp_tokens_user_created"
      ON mcp_tokens (user_id, created_at DESC)
    `);
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'vinfi_sso') THEN
          EXECUTE 'GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.mcp_tokens TO vinfi_sso';
        END IF;
      END
      $$
    `);
  }

  down(): Promise<void> {
    return Promise.reject(
      new Error(
        'This migration is forward-only to preserve MCP token audit records.',
      ),
    );
  }
}
