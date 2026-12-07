import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Button,
  Card,
  Col,
  Input,
  Row,
  Select,
  Space,
  Statistic,
  Switch,
  Tag,
  Typography,
  message,
} from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  ExportOutlined,
  PlusOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import ModernDataTable from '../ModernDataTable';
import ConfirmActionButton from './ConfirmActionButton';
import BlogPostEditorModal from './modals/BlogPostEditorModal';
import { authFetch, getResponseErrorMessage } from '../../utils/api';
import {
  BLOG_CATEGORIES,
  RELATED_APPS,
  getCategoryMeta,
} from '../../utils/blogEditor';
import { formatTimeWithZone } from '../../utils/dateUtils';
import { createLatestRequestGate } from '../../utils/requestGate';

const { Text } = Typography;
const BLOG_PAGE_SIZE = 20;

export default function BlogPostsView({ isDarkMode, timezone }) {
  const [posts, setPosts] = useState([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState({ total: 0, published: 0, draft: 0, featured: 0 });
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  const requestGateRef = useRef(null);
  if (!requestGateRef.current) requestGateRef.current = createLatestRequestGate();

  const loadPosts = useCallback(async () => {
    const gate = requestGateRef.current;
    const reqId = gate.begin();
    setLoading(true);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        limit: String(BLOG_PAGE_SIZE),
      });
      if (search.trim()) qs.set('search', search.trim());
      if (categoryFilter !== 'all') qs.set('category', categoryFilter);
      if (statusFilter !== 'all') qs.set('status', statusFilter);

      const res = await authFetch(`/blog/admin/posts?${qs.toString()}`);
      if (!gate.isCurrent(reqId) || !res) return;
      if (!res.ok) {
        message.error(await getResponseErrorMessage(res, 'Không thể tải danh sách bài blog'));
        return;
      }
      const data = await res.json();
      if (!gate.isCurrent(reqId)) return;
      setPosts(data.posts || []);
      setTotal(Number(data.total) || 0);
      if (data.stats) setStats(data.stats);
    } catch {
      if (gate.isCurrent(reqId)) {
        message.error('Không thể tải danh sách bài blog. Vui lòng thử lại.');
      }
    } finally {
      if (gate.isCurrent(reqId)) setLoading(false);
    }
  }, [page, search, categoryFilter, statusFilter]);

  useEffect(() => {
    loadPosts();
    return () => requestGateRef.current?.invalidate();
  }, [loadPosts]);

  const handleQuickPatch = useCallback(
    async (id, patchBody, okMsg) => {
      try {
        const res = await authFetch(`/blog/admin/posts/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patchBody),
        });
        if (!res) return;
        if (!res.ok) {
          message.error(await getResponseErrorMessage(res, 'Không thể cập nhật bài viết'));
          return;
        }
        message.success(okMsg);
        loadPosts();
      } catch {
        message.error('Không thể cập nhật bài viết. Vui lòng thử lại.');
      }
    },
    [loadPosts],
  );

  const handleDelete = useCallback(
    async (id) => {
      try {
        const res = await authFetch(`/blog/admin/posts/${id}`, { method: 'DELETE' });
        if (!res) return;
        if (!res.ok) {
          message.error(await getResponseErrorMessage(res, 'Không thể xóa bài viết'));
          return;
        }
        message.success('🗑️ Đã xóa bài viết!');
        loadPosts();
      } catch {
        message.error('Không thể xóa bài viết. Vui lòng thử lại.');
      }
    },
    [loadPosts],
  );

  const appLabels = useMemo(
    () => Object.fromEntries(RELATED_APPS.map((a) => [a.value, a.label])),
    [],
  );

  const columns = useMemo(
    () => [
      {
        name: 'Bài viết',
        grow: 2.2,
        cell: (row) => (
          <div style={{ padding: '8px 0' }}>
            <div style={{ fontWeight: 700 }}>
              <span style={{ marginRight: 6 }}>{row.accentIcon}</span>
              {row.title}
            </div>
            <Text type="secondary" style={{ fontSize: '0.78rem' }}>
              /home/#blog/{row.slug} · {row.readMinutes} phút đọc
            </Text>
          </div>
        ),
      },
      {
        name: 'Chuyên mục',
        width: '175px',
        cell: (row) => {
          const meta = getCategoryMeta(row.category);
          return <Tag color={meta.color}>{meta.label}</Tag>;
        },
      },
      {
        name: 'App',
        width: '130px',
        cell: (row) => <Text>{appLabels[row.relatedAppId] || row.relatedAppId}</Text>,
      },
      {
        name: 'Tiêu điểm',
        width: '105px',
        cell: (row) => (
          <Switch
            size="small"
            checked={Boolean(row.featured)}
            onChange={(checked) =>
              handleQuickPatch(
                row.id,
                { featured: checked },
                checked ? '⭐ Đã ghim bài tiêu điểm' : 'Đã bỏ ghim bài tiêu điểm',
              )
            }
          />
        ),
      },
      {
        name: 'Trạng thái',
        width: '145px',
        cell: (row) => (
          <Switch
            checked={row.status === 'published'}
            checkedChildren="Xuất bản"
            unCheckedChildren="Nháp"
            onChange={(checked) =>
              handleQuickPatch(
                row.id,
                { status: checked ? 'published' : 'draft' },
                checked ? '✅ Đã xuất bản bài viết' : '📝 Đã chuyển về bản nháp',
              )
            }
          />
        ),
      },
      {
        name: 'Cập nhật',
        width: '165px',
        cell: (row) => (
          <Text type="secondary" style={{ fontSize: '0.82rem' }}>
            {formatTimeWithZone(row.updatedAt || row.publishedAt, timezone, 'standard')}
          </Text>
        ),
      },
      {
        name: 'Thao tác',
        width: '215px',
        cell: (row) => (
          <Space size="small">
            {row.status === 'published' && (
              <Button
                size="small"
                icon={<ExportOutlined />}
                href={`https://vunph.id.vn/home/#blog/${encodeURIComponent(row.slug)}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Mở trên HuyenHocApp Home"
              />
            )}
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => {
                setEditingPost(row);
                setModalOpen(true);
              }}
            >
              Sửa
            </Button>
            <ConfirmActionButton
              title="Xóa bài viết blog?"
              description={`Bạn chắc chắn muốn xóa bài "${row.title}"?`}
              confirmText="Xóa"
              onConfirm={() => handleDelete(row.id)}
              buttonProps={{ size: 'small', danger: true, icon: <DeleteOutlined /> }}
            >
              Xóa
            </ConfirmActionButton>
          </Space>
        ),
      },
    ],
    [appLabels, handleQuickPatch, handleDelete, timezone],
  );

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={12} md={6}>
          <Card size="small">
            <Statistic title="Tổng bài viết" value={stats.total} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small">
            <Statistic title="Đã xuất bản" value={stats.published} valueStyle={{ color: '#22c55e' }} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small">
            <Statistic title="Bản nháp" value={stats.draft} valueStyle={{ color: '#f59e0b' }} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small">
            <Statistic title="Bài tiêu điểm" value={stats.featured} valueStyle={{ color: '#a855f7' }} />
          </Card>
        </Col>
      </Row>

      <Card
        title="✍️ Danh Sách Bài Viết Blog (HuyenHocApp)"
        extra={
          <Space wrap>
            <Button
              icon={<ReloadOutlined />}
              onClick={loadPosts}
              loading={loading}
            >
              Làm mới
            </Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setEditingPost(null);
                setModalOpen(true);
              }}
            >
              Viết Bài Mới
            </Button>
          </Space>
        }
      >
        <Space wrap style={{ marginBottom: 16 }}>
          <Input.Search
            allowClear
            placeholder="Tìm theo tiêu đề, slug, tóm tắt..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            style={{ width: 280 }}
          />
          <Select
            value={categoryFilter}
            onChange={(val) => {
              setPage(1);
              setCategoryFilter(val);
            }}
            style={{ width: 200 }}
            options={[
              { value: 'all', label: 'Tất cả chuyên mục' },
              ...BLOG_CATEGORIES,
            ]}
          />
          <Select
            value={statusFilter}
            onChange={(val) => {
              setPage(1);
              setStatusFilter(val);
            }}
            style={{ width: 160 }}
            options={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'published', label: 'Đã xuất bản' },
              { value: 'draft', label: 'Bản nháp' },
            ]}
          />
        </Space>

        <ModernDataTable
          columns={columns}
          data={posts}
          loading={loading}
          isDarkMode={isDarkMode}
          paginationServer
          paginationTotalRows={total}
          paginationPerPage={BLOG_PAGE_SIZE}
          paginationPage={page}
          onChangePage={(p) => setPage(p)}
          noDataText="Chưa có bài viết blog nào được tạo từ Admin."
        />
      </Card>

      <BlogPostEditorModal
        open={modalOpen}
        editingPost={editingPost}
        isDarkMode={isDarkMode}
        onClose={() => {
          setModalOpen(false);
          setEditingPost(null);
        }}
        onSaved={loadPosts}
      />
    </div>
  );
}
