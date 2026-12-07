import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Create blog_posts table powering HuyenHocApp Blog CMS and public article feed.
 */
export class BlogPosts1793059200000 implements MigrationInterface {
  name = 'BlogPosts1793059200000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        slug varchar(160) NOT NULL,
        title varchar(220) NOT NULL,
        subtitle varchar(360) NOT NULL DEFAULT '',
        category varchar(40) NOT NULL,
        category_label varchar(80) NOT NULL,
        level varchar(32) NOT NULL DEFAULT 'Cơ bản',
        read_minutes integer NOT NULL DEFAULT 5,
        accent_icon varchar(16) NOT NULL DEFAULT '📜',
        cover_image_url varchar(512),
        related_app_id varchar(32) NOT NULL DEFAULT 'tuvi',
        excerpt text NOT NULL,
        key_takeaways jsonb NOT NULL DEFAULT '[]'::jsonb,
        sections jsonb NOT NULL DEFAULT '[]'::jsonb,
        content_markdown text,
        status varchar(20) NOT NULL DEFAULT 'draft',
        featured boolean NOT NULL DEFAULT false,
        author_id uuid REFERENCES users(id) ON DELETE SET NULL,
        published_at timestamp,
        created_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "UQ_blog_posts_slug" UNIQUE (slug)
      )
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_blog_posts_status_published"
      ON blog_posts (status, published_at DESC)
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_blog_posts_category"
      ON blog_posts (category)
    `);
    await queryRunner.query(`
      DO $$
      BEGIN
        IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'vinfi_sso') THEN
          EXECUTE 'GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.blog_posts TO vinfi_sso';
        END IF;
      END
      $$
    `);
  }

  down(): Promise<void> {
    return Promise.reject(
      new Error(
        'This migration is forward-only to preserve published blog posts and author history; restore from a verified backup if rollback is required.',
      ),
    );
  }
}
