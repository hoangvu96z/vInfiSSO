import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  Unique,
} from 'typeorm';
import { User } from '../users/user.entity';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: string;
}

export type BlogPostStatus = 'draft' | 'published';

@Entity('blog_posts')
@Unique(['slug'])
@Index(['status', 'publishedAt'])
@Index(['category'])
export class BlogPost {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 160 })
  slug: string;

  @Column({ type: 'varchar', length: 220 })
  title: string;

  @Column({ type: 'varchar', length: 360, default: '' })
  subtitle: string;

  @Column({ type: 'varchar', length: 40 })
  category: string;

  @Column({ name: 'category_label', type: 'varchar', length: 80 })
  categoryLabel: string;

  @Column({ type: 'varchar', length: 32, default: 'Cơ bản' })
  level: string;

  @Column({ name: 'read_minutes', type: 'int', default: 5 })
  readMinutes: number;

  @Column({ name: 'accent_icon', type: 'varchar', length: 16, default: '📜' })
  accentIcon: string;

  @Column({
    name: 'cover_image_url',
    type: 'varchar',
    length: 512,
    nullable: true,
  })
  coverImageUrl: string | null;

  @Column({
    name: 'related_app_id',
    type: 'varchar',
    length: 32,
    default: 'tuvi',
  })
  relatedAppId: string;

  @Column({ type: 'text' })
  excerpt: string;

  @Column({
    name: 'key_takeaways',
    type: 'jsonb',
    default: () => "'[]'::jsonb",
  })
  keyTakeaways: string[];

  @Column({ type: 'jsonb', default: () => "'[]'::jsonb" })
  sections: BlogSection[];

  @Column({ name: 'content_markdown', type: 'text', nullable: true })
  contentMarkdown: string | null;

  @Column({ type: 'varchar', length: 20, default: 'draft' })
  status: BlogPostStatus;

  @Column({ type: 'boolean', default: false })
  featured: boolean;

  @Column({ name: 'author_id', type: 'uuid', nullable: true })
  authorId: string | null;

  @ManyToOne(() => User, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'author_id' })
  author: User | null;

  @Column({ name: 'published_at', type: 'timestamp', nullable: true })
  publishedAt: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
