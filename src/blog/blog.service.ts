import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from '../users/audit-log.entity';
import {
  BLOG_CATEGORY_LABELS,
  BlogCategoryId,
  estimateReadMinutes,
  parseMarkdownToSections,
  sanitizeCoverImageUrl,
  slugifyVietnamese,
} from './blog-content.util';
import { BlogPost, BlogPostStatus, BlogSection } from './blog-post.entity';
import { CreateBlogPostDto, UpdateBlogPostDto } from './dto/blog-post.dto';

export interface PublicBlogPostView {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  categoryLabel: string;
  level: string;
  readMinutes: number;
  publishedAt: string;
  featured: boolean;
  accentIcon: string;
  coverImageUrl: string | null;
  relatedAppId: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: BlogSection[];
}

@Injectable()
export class BlogService {
  constructor(
    @InjectRepository(BlogPost)
    private readonly blogRepo: Repository<BlogPost>,
    @InjectRepository(AuditLog)
    private readonly auditLogRepo: Repository<AuditLog>,
  ) {}

  async listPublishedPosts(filters?: {
    category?: string;
    search?: string;
    limit?: number;
  }): Promise<{ posts: PublicBlogPostView[] }> {
    const qb = this.blogRepo
      .createQueryBuilder('post')
      .where('post.status = :status', { status: 'published' })
      .orderBy('post.featured', 'DESC')
      .addOrderBy('post.publishedAt', 'DESC')
      .addOrderBy('post.createdAt', 'DESC');

    if (
      filters?.category &&
      filters.category !== 'all' &&
      filters.category in BLOG_CATEGORY_LABELS
    ) {
      qb.andWhere('post.category = :category', { category: filters.category });
    }

    const search = filters?.search?.trim();
    if (search) {
      qb.andWhere(
        '(post.title ILIKE :q OR post.subtitle ILIKE :q OR post.excerpt ILIKE :q)',
        { q: `%${search}%` },
      );
    }

    const take = Math.max(1, Math.min(100, Number(filters?.limit) || 60));
    qb.take(take);

    const rows = await qb.getMany();
    return { posts: rows.map((row) => this.toPublicView(row)) };
  }

  async getPublishedPostBySlug(
    slug: string,
  ): Promise<{ post: PublicBlogPostView }> {
    const cleanSlug = String(slug || '')
      .trim()
      .toLowerCase();
    const row = await this.blogRepo.findOne({
      where: { slug: cleanSlug, status: 'published' },
    });
    if (!row) {
      throw new NotFoundException('Không tìm thấy bài viết blog');
    }
    return { post: this.toPublicView(row) };
  }

  async adminListPosts(params: {
    page?: number;
    limit?: number;
    search?: string;
    category?: string;
    status?: string;
  }) {
    const page = Math.max(1, Math.trunc(Number(params.page) || 1));
    const limit = Math.max(
      1,
      Math.min(100, Math.trunc(Number(params.limit) || 20)),
    );

    const qb = this.blogRepo
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.author', 'author')
      .orderBy('post.updatedAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (params.category && params.category !== 'all') {
      qb.andWhere('post.category = :category', { category: params.category });
    }
    if (params.status === 'draft' || params.status === 'published') {
      qb.andWhere('post.status = :status', { status: params.status });
    }
    if (params.search?.trim()) {
      const q = `%${params.search.trim()}%`;
      qb.andWhere(
        '(post.title ILIKE :q OR post.slug ILIKE :q OR post.excerpt ILIKE :q)',
        { q },
      );
    }

    const [rows, total] = await qb.getManyAndCount();
    const [allCount, publishedCount, draftCount, featuredCount] =
      await Promise.all([
        this.blogRepo.count(),
        this.blogRepo.count({ where: { status: 'published' } }),
        this.blogRepo.count({ where: { status: 'draft' } }),
        this.blogRepo.count({ where: { featured: true } }),
      ]);

    return {
      posts: rows.map((row) => ({
        ...row,
        authorName:
          row.author?.displayName ||
          row.author?.username ||
          row.author?.email ||
          'Admin',
        author: undefined,
      })),
      total,
      page,
      limit,
      stats: {
        total: allCount,
        published: publishedCount,
        draft: draftCount,
        featured: featuredCount,
      },
    };
  }

  async adminGetPost(id: string): Promise<{ post: BlogPost }> {
    const post = await this.blogRepo.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException('Không tìm thấy bài viết');
    }
    return { post };
  }

  async adminCreatePost(
    dto: CreateBlogPostDto,
    actorId: string,
  ): Promise<{ post: BlogPost }> {
    const cleanTitle = dto.title.trim();
    const resolvedSlug = await this.resolveSlugForCreate(cleanTitle, dto.slug);
    const categoryLabel =
      BLOG_CATEGORY_LABELS[dto.category as BlogCategoryId] || dto.category;
    const contentMarkdown = dto.contentMarkdown?.trim() || null;
    const sections = this.resolveSections(dto.sections, contentMarkdown);
    if (sections.length === 0) {
      throw new BadRequestException(
        'Bài viết cần có ít nhất 1 đoạn nội dung hoặc 1 mục sections',
      );
    }

    const status: BlogPostStatus = dto.status || 'draft';
    const coverImageUrl = sanitizeCoverImageUrl(dto.coverImageUrl);
    const keyTakeaways = this.normalizeTakeaways(dto.keyTakeaways);
    const readMinutes =
      dto.readMinutes ??
      estimateReadMinutes(
        [dto.excerpt, contentMarkdown || '', ...keyTakeaways].join(' '),
      );

    const created = this.blogRepo.create({
      slug: resolvedSlug,
      title: cleanTitle,
      subtitle: (dto.subtitle || '').trim(),
      category: dto.category,
      categoryLabel,
      level: dto.level || 'Cơ bản',
      readMinutes,
      accentIcon: (dto.accentIcon || '📜').trim() || '📜',
      coverImageUrl,
      relatedAppId: dto.relatedAppId || 'tuvi',
      excerpt: dto.excerpt.trim(),
      keyTakeaways,
      sections,
      contentMarkdown,
      status,
      featured: Boolean(dto.featured),
      authorId: actorId,
      publishedAt: status === 'published' ? new Date() : null,
    });

    const saved = await this.blogRepo.save(created);
    await this.auditLogRepo.save({
      userId: actorId,
      action: 'blog_post_create',
      app: 'home',
      metadata: { postId: saved.id, slug: saved.slug, status: saved.status },
    });
    return { post: saved };
  }

  async adminUpdatePost(
    id: string,
    dto: UpdateBlogPostDto,
    actorId: string,
  ): Promise<{ post: BlogPost }> {
    const existing = await this.blogRepo.findOne({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Không tìm thấy bài viết');
    }

    if (dto.slug !== undefined) {
      const cleanSlug = dto.slug.trim().toLowerCase();
      if (cleanSlug !== existing.slug) {
        const collision = await this.blogRepo.findOne({
          where: { slug: cleanSlug },
        });
        if (collision && collision.id !== id) {
          throw new ConflictException('Slug bài viết đã tồn tại');
        }
        existing.slug = cleanSlug;
      }
    }

    if (dto.title !== undefined) existing.title = dto.title.trim();
    if (dto.subtitle !== undefined) existing.subtitle = dto.subtitle.trim();
    if (dto.category !== undefined) {
      existing.category = dto.category;
      existing.categoryLabel =
        BLOG_CATEGORY_LABELS[dto.category as BlogCategoryId] || dto.category;
    }
    if (dto.level !== undefined) existing.level = dto.level;
    if (dto.accentIcon !== undefined) {
      existing.accentIcon = dto.accentIcon.trim() || '📜';
    }
    if (dto.coverImageUrl !== undefined) {
      existing.coverImageUrl = sanitizeCoverImageUrl(dto.coverImageUrl);
    }
    if (dto.relatedAppId !== undefined) {
      existing.relatedAppId = dto.relatedAppId;
    }
    if (dto.excerpt !== undefined) existing.excerpt = dto.excerpt.trim();
    if (dto.keyTakeaways !== undefined) {
      existing.keyTakeaways = this.normalizeTakeaways(dto.keyTakeaways);
    }
    if (dto.contentMarkdown !== undefined) {
      existing.contentMarkdown = dto.contentMarkdown.trim() || null;
      if (dto.sections === undefined && existing.contentMarkdown) {
        existing.sections = parseMarkdownToSections(existing.contentMarkdown);
      }
    }
    if (dto.sections !== undefined) {
      existing.sections = this.resolveSections(
        dto.sections,
        existing.contentMarkdown,
      );
    }
    if (dto.readMinutes !== undefined) {
      existing.readMinutes = dto.readMinutes;
    } else if (dto.contentMarkdown !== undefined) {
      existing.readMinutes = estimateReadMinutes(
        [existing.excerpt, existing.contentMarkdown || ''].join(' '),
      );
    }
    if (dto.featured !== undefined) {
      existing.featured = dto.featured;
    }
    if (dto.status !== undefined) {
      existing.status = dto.status;
      if (dto.status === 'published' && !existing.publishedAt) {
        existing.publishedAt = new Date();
      }
    }

    const saved = await this.blogRepo.save(existing);
    await this.auditLogRepo.save({
      userId: actorId,
      action: 'blog_post_update',
      app: 'home',
      metadata: { postId: saved.id, slug: saved.slug, status: saved.status },
    });
    return { post: saved };
  }

  async adminDeletePost(
    id: string,
    actorId: string,
  ): Promise<{ success: true }> {
    const existing = await this.blogRepo.findOne({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Không tìm thấy bài viết');
    }
    await this.blogRepo.delete(id);
    await this.auditLogRepo.save({
      userId: actorId,
      action: 'blog_post_delete',
      app: 'home',
      metadata: { postId: id, slug: existing.slug },
    });
    return { success: true };
  }

  private async resolveSlugForCreate(
    title: string,
    explicitSlug?: string,
  ): Promise<string> {
    if (explicitSlug) {
      const clean = explicitSlug.trim().toLowerCase();
      const conflict = await this.blogRepo.findOne({ where: { slug: clean } });
      if (conflict) {
        throw new ConflictException('Slug bài viết đã tồn tại');
      }
      return clean;
    }

    const base = slugifyVietnamese(title);
    let candidate = base;
    let suffix = 2;
    while (await this.blogRepo.findOne({ where: { slug: candidate } })) {
      candidate = `${base.slice(0, 148)}-${suffix}`;
      suffix += 1;
    }
    return candidate;
  }

  private resolveSections(
    explicitSections?: BlogSection[],
    contentMarkdown?: string | null,
  ): BlogSection[] {
    if (Array.isArray(explicitSections) && explicitSections.length > 0) {
      return explicitSections.map((sec) => ({
        heading: String(sec.heading || '').trim(),
        paragraphs: (Array.isArray(sec.paragraphs) ? sec.paragraphs : [])
          .map((p) => String(p || '').trim())
          .filter(Boolean),
        ...(Array.isArray(sec.bullets) && sec.bullets.length > 0
          ? {
              bullets: sec.bullets
                .map((b) => String(b || '').trim())
                .filter(Boolean),
            }
          : {}),
        ...(sec.callout?.trim() ? { callout: sec.callout.trim() } : {}),
      }));
    }
    if (contentMarkdown) {
      return parseMarkdownToSections(contentMarkdown);
    }
    return [];
  }

  private normalizeTakeaways(items?: string[]): string[] {
    if (!Array.isArray(items)) return [];
    return items
      .map((item) => String(item || '').trim())
      .filter(Boolean)
      .slice(0, 12);
  }

  private toPublicView(post: BlogPost): PublicBlogPostView {
    const publishedDate = post.publishedAt ?? post.createdAt ?? new Date();
    return {
      id: post.id,
      slug: post.slug,
      title: post.title,
      subtitle: post.subtitle,
      category: post.category,
      categoryLabel: post.categoryLabel,
      level: post.level,
      readMinutes: post.readMinutes,
      publishedAt: publishedDate.toISOString().slice(0, 10),
      featured: post.featured,
      accentIcon: post.accentIcon,
      coverImageUrl: post.coverImageUrl,
      relatedAppId: post.relatedAppId,
      excerpt: post.excerpt,
      keyTakeaways: Array.isArray(post.keyTakeaways) ? post.keyTakeaways : [],
      sections: Array.isArray(post.sections) ? post.sections : [],
    };
  }
}
