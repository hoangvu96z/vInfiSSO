import test from 'node:test';
import assert from 'node:assert/strict';
import {
  estimateReadMinutes,
  parseMarkdownPreview,
  serializeSectionsToMarkdown,
  slugifyTitle,
} from './blogEditor.js';

test('slugifyTitle strips Vietnamese tones and punctuation cleanly', () => {
  assert.equal(slugifyTitle('Đọc Quẻ Kinh Dịch: Hào Động & Quẻ Biến!'), 'doc-que-kinh-dich-hao-dong-que-bien');
});

test('parseMarkdownPreview and serializeSectionsToMarkdown round-trip structured articles', () => {
  const md = `## 1. Mở đầu\n\nGiới thiệu nguyên lý.\n\n- Điểm A\n- Điểm B\n\n> Ghi chú thực hành`;
  const sections = parseMarkdownPreview(md);
  assert.deepEqual(sections, [
    {
      heading: '1. Mở đầu',
      paragraphs: ['Giới thiệu nguyên lý.'],
      bullets: ['Điểm A', 'Điểm B'],
      callout: 'Ghi chú thực hành',
    },
  ]);

  const roundTrip = serializeSectionsToMarkdown(sections);
  assert.deepEqual(parseMarkdownPreview(roundTrip), sections);
});

test('estimateReadMinutes clamps safely between 1 and 60', () => {
  assert.equal(estimateReadMinutes(''), 3);
  assert.equal(estimateReadMinutes('word '.repeat(500)), 3);
});
