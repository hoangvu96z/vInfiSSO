import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { THROTTLER_LIMIT } from '@nestjs/throttler/dist/throttler.constants';
import { Repository } from 'typeorm';
import { REQUIRED_ROLES } from '../auth/roles.metadata';
import { AuditLog } from '../users/audit-log.entity';
import { User } from '../users/user.entity';
import {
  estimateReadMinutes,
  parseMarkdownToSections,
  sanitizeCoverImageUrl,
  slugifyVietnamese,
} from './blog-content.util';
import { BlogController } from './blog.controller';
import { BlogPost } from './blog-post.entity';
import { BlogService } from './blog.service';

describe('Blog Content Utilities, BlogService & BlogController', () => {
  let blogRepo: {
    findOne: jest.Mock;
    count: jest.Mock;
    create: jest.Mock;
    save: jest.Mock;
    delete: jest.Mock;
    createQueryBuilder: jest.Mock;
  };
  let auditLogRepo: {
    save: jest.Mock;
  };
  let service: BlogService;
  let controller: BlogController;
  const adminUser = Object.assign(new User(), { id: 'admin-1', role: 'admin' });

  beforeEach(() => {
    blogRepo = {
      findOne: jest.fn(),
      count: jest.fn().mockResolvedValue(0),
      create: jest.fn((data: Partial<BlogPost>) => ({
        id: 'post-uuid-1',
        createdAt: new Date('2026-12-07T03:00:00Z'),
        updatedAt: new Date('2026-12-07T03:00:00Z'),
        ...data,
      })),
      save: jest.fn((row: BlogPost) => Promise.resolve({ ...row })),
      delete: jest.fn().mockResolvedValue({ affected: 1 }),
      createQueryBuilder: jest.fn(),
    };
    auditLogRepo = {
      save: jest.fn().mockResolvedValue({}),
    };
    service = new BlogService(
      blogRepo as unknown as Repository<BlogPost>,
      auditLogRepo as unknown as Repository<AuditLog>,
    );
    controller = new BlogController(service);
  });

  it('slugifies Vietnamese titles, converts markdown to sections, and rejects unsafe image URLs', () => {
    expect(slugifyVietnamese('Đẩu Số Cơ Bản: Tứ Hóa & Cung Mệnh')).toBe(
      'dau-so-co-ban-tu-hoa-cung-menh',
    );

    const sections = parseMarkdownToSections(`
## 1. Giới thiệu Tứ Hóa

Hóa Lộc đại diện cho cơ hội mở ra.

- Hóa Quyền chủ thực thi.
- Hóa Khoa chủ minh triết.

> Mẹo nhỏ: Mở TuViNow để xem Tam Phương.
`);
    expect(sections).toEqual([
      {
        heading: '1. Giới thiệu Tứ Hóa',
        paragraphs: ['Hóa Lộc đại diện cho cơ hội mở ra.'],
        bullets: ['Hóa Quyền chủ thực thi.', 'Hóa Khoa chủ minh triết.'],
        callout: 'Mẹo nhỏ: Mở TuViNow để xem Tam Phương.',
      },
    ]);

    expect(estimateReadMinutes('từ '.repeat(450))).toBe(3);

    expect(sanitizeCoverImageUrl('https://cdn.vunph.id.vn/cover.jpg')).toBe(
      'https://cdn.vunph.id.vn/cover.jpg',
    );
    expect(sanitizeCoverImageUrl('/projects/home/cover.png')).toBe(
      '/projects/home/cover.png',
    );
    expect(() => sanitizeCoverImageUrl('javascript:alert(1)')).toThrow(
      BadRequestException,
    );
    expect(() => sanitizeCoverImageUrl('data:text/html,<svg/>')).toThrow(
      BadRequestException,
    );
  });

  it('adminCreatePost auto-generates unique slug, parses markdown sections, sets publishedAt, and logs audit', async () => {
    blogRepo.findOne
      .mockResolvedValueOnce({ id: 'existing', slug: 'nhap-mon-tu-vi' })
      .mockResolvedValueOnce(null);

    const res = await service.adminCreatePost(
      {
        title: 'Nhập Môn Tử Vi',
        subtitle: 'Bài mở đầu',
        category: 'tu-vi',
        level: 'Cơ bản',
        excerpt: 'Tổng quan 12 cung cơ bản.',
        keyTakeaways: ['Ý chính 1', 'Ý chính 2'],
        contentMarkdown: '## Phần 1\n\nNội dung chi tiết.',
        status: 'published',
        featured: true,
      },
      'admin-1',
    );

    expect(res.post.slug).toBe('nhap-mon-tu-vi-2');
    expect(res.post.categoryLabel).toBe('Tử Vi Đẩu Số');
    expect(res.post.sections).toEqual([
      { heading: 'Phần 1', paragraphs: ['Nội dung chi tiết.'] },
    ]);
    expect(res.post.publishedAt).toBeInstanceOf(Date);
    expect(auditLogRepo.save).toHaveBeenCalledWith(
      expect.objectContaining({
        userId: 'admin-1',
        action: 'blog_post_create',
        app: 'home',
      }),
    );
  });

  it('adminCreatePost rejects duplicate explicit slug with ConflictException', async () => {
    blogRepo.findOne.mockResolvedValueOnce({ id: 'p-1', slug: 'taken-slug' });
    await expect(
      service.adminCreatePost(
        {
          title: 'Taken',
          slug: 'taken-slug',
          category: 'tarot',
          excerpt: 'Excerpt',
          contentMarkdown: '## Section\n\nText',
        },
        'admin-1',
      ),
    ).rejects.toBeInstanceOf(ConflictException);
  });

  it('public getPublishedPostBySlug hides drafts and adminUpdatePost / adminDeletePost update cleanly', async () => {
    blogRepo.findOne.mockResolvedValueOnce(null);
    await expect(
      controller.getPublicBySlug('draft-post'),
    ).rejects.toBeInstanceOf(NotFoundException);

    blogRepo.findOne.mockResolvedValueOnce({
      id: 'p-2',
      slug: 'old-slug',
      title: 'Old',
      subtitle: '',
      category: 'kinh-dich',
      categoryLabel: 'Kinh Dịch · Lục Hào',
      level: 'Cơ bản',
      readMinutes: 4,
      accentIcon: '☯️',
      coverImageUrl: null,
      relatedAppId: 'iching',
      excerpt: 'Old excerpt',
      keyTakeaways: [],
      sections: [{ heading: 'A', paragraphs: ['B'] }],
      contentMarkdown: '## A\n\nB',
      status: 'draft',
      featured: false,
      publishedAt: null,
    });

    const updated = await controller.updatePost(
      'p-2',
      { status: 'published', contentMarkdown: '## B\n\nCập nhật mới' },
      adminUser,
    );
    expect(updated.post.status).toBe('published');
    expect(updated.post.publishedAt).toBeInstanceOf(Date);
    expect(updated.post.sections[0].heading).toBe('B');

    blogRepo.findOne.mockResolvedValueOnce({ id: 'p-2', slug: 'old-slug' });
    const del = await controller.deletePost('p-2', adminUser);
    expect(del).toEqual({ success: true });
    expect(blogRepo.delete).toHaveBeenCalledWith('p-2');
  });

  it('enforces Throttler on public routes and @AdminOnly roles metadata on admin endpoints', () => {
    const publicListTarget = Object.getOwnPropertyDescriptor(
      BlogController.prototype,
      'listPublic',
    )?.value as object;
    const createPostTarget = Object.getOwnPropertyDescriptor(
      BlogController.prototype,
      'createPost',
    )?.value as object;

    expect(
      Reflect.getMetadata(THROTTLER_LIMIT + 'default', publicListTarget),
    ).toBe(120);
    expect(Reflect.getMetadata(REQUIRED_ROLES, createPostTarget)).toEqual([
      'admin',
    ]);
  });
});
