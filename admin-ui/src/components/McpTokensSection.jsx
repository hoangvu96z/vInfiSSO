import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Checkbox,
  Divider,
  Form,
  Input,
  Select,
  Space,
  Tag,
  Typography,
} from 'antd';
import {
  ApiOutlined,
  CheckOutlined,
  CopyOutlined,
  DeleteOutlined,
  KeyOutlined,
  PlusOutlined,
} from '@ant-design/icons';

const { Text } = Typography;

const SCOPE_OPTIONS = [
  { label: 'Gieo quẻ & Lập lá số (Kinh Dịch, Tarot, Tử Vi)', value: 'divination:cast' },
  { label: 'Đọc lịch sử đã lưu', value: 'readings:read' },
  { label: 'Lưu kết quả gieo quẻ vào lịch sử', value: 'readings:write' },
  { label: 'Tìm & đọc NoteNow', value: 'notes:read' },
  { label: 'Tạo ghi chú NoteNow', value: 'notes:write' },
  { label: 'Đọc tổng quan SpiritNow', value: 'overview:read' },
  { label: 'Đọc Nhật ký chiêm nghiệm', value: 'journal:read' },
  { label: 'Ghi Nhật ký chiêm nghiệm', value: 'journal:write' },
];

const ALL_SCOPES = SCOPE_OPTIONS.map((item) => item.value);

function formatDateTime(iso) {
  if (!iso) return 'Chưa sử dụng';
  try {
    return new Date(iso).toLocaleString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

export default function McpTokensSection() {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [revokingId, setRevokingId] = useState(null);
  const [createdSecret, setCreatedSecret] = useState(null);
  const [copiedField, setCopiedField] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [form] = Form.useForm();

  const mcpEndpoint = useMemo(() => {
    if (typeof window === 'undefined') return 'https://sso.vunph.click/mcp';
    return `${window.location.origin}/mcp`;
  }, []);

  const loadTokens = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/mcp-tokens', { credentials: 'include' });
      const data = await res.json();
      if (res.ok && Array.isArray(data.tokens)) {
        setTokens(data.tokens);
      }
    } catch {
      setErrorMessage('Không thể tải danh sách MCP token.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTokens();
  }, [loadTokens]);

  const handleCopy = async (field, value) => {
    if (!value || !navigator?.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const handleCreate = async (values) => {
    setCreating(true);
    setErrorMessage('');
    try {
      const payload = {
        name: values.name,
        scopes: values.scopes,
        ...(values.expiresInDays ? { expiresInDays: Number(values.expiresInDays) } : {}),
      };
      const res = await fetch('/mcp-tokens', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setErrorMessage(data.message || 'Tạo MCP token thất bại');
        return;
      }
      setCreatedSecret(data.token);
      form.resetFields();
      await loadTokens();
    } catch {
      setErrorMessage('Lỗi kết nối server khi tạo MCP token');
    } finally {
      setCreating(false);
    }
  };

  const handleRevoke = async (id) => {
    setRevokingId(id);
    setErrorMessage('');
    try {
      const res = await fetch(`/mcp-tokens/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.message || 'Không thể thu hồi MCP token');
        return;
      }
      await loadTokens();
    } catch {
      setErrorMessage('Lỗi kết nối server khi thu hồi MCP token');
    } finally {
      setRevokingId(null);
    }
  };

  const snippetJson = useMemo(() => {
    const tokenValue = createdSecret || 'hh_mcp_<YOUR_PERSONAL_TOKEN>';
    return JSON.stringify(
      {
        mcpServers: {
          huyenhocapp: {
            serverUrl: mcpEndpoint,
            headers: {
              Authorization: `Bearer ${tokenValue}`,
            },
          },
        },
      },
      null,
      2,
    );
  }, [createdSecret, mcpEndpoint]);

  return (
    <div style={{ marginBottom: 24 }}>
      <Divider style={{ margin: '20px 0 16px' }}>
        <Space size={6}>
          <ApiOutlined />
          <span>Kết nối AI (MCP Server)</span>
        </Space>
      </Divider>

      <Text type="secondary" style={{ display: 'block', marginBottom: 14, fontSize: '0.84rem' }}>
        Tạo Personal Access Token để AI (Google Antigravity, Claude, Cursor) có thể trực tiếp gieo
        quẻ Kinh Dịch, rút bài Tarot, lập lá số Tử Vi và lưu vào tài khoản của bạn.
      </Text>

      {errorMessage && (
        <Alert
          type="error"
          message={errorMessage}
          showIcon
          closable
          onClose={() => setErrorMessage('')}
          style={{ marginBottom: 14 }}
        />
      )}

      {createdSecret && (
        <Alert
          type="success"
          showIcon
          style={{ marginBottom: 16 }}
          message="Đã tạo MCP token mới (chỉ hiển thị 1 lần)"
          description={
            <div style={{ marginTop: 8 }}>
              <Space wrap style={{ marginBottom: 10 }}>
                <Text code copyable={false}>
                  {createdSecret}
                </Text>
                <Button
                  size="small"
                  icon={copiedField === 'token' ? <CheckOutlined /> : <CopyOutlined />}
                  onClick={() => void handleCopy('token', createdSecret)}
                >
                  {copiedField === 'token' ? 'Đã chép Token' : 'Chép Token'}
                </Button>
              </Space>

              <Text strong style={{ display: 'block', fontSize: '0.8rem', marginBottom: 6 }}>
                Cấu hình dán vào Antigravity / Cursor / Claude (<code>mcp_config.json</code>):
              </Text>
              <pre
                style={{
                  background: '#0f172a',
                  color: '#e2e8f0',
                  padding: 10,
                  borderRadius: 8,
                  fontSize: '0.75rem',
                  overflowX: 'auto',
                  marginBottom: 8,
                }}
              >
                {snippetJson}
              </pre>
              <Button
                size="small"
                type="primary"
                icon={copiedField === 'json' ? <CheckOutlined /> : <CopyOutlined />}
                onClick={() => void handleCopy('json', snippetJson)}
              >
                {copiedField === 'json' ? 'Đã chép JSON' : 'Chép JSON cấu hình'}
              </Button>
            </div>
          }
        />
      )}

      <Form
        form={form}
        layout="vertical"
        onFinish={handleCreate}
        initialValues={{
          name: 'Google Antigravity',
          scopes: ALL_SCOPES,
        }}
      >
        <Form.Item
          name="name"
          label="Tên thiết bị / AI client"
          rules={[{ required: true, message: 'Nhập tên để phân biệt token' }]}
          style={{ marginBottom: 12 }}
        >
          <Input prefix={<KeyOutlined />} placeholder="Ví dụ: Google Antigravity, Claude Desktop" />
        </Form.Item>

        <Form.Item name="scopes" label="Quyền truy cập MCP" style={{ marginBottom: 12 }}>
          <Checkbox.Group
            options={SCOPE_OPTIONS}
            style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
          />
        </Form.Item>

        <Form.Item name="expiresInDays" label="Thời hạn token" style={{ marginBottom: 14 }}>
          <Select
            allowClear
            placeholder="Không giới hạn thời gian"
            options={[
              { label: '30 ngày', value: 30 },
              { label: '90 ngày', value: 90 },
              { label: '1 năm (365 ngày)', value: 365 },
            ]}
          />
        </Form.Item>

        <Button
          type="primary"
          htmlType="submit"
          block
          loading={creating}
          icon={<PlusOutlined />}
          style={{ background: '#4f46e5', fontWeight: 600 }}
        >
          Tạo MCP Token Mới
        </Button>
      </Form>

      <div style={{ marginTop: 16 }}>
        <Text strong style={{ display: 'block', marginBottom: 8, fontSize: '0.85rem' }}>
          Danh sách token ({tokens.length})
        </Text>
        {loading ? (
          <Text type="secondary" style={{ fontSize: '0.82rem' }}>
            Đang tải...
          </Text>
        ) : tokens.length === 0 ? (
          <Text type="secondary" style={{ fontSize: '0.82rem' }}>
            Chưa có MCP token nào.
          </Text>
        ) : (
          <Space direction="vertical" style={{ width: '100%' }} size={8}>
            {tokens.map((tok) => {
              const isRevoked = Boolean(tok.revokedAt);
              const isExpired =
                !isRevoked && tok.expiresAt && new Date(tok.expiresAt).getTime() <= Date.now();
              return (
                <div
                  key={tok.id}
                  style={{
                    border: '1px solid rgba(148, 163, 184, 0.25)',
                    borderRadius: 10,
                    padding: '10px 12px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: 10,
                  }}
                >
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <Space size={6} wrap>
                      <Text strong>{tok.name}</Text>
                      <Tag>{tok.tokenPrefix}…</Tag>
                      {isRevoked ? (
                        <Tag color="default">Đã thu hồi</Tag>
                      ) : isExpired ? (
                        <Tag color="error">Hết hạn</Tag>
                      ) : (
                        <Tag color="success">Đang hoạt động</Tag>
                      )}
                    </Space>
                    <div style={{ marginTop: 4, fontSize: '0.76rem', color: '#64748b' }}>
                      Dùng gần nhất: {formatDateTime(tok.lastUsedAt)} · Quyền:{' '}
                      {(tok.scopes || []).length} scope
                    </div>
                  </div>
                  {!isRevoked && (
                    <Button
                      size="small"
                      danger
                      loading={revokingId === tok.id}
                      icon={<DeleteOutlined />}
                      onClick={() => void handleRevoke(tok.id)}
                    >
                      Thu hồi
                    </Button>
                  )}
                </div>
              );
            })}
          </Space>
        )}
      </div>
    </div>
  );
}
