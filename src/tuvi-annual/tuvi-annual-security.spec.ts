import {
  BadRequestException,
  ExecutionContext,
  InternalServerErrorException,
} from '@nestjs/common';
import { METHOD_METADATA } from '@nestjs/common/constants';
import { THROTTLER_LIMIT } from '@nestjs/throttler/dist/throttler.constants';
import { webcrypto } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import {
  ReadingEncryption,
  isEncryptedEnvelope,
} from '../readings/reading-encryption';
import { NoStoreCacheInterceptor } from '../security/no-store-cache.interceptor';
import { TransportDecryptMiddleware } from '../security/transport-decrypt.middleware';
import { AuditLog } from '../users/audit-log.entity';
import { User } from '../users/user.entity';
import { TuviAnnualForecast } from './tuvi-annual-forecast.entity';
import { TuviAnnualController } from './tuvi-annual.controller';
import { TuviAnnualService } from './tuvi-annual.service';
import {
  MAX_BIRTH_PROFILE_BYTES,
  MAX_ANNUAL_FORECASTS_PER_USER,
  assertSafeJsonObject,
  sanitizeBirthProfile,
  validateCanonicalChartKey,
} from './tuvi-annual-security.util';
import {
  migrateTuviAnnualRecords,
  parseTuviMigrationOptions,
} from '../../scripts/encrypt-tuvi-annual';

const KEY_1 = Buffer.alloc(32, 11).toString('base64');
const KEY_2 = Buffer.alloc(32, 22).toString('base64');

async function buildWebCryptoTransportEnvelope(
  serverPublicKey: ReturnType<ReadingEncryption['getTransportPublicKey']>,
  method: string,
  path: string,
  body: Record<string, unknown>,
  nowMs = Date.now(),
) {
  const subtle = webcrypto.subtle;
  const ephemPair = await subtle.generateKey(
    { name: 'ECDH', namedCurve: 'P-256' },
    true,
    ['deriveBits'],
  );
  const epkFull = await subtle.exportKey('jwk', ephemPair.publicKey);
  const serverKey = await subtle.importKey(
    'jwk',
    {
      kty: 'EC',
      crv: 'P-256',
      x: serverPublicKey.publicKeyJwk.x,
      y: serverPublicKey.publicKeyJwk.y,
      ext: true,
    },
    { name: 'ECDH', namedCurve: 'P-256' },
    false,
    [],
  );
  const sharedBits = await subtle.deriveBits(
    { name: 'ECDH', public: serverKey },
    ephemPair.privateKey,
    256,
  );
  const contextBytes = Buffer.from(
    JSON.stringify(['ecdh-v1', serverPublicKey.keyId, method, path]),
    'utf8',
  );
  const hkdfBase = await subtle.importKey('raw', sharedBits, 'HKDF', false, [
    'deriveKey',
  ]);
  const aesKey = await subtle.deriveKey(
    {
      name: 'HKDF',
      hash: 'SHA-256',
      salt: Buffer.from('vinfi-transport-ecdh-v1-salt', 'utf8'),
      info: contextBytes,
    },
    hkdfBase,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  );
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const nonce = Buffer.from(
    webcrypto.getRandomValues(new Uint8Array(16)),
  ).toString('base64url');
  const plaintext = Buffer.from(
    JSON.stringify({ ts: nowMs, nonce, body }),
    'utf8',
  );
  const ctBuf = await subtle.encrypt(
    { name: 'AES-GCM', iv, additionalData: contextBytes, tagLength: 128 },
    aesKey,
    plaintext,
  );

  return {
    _transportEnc: {
      v: 'ecdh-v1' as const,
      keyId: serverPublicKey.keyId,
      epk: {
        kty: 'EC' as const,
        crv: 'P-256' as const,
        x: epkFull.x!,
        y: epkFull.y!,
      },
      iv: Buffer.from(iv).toString('base64url'),
      ct: Buffer.from(ctBuf).toString('base64url'),
    },
  };
}

describe('TuVi Annual Security Suite', () => {
  describe('At-rest encryption, AAD binding, blind indexes & key rotation', () => {
    it('encrypts with v3 envelope and rejects cross-user, cross-forecast, and cross-field AAD swapping', () => {
      const enc = new ReadingEncryption(`k1:${KEY_1}`, 'k1', true);
      const env = enc.encryptTuviAnnualField(
        { name: 'Alice', lunarYear: 1995 },
        'user-a',
        'forecast-1',
        'birth_profile',
      );
      expect(env._enc).toMatch(/^v3:k1:/);

      expect(
        enc.decryptTuviAnnualField(
          env,
          'user-a',
          'forecast-1',
          'birth_profile',
        ),
      ).toEqual({ name: 'Alice', lunarYear: 1995 });

      expect(() =>
        enc.decryptTuviAnnualField(
          env,
          'user-b',
          'forecast-1',
          'birth_profile',
        ),
      ).toThrow();
      expect(() =>
        enc.decryptTuviAnnualField(
          env,
          'user-a',
          'forecast-2',
          'birth_profile',
        ),
      ).toThrow();
      expect(() =>
        enc.decryptTuviAnnualField(
          env,
          'user-a',
          'forecast-1',
          'deterministic_result',
        ),
      ).toThrow();
    });

    it('computes deterministic keyed blind indexes and supports rotated key lookup', () => {
      const oldEnc = new ReadingEncryption(`k1:${KEY_1}`, 'k1', true);
      const rotatedEnc = new ReadingEncryption(
        `k1:${KEY_1},k2:${KEY_2}`,
        'k2',
        true,
      );

      const chartKey = 'tv1:1996-08-15:h06:g1:v11';
      const oldBlind = oldEnc.computeTuviChartKeyBlindIndex(chartKey);
      const newBlind = rotatedEnc.computeTuviChartKeyBlindIndex(chartKey);

      expect(oldBlind).toMatch(/^bk_v1:k1:/);
      expect(newBlind).toMatch(/^bk_v1:k2:/);
      expect(oldBlind).not.toBe(newBlind);
      expect(oldBlind.length).toBeLessThanOrEqual(128);

      const allIndexes =
        rotatedEnc.computeAllTuviChartKeyBlindIndexes(chartKey);
      expect(allIndexes).toContain(oldBlind);
      expect(allIndexes).toContain(newBlind);
    });

    it('fails closed on corrupted encrypted data instead of silently exposing ciphertext', async () => {
      const enc = new ReadingEncryption(`k1:${KEY_1}`, 'k1', true);
      const forecastRepo = {
        findOne: jest.fn().mockResolvedValue({
          id: 'f-corrupt',
          userId: 'u-1',
          chartKey: enc.computeTuviChartKeyBlindIndex(
            'tv1:1996-08-15:h06:g1:v11',
          ),
          targetYear: 2026,
          birthProfile: { _enc: 'v3:k1:tampered:bad:cipher' },
          deterministicResult: { _enc: 'v3:k1:tampered:bad:cipher' },
          aiResult: null,
        }),
        find: jest.fn(),
        count: jest.fn(),
        create: jest.fn(),
        save: jest.fn(),
        delete: jest.fn(),
      };
      const service = new TuviAnnualService(
        forecastRepo as unknown as Repository<TuviAnnualForecast>,
        { findOne: jest.fn(), save: jest.fn() } as unknown as Repository<User>,
        { save: jest.fn() } as unknown as Repository<AuditLog>,
        enc,
      );

      await expect(
        service.lookupForecast('u-1', 'tv1:1996-08-15:h06:g1:v11', 2026),
      ).rejects.toBeInstanceOf(InternalServerErrorException);
    });
  });

  describe('Input validation & abuse limits', () => {
    it('blocks prototype pollution, invalid chartKeys, oversized JSON, deep nesting, and user row caps', async () => {
      expect(() => validateCanonicalChartKey('../../../etc/passwd')).toThrow(
        BadRequestException,
      );
      expect(() =>
        validateCanonicalChartKey('tv1:1996-13-01:h06:g1:v11'),
      ).toThrow(BadRequestException);
      expect(validateCanonicalChartKey('tv1:1996-08-15L:h11:g0:v11_th')).toBe(
        'tv1:1996-08-15L:h11:g0:v11_th',
      );
      expect(validateCanonicalChartKey('1996-8-15-6-M')).toBe('1996-8-15-6-M');

      const protoObj = JSON.parse(
        '{"name":"A","__proto__":{"polluted":true}}',
      ) as unknown;
      expect(() => sanitizeBirthProfile(protoObj)).toThrow(BadRequestException);

      const oversized = { pad: 'x'.repeat(MAX_BIRTH_PROFILE_BYTES + 100) };
      expect(() => sanitizeBirthProfile(oversized)).toThrow(
        BadRequestException,
      );

      let deep: Record<string, unknown> = { leaf: 1 };
      for (let i = 0; i < 12; i += 1) deep = { child: deep };
      expect(() =>
        assertSafeJsonObject(deep, 'deterministicResult', 65536, 10),
      ).toThrow(BadRequestException);

      const enc = new ReadingEncryption(`k1:${KEY_1}`, 'k1', true);
      const service = new TuviAnnualService(
        {
          findOne: jest.fn().mockResolvedValue(null),
          count: jest.fn().mockResolvedValue(MAX_ANNUAL_FORECASTS_PER_USER),
        } as unknown as Repository<TuviAnnualForecast>,
        { findOne: jest.fn(), save: jest.fn() } as unknown as Repository<User>,
        { save: jest.fn() } as unknown as Repository<AuditLog>,
        enc,
      );
      await expect(
        service.upsertForecast('u-1', {
          chartKey: 'tv1:1996-08-15:h06:g1:v11',
          targetYear: 2026,
          birthProfile: { name: 'OverLimit' },
          deterministicResult: { months: [] },
        }),
      ).rejects.toBeInstanceOf(BadRequestException);
    });
  });

  describe('ECDH P-256 + HKDF-SHA256 + AES-GCM transport encryption & middleware', () => {
    it('decrypts WebCrypto ECDH envelope, binds route/method AAD, and blocks replay & expiry', async () => {
      const enc = new ReadingEncryption(`k1:${KEY_1}`, 'k1', true);
      const pub = enc.getTransportPublicKey();
      const payload = {
        chartKey: 'tv1:1996-08-15:h06:g1:v11',
        targetYear: 2026,
      };
      const wrapped = await buildWebCryptoTransportEnvelope(
        pub,
        'POST',
        '/tuvi-annual/lookup',
        payload,
      );

      // Tampering route/method must fail GCM AAD authentication
      expect(() =>
        enc.decryptTransportEnvelope(
          wrapped._transportEnc,
          'PUT',
          '/tuvi-annual/lookup',
        ),
      ).toThrow();
      expect(() =>
        enc.decryptTransportEnvelope(
          wrapped._transportEnc,
          'POST',
          '/tuvi-annual',
        ),
      ).toThrow();

      // Valid decryption succeeds once
      const decrypted = enc.decryptTransportEnvelope(
        wrapped._transportEnc,
        'POST',
        '/tuvi-annual/lookup',
      );
      expect(decrypted).toEqual(payload);

      // Replay with the exact same envelope/nonce fails
      expect(() =>
        enc.decryptTransportEnvelope(
          wrapped._transportEnc,
          'POST',
          '/tuvi-annual/lookup',
        ),
      ).toThrow(/Replay/);

      // Expired timestamp (> 5 minutes old) is rejected
      const stale = await buildWebCryptoTransportEnvelope(
        pub,
        'POST',
        '/tuvi-annual/lookup',
        payload,
        Date.now() - 10 * 60 * 1000,
      );
      expect(() =>
        enc.decryptTransportEnvelope(
          stale._transportEnc,
          'POST',
          '/tuvi-annual/lookup',
        ),
      ).toThrow(/Expired/);
    });

    it('TransportDecryptMiddleware unwraps valid envelopes, blocks sibling fields, and enforces REQUIRE_TUVI_TRANSPORT_ENCRYPTION', async () => {
      const enc = new ReadingEncryption(`k1:${KEY_1}`, 'k1', true);
      const middleware = new TransportDecryptMiddleware(enc, {
        get: jest.fn((k: string) =>
          k === 'REQUIRE_TUVI_TRANSPORT_ENCRYPTION' ? 'true' : undefined,
        ),
      } as unknown as ConfigService);

      const pub = enc.getTransportPublicKey();
      const wrapped = await buildWebCryptoTransportEnvelope(
        pub,
        'POST',
        '/tuvi-annual/lookup',
        { chartKey: 'tv1:1996-08-15:h06:g1:v11', targetYear: 2026 },
      );

      const req = {
        method: 'POST',
        originalUrl: '/tuvi-annual/lookup',
        body: wrapped,
      } as unknown as Request;
      const next: NextFunction = jest.fn();

      middleware.use(req, {} as Response, next);
      expect(next).toHaveBeenCalledTimes(1);
      expect(req.body).toEqual({
        chartKey: 'tv1:1996-08-15:h06:g1:v11',
        targetYear: 2026,
      });

      // Plaintext rejected when REQUIRE_TUVI_TRANSPORT_ENCRYPTION=true
      expect(() =>
        middleware.use(
          {
            method: 'POST',
            originalUrl: '/tuvi-annual/lookup',
            body: { chartKey: 'tv1:1996-08-15:h06:g1:v11', targetYear: 2026 },
          } as unknown as Request,
          {} as Response,
          jest.fn(),
        ),
      ).toThrow(BadRequestException);

      // Envelope + extra sibling field rejected
      const wrapped2 = await buildWebCryptoTransportEnvelope(
        pub,
        'POST',
        '/tuvi-annual/lookup',
        { chartKey: 'tv1:1996-08-15:h06:g1:v11', targetYear: 2026 },
      );
      expect(() =>
        middleware.use(
          {
            method: 'POST',
            originalUrl: '/tuvi-annual/lookup',
            body: { ...wrapped2, extra: 'injected' },
          } as unknown as Request,
          {} as Response,
          jest.fn(),
        ),
      ).toThrow(BadRequestException);
    });
  });

  describe('Cache headers, Throttler metadata & Backfill script', () => {
    it('NoStoreCacheInterceptor sets Cache-Control: no-store and controller configures POST /lookup + throttling', () => {
      const headers: Record<string, string> = {};
      const interceptor = new NoStoreCacheInterceptor();
      const ctx = {
        switchToHttp: () => ({
          getResponse: () => ({
            setHeader: (k: string, v: string) => {
              headers[k] = v;
            },
          }),
        }),
      } as unknown as ExecutionContext;
      const observableMarker = Symbol('next');
      const result = interceptor.intercept(ctx, {
        handle: () => observableMarker as never,
      });
      expect(result).toBe(observableMarker);
      expect(headers['Cache-Control']).toBe(
        'no-store, no-cache, must-revalidate, private',
      );
      expect(headers['Pragma']).toBe('no-cache');

      const lookupMethodTarget = Object.getOwnPropertyDescriptor(
        TuviAnnualController.prototype,
        'lookup',
      )?.value as object;
      const upsertMethodTarget = Object.getOwnPropertyDescriptor(
        TuviAnnualController.prototype,
        'upsert',
      )?.value as object;

      const lookupHttpMethod = Reflect.getMetadata(
        METHOD_METADATA,
        lookupMethodTarget,
      ) as number;
      expect(lookupHttpMethod).toBe(1); // RequestMethod.POST === 1

      const lookupLimit = Reflect.getMetadata(
        THROTTLER_LIMIT + 'default',
        lookupMethodTarget,
      ) as number;
      const upsertLimit = Reflect.getMetadata(
        THROTTLER_LIMIT + 'default',
        upsertMethodTarget,
      ) as number;
      expect(lookupLimit).toBe(60);
      expect(upsertLimit).toBe(30);
    });

    it('backfill script is idempotent across dry-run and apply runs', async () => {
      const enc = new ReadingEncryption(`k1:${KEY_1}`, 'k1', true);
      const storedForecasts: TuviAnnualForecast[] = [
        {
          id: 'f-plain',
          userId: 'u-1',
          chartKey: 'tv1:1996-08-15:h06:g1:v11',
          targetYear: 2026,
          formulaVersion: 'annual-v1',
          birthProfile: { name: 'Plain', lunarYear: 1996 },
          deterministicResult: { months: [1] },
          aiResult: { summary: 'Ok' },
          aiModel: null,
          aiGeneratedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
          user: {} as User,
        },
      ];
      const storedUsers: User[] = [
        Object.assign(new User(), {
          id: 'u-1',
          tuviDefaultProfile: { name: 'Plain Default' },
        }),
      ];

      const forecastRepo = {
        find: jest.fn(({ skip = 0 }) =>
          Promise.resolve(skip === 0 ? storedForecasts : []),
        ),
        save: jest.fn((rows: TuviAnnualForecast[]) => {
          storedForecasts.splice(0, storedForecasts.length, ...rows);
          return Promise.resolve(rows);
        }),
      } as unknown as Repository<TuviAnnualForecast>;

      const userRepo = {
        find: jest.fn(({ skip = 0 }) =>
          Promise.resolve(skip === 0 ? storedUsers : []),
        ),
        save: jest.fn((rows: User[]) => {
          storedUsers.splice(0, storedUsers.length, ...rows);
          return Promise.resolve(rows);
        }),
      } as unknown as Repository<User>;

      const dryOpts = parseTuviMigrationOptions(['--dry-run']);
      const drySummary = await migrateTuviAnnualRecords(
        forecastRepo,
        userRepo,
        enc,
        dryOpts,
      );
      expect(drySummary.forecastsUpdated).toBe(1);
      expect(drySummary.usersUpdated).toBe(1);
      expect(isEncryptedEnvelope(storedForecasts[0].birthProfile)).toBe(false);

      const applyOpts = parseTuviMigrationOptions(['--apply']);
      const applySummary = await migrateTuviAnnualRecords(
        forecastRepo,
        userRepo,
        enc,
        applyOpts,
      );
      expect(applySummary.forecastsUpdated).toBe(1);
      expect(applySummary.usersUpdated).toBe(1);
      expect(storedForecasts[0].chartKey).toMatch(/^bk_v1:k1:/);
      expect(isEncryptedEnvelope(storedForecasts[0].birthProfile)).toBe(true);
      expect(isEncryptedEnvelope(storedUsers[0].tuviDefaultProfile)).toBe(true);

      // Second --apply pass must be a clean no-op
      const rerunSummary = await migrateTuviAnnualRecords(
        forecastRepo,
        userRepo,
        enc,
        applyOpts,
      );
      expect(rerunSummary.forecastsAlreadyEncrypted).toBe(1);
      expect(rerunSummary.forecastsUpdated).toBe(0);
      expect(rerunSummary.usersAlreadyEncrypted).toBe(1);
      expect(rerunSummary.usersUpdated).toBe(0);
    });
  });
});
