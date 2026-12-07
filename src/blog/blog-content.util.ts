import { BadRequestException } from '@nestjs/common';
import type { BlogSection } from './blog-post.entity';

export const BLOG_CATEGORY_LABELS = {
  'tu-vi': 'Tử Vi Đẩu Số',
  'kinh-dich': 'Kinh Dịch · Lục Hào',
  tarot: 'Tarot & Trực Giác',
  'ngu-hanh': 'Âm Dương · Ngũ Hành',
  'thuc-hanh': 'Phương Pháp Thực Hành',
} as const;

export type BlogCategoryId = keyof typeof BLOG_CATEGORY_LABELS;

export const BLOG_CATEGORIES = Object.keys(
  BLOG_CATEGORY_LABELS,
) as BlogCategoryId[];

export const BLOG_LEVELS = ['Cơ bản', 'Trung cấp', 'Chuyên sâu'] as const;

export const RELATED_APP_IDS = [
  'tuvi',
  'iching',
  'tarot',
  'spiritnow',
  'notenow',
  'talkwithme',
] as const;

export function slugifyVietnamese(input: string): string {
  const normalized = String(input || '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140)
    .replace(/-+$/g, '');
  return normalized || 'bai-viet';
}

export function sanitizeCoverImageUrl(rawUrl?: string | null): string | null {
  if (rawUrl === undefined || rawUrl === null) return null;
  const trimmed = String(rawUrl).trim();
  if (!trimmed) return null;
  if (trimmed.length > 512) {
    throw new BadRequestException('coverImageUrl tối đa 512 ký tự');
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return trimmed;
    }
  } catch {
    // Handled by exception below.
  }
  throw new BadRequestException(
    'coverImageUrl chỉ chấp nhận đường dẫn http(s) hoặc path nội bộ hợp lệ',
  );
}

export function parseMarkdownToSections(markdown: string): BlogSection[] {
  const normalized = String(markdown || '')
    .replace(/\r\n/g, '\n')
    .trim();
  if (!normalized) return [];

  const sections: BlogSection[] = [];
  let current: BlogSection = { heading: 'Nội dung chi tiết', paragraphs: [] };
  let paragraphBuffer: string[] = [];
  let calloutBuffer: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      current.paragraphs.push(paragraphBuffer.join(' ').trim());
      paragraphBuffer = [];
    }
  };

  const flushCallout = () => {
    if (calloutBuffer.length > 0) {
      current.callout = calloutBuffer.join(' ').trim();
      calloutBuffer = [];
    }
  };

  const pushCurrentIfNonEmpty = () => {
    flushParagraph();
    flushCallout();
    if (
      current.paragraphs.length > 0 ||
      (current.bullets && current.bullets.length > 0) ||
      current.callout ||
      sections.length > 0
    ) {
      if (
        current.heading !== 'Nội dung chi tiết' ||
        current.paragraphs.length > 0 ||
        (current.bullets && current.bullets.length > 0) ||
        current.callout
      ) {
        sections.push(current);
      }
    }
  };

  for (const rawLine of normalized.split('\n')) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushCallout();
      continue;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.+)$/);
    if (headingMatch) {
      pushCurrentIfNonEmpty();
      current = {
        heading: headingMatch[1].trim().slice(0, 200),
        paragraphs: [],
      };
      continue;
    }

    const bulletMatch = line.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      flushCallout();
      if (!current.bullets) current.bullets = [];
      current.bullets.push(bulletMatch[1].trim());
      continue;
    }

    if (line.startsWith('>')) {
      flushParagraph();
      const text = line.replace(/^>+\s*/, '').trim();
      if (text) calloutBuffer.push(text);
      continue;
    }

    flushCallout();
    paragraphBuffer.push(line);
  }

  pushCurrentIfNonEmpty();
  return sections;
}

export function estimateReadMinutes(text: string): number {
  const words = String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  if (words <= 0) return 3;
  return Math.max(1, Math.min(60, Math.ceil(words / 220)));
}
