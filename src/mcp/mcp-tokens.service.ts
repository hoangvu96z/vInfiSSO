import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { createHash, randomBytes } from 'node:crypto';
import { IsNull, Repository } from 'typeorm';
import { AuditLog } from '../users/audit-log.entity';
import { McpToken } from './mcp-token.entity';
import { type McpScope, normalizeMcpScopes } from './mcp-scopes';

export const MCP_TOKEN_PREFIX = 'hh_mcp_';

export interface McpAuthContext {
  tokenId: string;
  userId: string;
  scopes: McpScope[];
}

export interface CreateMcpTokenInput {
  name: string;
  scopes?: string[];
  expiresInDays?: number | null;
}

export interface PublicMcpTokenSummary {
  id: string;
  name: string;
  tokenPrefix: string;
  scopes: string[];
  expiresAt: Date | null;
  lastUsedAt: Date | null;
  revokedAt: Date | null;
  createdAt: Date;
}

function hashMcpToken(rawToken: string): string {
  return createHash('sha256').update(rawToken, 'utf8').digest('hex');
}

function toPublicSummary(token: McpToken): PublicMcpTokenSummary {
  return {
    id: token.id,
    name: token.name,
    tokenPrefix: token.tokenPrefix,
    scopes: token.scopes,
    expiresAt: token.expiresAt,
    lastUsedAt: token.lastUsedAt,
    revokedAt: token.revokedAt,
    createdAt: token.createdAt,
  };
}

@Injectable()
export class McpTokensService {
  constructor(
    @InjectRepository(McpToken)
    private readonly tokensRepo: Repository<McpToken>,
    @InjectRepository(AuditLog)
    private readonly auditLogRepo: Repository<AuditLog>,
  ) {}

  async createToken(
    userId: string,
    input: CreateMcpTokenInput,
  ): Promise<{ token: string; record: PublicMcpTokenSummary }> {
    const trimmedName =
      typeof input.name === 'string' ? input.name.trim().slice(0, 120) : '';
    if (!trimmedName) {
      throw new BadRequestException('Tên token không được để trống');
    }

    const scopes = normalizeMcpScopes(input.scopes);
    let expiresAt: Date | null = null;
    if (
      typeof input.expiresInDays === 'number' &&
      Number.isFinite(input.expiresInDays) &&
      input.expiresInDays > 0
    ) {
      const clampedDays = Math.min(3650, Math.floor(input.expiresInDays));
      expiresAt = new Date(Date.now() + clampedDays * 86_400_000);
    }

    const rawSecret = randomBytes(24).toString('base64url');
    const rawToken = `${MCP_TOKEN_PREFIX}${rawSecret}`;
    const tokenPrefix = rawToken.slice(0, 14);
    const tokenHash = hashMcpToken(rawToken);

    const entity = this.tokensRepo.create({
      userId,
      name: trimmedName,
      tokenPrefix,
      tokenHash,
      scopes,
      expiresAt,
      lastUsedAt: null,
      revokedAt: null,
    });
    const saved = await this.tokensRepo.save(entity);

    await this.auditLogRepo.save({
      userId,
      action: 'create_mcp_token',
      app: 'mcp',
      metadata: { tokenId: saved.id, scopes },
    });

    return { token: rawToken, record: toPublicSummary(saved) };
  }

  async listTokens(userId: string): Promise<PublicMcpTokenSummary[]> {
    const tokens = await this.tokensRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
    return tokens.map(toPublicSummary);
  }

  async revokeToken(userId: string, tokenId: string): Promise<void> {
    const token = await this.tokensRepo.findOne({
      where: { id: tokenId, userId },
    });
    if (!token) {
      throw new NotFoundException('Không tìm thấy MCP token');
    }
    if (!token.revokedAt) {
      token.revokedAt = new Date();
      await this.tokensRepo.save(token);
      await this.auditLogRepo.save({
        userId,
        action: 'revoke_mcp_token',
        app: 'mcp',
        metadata: { tokenId: token.id },
      });
    }
  }

  async authenticateBearerToken(
    rawToken: string | undefined,
  ): Promise<McpAuthContext | null> {
    if (typeof rawToken !== 'string') return null;
    const trimmed = rawToken.trim();
    if (!trimmed.startsWith(MCP_TOKEN_PREFIX) || trimmed.length < 24) {
      return null;
    }

    const tokenHash = hashMcpToken(trimmed);
    const token = await this.tokensRepo.findOne({
      where: { tokenHash, revokedAt: IsNull() },
    });
    if (!token) return null;
    if (token.expiresAt && token.expiresAt.getTime() <= Date.now()) {
      return null;
    }

    const now = new Date();
    const shouldTouchLastUsed =
      !token.lastUsedAt || now.getTime() - token.lastUsedAt.getTime() > 60_000;
    if (shouldTouchLastUsed) {
      void this.tokensRepo
        .update({ id: token.id }, { lastUsedAt: now })
        .catch(() => undefined);
    }

    return {
      tokenId: token.id,
      userId: token.userId,
      scopes: normalizeMcpScopes(token.scopes),
    };
  }
}
