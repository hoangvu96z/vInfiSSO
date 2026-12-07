import {
  BadRequestException,
  Inject,
  Injectable,
  NestMiddleware,
  Optional,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { NextFunction, Request, Response } from 'express';
import { ReadingEncryptionService } from '../readings/reading-encryption';

const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH']);

export function normalizeTransportPath(req: {
  originalUrl?: string;
  url?: string;
  baseUrl?: string;
  path?: string;
}): string {
  const raw =
    req.originalUrl ||
    req.url ||
    `${req.baseUrl || ''}${req.path || ''}` ||
    '/';
  const withoutQuery = raw.split('?')[0].split('#')[0];
  const trimmed = withoutQuery.replace(/\/+$/, '');
  return trimmed || '/';
}

function hasDangerousKeys(value: unknown, depth = 0): boolean {
  if (depth > 16 || value === null || typeof value !== 'object') {
    return false;
  }
  if (Array.isArray(value)) {
    return value.some((item) => hasDangerousKeys(item, depth + 1));
  }
  const obj = value as Record<string, unknown>;
  for (const key of Object.getOwnPropertyNames(obj)) {
    if (DANGEROUS_KEYS.has(key)) return true;
    if (hasDangerousKeys(obj[key], depth + 1)) return true;
  }
  return false;
}

@Injectable()
export class TransportDecryptMiddleware implements NestMiddleware {
  constructor(
    @Inject(ReadingEncryptionService)
    private readonly encryption: ReadingEncryptionService,
    @Optional()
    private readonly config?: ConfigService,
  ) {}

  use(req: Request, _res: Response, next: NextFunction): void {
    const method = (req.method || 'GET').toUpperCase();
    const path = normalizeTransportPath(req);
    const body = req.body as unknown;

    if (
      !MUTATING_METHODS.has(method) ||
      !body ||
      typeof body !== 'object' ||
      Array.isArray(body)
    ) {
      next();
      return;
    }

    const record = body as Record<string, unknown>;
    const hasEnvelope = Object.prototype.hasOwnProperty.call(
      record,
      '_transportEnc',
    );

    if (!hasEnvelope) {
      const requireTuviEncryption =
        this.config?.get<string>('REQUIRE_TUVI_TRANSPORT_ENCRYPTION') ===
        'true';
      if (requireTuviEncryption && path.startsWith('/tuvi-annual')) {
        throw new BadRequestException({
          code: 'INVALID_TRANSPORT_ENVELOPE',
          message: 'Encrypted transport envelope is required',
        });
      }
      next();
      return;
    }

    if (Object.keys(record).length !== 1) {
      throw new BadRequestException({
        code: 'INVALID_TRANSPORT_ENVELOPE',
        message: 'Encrypted transport payload must not contain extra fields',
      });
    }

    try {
      const decrypted = this.encryption.decryptTransportEnvelope(
        record._transportEnc,
        method,
        path,
      );
      if (hasDangerousKeys(decrypted)) {
        throw new Error('Unsafe object keys in decrypted body');
      }
      req.body = decrypted;
      next();
    } catch {
      throw new BadRequestException({
        code: 'INVALID_TRANSPORT_ENVELOPE',
        message: 'Invalid or expired encrypted transport envelope',
      });
    }
  }
}
