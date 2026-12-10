import { BadRequestException, NotFoundException } from '@nestjs/common';
import { McpTokensService } from './mcp-tokens.service';

describe('McpTokensService', () => {
  const createMocks = () => {
    const tokens: Array<Record<string, unknown>> = [];
    const audits: Array<Record<string, unknown>> = [];

    const tokensRepo = {
      create: jest.fn((data: Record<string, unknown>) => ({ ...data })),
      save: jest.fn((entity: Record<string, unknown>) => {
        if (!entity.id) {
          const created = {
            id: `tok-${tokens.length + 1}`,
            createdAt: new Date(),
            ...entity,
          };
          tokens.push(created);
          return Promise.resolve(created);
        }
        const idx = tokens.findIndex((t) => t.id === entity.id);
        if (idx >= 0) tokens[idx] = { ...entity };
        return Promise.resolve(entity);
      }),
      find: jest.fn(({ where }: { where: { userId: string } }) =>
        Promise.resolve(tokens.filter((t) => t.userId === where.userId)),
      ),
      findOne: jest.fn(({ where }: { where: Record<string, unknown> }) => {
        const match = tokens.find((t) => {
          if (where.tokenHash && t.tokenHash !== where.tokenHash) return false;
          if (where.id && t.id !== where.id) return false;
          if (where.userId && t.userId !== where.userId) return false;
          if (where.revokedAt && t.revokedAt !== null) return false;
          return true;
        });
        return Promise.resolve(match || null);
      }),
      update: jest.fn(() => Promise.resolve({ affected: 1 })),
    };

    const auditLogRepo = {
      save: jest.fn((entry: Record<string, unknown>) => {
        audits.push(entry);
        return Promise.resolve(entry);
      }),
    };

    const service = new McpTokensService(
      tokensRepo as never,
      auditLogRepo as never,
    );

    return { service, tokens, audits, tokensRepo };
  };

  it('creates hh_mcp_ token, hashes storage, authenticates Bearer, and revokes cleanly', async () => {
    const { service, tokens, audits } = createMocks();

    const created = await service.createToken('user-1', {
      name: 'Antigravity Personal',
      scopes: ['divination:cast', 'readings:read', 'unknown:scope'],
    });

    expect(created.token.startsWith('hh_mcp_')).toBe(true);
    expect(created.record.scopes).toEqual(['divination:cast', 'readings:read']);
    expect(tokens).toHaveLength(1);
    expect(tokens[0].tokenHash).not.toEqual(created.token);

    const auth = await service.authenticateBearerToken(created.token);
    expect(auth).toEqual({
      tokenId: 'tok-1',
      userId: 'user-1',
      scopes: ['divination:cast', 'readings:read'],
    });

    await service.revokeToken('user-1', 'tok-1');
    expect(audits.map((a) => a.action)).toEqual([
      'create_mcp_token',
      'revoke_mcp_token',
    ]);

    const afterRevoke = await service.authenticateBearerToken(created.token);
    expect(afterRevoke).toBeNull();
  });

  it('rejects empty name, invalid token format, expired tokens, and missing revoke targets', async () => {
    const { service, tokens } = createMocks();

    await expect(
      service.createToken('user-1', { name: '   ' }),
    ).rejects.toThrow(BadRequestException);

    expect(await service.authenticateBearerToken('not_a_token')).toBeNull();

    const created = await service.createToken('user-1', {
      name: 'Expired',
      expiresInDays: 1,
    });
    tokens[0].expiresAt = new Date(Date.now() - 10_000);
    expect(await service.authenticateBearerToken(created.token)).toBeNull();

    await expect(service.revokeToken('user-2', 'tok-1')).rejects.toThrow(
      NotFoundException,
    );
  });
});
