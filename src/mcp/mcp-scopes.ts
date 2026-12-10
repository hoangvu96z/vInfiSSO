export const MCP_SCOPES = [
  'divination:cast',
  'readings:read',
  'readings:write',
  'notes:read',
  'notes:write',
  'overview:read',
  'journal:read',
  'journal:write',
] as const;

export type McpScope = (typeof MCP_SCOPES)[number];

export const DEFAULT_MCP_SCOPES: McpScope[] = [...MCP_SCOPES];

const ALLOWED_SCOPE_SET = new Set<string>(MCP_SCOPES);

export function normalizeMcpScopes(input?: string[] | null): McpScope[] {
  if (!Array.isArray(input) || input.length === 0) {
    return [...DEFAULT_MCP_SCOPES];
  }
  const normalized: McpScope[] = [];
  for (const raw of input) {
    if (typeof raw !== 'string') continue;
    const trimmed = raw.trim();
    if (
      ALLOWED_SCOPE_SET.has(trimmed) &&
      !normalized.includes(trimmed as McpScope)
    ) {
      normalized.push(trimmed as McpScope);
    }
  }
  return normalized.length > 0 ? normalized : [...DEFAULT_MCP_SCOPES];
}
