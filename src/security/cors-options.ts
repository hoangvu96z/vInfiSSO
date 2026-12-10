import { SSO_SESSION_ROTATION_HEADER } from '../auth/session-token.util';
import { HUYENHOC_PRODUCTION_ORIGINS } from '../sso/oauth-redirect.util';

/**
 * Return the CORS allowlist for browser requests.
 * An unset or empty allowlist disables cross-origin access instead of falling
 * back to a wildcard, which cannot be safely combined with credentialed SSO.
 */
export function getCorsOptions(
  environment: {
    NODE_ENV?: string;
    ALLOWED_ORIGINS?: string;
    ALLOWED_REDIRECT_ORIGINS?: string;
  } = process.env,
) {
  const configuredOrigins = [
    environment.ALLOWED_ORIGINS,
    environment.ALLOWED_REDIRECT_ORIGINS,
  ]
    .filter(Boolean)
    .join(',')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const allowedOrigins =
    configuredOrigins.length > 0 && environment.NODE_ENV === 'production'
      ? Array.from(
          new Set([...configuredOrigins, ...HUYENHOC_PRODUCTION_ORIGINS]),
        )
      : configuredOrigins;

  return {
    origin: allowedOrigins.length > 0 ? allowedOrigins : false,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'Cookie',
      'x-guest-token',
      'Mcp-Session-Id',
      'MCP-Protocol-Version',
    ],
    exposedHeaders: [SSO_SESSION_ROTATION_HEADER, 'Mcp-Session-Id'],
  };
}
