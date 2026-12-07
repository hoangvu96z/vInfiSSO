import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Col,
  Divider,
  Form,
  Input,
  InputNumber,
  Modal,
  Row,
  Select,
  Space,
  Switch,
  Tabs,
  Tag,
  Typography,
  message,
} from 'antd';
import { EyeOutlined, EditOutlined, SaveOutlined, SendOutlined } from '@ant-design/icons';
import { authFetch, getResponseErrorMessage } from '../../../utils/api';
import {
  ACCENT_ICONS,
  BLOG_CATEGORIES,
  BLOG_LEVELS,
  RELATED_APPS,
  estimateReadMinutes,
  getCategoryMeta,
  parseMarkdownPreview,
  serializeSectionsToMarkdown,
  slugifyTitle,
} from '../../../utils/blogEditor';

const { TextArea } = Input;
const { Title, Text, Paragraph } = Typography;

export default function BlogPostEditorModal({
  open,
  editingPost,
  onClose,
  onSaved,
  isDarkMode,
}) {
  const [form] = Form.useForm();
  const [savingStatus, setSavingStatus] = useState(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [activeTab, setActiveTab] = useState('editor');

  const watchedTitle = Form.useWatch('title', form) || '';
  const watchedSubtitle = Form.useWatch('subtitle', form) || '';
  const watchedCategory = Form.useWatch('category', form) || 'tu-vi';
  const watchedLevel = Form.useWatch('level', form) || 'Cơ bản';
  const watchedIcon = Form.useWatch('accentIcon', form) || '📜';
  const watchedCover = Form.useWatch('coverImageUrl', form) || '';
  const watchedExcerpt = Form.useWatch('excerpt', form) || '';
  const watchedTakeaways = Form.useWatch('keyTakeawaysText', form) || '';
  const watchedMarkdown = Form.useWatch('contentMarkdown', form) || '';
  const watchedReadMin = Form.useWatch('readMinutes', form);

  useEffect(() => {
    if (!open) return;
    setActiveTab('editor');
    if (editingPost) {
      setSlugTouched(true);
      const md =
        editingPost.contentMarkdown ||
        serializeSectionsToMarkdown(editingPost.sections || []);
      form.setFieldsValue({
        title: editingPost.title || '',
        slug: editingPost.slug || '',
        subtitle: editingPost.subtitle || '',
        category: editingPost.category || 'tu-vi',
        level: editingPost.level || 'Cơ bản',
        relatedAppId: editingPost.relatedAppId || 'tuvi',
        accentIcon: editingPost.accentIcon || '📜',
        coverImageUrl: editingPost.coverImageUrl || '',
        readMinutes: editingPost.readMinutes || 5,
        excerpt: editingPost.excerpt || '',
        keyTakeawaysText: Array.isArray(editingPost.keyTakeaways)
          ? editingPost.keyTakeaways.join('\n')
          : '',
        contentMarkdown: md,
        featured: Boolean(editingPost.featured),
      });
    } else {
      setSlugTouched(false);
      form.resetFields();
      form.setFieldsValue({
        category: 'tu-vi',
        level: 'Cơ bản',
        relatedAppId: 'tuvi',
        accentIcon: '🔮',
        readMinutes: 5,
        featured: false,
        contentMarkdown:
          '## 1. Bối cảnh & Nguyên lý cốt lõi\n\nViết đoạn mở đầu giải thích khái niệm dễ hiểu...\n\n- Điểm lưu ý thứ nhất\n- Điểm lưu ý thứ hai\n\n> Gợi ý thực hành: Mở ứng dụng liên quan để trải nghiệm trực tiếp.',
      });
    }
  }, [open, editingPost, form]);

  useEffect(() => {
    if (!open || editingPost || slugTouched) return;
    if (watchedTitle) {
      form.setFieldValue('slug', slugifyTitle(watchedTitle));
    }
  }, [open, editingPost, slugTouched, watchedTitle, form]);

  const previewSections = useMemo(
    () => parseMarkdownPreview(watchedMarkdown),
    [watchedMarkdown],
  );

  const previewTakeaways = useMemo(
    () =>
      String(watchedTakeaways || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    [watchedTakeaways],
  );

  const insertSnippet = (snippet) => {
    const current = form.getFieldValue('contentMarkdown') || '';
    const next = current ? `${current.replace(/\s+$/, '')}\n\n${snippet}` : snippet;
    form.setFieldValue('contentMarkdown', next);
  };

  const handleSave = async (targetStatus) => {
    let values;
    try {
      values = await form.validateFields();
    } catch {
      setActiveTab('editor');
      return;
    }

    const parsedSections = parseMarkdownPreview(values.contentMarkdown);
    if (parsedSections.length === 0) {
      message.error('Vui lòng nhập nội dung bài viết (ít nhất 1 mục hoặc 1 đoạn).');
      setActiveTab('editor');
      return;
    }

    const keyTakeaways = String(values.keyTakeawaysText || '')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      title: values.title.trim(),
      slug: values.slug?.trim() || undefined,
      subtitle: (values.subtitle || '').trim(),
      category: values.category,
      level: values.level,
      relatedAppId: values.relatedAppId,
      accentIcon: (values.accentIcon || '📜').trim() || '📜',
      coverImageUrl: values.coverImageUrl?.trim() || undefined,
      readMinutes:
        Number(values.readMinutes) ||
        estimateReadMinutes(`${values.excerpt} ${values.contentMarkdown}`),
      excerpt: values.excerpt.trim(),
      keyTakeaways,
      contentMarkdown: values.contentMarkdown.trim(),
      sections: parsedSections,
      featured: Boolean(values.featured),
      status: targetStatus,
    };

    setSavingStatus(targetStatus);
    try {
      const endpoint = editingPost
        ? `/blog/admin/posts/${editingPost.id}`
        : '/blog/admin/posts';
      const res = await authFetch(endpoint, {
        method: editingPost ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res) return;
      if (!res.ok) {
        message.error(await getResponseErrorMessage(res, 'Không thể lưu bài viết'));
        return;
      }
      message.success(
        targetStatus === 'published'
          ? '✅ Đã lưu và xuất bản bài viết lên HuyenHocApp!'
          : '📝 Đã lưu bản nháp bài viết!',
      );
      onSaved?.();
      onClose?.();
    } catch {
      message.error('Lỗi kết nối khi lưu bài viết. Vui lòng thử lại.');
    } finally {
      setSavingStatus(null);
    }
  };

  const categoryMeta = getCategoryMeta(watchedCategory);
  const effectiveReadMin =
    watchedReadMin || estimateReadMinutes(`${watchedExcerpt} ${watchedMarkdown}`);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      width={1080}
      destroyOnClose
      maskClosable={false}
      title={
        <Space>
          <span>{watchedIcon}</span>
          <span>{editingPost ? 'Chỉnh Sửa Bài Blog Huyền Học' : 'Soạn Bài Blog Huyền Học Mới'}</span>
          {editingPost && (
            <Tag color={editingPost.status === 'published' ? 'green' : 'default'}>
              {editingPost.status === 'published' ? 'Đang xuất bản' : 'Bản nháp'}
            </Tag>
          )}
        </Space>
      }
      footer={
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <Text type="secondary" style={{ fontSize: '0.82rem', alignSelf: 'center' }}>
            Cú pháp hỗ trợ: <code>## Tiêu đề mục</code> · <code>- gạch đầu dòng</code> · <code>&gt; hộp gợi ý</code>
          </Text>
          <Space>
            <Button onClick={onClose} disabled={Boolean(savingStatus)}>
              Hủy
            </Button>
            <Button
              icon={<SaveOutlined />}
              loading={savingStatus === 'draft'}
              disabled={savingStatus === 'published'}
              onClick={() => handleSave('draft')}
            >
              Lưu Bản Nháp
            </Button>
            <Button
              type="primary"
              icon={<SendOutlined />}
              loading={savingStatus === 'published'}
              disabled={savingStatus === 'draft'}
              onClick={() => handleSave('published')}
              style={{ background: '#b8821a', borderColor: '#b8821a' }}
            >
              Lưu &amp; Xuất Bản
            </Button>
          </Space>
        </div>
      }
    >
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'editor',
            label: (
              <span>
                <EditOutlined /> Soạn Nội Dung
              </span>
            ),
            children: (
              <Form form={form} layout="vertical" size="middle">
                <Row gutter={16}>
                  <Col xs={24} md={15}>
                    <Form.Item
                      name="title"
                      label="Tiêu đề bài viết"
                      rules={[{ required: true, message: 'Vui lòng nhập tiêu đề' }]}
                    >
                      <Input placeholder="Ví dụ: Vòng Trường Sinh 12 Trạng Thái & Cách Đọc Trong Tử Vi" maxLength={220} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={9}>
                    <Form.Item
                      name="slug"
                      label="Đường dẫn Slug (URL)"
                      rules={[
                        {
                          pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                          message: 'Chỉ dùng chữ thường không dấu, số và dấu -',
                        },
                      ]}
                    >
                      <Input
                        placeholder="tu-dong-tao-tu-tieu-de"
                        onChange={() => setSlugTouched(true)}
                      />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item name="subtitle" label="Phụ đề ngắn (hiển thị dưới tiêu đề bài)">
                  <Input placeholder="Một câu tóm tắt góc nhìn của bài học..." maxLength={360} />
                </Form.Item>

                <Row gutter={16}>
                  <Col xs={24} sm={12} md={6}>
                    <Form.Item
                      name="category"
                      label="Chuyên mục"
                      rules={[{ required: true }]}
                    >
                      <Select options={BLOG_CATEGORIES} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <Form.Item name="level" label="Cấp độ">
                      <Select options={BLOG_LEVELS.map((l) => ({ value: l, label: l }))} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <Form.Item name="relatedAppId" label="App thực hành">
                      <Select options={RELATED_APPS} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <Form.Item name="readMinutes" label="Phút đọc">
                      <InputNumber min={1} max={60} style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                </Row>

                <Row gutter={16} align="middle">
                  <Col xs={24} md={8}>
                    <Form.Item label="Biểu tượng (Icon)" style={{ marginBottom: 12 }}>
                      <Space direction="vertical" size={6} style={{ width: '100%' }}>
                        <Form.Item name="accentIcon" noStyle>
                          <Input maxLength={16} style={{ width: 96 }} />
                        </Form.Item>
                        <Space wrap size={4}>
                          {ACCENT_ICONS.map((icon) => (
                            <Button
                              key={icon}
                              size="small"
                              onClick={() => form.setFieldValue('accentIcon', icon)}
                            >
                              {icon}
                            </Button>
                          ))}
                        </Space>
                      </Space>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={11}>
                    <Form.Item name="coverImageUrl" label="URL ảnh bìa (tùy chọn, https:// hoặc /...)">
                      <Input placeholder="https://..." />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={5}>
                    <Form.Item name="featured" label="Bài Tiêu Điểm" valuePropName="checked">
                      <Switch checkedChildren="Nổi bật" unCheckedChildren="Thường" />
                    </Form.Item>
                  </Col>
                </Row>

                <Form.Item
                  name="excerpt"
                  label="Tóm tắt ngắn (hiển thị trên thẻ Blog ở trang Home)"
                  rules={[{ required: true, message: 'Vui lòng nhập tóm tắt ngắn' }]}
                >
                  <TextArea rows={2} maxLength={1200} showCount placeholder="2–3 câu giới thiệu điểm thú vị nhất của bài viết..." />
                </Form.Item>

                <Form.Item
                  name="keyTakeawaysText"
                  label="Điểm cốt lõi cần nhớ (mỗi dòng 1 ý)"
                >
                  <TextArea
                    rows={3}
                    placeholder={'Ý chính 1: Tam Phương Tứ Chính quyết định lực sao.\nÝ chính 2: Luôn đối chiếu thêm Tứ Hóa theo năm hạn.'}
                  />
                </Form.Item>

                <div style={{ marginBottom: 8, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                  <Text strong>Nội dung chi tiết (Markdown theo mục)</Text>
                  <Space wrap size={6}>
                    <Button size="small" onClick={() => insertSnippet('## Mục mới\n\nNội dung đoạn văn...')}>
                      + Tiêu đề mục (##)
                    </Button>
                    <Button size="small" onClick={() => insertSnippet('- Ý liệt kê 1\n- Ý liệt kê 2')}>
                      + Danh sách (-)
                    </Button>
                    <Button size="small" onClick={() => insertSnippet('> Gợi ý thực hành: Mở TuViNow / IChingNow để đối chiếu ngay.')}>
                      + Hộp gợi ý (&gt;)
                    </Button>
                  </Space>
                </div>

                <Form.Item
                  name="contentMarkdown"
                  rules={[{ required: true, message: 'Vui lòng nhập nội dung chi tiết bài viết' }]}
                >
                  <TextArea rows={10} placeholder="Viết bài theo cấu trúc ## Tiêu đề mục..." />
                </Form.Item>
              </Form>
            ),
          },
          {
            key: 'preview',
            label: (
              <span>
                <EyeOutlined /> Xem Trước Trang Home
              </span>
            ),
            children: (
              <div
                style={{
                  padding: 24,
                  borderRadius: 12,
                  background: isDarkMode ? '#1d1510' : '#fffdf8',
                  color: isDarkMode ? '#f6efe4' : '#2b1b12',
                  border: `1px solid ${isDarkMode ? 'rgba(228,180,76,0.28)' : 'rgba(184,130,26,0.28)'}`,
                  maxHeight: '68vh',
                  overflowY: 'auto',
                }}
              >
                <Space wrap style={{ marginBottom: 12 }}>
                  <Tag color={categoryMeta.color}>{categoryMeta.label}</Tag>
                  <Tag>{watchedLevel}</Tag>
                  <Text type="secondary">{effectiveReadMin} phút đọc</Text>
                </Space>

                <Title
                  level={2}
                  style={{
                    marginTop: 0,
                    color: isDarkMode ? '#e4b44c' : '#b8821a',
                    fontFamily: "'Noto Serif', Georgia, serif",
                  }}
                >
                  {watchedIcon} {watchedTitle || '(Chưa nhập tiêu đề)'}
                </Title>

                {watchedSubtitle && (
                  <Paragraph style={{ fontSize: '1.05rem', opacity: 0.85 }}>{watchedSubtitle}</Paragraph>
                )}

                {watchedCover && (
                  <div style={{ marginBottom: 16 }}>
                    <img
                      src={watchedCover}
                      alt="Cover preview"
                      style={{ maxWidth: '100%', maxHeight: 260, borderRadius: 10, objectFit: 'cover' }}
                    />
                  </div>
                )}

                {previewTakeaways.length > 0 && (
                  <Alert
                    type="warning"
                    showIcon={false}
                    style={{ marginBottom: 18 }}
                    message={<strong>Điểm cốt lõi cần nhớ</strong>}
                    description={
                      <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                        {previewTakeaways.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    }
                  />
                )}

                <Divider />

                {previewSections.length === 0 ? (
                  <Text type="secondary">Chưa có nội dung đoạn văn để hiển thị.</Text>
                ) : (
                  previewSections.map((sec, sIdx) => (
                    <div key={sIdx} style={{ marginBottom: 20 }}>
                      <Title level={4} style={{ fontFamily: "'Noto Serif', Georgia, serif" }}>
                        {sec.heading}
                      </Title>
                      {(sec.paragraphs || []).map((p, pIdx) => (
                        <Paragraph key={pIdx}>{p}</Paragraph>
                      ))}
                      {Array.isArray(sec.bullets) && sec.bullets.length > 0 && (
                        <ul>
                          {sec.bullets.map((b, bIdx) => (
                            <li key={bIdx}>{b}</li>
                          ))}
                        </ul>
                      )}
                      {sec.callout && (
                        <div
                          style={{
                            padding: '10px 14px',
                            borderLeft: '4px solid #d49b2a',
                            background: isDarkMode ? 'rgba(228,180,76,0.1)' : 'rgba(184,130,26,0.08)',
                            borderRadius: '0 8px 8px 0',
                          }}
                        >
                          <strong>Gợi ý thực hành:</strong> {sec.callout}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            ),
          },
        ]}
      />
    </Modal>
  );
}
