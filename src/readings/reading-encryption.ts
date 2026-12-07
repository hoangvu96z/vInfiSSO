import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  createCipheriv,
  createDecipheriv,
  createECDH,
  createHash,
  createHmac,
  hkdfSync,
  randomBytes,
} from 'node:crypto';

const ENVELOPE_VERSION = 'v3';
const LEGACY_ENVELOPE_VERSION = 'v2';
const AES_KEY_BYTES = 32;
const GCM_IV_BYTES = 12;
const GCM_TAG_BYTES = 16;
const LEGACY_PREFIX = 'enc_v1::';
const READING_PAYLOAD_FIELD = 'payload';
const JOURNAL_PAYLOAD_FIELD = 'payload';
const BLIND_INDEX_PREFIX = 'bk_v1';
export const TRANSPORT_ENVELOPE_VERSION = 'ecdh-v1';
const TRANSPORT_TTL_SECONDS = 300;
const TRANSPORT_CLOCK_SKEW_MS = 5 * 60 * 1000;
const MAX_SEEN_NONCES = 20_000;
const TRANSPORT_SALT = Buffer.from('vinfi-transport-ecdh-v1-salt', 'utf8');

export const TUVI_ANNUAL_FIELDS = [
  'birth_profile',
  'deterministic_result',
  'ai_result',
] as const;
export type TuviAnnualField = (typeof TUVI_ANNUAL_FIELDS)[number];

export type ReadingEnvelopeVersion = 'v2' | 'v3';

/**
 * V3 authenticates the owner, immutable row ID, and encrypted payload field.
 * JSON tuple encoding avoids ambiguity if identifiers contain `:`.
 */
export function buildReadingPayloadAAD(
  userId: string,
  readingId: string,
): Buffer {
  if (!userId || !readingId) {
    throw new Error('A user ID and reading ID are required');
  }
  return Buffer.from(
    JSON.stringify(['reading', userId, readingId, READING_PAYLOAD_FIELD]),
    'utf8',
  );
}

export function buildJournalPayloadAAD(
  userId: string,
  journalEntryId: string,
): Buffer {
  if (!userId || !journalEntryId) {
    throw new Error('A user ID and journal entry ID are required');
  }
  return Buffer.from(
    JSON.stringify(['journal', userId, journalEntryId, JOURNAL_PAYLOAD_FIELD]),
    'utf8',
  );
}

export function buildTuviAnnualFieldAAD(
  userId: string,
  forecastId: string,
  field: TuviAnnualField,
): Buffer {
  if (!userId || !forecastId || !TUVI_ANNUAL_FIELDS.includes(field)) {
    throw new Error('A user ID, forecast ID, and valid field are required');
  }
  return Buffer.from(
    JSON.stringify(['tuvi_annual', userId, forecastId, field]),
    'utf8',
  );
}

export function buildTuviDefaultProfileAAD(userId: string): Buffer {
  if (!userId) {
    throw new Error('A user ID is required');
  }
  return Buffer.from(
    JSON.stringify([
      'user_tuvi_default_profile',
      userId,
      'tuvi_default_profile',
    ]),
    'utf8',
  );
}

export function isEncryptedEnvelope(data: unknown): data is { _enc: string } {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  return typeof (data as Record<string, unknown>)._enc === 'string';
}

export function getReadingEnvelopeVersion(
  data: unknown,
): ReadingEnvelopeVersion | null {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
  const envelope = (data as Record<string, unknown>)._enc;
  if (typeof envelope !== 'string') return null;
  const version = envelope.split(':', 1)[0];
  return version === LEGACY_ENVELOPE_VERSION || version === ENVELOPE_VERSION
    ? version
    : null;
}

// This value is public in the historical frontend and is used only to migrate
// its legacy ciphertext. It is not used for new encryption.
export const LEGACY_CLIENT_SALT = 'vinfi_client_e2ee_salt_2026_x89f2a';

export interface ReadingPayload {
  question: string | null;
  title: string;
  data: Record<string, unknown>;
}

export interface JournalPayload {
  reflection: string;
  tags: string[];
}

export interface ParsedReadingKeys {
  keys: Map<string, Buffer>;
  activeKeyId: string | null;
}

export interface TransportEnvelopeV1 {
  v: 'ecdh-v1';
  keyId: string;
  epk: {
    kty: 'EC';
    crv: 'P-256';
    x: string;
    y: string;
  };
  iv: string;
  ct: string;
}

export interface TransportPublicKeyResponse {
  v: 'ecdh-v1';
  keyId: string;
  algorithm: 'ECDH-P256-HKDF-SHA256-AES256GCM';
  ttlSeconds: number;
  publicKeyJwk: {
    kty: 'EC';
    crv: 'P-256';
    x: string;
    y: string;
  };
}

interface TransportKeyPair {
  privateKey: Buffer;
  publicKeyJwk: TransportPublicKeyResponse['publicKeyJwk'];
}

function isBase64(value: string): boolean {
  return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(
    value,
  );
}

export function parseReadingEncryptionKeys(
  keysValue: string | undefined,
  activeKeyIdValue: string | undefined,
  required = true,
): ParsedReadingKeys {
  const keys = new Map<string, Buffer>();
  const entries = (keysValue || '').split(',').map((entry) => entry.trim());
  for (const entry of entries) {
    if (!entry) continue;
    const separator = entry.indexOf(':');
    if (separator < 1) {
      throw new Error('Invalid DATA_ENCRYPTION_KEYS configuration');
    }
    const id = entry.slice(0, separator);
    const encodedKey = entry.slice(separator + 1);
    if (!/^[A-Za-z0-9_-]{1,32}$/.test(id) || !isBase64(encodedKey)) {
      throw new Error('Invalid DATA_ENCRYPTION_KEYS configuration');
    }
    const key = Buffer.from(encodedKey, 'base64');
    if (key.length !== AES_KEY_BYTES || key.toString('base64') !== encodedKey) {
      throw new Error('Invalid DATA_ENCRYPTION_KEYS configuration');
    }
    if (keys.has(id)) {
      throw new Error('Duplicate DATA_ENCRYPTION_KEYS key ID');
    }
    keys.set(id, key);
  }

  const activeKeyId = activeKeyIdValue?.trim() || null;
  if (required && keys.size === 0) {
    throw new Error('DATA_ENCRYPTION_KEYS is required in every environment');
  }
  if (required && !activeKeyId) {
    throw new Error(
      'DATA_ENCRYPTION_ACTIVE_KEY_ID is required in every environment',
    );
  }
  if (activeKeyId && !keys.has(activeKeyId)) {
    throw new Error('Active reading encryption key ID is not configured');
  }
  if (keys.size > 0 && !activeKeyId) {
    throw new Error(
      'DATA_ENCRYPTION_ACTIVE_KEY_ID is required when keys are configured',
    );
  }

  return { keys, activeKeyId };
}

export function validateReadingEncryptionEnvironment<
  T extends Record<string, unknown>,
>(environment: T): T {
  parseReadingEncryptionKeys(
    typeof environment.DATA_ENCRYPTION_KEYS === 'string'
      ? environment.DATA_ENCRYPTION_KEYS
      : undefined,
    typeof environment.DATA_ENCRYPTION_ACTIVE_KEY_ID === 'string'
      ? environment.DATA_ENCRYPTION_ACTIVE_KEY_ID
      : undefined,
    true,
  );
  return environment;
}

export class ReadingEncryption {
  private readonly keys: Map<string, Buffer>;
  private readonly activeKeyId: string | null;
  private readonly transportKeyPairs = new Map<string, TransportKeyPair>();
  private readonly seenTransportNonces = new Map<string, number>();

  constructor(keysValue?: string, activeKeyIdValue?: string, required = true) {
    const parsed = parseReadingEncryptionKeys(
      keysValue,
      activeKeyIdValue,
      required,
    );
    this.keys = parsed.keys;
    this.activeKeyId = parsed.activeKeyId;
  }

  encryptPayload(
    payload: ReadingPayload,
    userId: string,
    readingId: string,
  ): { _enc: string } {
    return this.encryptPayloadWithAAD(
      payload,
      ENVELOPE_VERSION,
      buildReadingPayloadAAD(userId, readingId),
    );
  }

  encryptJournalPayload(
    payload: JournalPayload,
    userId: string,
    journalEntryId: string,
  ): { _enc: string } {
    return this.encryptPayloadWithAAD(
      payload,
      ENVELOPE_VERSION,
      buildJournalPayloadAAD(userId, journalEntryId),
    );
  }

  /** Rewrap V3 data in the historical format before rolling the app back. */
  encryptPayloadV2ForRollback(
    payload: ReadingPayload,
    userId: string,
  ): { _enc: string } {
    return this.encryptPayloadWithAAD(
      payload,
      LEGACY_ENVELOPE_VERSION,
      Buffer.from(`reading:${userId}`, 'utf8'),
    );
  }

  private encryptPayloadWithAAD(
    payload: unknown,
    version: ReadingEnvelopeVersion,
    aad: Buffer,
  ): { _enc: string } {
    if (!this.activeKeyId) {
      throw new Error('Reading encryption is not configured');
    }
    const key = this.keys.get(this.activeKeyId);
    if (!key) throw new Error('Active reading encryption key is unavailable');

    const iv = randomBytes(GCM_IV_BYTES);
    const cipher = createCipheriv('aes-256-gcm', key, iv);
    cipher.setAAD(aad);
    const ciphertext = Buffer.concat([
      cipher.update(JSON.stringify(payload), 'utf8'),
      cipher.final(),
    ]);
    const tag = cipher.getAuthTag();

    return {
      _enc: [
        version,
        this.activeKeyId,
        iv.toString('base64url'),
        tag.toString('base64url'),
        ciphertext.toString('base64url'),
      ].join(':'),
    };
  }

  decryptEnvelope(
    data: unknown,
    userId: string,
    readingId: string,
  ): ReadingPayload {
    const payload = this.decryptPayloadWithAAD(data, (version) =>
      version === LEGACY_ENVELOPE_VERSION
        ? Buffer.from(`reading:${userId}`, 'utf8')
        : buildReadingPayloadAAD(userId, readingId),
    );
    if (!isReadingPayload(payload)) {
      throw new Error('Invalid encrypted reading payload');
    }
    return payload;
  }

  decryptJournalPayload(
    data: unknown,
    userId: string,
    journalEntryId: string,
  ): JournalPayload {
    if (getReadingEnvelopeVersion(data) !== ENVELOPE_VERSION) {
      throw new Error('Unsupported encrypted journal entry');
    }
    const payload = this.decryptPayloadWithAAD(data, () =>
      buildJournalPayloadAAD(userId, journalEntryId),
    );
    if (!isJournalPayload(payload)) {
      throw new Error('Invalid encrypted journal payload');
    }
    return payload;
  }

  encryptTuviAnnualField(
    payload: Record<string, unknown>,
    userId: string,
    forecastId: string,
    field: TuviAnnualField,
  ): { _enc: string } {
    return this.encryptPayloadWithAAD(
      payload,
      ENVELOPE_VERSION,
      buildTuviAnnualFieldAAD(userId, forecastId, field),
    );
  }

  decryptTuviAnnualField(
    data: unknown,
    userId: string,
    forecastId: string,
    field: TuviAnnualField,
  ): Record<string, unknown> {
    if (getReadingEnvelopeVersion(data) !== ENVELOPE_VERSION) {
      throw new Error('Unsupported encrypted TuVi annual field');
    }
    const payload = this.decryptPayloadWithAAD(data, () =>
      buildTuviAnnualFieldAAD(userId, forecastId, field),
    );
    if (!isPlainObject(payload)) {
      throw new Error('Invalid encrypted TuVi annual payload');
    }
    return payload;
  }

  encryptTuviDefaultProfile(
    payload: Record<string, unknown>,
    userId: string,
  ): { _enc: string } {
    return this.encryptPayloadWithAAD(
      payload,
      ENVELOPE_VERSION,
      buildTuviDefaultProfileAAD(userId),
    );
  }

  decryptTuviDefaultProfile(
    data: unknown,
    userId: string,
  ): Record<string, unknown> {
    if (getReadingEnvelopeVersion(data) !== ENVELOPE_VERSION) {
      throw new Error('Unsupported encrypted TuVi default profile');
    }
    const payload = this.decryptPayloadWithAAD(data, () =>
      buildTuviDefaultProfileAAD(userId),
    );
    if (!isPlainObject(payload)) {
      throw new Error('Invalid encrypted TuVi default profile payload');
    }
    return payload;
  }

  computeTuviChartKeyBlindIndex(chartKey: string, keyId?: string): string {
    const resolvedKeyId = keyId ?? this.activeKeyId;
    if (!resolvedKeyId) {
      throw new Error('Reading encryption is not configured');
    }
    const masterKey = this.keys.get(resolvedKeyId);
    if (!masterKey) {
      throw new Error('Blind index encryption key is unavailable');
    }
    const indexKey = Buffer.from(
      hkdfSync(
        'sha256',
        masterKey,
        Buffer.alloc(0),
        Buffer.from('tuvi-annual-blind-index-v1', 'utf8'),
        AES_KEY_BYTES,
      ),
    );
    const mac = createHmac('sha256', indexKey)
      .update(chartKey, 'utf8')
      .digest('base64url');
    return `${BLIND_INDEX_PREFIX}:${resolvedKeyId}:${mac}`;
  }

  computeAllTuviChartKeyBlindIndexes(chartKey: string): string[] {
    const seen = new Set<string>();
    const results: string[] = [];
    if (this.activeKeyId && this.keys.has(this.activeKeyId)) {
      const idx = this.computeTuviChartKeyBlindIndex(
        chartKey,
        this.activeKeyId,
      );
      seen.add(idx);
      results.push(idx);
    }
    for (const keyId of this.keys.keys()) {
      const idx = this.computeTuviChartKeyBlindIndex(chartKey, keyId);
      if (!seen.has(idx)) {
        seen.add(idx);
        results.push(idx);
      }
    }
    return results;
  }

  getTransportPublicKey(keyId?: string): TransportPublicKeyResponse {
    const resolvedKeyId = keyId ?? this.activeKeyId;
    if (!resolvedKeyId) {
      throw new Error('Reading encryption is not configured');
    }
    const pair = this.getOrCreateTransportKeyPair(resolvedKeyId);
    return {
      v: TRANSPORT_ENVELOPE_VERSION,
      keyId: resolvedKeyId,
      algorithm: 'ECDH-P256-HKDF-SHA256-AES256GCM',
      ttlSeconds: TRANSPORT_TTL_SECONDS,
      publicKeyJwk: { ...pair.publicKeyJwk },
    };
  }

  decryptTransportEnvelope(
    envelope: unknown,
    method: string,
    normalizedPath: string,
  ): Record<string, unknown> {
    if (!isTransportEnvelopeV1(envelope)) {
      throw new Error('Invalid transport envelope');
    }
    const pair = this.getOrCreateTransportKeyPair(envelope.keyId);
    const xBuf = Buffer.from(envelope.epk.x, 'base64url');
    const yBuf = Buffer.from(envelope.epk.y, 'base64url');
    if (xBuf.length !== 32 || yBuf.length !== 32) {
      throw new Error('Invalid ephemeral public key');
    }
    const iv = Buffer.from(envelope.iv, 'base64url');
    const combined = Buffer.from(envelope.ct, 'base64url');
    if (iv.length !== GCM_IV_BYTES || combined.length < GCM_TAG_BYTES) {
      throw new Error('Invalid transport ciphertext');
    }

    const ecdh = createECDH('prime256v1');
    ecdh.setPrivateKey(pair.privateKey);
    const clientPub = Buffer.concat([Buffer.from([0x04]), xBuf, yBuf]);
    const sharedSecret = ecdh.computeSecret(clientPub);

    const contextString = JSON.stringify([
      TRANSPORT_ENVELOPE_VERSION,
      envelope.keyId,
      method.toUpperCase(),
      normalizedPath,
    ]);
    const contextBytes = Buffer.from(contextString, 'utf8');
    const aesKey = Buffer.from(
      hkdfSync(
        'sha256',
        sharedSecret,
        TRANSPORT_SALT,
        contextBytes,
        AES_KEY_BYTES,
      ),
    );

    const ciphertext = combined.subarray(0, -GCM_TAG_BYTES);
    const tag = combined.subarray(-GCM_TAG_BYTES);
    const decipher = createDecipheriv('aes-256-gcm', aesKey, iv);
    decipher.setAAD(contextBytes);
    decipher.setAuthTag(tag);
    const plaintext = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final(),
    ]).toString('utf8');

    const parsed = JSON.parse(plaintext) as unknown;
    if (!isPlainObject(parsed)) {
      throw new Error('Invalid decrypted transport payload');
    }
    const ts = parsed.ts;
    const nonce = parsed.nonce;
    const body = parsed.body;
    const now = Date.now();
    if (
      typeof ts !== 'number' ||
      !Number.isFinite(ts) ||
      Math.abs(now - ts) > TRANSPORT_CLOCK_SKEW_MS
    ) {
      throw new Error('Expired transport envelope');
    }
    if (typeof nonce !== 'string' || nonce.length < 16 || nonce.length > 128) {
      throw new Error('Invalid transport nonce');
    }
    if (!isPlainObject(body)) {
      throw new Error('Invalid transport body');
    }

    this.recordTransportNonce(`${envelope.keyId}:${nonce}`, now);
    return body;
  }

  private getOrCreateTransportKeyPair(keyId: string): TransportKeyPair {
    const cached = this.transportKeyPairs.get(keyId);
    if (cached) return cached;

    const masterKey = this.keys.get(keyId);
    if (!masterKey) {
      throw new Error('Transport encryption key is unavailable');
    }

    for (let attempt = 0; attempt < 8; attempt += 1) {
      const candidate = Buffer.from(
        hkdfSync(
          'sha256',
          masterKey,
          Buffer.alloc(0),
          Buffer.from(`tuvi-transport-ecdh-p256-v1:${attempt}`, 'utf8'),
          AES_KEY_BYTES,
        ),
      );
      try {
        const ecdh = createECDH('prime256v1');
        ecdh.setPrivateKey(candidate);
        const uncompressed = ecdh.getPublicKey();
        if (uncompressed.length === 65 && uncompressed[0] === 0x04) {
          const pair: TransportKeyPair = {
            privateKey: candidate,
            publicKeyJwk: {
              kty: 'EC',
              crv: 'P-256',
              x: uncompressed.subarray(1, 33).toString('base64url'),
              y: uncompressed.subarray(33, 65).toString('base64url'),
            },
          };
          this.transportKeyPairs.set(keyId, pair);
          return pair;
        }
      } catch {
        // Retry if scalar fell outside curve order [1, n-1].
      }
    }
    throw new Error('Failed to derive transport ECDH key pair');
  }

  private recordTransportNonce(cacheKey: string, now: number): void {
    const expiryCutoff = now - TRANSPORT_CLOCK_SKEW_MS;
    for (const [existingKey, seenAt] of this.seenTransportNonces.entries()) {
      if (seenAt < expiryCutoff) {
        this.seenTransportNonces.delete(existingKey);
      } else {
        break;
      }
    }
    if (this.seenTransportNonces.has(cacheKey)) {
      throw new Error('Replay detected for transport envelope');
    }
    while (this.seenTransportNonces.size >= MAX_SEEN_NONCES) {
      for (const oldestKey of this.seenTransportNonces.keys()) {
        this.seenTransportNonces.delete(oldestKey);
        break;
      }
    }
    this.seenTransportNonces.set(cacheKey, now);
  }

  private decryptPayloadWithAAD(
    data: unknown,
    getAAD: (version: ReadingEnvelopeVersion) => Buffer,
  ): unknown {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Invalid encrypted reading');
    }
    const envelope = (data as Record<string, unknown>)._enc;
    if (typeof envelope !== 'string') {
      throw new Error('Invalid encrypted reading');
    }
    const [version, keyId, ivText, tagText, ciphertextText, ...rest] =
      envelope.split(':');
    if (
      (version !== ENVELOPE_VERSION && version !== LEGACY_ENVELOPE_VERSION) ||
      !keyId ||
      !ivText ||
      !tagText ||
      !ciphertextText ||
      rest.length > 0
    ) {
      throw new Error('Unsupported encrypted reading');
    }
    const key = this.keys.get(keyId);
    if (!key) throw new Error('Reading encryption key is unavailable');

    const iv = Buffer.from(ivText, 'base64url');
    const tag = Buffer.from(tagText, 'base64url');
    const ciphertext = Buffer.from(ciphertextText, 'base64url');
    if (iv.length !== GCM_IV_BYTES || tag.length !== GCM_TAG_BYTES) {
      throw new Error('Invalid encrypted reading');
    }

    const decipher = createDecipheriv('aes-256-gcm', key, iv);
    // The caller selects resource-specific AAD. Reading V2 remains supported
    // for historical rows; Journal accepts only resource-bound V3 envelopes.
    decipher.setAAD(getAAD(version));
    decipher.setAuthTag(tag);
    const plaintext = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final(),
    ]).toString('utf8');
    return JSON.parse(plaintext) as unknown;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function isTransportEnvelopeV1(value: unknown): value is TransportEnvelopeV1 {
  if (!isPlainObject(value)) return false;
  if (value.v !== TRANSPORT_ENVELOPE_VERSION) return false;
  if (typeof value.keyId !== 'string' || !value.keyId) return false;
  if (typeof value.iv !== 'string' || typeof value.ct !== 'string') {
    return false;
  }
  const epk = value.epk;
  if (!isPlainObject(epk)) return false;
  return (
    epk.kty === 'EC' &&
    epk.crv === 'P-256' &&
    typeof epk.x === 'string' &&
    typeof epk.y === 'string'
  );
}

function isReadingPayload(value: unknown): value is ReadingPayload {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const payload = value as Record<string, unknown>;
  return (
    (payload.question === null || typeof payload.question === 'string') &&
    typeof payload.title === 'string' &&
    !!payload.data &&
    typeof payload.data === 'object' &&
    !Array.isArray(payload.data)
  );
}

function isJournalPayload(value: unknown): value is JournalPayload {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const payload = value as Record<string, unknown>;
  return (
    typeof payload.reflection === 'string' &&
    Array.isArray(payload.tags) &&
    payload.tags.length <= 5 &&
    payload.tags.every((tag) => typeof tag === 'string')
  );
}

export function decryptLegacyClientValue(
  value: string,
  userId: string,
): unknown {
  if (!value.startsWith(LEGACY_PREFIX)) return value;
  if (!userId) throw new Error('A user ID is required for legacy decryption');

  const parts = value.slice(LEGACY_PREFIX.length).split(':');
  if (parts.length !== 2 || !parts.every(isBase64)) {
    throw new Error('Invalid legacy reading ciphertext');
  }
  const [ivText, combinedText] = parts;
  const iv = Buffer.from(ivText, 'base64');
  const combined = Buffer.from(combinedText, 'base64');
  if (iv.length !== GCM_IV_BYTES || combined.length < GCM_TAG_BYTES) {
    throw new Error('Invalid legacy reading ciphertext');
  }

  const key = createLegacyClientKey(userId);
  const ciphertext = combined.subarray(0, -GCM_TAG_BYTES);
  const tag = combined.subarray(-GCM_TAG_BYTES);
  const decipher = createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const plaintext = Buffer.concat([
    decipher.update(ciphertext),
    decipher.final(),
  ]).toString('utf8');
  try {
    return JSON.parse(plaintext) as unknown;
  } catch {
    return plaintext;
  }
}

function createLegacyClientKey(userId: string): Buffer {
  return createHash('sha256')
    .update(`${userId}:${LEGACY_CLIENT_SALT}`, 'utf8')
    .digest();
}

export function decryptLegacyClientTree(
  value: unknown,
  userId: string,
): unknown {
  if (typeof value === 'string') {
    return decryptLegacyClientValue(value, userId);
  }
  if (Array.isArray(value)) {
    return value.map((item) => decryptLegacyClientTree(item, userId));
  }
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key,
      decryptLegacyClientTree(item, userId),
    ]),
  );
}

@Injectable()
export class ReadingEncryptionService extends ReadingEncryption {
  constructor(config: ConfigService) {
    super(
      config.get<string>('DATA_ENCRYPTION_KEYS'),
      config.get<string>('DATA_ENCRYPTION_ACTIVE_KEY_ID'),
      true,
    );
  }
}
