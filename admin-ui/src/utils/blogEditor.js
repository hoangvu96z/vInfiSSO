export const BLOG_CATEGORIES = [
  { value: 'tu-vi', label: 'Tử Vi Đẩu Số', color: 'purple' },
  { value: 'kinh-dich', label: 'Kinh Dịch · Lục Hào', color: 'gold' },
  { value: 'tarot', label: 'Tarot & Trực Giác', color: 'magenta' },
  { value: 'ngu-hanh', label: 'Âm Dương · Ngũ Hành', color: 'cyan' },
  { value: 'thuc-hanh', label: 'Phương Pháp Thực Hành', color: 'green' },
];

export const BLOG_LEVELS = ['Cơ bản', 'Trung cấp', 'Chuyên sâu'];

export const RELATED_APPS = [
  { value: 'tuvi', label: '🔮 TuViNow' },
  { value: 'iching', label: '☯️ IChingNow' },
  { value: 'tarot', label: '🃏 TarotNow' },
  { value: 'spiritnow', label: '✨ SpiritNow' },
  { value: 'notenow', label: '📝 NoteNow' },
  { value: 'talkwithme', label: '💬 TalkWithMe' },
];

export const ACCENT_ICONS = ['🔮', '☯️', '🃏', '✨', '🧭', '📜', '🌙', '🔥', '🪙', '📝'];

export function getCategoryMeta(categoryId) {
  return (
    BLOG_CATEGORIES.find((c) => c.value === categoryId) || {
      value: categoryId,
      label: categoryId,
      color: 'default',
    }
  );
}

export function slugifyTitle(input = '') {
  return String(input || '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140)
    .replace(/-+$/g, '');
}

export function parseMarkdownPreview(markdown = '') {
  const normalized = String(markdown || '').replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  const sections = [];
  let current = { heading: 'Nội dung chi tiết', paragraphs: [] };
  let pBuf = [];
  let calloutBuf = [];

  const flushP = () => {
    if (pBuf.length > 0) {
      current.paragraphs.push(pBuf.join(' ').trim());
      pBuf = [];
    }
  };

  const flushCallout = () => {
    if (calloutBuf.length > 0) {
      current.callout = calloutBuf.join(' ').trim();
      calloutBuf = [];
    }
  };

  const commit = () => {
    flushP();
    flushCallout();
    if (
      current.heading !== 'Nội dung chi tiết' ||
      current.paragraphs.length > 0 ||
      (current.bullets && current.bullets.length > 0) ||
      current.callout
    ) {
      sections.push(current);
    }
  };

  for (const raw of normalized.split('\n')) {
    const line = raw.trim();
    if (!line) {
      flushP();
      flushCallout();
      continue;
    }
    const h = line.match(/^#{1,3}\s+(.+)$/);
    if (h) {
      commit();
      current = { heading: h[1].trim(), paragraphs: [] };
      continue;
    }
    const b = line.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
    if (b) {
      flushP();
      flushCallout();
      if (!current.bullets) current.bullets = [];
      current.bullets.push(b[1].trim());
      continue;
    }
    if (line.startsWith('>')) {
      flushP();
      const text = line.replace(/^>+\s*/, '').trim();
      if (text) calloutBuf.push(text);
      continue;
    }
    flushCallout();
    pBuf.push(line);
  }

  commit();
  return sections;
}

export function serializeSectionsToMarkdown(sections = []) {
  if (!Array.isArray(sections) || sections.length === 0) return '';
  return sections
    .map((sec) => {
      const blocks = [`## ${sec.heading || 'Mục'}`];
      for (const p of sec.paragraphs || []) {
        if (p) blocks.push(p);
      }
      if (Array.isArray(sec.bullets) && sec.bullets.length > 0) {
        blocks.push(sec.bullets.map((b) => `- ${b}`).join('\n'));
      }
      if (sec.callout) {
        blocks.push(`> ${sec.callout}`);
      }
      return blocks.join('\n\n');
    })
    .join('\n\n');
}

export function estimateReadMinutes(text = '') {
  const words = String(text || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return words <= 0 ? 3 : Math.max(1, Math.min(60, Math.ceil(words / 220)));
}
