import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  Logger,
  Inject,
  OnModuleInit,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan, IsNull } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import * as path from 'path';
import * as fs from 'fs';
import * as crypto from 'crypto';
import sanitizeHtml from 'sanitize-html';
import sharp from 'sharp';
import { Note, NoteAudio, NoteImage, NoteRevision } from './note.entity';
import { NoteInvite } from './note-invite.entity';
import type {
  CreateNoteDto,
  UpdateNoteDto,
  ShareSettingsDto,
  SetNotePasswordDto,
  VerifyNotePasswordDto,
} from './dto/note-write.dto';
import { MailService } from '../mail/mail.service';
import { UsersService } from '../users/users.service';
import { ConfigService } from '@nestjs/config';
import { OBJECT_STORAGE } from '../storage/object-storage';
import type { ObjectStorage } from '../storage/object-storage';

const GUEST_MAX_CHARS = 20_480;
const USER_MAX_CHARS = 100_000;
const MAX_SERVER_HISTORY = 5;
const MAX_IMAGES_PER_NOTE = 10;
const MAX_AUDIOS_PER_NOTE = 10;
const MAX_TAGS_PER_NOTE = 12;
const MAX_TAG_LENGTH = 32;
const NOTE_IMAGE_FILENAME_PATTERN = /^[a-f0-9]{24}\.webp$/;
const NOTE_AUDIO_FILENAME_PATTERN =
  /^[a-f0-9]{24}\.(mp3|wav|ogg|opus|m4a|aac|webm|flac|3gp|amr)$/;
const INVITE_TTL_DAYS = 7;

const AUDIO_MIME_MAP: Record<string, { ext: string; mimeType: string }> = {
  'audio/mpeg': { ext: 'mp3', mimeType: 'audio/mpeg' },
  'audio/mp3': { ext: 'mp3', mimeType: 'audio/mpeg' },
  'audio/mpga': { ext: 'mp3', mimeType: 'audio/mpeg' },
  'audio/wav': { ext: 'wav', mimeType: 'audio/wav' },
  'audio/x-wav': { ext: 'wav', mimeType: 'audio/wav' },
  'audio/wave': { ext: 'wav', mimeType: 'audio/wav' },
  'audio/vnd.wave': { ext: 'wav', mimeType: 'audio/wav' },
  'audio/ogg': { ext: 'ogg', mimeType: 'audio/ogg' },
  'application/ogg': { ext: 'ogg', mimeType: 'audio/ogg' },
  'audio/opus': { ext: 'opus', mimeType: 'audio/ogg' },
  'audio/mp4': { ext: 'm4a', mimeType: 'audio/mp4' },
  'video/mp4': { ext: 'm4a', mimeType: 'audio/mp4' },
  'audio/x-m4a': { ext: 'm4a', mimeType: 'audio/mp4' },
  'audio/m4a': { ext: 'm4a', mimeType: 'audio/mp4' },
  'audio/aac': { ext: 'aac', mimeType: 'audio/aac' },
  'audio/aacp': { ext: 'aac', mimeType: 'audio/aac' },
  'audio/webm': { ext: 'webm', mimeType: 'audio/webm' },
  'video/webm': { ext: 'webm', mimeType: 'audio/webm' },
  'audio/flac': { ext: 'flac', mimeType: 'audio/flac' },
  'audio/x-flac': { ext: 'flac', mimeType: 'audio/flac' },
  'audio/3gpp': { ext: '3gp', mimeType: 'audio/3gpp' },
  'audio/3gpp2': { ext: '3gp', mimeType: 'audio/3gpp2' },
  'audio/amr': { ext: 'amr', mimeType: 'audio/amr' },
};

const AUDIO_EXT_MIME_MAP: Record<string, { ext: string; mimeType: string }> = {
  mp3: { ext: 'mp3', mimeType: 'audio/mpeg' },
  wav: { ext: 'wav', mimeType: 'audio/wav' },
  ogg: { ext: 'ogg', mimeType: 'audio/ogg' },
  opus: { ext: 'opus', mimeType: 'audio/ogg' },
  m4a: { ext: 'm4a', mimeType: 'audio/mp4' },
  mp4: { ext: 'm4a', mimeType: 'audio/mp4' },
  aac: { ext: 'aac', mimeType: 'audio/aac' },
  webm: { ext: 'webm', mimeType: 'audio/webm' },
  flac: { ext: 'flac', mimeType: 'audio/flac' },
  '3gp': { ext: '3gp', mimeType: 'audio/3gpp' },
  amr: { ext: 'amr', mimeType: 'audio/amr' },
};

@Injectable()
export class NotesService implements OnModuleInit {
  private readonly logger = new Logger(NotesService.name);
  private readonly uploadDir: string;

  constructor(
    @InjectRepository(Note)
    private readonly notesRepo: Repository<Note>,
    @InjectRepository(NoteInvite)
    private readonly inviteRepo: Repository<NoteInvite>,
    private readonly mailService: MailService,
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
    @Inject(OBJECT_STORAGE) private readonly objectStorage: ObjectStorage,
  ) {
    this.uploadDir = path.join(process.cwd(), 'uploads', 'notes');
    // Ensure upload dir exists
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async onModuleInit(): Promise<void> {
    if (typeof (this.notesRepo as { query?: unknown }).query !== 'function') {
      return;
    }
    try {
      await this.notesRepo.query(
        `ALTER TABLE notes ADD COLUMN IF NOT EXISTS note_password_hash VARCHAR(160) NULL`,
      );
      await this.notesRepo.query(
        `ALTER TABLE notes ADD COLUMN IF NOT EXISTS history JSONB NULL`,
      );
      await this.notesRepo.query(
        `ALTER TABLE notes ADD COLUMN IF NOT EXISTS audios JSONB NULL`,
      );
      await this.notesRepo.query(
        `ALTER TABLE notes ADD COLUMN IF NOT EXISTS tags JSONB NULL`,
      );
      await this.notesRepo.query(
        `UPDATE notes SET expires_at = NULL WHERE expires_at IS NOT NULL`,
      );
    } catch (error) {
      this.logger.warn(
        `Could not run notes schema check on module init: ${error instanceof Error ? error.message : String(error)}`,
      );
    }
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  private generateToken(length = 32): string {
    return crypto.randomBytes(length).toString('hex');
  }

  private extractNoteImageFilename(source: string | undefined): string | null {
    if (!source || source.length > 2048) return null;

    let pathname: string;
    try {
      pathname = new URL(source, 'https://note-image.invalid').pathname;
    } catch {
      return null;
    }

    const match = pathname.match(
      /^\/(?:uploads\/notes\/|notes\/(?:share\/[^/]+|[^/]+)\/images\/)([a-f0-9]{24}\.webp)$/,
    );
    return match?.[1] ?? null;
  }

  private getNoteImageUrl(
    noteId: string,
    filename: string,
    shareToken?: string,
  ): string {
    if (shareToken) {
      return `/notes/share/${encodeURIComponent(shareToken)}/images/${filename}`;
    }
    return `/notes/${encodeURIComponent(noteId)}/images/${filename}`;
  }

  private getNoteAudioUrl(
    noteId: string,
    filename: string,
    shareToken?: string,
  ): string {
    if (shareToken) {
      return `/notes/share/${encodeURIComponent(shareToken)}/audios/${filename}`;
    }
    return `/notes/${encodeURIComponent(noteId)}/audios/${filename}`;
  }

  private normalizeNoteTags(rawTags: unknown): string[] {
    if (!Array.isArray(rawTags)) return [];
    const seen = new Set<string>();
    const normalized: string[] = [];
    for (const raw of rawTags) {
      if (typeof raw !== 'string') continue;
      const cleaned = raw
        .trim()
        .replace(/^#+/, '')
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\p{L}\p{N}_-]/gu, '')
        .slice(0, MAX_TAG_LENGTH);
      if (cleaned && !seen.has(cleaned)) {
        seen.add(cleaned);
        normalized.push(cleaned);
        if (normalized.length >= MAX_TAGS_PER_NOTE) break;
      }
    }
    return normalized;
  }

  private sanitizeNoteContent(
    content: string | null | undefined,
    imageUrlForFilename?: (filename: string) => string,
  ): string | null | undefined {
    if (content == null) return content;
    return sanitizeHtml(content, {
      allowedTags: [
        'p',
        'br',
        'strong',
        'b',
        'em',
        'i',
        'u',
        's',
        'mark',
        'ul',
        'ol',
        'li',
        'blockquote',
        'h1',
        'h2',
        'h3',
        'h4',
        'img',
        'pre',
        'code',
        'hr',
        'a',
        'div',
        'span',
        'label',
        'input',
      ],
      allowedAttributes: {
        a: ['href', 'name', 'target', 'rel'],
        img: ['src', 'alt', 'width', 'height'],
        ul: [{ name: 'data-type', values: ['taskList'] }],
        li: [
          { name: 'data-type', values: ['taskItem'] },
          { name: 'data-checked', values: ['true', 'false'] },
        ],
        input: ['type', 'checked', 'disabled'],
        p: ['style'],
        h1: ['style'],
        h2: ['style'],
        h3: ['style'],
        h4: ['style'],
      },
      allowedStyles: {
        '*': {
          'text-align': [/^(left|right|center|justify)$/],
        },
      },
      allowedSchemes: ['http', 'https', 'mailto'],
      transformTags: {
        a: (_tagName, attributes) => ({
          tagName: 'a',
          attribs: {
            ...attributes,
            ...(attributes.target === '_blank'
              ? { rel: 'noopener noreferrer' }
              : {}),
          },
        }),
        img: (_tagName, attributes) => {
          const filename = this.extractNoteImageFilename(attributes.src);
          if (!filename) return { tagName: 'img', attribs: {} };
          const attribs: Record<string, string> = {
            src: imageUrlForFilename
              ? imageUrlForFilename(filename)
              : `/uploads/notes/${filename}`,
          };
          if (attributes.alt) attribs.alt = attributes.alt;
          for (const dimension of ['width', 'height']) {
            if (/^\d{1,4}$/.test(attributes[dimension] ?? '')) {
              attribs[dimension] = attributes[dimension];
            }
          }
          return { tagName: 'img', attribs };
        },
        input: (_tagName, attributes) => {
          if ((attributes.type ?? '').toLowerCase() !== 'checkbox') {
            return { tagName: 'input', attribs: {} };
          }
          const attribs: Record<string, string> = { type: 'checkbox' };
          if ('checked' in attributes && attributes.checked !== 'false') {
            attribs.checked = 'checked';
          }
          if ('disabled' in attributes && attributes.disabled !== 'false') {
            attribs.disabled = 'disabled';
          }
          return { tagName: 'input', attribs };
        },
      },
      exclusiveFilter: (frame) =>
        (frame.tag === 'img' && !frame.attribs.src) ||
        (frame.tag === 'input' && frame.attribs.type !== 'checkbox'),
    });
  }

  private validateContentLength(
    content: string | undefined | null,
    isUser: boolean,
  ): void {
    if (!content) return;
    const max = isUser ? USER_MAX_CHARS : GUEST_MAX_CHARS;
    // Strip HTML tags to count plain text characters
    const plain = content.replace(/<[^>]*>/g, '');
    if (plain.length > max) {
      throw new BadRequestException(
        `Nội dung vượt quá ${max.toLocaleString()} ký tự (hiện tại: ${plain.length} ký tự)`,
      );
    }
  }

  /** All notes are now stored without automatic expiration (expiresAt = null) */
  private async rebalanceUserNotes(userId: string): Promise<void> {
    const notes = await this.notesRepo.find({
      where: { userId },
      order: { createdAt: 'ASC' },
      select: { id: true, createdAt: true, expiresAt: true },
    });

    for (const note of notes) {
      if (note.expiresAt !== null && note.expiresAt !== undefined) {
        await this.notesRepo.update(note.id, { expiresAt: null });
      }
    }
  }

  private hashNotePassword(password: string): string {
    const salt = crypto.randomBytes(16).toString('hex');
    const derived = crypto.scryptSync(password, salt, 32).toString('hex');
    return `${salt}:${derived}`;
  }

  private checkNotePassword(
    password: string,
    storedHash: string | null | undefined,
  ): boolean {
    if (!storedHash) return true;
    const [salt, expectedHex] = storedHash.split(':');
    if (!salt || !expectedHex) return false;
    try {
      const derived = crypto.scryptSync(password, salt, 32);
      const expected = Buffer.from(expectedHex, 'hex');
      if (derived.length !== expected.length) return false;
      return crypto.timingSafeEqual(derived, expected);
    } catch {
      return false;
    }
  }

  private verifyNoteOwnership(
    note: Note,
    userId?: string,
    guestToken?: string,
  ): void {
    if (userId && note.userId === userId) return;
    if (guestToken && note.guestToken === guestToken) return;
    throw new ForbiddenException('Bạn không có quyền thực hiện thao tác này');
  }

  private canViewNote(
    note: Note,
    userId?: string,
    guestToken?: string,
  ): boolean {
    const isOwner =
      (!!userId && note.userId === userId) ||
      (!!guestToken && note.guestToken === guestToken);
    const isShared =
      !!userId && !!note.sharedWith?.some((s) => s.userId === userId);
    return isOwner || isShared;
  }

  private toPublicNote(
    note: Note,
    requestingUserId?: string,
    shareToken?: string,
  ) {
    const isOwner = !!requestingUserId && note.userId === requestingUserId;
    const isUserNote = !!note.userId;
    const imageUrlForFilename = (filename: string) =>
      this.getNoteImageUrl(note.id, filename, shareToken);
    const audioUrlForFilename = (filename: string) =>
      this.getNoteAudioUrl(note.id, filename, shareToken);
    return {
      id: note.id,
      title: note.title,
      content: this.sanitizeNoteContent(note.content, imageUrlForFilename),
      bgColor: note.bgColor,
      bgPattern: note.bgPattern,
      images: note.images?.map((image) => ({
        ...image,
        url: NOTE_IMAGE_FILENAME_PATTERN.test(image.filename)
          ? imageUrlForFilename(image.filename)
          : '',
      })),
      audios: note.audios?.map((audio) => ({
        ...audio,
        url: NOTE_AUDIO_FILENAME_PATTERN.test(audio.filename)
          ? audioUrlForFilename(audio.filename)
          : '',
      })),
      tags: this.normalizeNoteTags(note.tags),
      isPinned: note.isPinned,
      isArchived: note.isArchived,
      shareMode: note.shareMode,
      shareToken: note.shareToken,
      sharedWith: isOwner ? note.sharedWith : undefined,
      expiresAt: null,
      hasPassword: !!note.notePasswordHash,
      history: isUserNote
        ? (note.history ?? []).slice(0, MAX_SERVER_HISTORY).map((rev) => ({
            ...rev,
            content:
              this.sanitizeNoteContent(rev.content, imageUrlForFilename) ?? '',
          }))
        : undefined,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
      isOwner,
      isGuest: !!note.guestToken,
    };
  }

  // ─── CRUD ─────────────────────────────────────────────────────────────────

  async listNotes(userId?: string, guestToken?: string) {
    if (!userId && !guestToken) {
      throw new BadRequestException('Cần xác thực để xem notes');
    }

    const where = userId ? { userId } : { guestToken };
    const notes = await this.notesRepo.find({
      where,
      order: { isPinned: 'DESC', updatedAt: 'DESC' },
    });

    // Also include notes shared with this user
    let sharedNotes: Note[] = [];
    if (userId) {
      // Find notes where sharedWith contains this userId
      const allShared = await this.notesRepo
        .createQueryBuilder('note')
        .where(`note.shared_with @> :filter::jsonb`, {
          filter: JSON.stringify([{ userId }]),
        })
        .andWhere('note.user_id != :userId', { userId })
        .orderBy('note.updated_at', 'DESC')
        .getMany();
      sharedNotes = allShared;
    }

    return {
      notes: notes.map((n) => this.toPublicNote(n, userId)),
      sharedNotes: sharedNotes.map((n) => this.toPublicNote(n, userId)),
    };
  }

  async getNoteById(id: string, userId?: string, guestToken?: string) {
    const note = await this.notesRepo.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Không tìm thấy note');

    // Check access: owner, guest token, or shared
    if (!this.canViewNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền xem note này');
    }

    return this.toPublicNote(note, userId);
  }

  async getNoteByShareToken(shareToken: string, editorUserId?: string) {
    const note = await this.notesRepo.findOne({ where: { shareToken } });
    if (!note)
      throw new NotFoundException('Link chia sẻ không hợp lệ hoặc đã hết hạn');
    if (note.shareMode === 'none')
      throw new ForbiddenException('Note này không được chia sẻ công khai');

    return {
      ...this.toPublicNote(note, editorUserId, shareToken),
      shareMode: note.shareMode,
      canEdit: note.shareMode === 'edit',
    };
  }

  async createNote(dto: CreateNoteDto, userId?: string, guestToken?: string) {
    if (!userId && !guestToken) {
      throw new BadRequestException(
        'Cần guestToken hoặc đăng nhập để tạo note',
      );
    }

    const isUser = !!userId;
    this.validateContentLength(dto.content, isUser);

    const note = this.notesRepo.create({
      userId: userId ?? null,
      guestToken: guestToken ?? null,
      title: dto.title ?? null,
      content: this.sanitizeNoteContent(dto.content ?? null),
      bgColor: dto.bgColor ?? 'default',
      bgPattern: dto.bgPattern ?? 'none',
      images: null,
      audios: null,
      tags: this.normalizeNoteTags(dto.tags),
      shareMode: 'none',
      shareToken: null,
      isPinned: false,
      isArchived: false,
      expiresAt: null,
      notePasswordHash: null,
      history: null,
    });

    const saved = await this.notesRepo.save(note);

    // Clear any legacy TTLs for user notes
    if (userId) {
      await this.rebalanceUserNotes(userId);
    }

    return this.toPublicNote(saved, userId);
  }

  private canEditNote(
    note: Note,
    userId?: string,
    guestToken?: string,
  ): boolean {
    if (this.isOwner(note, userId, guestToken)) return true;
    if (
      userId &&
      note.sharedWith?.some(
        (s) => s.userId === userId && s.permission === 'edit',
      )
    )
      return true;
    return false;
  }

  async updateNote(
    id: string,
    dto: UpdateNoteDto,
    userId?: string,
    guestToken?: string,
  ) {
    const note = await this.notesRepo.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Không tìm thấy note');

    if (!this.canEditNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền chỉnh sửa note này');
    }

    const isUser = !!note.userId;
    if (dto.content !== undefined) {
      this.validateContentLength(dto.content, isUser);
    }

    const sanitizedNewContent =
      dto.content !== undefined
        ? this.sanitizeNoteContent(dto.content)
        : note.content;
    const newTitle = dto.title !== undefined ? dto.title : note.title;

    // For logged-in user notes (server-backed history max 5 versions), record previous revision
    // when title or content actually changes. Guest notes never store history on server.
    if (isUser) {
      const titleChanged =
        dto.title !== undefined && (dto.title ?? null) !== (note.title ?? null);
      const contentChanged =
        dto.content !== undefined &&
        (sanitizedNewContent ?? '') !== (note.content ?? '');
      const hasPreviousState =
        Boolean((note.title ?? '').trim()) ||
        Boolean((note.content ?? '').replace(/<[^>]*>/g, '').trim());

      if ((titleChanged || contentChanged) && hasPreviousState) {
        const snapshot: NoteRevision = {
          title: note.title ?? null,
          content: note.content ?? '',
          bgColor: note.bgColor ?? 'default',
          bgPattern: note.bgPattern ?? 'none',
          savedAt: (note.updatedAt ?? new Date()).toISOString(),
        };
        const existingHistory = Array.isArray(note.history) ? note.history : [];
        const latest = existingHistory[0];
        const isDuplicate =
          latest &&
          latest.title === snapshot.title &&
          latest.content === snapshot.content;
        if (!isDuplicate) {
          note.history = [snapshot, ...existingHistory].slice(
            0,
            MAX_SERVER_HISTORY,
          );
        }
      }
    } else {
      note.history = null;
    }

    Object.assign(note, {
      title: newTitle,
      content: sanitizedNewContent,
      bgColor: dto.bgColor !== undefined ? dto.bgColor : note.bgColor,
      bgPattern: dto.bgPattern !== undefined ? dto.bgPattern : note.bgPattern,
      tags:
        dto.tags !== undefined
          ? this.normalizeNoteTags(dto.tags)
          : (note.tags ?? []),
      isPinned: dto.isPinned !== undefined ? dto.isPinned : note.isPinned,
      isArchived:
        dto.isArchived !== undefined ? dto.isArchived : note.isArchived,
      expiresAt: null,
    });

    const saved = await this.notesRepo.save(note);
    return this.toPublicNote(saved, userId);
  }

  async setNotePassword(
    id: string,
    dto: SetNotePasswordDto,
    userId?: string,
    guestToken?: string,
  ) {
    const note = await this.notesRepo.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    this.verifyNoteOwnership(note, userId, guestToken);

    if (note.notePasswordHash) {
      if (
        !dto.currentPassword ||
        !this.checkNotePassword(dto.currentPassword, note.notePasswordHash)
      ) {
        throw new ForbiddenException('Mật khẩu hiện tại không đúng');
      }
    }

    const nextPassword = dto.password?.trim() || null;
    note.notePasswordHash = nextPassword
      ? this.hashNotePassword(nextPassword)
      : null;

    const saved = await this.notesRepo.save(note);
    return this.toPublicNote(saved, userId);
  }

  async verifyNotePassword(
    id: string,
    dto: VerifyNotePasswordDto,
    userId?: string,
    guestToken?: string,
  ) {
    const note = await this.notesRepo.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (!this.canViewNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền xem note này');
    }

    if (!this.checkNotePassword(dto.password ?? '', note.notePasswordHash)) {
      throw new ForbiddenException('Mật khẩu không đúng');
    }

    return {
      verified: true,
      note: this.toPublicNote(note, userId),
    };
  }

  async updateByShareToken(shareToken: string, dto: UpdateNoteDto) {
    const note = await this.notesRepo.findOne({ where: { shareToken } });
    if (!note)
      throw new NotFoundException('Không tìm thấy note hoặc link đã hết hạn');
    if (note.shareMode !== 'edit') {
      throw new ForbiddenException(
        'Note này chỉ ở chế độ xem, không thể chỉnh sửa',
      );
    }

    const isUser = !!note.userId;
    if (dto.content !== undefined) {
      this.validateContentLength(dto.content, isUser);
    }

    Object.assign(note, {
      title: dto.title !== undefined ? dto.title : note.title,
      content:
        dto.content !== undefined
          ? this.sanitizeNoteContent(dto.content)
          : note.content,
      bgColor: dto.bgColor !== undefined ? dto.bgColor : note.bgColor,
      bgPattern: dto.bgPattern !== undefined ? dto.bgPattern : note.bgPattern,
      tags:
        dto.tags !== undefined
          ? this.normalizeNoteTags(dto.tags)
          : (note.tags ?? []),
    });

    const saved = await this.notesRepo.save(note);
    return {
      ...this.toPublicNote(saved, undefined, shareToken),
      shareMode: note.shareMode,
      canEdit: true,
    };
  }

  private isOwner(note: Note, userId?: string, guestToken?: string): boolean {
    return (
      (!!userId && note.userId === userId) ||
      (!!guestToken && note.guestToken === guestToken)
    );
  }

  async claimGuestNotes(userId: string, guestToken?: string) {
    if (!guestToken) return { claimed: 0 };
    const guestNotes = await this.notesRepo.find({ where: { guestToken } });
    if (!guestNotes.length) return { claimed: 0 };
    for (const note of guestNotes) {
      note.userId = userId;
      note.guestToken = null;
      await this.notesRepo.save(note);
    }
    await this.rebalanceUserNotes(userId);
    return { claimed: guestNotes.length };
  }

  async deleteNote(
    id: string,
    userId?: string,
    guestToken?: string,
  ): Promise<void> {
    const note = await this.notesRepo.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    this.verifyNoteOwnership(note, userId, guestToken);

    // Delete associated images from disk and object storage
    if (note.images?.length) {
      for (const img of note.images) {
        const filepath = path.join(this.uploadDir, img.filename);
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
        try {
          await this.objectStorage.delete(`notes/${img.filename}`);
        } catch (error) {
          this.logger.warn(
            `Failed to delete note image from object storage: ${img.filename}`,
            error instanceof Error ? error.stack : undefined,
          );
        }
      }
    }

    // Delete associated audio files from disk and object storage
    if (note.audios?.length) {
      for (const audio of note.audios) {
        const filepath = path.join(this.uploadDir, audio.filename);
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
        try {
          await this.objectStorage.delete(`notes/${audio.filename}`);
        } catch (error) {
          this.logger.warn(
            `Failed to delete note audio from object storage: ${audio.filename}`,
            error instanceof Error ? error.stack : undefined,
          );
        }
      }
    }

    await this.notesRepo.delete(id);

    // Rebalance TTLs after delete
    if (note.userId) {
      await this.rebalanceUserNotes(note.userId);
    }
  }

  // ─── Share ────────────────────────────────────────────────────────────────

  async updateShareSettings(
    id: string,
    dto: ShareSettingsDto,
    userId?: string,
    guestToken?: string,
  ) {
    const note = await this.notesRepo.findOne({ where: { id } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    this.verifyNoteOwnership(note, userId, guestToken);

    note.shareMode = dto.shareMode;
    if (dto.shareMode !== 'none' && !note.shareToken) {
      note.shareToken = this.generateToken(24);
    }
    if (dto.shareMode === 'none') {
      note.shareToken = null;
    }

    const saved = await this.notesRepo.save(note);
    return this.toPublicNote(saved, userId);
  }

  async sendShareInvite(
    noteId: string,
    inviterUserId: string,
    inviteeEmail: string,
    permission: 'view' | 'edit',
  ) {
    const note = await this.notesRepo.findOne({ where: { id: noteId } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (note.userId !== inviterUserId)
      throw new ForbiddenException('Chỉ chủ sở hữu mới có thể chia sẻ');

    // Find invitee user
    const inviteeUser = await this.usersService.findByEmail(inviteeEmail);
    if (!inviteeUser)
      throw new NotFoundException(
        'Không tìm thấy người dùng với email này trong hệ thống',
      );

    // Check if already shared
    const alreadyShared = note.sharedWith?.some(
      (s) => s.userId === inviteeUser.id,
    );
    if (alreadyShared)
      throw new BadRequestException('Đã chia sẻ note này với người dùng này');

    // Check if invite already pending
    const existingInvite = await this.inviteRepo.findOne({
      where: { noteId, inviteeEmail, acceptedAt: IsNull() },
    });
    if (existingInvite && existingInvite.expiresAt > new Date()) {
      throw new BadRequestException(
        'Đã gửi lời mời cho email này, vui lòng đợi người nhận chấp nhận',
      );
    }

    const token = this.generateToken(32);
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + INVITE_TTL_DAYS);

    const invite = this.inviteRepo.create({
      noteId,
      inviterUserId,
      inviteeEmail,
      token,
      permission,
      expiresAt,
      acceptedAt: null,
    });
    await this.inviteRepo.save(invite);

    // Send invite email
    await this.sendInviteEmail(
      inviteeEmail,
      inviteeUser.displayName || inviteeEmail,
      token,
      note.title || 'Untitled Note',
      permission,
    );

    return { success: true, message: `Đã gửi lời mời tới ${inviteeEmail}` };
  }

  async acceptInvite(token: string, acceptingUserId: string) {
    const invite = await this.inviteRepo.findOne({ where: { token } });
    if (!invite) throw new NotFoundException('Lời mời không hợp lệ');
    if (invite.acceptedAt)
      throw new BadRequestException('Lời mời này đã được chấp nhận');
    if (invite.expiresAt < new Date())
      throw new BadRequestException('Lời mời đã hết hạn');

    // Verify accepting user matches invitee email
    const acceptingUser = await this.usersService.findById(acceptingUserId);
    if (!acceptingUser || acceptingUser.email !== invite.inviteeEmail) {
      throw new ForbiddenException(
        'Lời mời này không dành cho tài khoản của bạn',
      );
    }

    const note = await this.notesRepo.findOne({ where: { id: invite.noteId } });
    if (!note) throw new NotFoundException('Note không còn tồn tại');

    // Add to sharedWith
    const sharedWith = note.sharedWith ?? [];
    if (!sharedWith.some((s) => s.userId === acceptingUserId)) {
      sharedWith.push({
        userId: acceptingUserId,
        permission: invite.permission,
      });
      note.sharedWith = sharedWith;
      await this.notesRepo.save(note);
    }

    invite.acceptedAt = new Date();
    await this.inviteRepo.save(invite);

    return { success: true, noteId: note.id };
  }

  async removeSharedUser(
    noteId: string,
    targetUserId: string,
    ownerUserId: string,
  ) {
    const note = await this.notesRepo.findOne({ where: { id: noteId } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (note.userId !== ownerUserId)
      throw new ForbiddenException('Chỉ chủ sở hữu mới có thể xoá quyền');

    note.sharedWith = (note.sharedWith ?? []).filter(
      (s) => s.userId !== targetUserId,
    );
    await this.notesRepo.save(note);
    return { success: true };
  }

  // ─── Image Upload ──────────────────────────────────────────────────────────

  private async processImageUpload(
    note: Note,
    file: Express.Multer.File,
    shareToken?: string,
  ): Promise<{ image: NoteImage }> {
    const currentImages = note.images ?? [];
    if (currentImages.length >= MAX_IMAGES_PER_NOTE) {
      throw new BadRequestException(
        `Mỗi note chỉ được tối đa ${MAX_IMAGES_PER_NOTE} hình ảnh`,
      );
    }

    // Compress to 720p using sharp
    const filename = `${crypto.randomBytes(12).toString('hex')}.webp`;
    const objectKey = `notes/${filename}`;

    const resized = await sharp(file.buffer)
      .resize({
        width: 1280,
        height: 720,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 82 })
      .toBuffer();

    const metadata = await sharp(resized).metadata();
    const image: NoteImage = {
      filename,
      url: this.getNoteImageUrl(note.id, filename),
      width: metadata.width ?? 0,
      height: metadata.height ?? 0,
      size: resized.length,
    };

    await this.objectStorage.put(objectKey, resized, 'image/webp');
    note.images = [...currentImages, image];
    try {
      await this.notesRepo.save(note);
    } catch (error) {
      note.images = currentImages.length > 0 ? [...currentImages] : null;
      try {
        await this.objectStorage.delete(objectKey);
      } catch (cleanupError) {
        this.logger.warn(
          `Failed to clean up an unreferenced note image after database save failed: ${filename}`,
          cleanupError instanceof Error ? cleanupError.stack : undefined,
        );
      }
      throw error;
    }

    return {
      image: {
        ...image,
        url: this.getNoteImageUrl(note.id, filename, shareToken),
      },
    };
  }

  private async readNoteImage(note: Note, filename: string): Promise<Buffer> {
    if (
      !NOTE_IMAGE_FILENAME_PATTERN.test(filename) ||
      !note.images?.some((image) => image.filename === filename)
    ) {
      throw new NotFoundException('Không tìm thấy hình ảnh');
    }

    const storedImage = await this.objectStorage.get(`notes/${filename}`);
    if (storedImage) return storedImage;

    // Images uploaded before object storage was enabled remain on local disk.
    try {
      return await fs.promises.readFile(path.join(this.uploadDir, filename));
    } catch (error) {
      if (isMissingFile(error)) {
        throw new NotFoundException('Không tìm thấy hình ảnh');
      }
      throw error;
    }
  }

  async getImage(
    noteId: string,
    filename: string,
    userId?: string,
    guestToken?: string,
  ): Promise<Buffer> {
    const note = await this.notesRepo.findOne({ where: { id: noteId } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (!this.canViewNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền xem note này');
    }
    return this.readNoteImage(note, filename);
  }

  async getImageByShareToken(
    shareToken: string,
    filename: string,
  ): Promise<Buffer> {
    const note = await this.notesRepo.findOne({ where: { shareToken } });
    if (!note)
      throw new NotFoundException('Link chia sẻ không hợp lệ hoặc đã hết hạn');
    if (note.shareMode === 'none') {
      throw new ForbiddenException('Note này không được chia sẻ công khai');
    }
    return this.readNoteImage(note, filename);
  }

  private async processImageDelete(
    note: Note,
    imageIndex: number,
  ): Promise<{ success: boolean }> {
    const previousImages = note.images;
    const images = [...(previousImages ?? [])];
    if (imageIndex < 0 || imageIndex >= images.length) {
      throw new BadRequestException('Index hình ảnh không hợp lệ');
    }

    const [removed] = images.splice(imageIndex, 1);
    note.images = images.length > 0 ? images : null;
    try {
      await this.notesRepo.save(note);
    } catch (error) {
      note.images = previousImages;
      throw error;
    }

    // Remove bytes only after metadata is committed, so a DB failure can never
    // leave a still-referenced image deleted from storage.
    try {
      await this.objectStorage.delete(`notes/${removed.filename}`);
      await fs.promises.rm(path.join(this.uploadDir, removed.filename), {
        force: true,
      });
    } catch (error) {
      this.logger.warn(
        `Note image metadata was deleted but storage cleanup failed: ${removed.filename}`,
        error instanceof Error ? error.stack : undefined,
      );
    }
    return { success: true };
  }

  async uploadImage(
    noteId: string,
    file: Express.Multer.File,
    userId?: string,
    guestToken?: string,
  ): Promise<{ image: NoteImage }> {
    const note = await this.notesRepo.findOne({ where: { id: noteId } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (!this.canEditNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền thực hiện thao tác này');
    }
    return this.processImageUpload(note, file);
  }

  async deleteImage(
    noteId: string,
    imageIndex: number,
    userId?: string,
    guestToken?: string,
  ) {
    const note = await this.notesRepo.findOne({ where: { id: noteId } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (!this.canEditNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền thực hiện thao tác này');
    }
    return this.processImageDelete(note, imageIndex);
  }

  async uploadImageByShareToken(
    shareToken: string,
    file: Express.Multer.File,
  ): Promise<{ image: NoteImage }> {
    const note = await this.notesRepo.findOne({ where: { shareToken } });
    if (!note)
      throw new NotFoundException('Không tìm thấy note hoặc link đã hết hạn');
    if (note.shareMode !== 'edit') {
      throw new ForbiddenException(
        'Note này chỉ ở chế độ xem, không thể upload ảnh',
      );
    }
    return this.processImageUpload(note, file, shareToken);
  }

  async deleteImageByShareToken(
    shareToken: string,
    imageIndex: number,
  ): Promise<{ success: boolean }> {
    const note = await this.notesRepo.findOne({ where: { shareToken } });
    if (!note)
      throw new NotFoundException('Không tìm thấy note hoặc link đã hết hạn');
    if (note.shareMode !== 'edit') {
      throw new ForbiddenException(
        'Note này chỉ ở chế độ xem, không thể xoá ảnh',
      );
    }
    return this.processImageDelete(note, imageIndex);
  }

  // ─── Audio Upload ──────────────────────────────────────────────────────────

  private resolveAudioType(file: Express.Multer.File): {
    ext: string;
    mimeType: string;
  } {
    const baseMime = (file.mimetype || '').split(';')[0].trim().toLowerCase();
    const mapped = AUDIO_MIME_MAP[baseMime];
    if (mapped) return mapped;

    if (baseMime === 'application/octet-stream' || !baseMime) {
      const ext = path
        .extname(file.originalname || '')
        .toLowerCase()
        .replace(/^\./, '');
      const byExt = AUDIO_EXT_MIME_MAP[ext];
      if (byExt) return byExt;
    }

    throw new BadRequestException(
      'Chỉ hỗ trợ tệp âm thanh MP3, WAV, OGG, M4A, AAC, WebM, FLAC',
    );
  }

  private async processAudioUpload(
    note: Note,
    file: Express.Multer.File,
    shareToken?: string,
  ): Promise<{ audio: NoteAudio }> {
    const currentAudios = note.audios ?? [];
    if (currentAudios.length >= MAX_AUDIOS_PER_NOTE) {
      throw new BadRequestException(
        `Mỗi note chỉ được tối đa ${MAX_AUDIOS_PER_NOTE} tệp âm thanh`,
      );
    }

    const { ext, mimeType: normalizedMimeType } = this.resolveAudioType(file);
    const filename = `${crypto.randomBytes(12).toString('hex')}.${ext}`;
    const objectKey = `notes/${filename}`;
    const sanitizedOriginalName = path
      .basename(file.originalname || filename)
      .slice(0, 160);

    const audio: NoteAudio = {
      filename,
      url: this.getNoteAudioUrl(note.id, filename),
      originalName: sanitizedOriginalName,
      mimeType: normalizedMimeType,
      size: file.buffer.length,
    };

    await this.objectStorage.put(objectKey, file.buffer, normalizedMimeType);
    note.audios = [...currentAudios, audio];
    try {
      await this.notesRepo.save(note);
    } catch (error) {
      note.audios = currentAudios.length > 0 ? [...currentAudios] : null;
      try {
        await this.objectStorage.delete(objectKey);
      } catch (cleanupError) {
        this.logger.warn(
          `Failed to clean up an unreferenced note audio after database save failed: ${filename}`,
          cleanupError instanceof Error ? cleanupError.stack : undefined,
        );
      }
      throw error;
    }

    return {
      audio: {
        ...audio,
        url: this.getNoteAudioUrl(note.id, filename, shareToken),
      },
    };
  }

  private async readNoteAudio(
    note: Note,
    filename: string,
  ): Promise<{ buffer: Buffer; mimeType: string }> {
    const audioItem = NOTE_AUDIO_FILENAME_PATTERN.test(filename)
      ? note.audios?.find((audio) => audio.filename === filename)
      : undefined;
    if (!audioItem) {
      throw new NotFoundException('Không tìm thấy tệp âm thanh');
    }

    const mimeType = audioItem.mimeType || 'audio/mpeg';
    const storedAudio = await this.objectStorage.get(`notes/${filename}`);
    if (storedAudio) {
      return { buffer: storedAudio, mimeType };
    }

    try {
      const buffer = await fs.promises.readFile(
        path.join(this.uploadDir, filename),
      );
      return { buffer, mimeType };
    } catch (error) {
      if (isMissingFile(error)) {
        throw new NotFoundException('Không tìm thấy tệp âm thanh');
      }
      throw error;
    }
  }

  async getAudio(
    noteId: string,
    filename: string,
    userId?: string,
    guestToken?: string,
  ): Promise<{ buffer: Buffer; mimeType: string }> {
    const note = await this.notesRepo.findOne({ where: { id: noteId } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (!this.canViewNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền xem note này');
    }
    return this.readNoteAudio(note, filename);
  }

  async getAudioByShareToken(
    shareToken: string,
    filename: string,
  ): Promise<{ buffer: Buffer; mimeType: string }> {
    const note = await this.notesRepo.findOne({ where: { shareToken } });
    if (!note)
      throw new NotFoundException('Link chia sẻ không hợp lệ hoặc đã hết hạn');
    if (note.shareMode === 'none') {
      throw new ForbiddenException('Note này không được chia sẻ công khai');
    }
    return this.readNoteAudio(note, filename);
  }

  private async processAudioDelete(
    note: Note,
    audioIndex: number,
  ): Promise<{ success: boolean }> {
    const previousAudios = note.audios;
    const audios = [...(previousAudios ?? [])];
    if (audioIndex < 0 || audioIndex >= audios.length) {
      throw new BadRequestException('Index tệp âm thanh không hợp lệ');
    }

    const [removed] = audios.splice(audioIndex, 1);
    note.audios = audios.length > 0 ? audios : null;
    try {
      await this.notesRepo.save(note);
    } catch (error) {
      note.audios = previousAudios;
      throw error;
    }

    try {
      await this.objectStorage.delete(`notes/${removed.filename}`);
      await fs.promises.rm(path.join(this.uploadDir, removed.filename), {
        force: true,
      });
    } catch (error) {
      this.logger.warn(
        `Note audio metadata was deleted but storage cleanup failed: ${removed.filename}`,
        error instanceof Error ? error.stack : undefined,
      );
    }
    return { success: true };
  }

  async uploadAudio(
    noteId: string,
    file: Express.Multer.File,
    userId?: string,
    guestToken?: string,
  ): Promise<{ audio: NoteAudio }> {
    const note = await this.notesRepo.findOne({ where: { id: noteId } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (!this.canEditNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền thực hiện thao tác này');
    }
    return this.processAudioUpload(note, file);
  }

  async deleteAudio(
    noteId: string,
    audioIndex: number,
    userId?: string,
    guestToken?: string,
  ): Promise<{ success: boolean }> {
    const note = await this.notesRepo.findOne({ where: { id: noteId } });
    if (!note) throw new NotFoundException('Không tìm thấy note');
    if (!this.canEditNote(note, userId, guestToken)) {
      throw new ForbiddenException('Bạn không có quyền thực hiện thao tác này');
    }
    return this.processAudioDelete(note, audioIndex);
  }

  async uploadAudioByShareToken(
    shareToken: string,
    file: Express.Multer.File,
  ): Promise<{ audio: NoteAudio }> {
    const note = await this.notesRepo.findOne({ where: { shareToken } });
    if (!note)
      throw new NotFoundException('Không tìm thấy note hoặc link đã hết hạn');
    if (note.shareMode !== 'edit') {
      throw new ForbiddenException(
        'Note này chỉ ở chế độ xem, không thể upload âm thanh',
      );
    }
    return this.processAudioUpload(note, file, shareToken);
  }

  async deleteAudioByShareToken(
    shareToken: string,
    audioIndex: number,
  ): Promise<{ success: boolean }> {
    const note = await this.notesRepo.findOne({ where: { shareToken } });
    if (!note)
      throw new NotFoundException('Không tìm thấy note hoặc link đã hết hạn');
    if (note.shareMode !== 'edit') {
      throw new ForbiddenException(
        'Note này chỉ ở chế độ xem, không thể xoá âm thanh',
      );
    }
    return this.processAudioDelete(note, audioIndex);
  }

  // ─── Mail ─────────────────────────────────────────────────────────────────

  private async sendInviteEmail(
    to: string,
    displayName: string,
    token: string,
    noteTitle: string,
    permission: 'view' | 'edit',
  ) {
    const noteAppUrl = this.configService.get<string>('NOTE_APP_URL');
    const configuredAppBase = this.configService.get<string>('APP_BASE_URL');
    const acceptLink = noteAppUrl
      ? `${noteAppUrl.replace(/\/+$/, '')}/invite/${token}`
      : configuredAppBase
        ? `${configuredAppBase.replace(/\/+$/, '')}${configuredAppBase.includes('note.') ? '' : '/note'}/invite/${token}`
        : `https://note.huyenhocapp.com/invite/${token}`;
    const permLabel = permission === 'edit' ? 'chỉnh sửa' : 'xem';
    const fromAddress = this.configService.get<string>(
      'SMTP_FROM',
      '"vInfi SSO" <admin@vunph.id.vn>',
    );

    const html = `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: 'Segoe UI', Tahoma, sans-serif; background-color: #0f0f14; color: #e8e8f0; margin: 0; padding: 40px 20px; }
        .container { max-width: 520px; margin: 0 auto; background: #1a1a24; border: 1px solid rgba(255,255,255,0.1); border-radius: 16px; padding: 36px; box-shadow: 0 20px 40px rgba(0,0,0,0.5); }
        .logo { text-align: center; margin-bottom: 24px; font-size: 28px; font-weight: bold; color: #34d399; }
        h2 { color: #ffffff; font-size: 20px; margin-bottom: 16px; }
        p { color: #a0a0b0; line-height: 1.6; font-size: 15px; margin-bottom: 16px; }
        .note-box { background: rgba(52,211,153,0.08); border: 1px solid rgba(52,211,153,0.25); border-radius: 8px; padding: 12px 16px; margin: 16px 0; }
        .note-box strong { color: #34d399; }
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #059669, #34d399); color: #ffffff !important; text-decoration: none; border-radius: 10px; font-weight: 600; font-size: 16px; box-shadow: 0 8px 20px rgba(52,211,153,0.3); }
        .expire-notice { font-size: 13px; color: #888899; text-align: center; margin-top: 24px; }
        .footer { text-align: center; font-size: 12px; color: #666677; margin-top: 32px; border-top: 1px solid rgba(255,255,255,0.08); padding-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo">📝 NoteNow</div>
        <h2>Xin chào ${displayName},</h2>
        <p>Bạn đã được mời <strong>${permLabel}</strong> một ghi chú trên <strong>NoteNow</strong>:</p>
        <div class="note-box">
          <strong>📝 ${noteTitle}</strong>
        </div>
        <p>Bấm vào nút bên dưới để chấp nhận lời mời và xem ghi chú:</p>
        <div class="btn-container">
          <a href="${acceptLink}" class="btn" target="_blank">Chấp nhận lời mời</a>
        </div>
        <p class="expire-notice">⚠️ Lời mời có hiệu lực trong <strong>${INVITE_TTL_DAYS} ngày</strong>. Bạn cần đăng nhập vào tài khoản có email này để chấp nhận.</p>
        <div class="footer">
          <p>© 2026 vInfi — NoteNow</p>
        </div>
      </div>
    </body>
    </html>`;

    try {
      await this.mailService.sendMail({
        from: fromAddress,
        to,
        subject: `📝 [NoteNow] Bạn được mời ${permLabel} ghi chú "${noteTitle}"`,
        html,
      });
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Unknown email delivery error';
      this.logger.error(
        `Failed to send invite email to ${to}: ${errorMessage}`,
      );
      // Don't throw — invite is still created, user can resend
    }
  }

  // ─── Cron Cleanup ──────────────────────────────────────────────────────────

  @Cron(CronExpression.EVERY_DAY_AT_3AM)
  async cleanupExpiredNotes() {
    const now = new Date();
    // Automatic note expiration / 30-day & 60-day deletion is disabled; all notes are kept permanently.
    // Only clean up expired share invitations.
    const deletedInvites = await this.inviteRepo.delete({
      expiresAt: LessThan(now),
      acceptedAt: IsNull(),
    });
    this.logger.log(
      `[Cron] Cleaned up ${deletedInvites.affected ?? 0} expired invites`,
    );
  }
}

function isMissingFile(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'ENOENT'
  );
}
