jest.mock('@nestjs/schedule', () => ({
  Cron: () => () => {},
  CronExpression: {
    EVERY_DAY_AT_3AM: '0 3 * * *',
  },
}));

import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { BadRequestException, ForbiddenException } from '@nestjs/common';
import type {
  FindManyOptions,
  FindOneOptions,
  FindOptionsWhere,
} from 'typeorm';
import { NotesService } from './notes.service';
import { Note } from './note.entity';
import { NoteInvite } from './note-invite.entity';
import sharp from 'sharp';
import { MailService } from '../mail/mail.service';
import { UsersService } from '../users/users.service';
import { OBJECT_STORAGE } from '../storage/object-storage';
import type { User } from '../users/user.entity';

type TestNote = Pick<Note, 'id'> & Partial<Note>;
type TestInvite = Pick<NoteInvite, 'token'> & Partial<NoteInvite>;
type TestUser = Pick<User, 'id' | 'email' | 'displayName'>;

type NotesQueryBuilderMock = {
  where: jest.Mock<NotesQueryBuilderMock, [string, Record<string, string>?]>;
  andWhere: jest.Mock<NotesQueryBuilderMock, [string, Record<string, string>?]>;
  orderBy: jest.Mock<NotesQueryBuilderMock, [string, string?]>;
  getMany: jest.Mock<Promise<TestNote[]>, []>;
};

type NotesRepositoryMock = {
  create: jest.Mock<Partial<Note>, [Partial<Note>]>;
  save: jest.Mock<Promise<TestNote>, [Partial<Note>]>;
  find: jest.Mock<Promise<TestNote[]>, [FindManyOptions<Note>?]>;
  findOne: jest.Mock<Promise<Partial<Note> | null>, [FindOneOptions<Note>]>;
  count: jest.Mock<Promise<number>, [FindManyOptions<Note>?]>;
  delete: jest.Mock<
    Promise<{ affected: number | null }>,
    [string | FindOptionsWhere<Note>]
  >;
  update: jest.Mock<
    Promise<{ affected: number | null }>,
    [string | FindOptionsWhere<Note>, Partial<Note>]
  >;
  createQueryBuilder: jest.Mock<NotesQueryBuilderMock, [string?]>;
};

type InviteRepositoryMock = {
  create: jest.Mock<Partial<NoteInvite>, [Partial<NoteInvite>]>;
  save: jest.Mock<Promise<TestInvite>, [Partial<NoteInvite>]>;
  findOne: jest.Mock<
    Promise<Partial<NoteInvite> | null>,
    [FindOneOptions<NoteInvite>]
  >;
  delete: jest.Mock<
    Promise<{ affected: number | null }>,
    [FindOptionsWhere<NoteInvite>]
  >;
};

type UsersServiceMock = {
  findByEmail: jest.Mock<Promise<TestUser | null>, [string]>;
  findById: jest.Mock<Promise<TestUser | null>, [string]>;
};

type ConfigServiceMock = {
  get: jest.Mock<string | undefined, [string, string?]>;
};

type ObjectStorageMock = {
  put: jest.Mock<Promise<void>, [string, Buffer, string]>;
  get: jest.Mock<Promise<Buffer | null>, [string]>;
  delete: jest.Mock<Promise<void>, [string]>;
};

describe('NotesService', () => {
  let service: NotesService;
  let mockNotesRepo: NotesRepositoryMock;
  let mockInviteRepo: InviteRepositoryMock;
  let mockMailService: jest.Mocked<Pick<MailService, 'sendMail'>>;
  let mockUsersService: UsersServiceMock;
  let mockConfigService: ConfigServiceMock;
  let mockObjectStorage: ObjectStorageMock;

  beforeEach(async () => {
    const queryBuilder: NotesQueryBuilderMock = {
      where: jest.fn<
        NotesQueryBuilderMock,
        [string, Record<string, string>?]
      >(),
      andWhere: jest.fn<
        NotesQueryBuilderMock,
        [string, Record<string, string>?]
      >(),
      orderBy: jest.fn<NotesQueryBuilderMock, [string, string?]>(),
      getMany: jest.fn<Promise<TestNote[]>, []>().mockResolvedValue([]),
    };
    queryBuilder.where.mockReturnValue(queryBuilder);
    queryBuilder.andWhere.mockReturnValue(queryBuilder);
    queryBuilder.orderBy.mockReturnValue(queryBuilder);

    mockNotesRepo = {
      create: jest.fn<Partial<Note>, [Partial<Note>]>((dto) => ({ ...dto })),
      save: jest.fn<Promise<TestNote>, [Partial<Note>]>((entity) =>
        Promise.resolve({ ...entity, id: entity.id ?? 'note-1' }),
      ),
      find: jest
        .fn<Promise<TestNote[]>, [FindManyOptions<Note>?]>()
        .mockResolvedValue([]),
      findOne: jest.fn<Promise<Partial<Note> | null>, [FindOneOptions<Note>]>(),
      count: jest
        .fn<Promise<number>, [FindManyOptions<Note>?]>()
        .mockResolvedValue(0),
      delete: jest
        .fn<
          Promise<{ affected: number | null }>,
          [string | FindOptionsWhere<Note>]
        >()
        .mockResolvedValue({ affected: 1 }),
      update: jest
        .fn<
          Promise<{ affected: number | null }>,
          [string | FindOptionsWhere<Note>, Partial<Note>]
        >()
        .mockResolvedValue({ affected: 1 }),
      createQueryBuilder: jest
        .fn<NotesQueryBuilderMock, [string?]>()
        .mockReturnValue(queryBuilder),
    };

    mockInviteRepo = {
      create: jest.fn<Partial<NoteInvite>, [Partial<NoteInvite>]>((dto) => ({
        ...dto,
      })),
      save: jest.fn<Promise<TestInvite>, [Partial<NoteInvite>]>((entity) =>
        Promise.resolve({ ...entity, token: entity.token ?? 'invite-token' }),
      ),
      findOne: jest.fn<
        Promise<Partial<NoteInvite> | null>,
        [FindOneOptions<NoteInvite>]
      >(),
      delete: jest
        .fn<
          Promise<{ affected: number | null }>,
          [FindOptionsWhere<NoteInvite>]
        >()
        .mockResolvedValue({ affected: 1 }),
    };

    mockMailService = {
      sendMail: jest
        .fn<
          ReturnType<MailService['sendMail']>,
          Parameters<MailService['sendMail']>
        >()
        .mockResolvedValue(undefined),
    };

    mockUsersService = {
      findByEmail: jest.fn<Promise<TestUser | null>, [string]>(),
      findById: jest.fn<Promise<TestUser | null>, [string]>(),
    };

    mockConfigService = {
      get: jest.fn<string | undefined, [string, string?]>(
        (_key, defaultValue) => defaultValue,
      ),
    };

    mockObjectStorage = {
      put: jest
        .fn<Promise<void>, [string, Buffer, string]>()
        .mockResolvedValue(undefined),
      get: jest.fn<Promise<Buffer | null>, [string]>().mockResolvedValue(null),
      delete: jest.fn<Promise<void>, [string]>().mockResolvedValue(undefined),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotesService,
        { provide: getRepositoryToken(Note), useValue: mockNotesRepo },
        { provide: getRepositoryToken(NoteInvite), useValue: mockInviteRepo },
        { provide: MailService, useValue: mockMailService },
        { provide: UsersService, useValue: mockUsersService },
        { provide: ConfigService, useValue: mockConfigService },
        { provide: OBJECT_STORAGE, useValue: mockObjectStorage },
      ],
    }).compile();

    service = module.get<NotesService>(NotesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('uses the note.huyenhocapp.com NoteNow URL for invite links by default', async () => {
    mockNotesRepo.findOne.mockResolvedValue({
      id: 'note-1',
      userId: 'owner-1',
      title: 'Shared note',
      sharedWith: [],
    });
    mockUsersService.findByEmail.mockResolvedValue({
      id: 'invitee-1',
      email: 'reader@example.test',
      displayName: 'Reader',
    });
    mockInviteRepo.findOne.mockResolvedValue(null);

    await service.sendShareInvite(
      'note-1',
      'owner-1',
      'reader@example.test',
      'view',
    );

    const token = mockInviteRepo.save.mock.calls[0]?.[0].token;
    const sentMail = mockMailService.sendMail.mock.calls[0]?.[0];
    expect(sentMail?.html).toContain(
      `https://note.huyenhocapp.com/invite/${token}`,
    );
  });

  describe('Character Limit Validation (10x limit)', () => {
    it('should allow guest note with <= 20480 chars', async () => {
      const content = 'a'.repeat(20_480);
      await expect(
        service.createNote({ content }, undefined, 'guest-token-1'),
      ).resolves.toBeDefined();
    });

    it('should throw BadRequestException if guest note exceeds 20480 chars', async () => {
      const content = 'a'.repeat(20_481);
      await expect(
        service.createNote({ content }, undefined, 'guest-token-1'),
      ).rejects.toThrow(BadRequestException);
    });

    it('should allow logged-in user note with <= 100000 chars', async () => {
      const content = 'a'.repeat(100_000);
      mockNotesRepo.find.mockResolvedValue([]);
      await expect(
        service.createNote({ content }, 'user-1', undefined),
      ).resolves.toBeDefined();
    });

    it('should throw BadRequestException if user note exceeds 100000 chars', async () => {
      const content = 'a'.repeat(100_001);
      await expect(
        service.createNote({ content }, 'user-1', undefined),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('Rich text sanitization', () => {
    it('strips script tags and event handlers on write and read', async () => {
      const result = await service.createNote(
        { content: '<p onclick="alert(1)">Hello</p><script>alert(2)</script>' },
        undefined,
        'guest-token-1',
      );
      expect(result.content).toContain('Hello');
      expect(result.content).not.toMatch(/script|onclick|alert\(/i);
      expect(mockNotesRepo.save).toHaveBeenCalledWith(
        expect.objectContaining({
          content: '<p>Hello</p>',
        }),
      );
    });

    it('sanitizes legacy stored HTML before returning it', async () => {
      mockNotesRepo.findOne.mockResolvedValue({
        id: 'note-legacy',
        userId: 'user-1',
        content:
          '<p onmouseover="alert(1)">Old note</p><script>alert(2)</script>',
      });

      const note = await service.getNoteById('note-legacy', 'user-1');

      expect(note.content).toBe('<p>Old note</p>');
      expect(note.content).not.toMatch(/script|onmouseover|alert\(/i);
    });

    it('preserves taskList, taskItem, and checkbox inputs while stripping unsafe inputs and attributes', async () => {
      const rawHtml = [
        '<ul data-type="taskList">',
        '<li data-type="taskItem" data-checked="true" onclick="alert(1)"><label><input type="checkbox" checked name="steal" value="x" formaction="javascript:alert(1)"></label><div><p>Done item</p></div></li>',
        '<li data-type="taskItem" data-checked="false"><label><input type="checkbox"></label><div><p>Pending item</p></div></li>',
        '</ul>',
        '<input type="password" value="secret">',
        '<input type="text" onfocus="alert(2)">',
        '<img src="x" onerror="alert(3)">',
      ].join('');

      const created = await service.createNote(
        { content: rawHtml },
        undefined,
        'guest-token-1',
      );

      expect(created.content).toContain('<ul data-type="taskList">');
      expect(created.content).toContain(
        '<li data-type="taskItem" data-checked="true">',
      );
      expect(created.content).toContain(
        '<li data-type="taskItem" data-checked="false">',
      );
      expect(created.content).toContain(
        '<input type="checkbox" checked="checked" />',
      );
      expect(created.content).toContain('<input type="checkbox" />');
      expect(created.content).not.toMatch(
        /password|type="text"|name=|value=|formaction|onclick|onfocus|onerror/i,
      );
    });
  });

  describe('Note Tags Normalization', () => {
    it('normalizes tags on create and update, strips #, caps at 12 tags and 32 chars, and defaults null to []', async () => {
      const manyRawTags = [
        ' #Công Việc ',
        'công-việc',
        '##Tài Chính!',
        'a'.repeat(50),
        ...Array.from({ length: 15 }, (_, idx) => `#tag_${idx + 1}`),
      ];

      const created = await service.createNote(
        { title: 'Tagged Note', tags: manyRawTags },
        undefined,
        'guest-token-1',
      );

      expect(created.tags).toHaveLength(12);
      expect(created.tags[0]).toBe('công-việc');
      expect(created.tags[1]).toBe('tài-chính');
      expect(created.tags[2]).toBe('a'.repeat(32));

      let storedNote: Partial<Note> = {
        id: 'note-tags-1',
        userId: 'user-1',
        title: 'Untagged legacy note',
        tags: null,
      };
      mockNotesRepo.findOne.mockImplementation(() =>
        Promise.resolve(storedNote),
      );
      mockNotesRepo.save.mockImplementation((entity) => {
        storedNote = { ...storedNote, ...entity };
        return Promise.resolve(storedNote as TestNote);
      });

      const legacyRead = await service.getNoteById('note-tags-1', 'user-1');
      expect(legacyRead.tags).toEqual([]);

      const updated = await service.updateNote(
        'note-tags-1',
        { tags: ['#Nghiệm Lý', '  #hoc-tap  ', '###'] },
        'user-1',
      );
      expect(updated.tags).toEqual(['nghiệm-lý', 'hoc-tap']);
    });
  });

  describe('No Auto-Expiration Policy', () => {
    it('should keep guest note with null expiresAt (no 30/60-day auto-delete)', async () => {
      const result = await service.createNote(
        { title: 'Guest Note' },
        undefined,
        'guest-token-1',
      );
      expect(result.expiresAt).toBeNull();
    });

    it('should keep all user notes with null expiresAt regardless of count', async () => {
      const mockNotes = Array.from({ length: 35 }, (_, i) => ({
        id: `n-${i + 1}`,
        createdAt: new Date(Date.now() + i * 1000),
        expiresAt: i === 30 ? new Date() : null,
      }));
      mockNotesRepo.find.mockResolvedValue(mockNotes);

      const result = await service.createNote(
        { title: 'Note 36' },
        'user-1',
        undefined,
      );
      expect(result.expiresAt).toBeNull();
      // Any legacy note with expiresAt is cleared to null
      expect(mockNotesRepo.update).toHaveBeenCalledWith('n-31', {
        expiresAt: null,
      });
    });
  });

  describe('Direct Note Password & Server History (Max 5)', () => {
    it('should set, verify, and remove direct note password', async () => {
      let storedNote: Partial<Note> = {
        id: 'note-pw-1',
        userId: 'user-1',
        title: 'Secret Note',
        content: '<p>Top secret</p>',
        notePasswordHash: null,
      };
      mockNotesRepo.findOne.mockImplementation(() =>
        Promise.resolve(storedNote),
      );
      mockNotesRepo.save.mockImplementation((entity) => {
        storedNote = { ...storedNote, ...entity };
        return Promise.resolve(storedNote as TestNote);
      });

      const locked = await service.setNotePassword(
        'note-pw-1',
        { password: 'my-secret-password' },
        'user-1',
      );
      expect(locked.hasPassword).toBe(true);

      await expect(
        service.verifyNotePassword(
          'note-pw-1',
          { password: 'wrong-password' },
          'user-1',
        ),
      ).rejects.toThrow(ForbiddenException);

      const verified = await service.verifyNotePassword(
        'note-pw-1',
        { password: 'my-secret-password' },
        'user-1',
      );
      expect(verified.verified).toBe(true);

      // Removing password requires currentPassword
      await expect(
        service.setNotePassword(
          'note-pw-1',
          { password: null, currentPassword: 'wrong' },
          'user-1',
        ),
      ).rejects.toThrow(ForbiddenException);

      const unlocked = await service.setNotePassword(
        'note-pw-1',
        { password: null, currentPassword: 'my-secret-password' },
        'user-1',
      );
      expect(unlocked.hasPassword).toBe(false);
    });

    it('should cap server history at 5 revisions for logged-in users and keep guest history empty on server', async () => {
      let userNote: Partial<Note> = {
        id: 'note-hist-1',
        userId: 'user-1',
        title: 'V0',
        content: '<p>Content 0</p>',
        bgColor: 'default',
        bgPattern: 'none',
        history: null,
        updatedAt: new Date(),
      };
      mockNotesRepo.findOne.mockImplementation(() => Promise.resolve(userNote));
      mockNotesRepo.save.mockImplementation((entity) => {
        userNote = { ...userNote, ...entity, updatedAt: new Date() };
        return Promise.resolve(userNote as TestNote);
      });

      for (let i = 1; i <= 7; i++) {
        await service.updateNote(
          'note-hist-1',
          { title: `V${i}`, content: `<p>Content ${i}</p>` },
          'user-1',
        );
      }

      expect(userNote.history).toHaveLength(5);
      expect(userNote.history?.[0]?.title).toBe('V6');
      expect(userNote.history?.[4]?.title).toBe('V2');

      // Guest note does not store history on server
      let guestNote: Partial<Note> = {
        id: 'guest-hist-1',
        userId: null,
        guestToken: 'guest-1',
        title: 'G0',
        content: '<p>Guest 0</p>',
        history: null,
      };
      mockNotesRepo.findOne.mockImplementation(() =>
        Promise.resolve(guestNote),
      );
      mockNotesRepo.save.mockImplementation((entity) => {
        guestNote = { ...guestNote, ...entity };
        return Promise.resolve(guestNote as TestNote);
      });

      const updatedGuest = await service.updateNote(
        'guest-hist-1',
        { title: 'G1', content: '<p>Guest 1</p>' },
        undefined,
        'guest-1',
      );
      expect(guestNote.history).toBeNull();
      expect(updatedGuest.history).toBeUndefined();
    });
  });

  describe('Share Mode and Permissions', () => {
    it('should allow updating note via shareToken when shareMode is edit', async () => {
      mockNotesRepo.findOne.mockResolvedValue({
        id: 'note-1',
        title: 'Old Title',
        content: 'Old Content',
        shareMode: 'edit',
        shareToken: 'token-abc',
      });

      const updated = await service.updateByShareToken('token-abc', {
        title: 'New Title',
        content: 'New Content',
      });

      expect(updated.title).toBe('New Title');
      expect(updated.canEdit).toBe(true);
    });

    it('should reject updating note via shareToken when shareMode is view', async () => {
      mockNotesRepo.findOne.mockResolvedValue({
        id: 'note-1',
        shareMode: 'view',
        shareToken: 'token-abc',
      });

      await expect(
        service.updateByShareToken('token-abc', { title: 'New' }),
      ).rejects.toThrow(ForbiddenException);
    });

    it('should allow shared editor in sharedWith list to update note', async () => {
      mockNotesRepo.findOne.mockResolvedValue({
        id: 'note-1',
        userId: 'owner-user',
        sharedWith: [{ userId: 'editor-user', permission: 'edit' }],
      });

      const updated = await service.updateNote(
        'note-1',
        { title: 'Updated by collaborator' },
        'editor-user',
      );
      expect(updated.title).toBe('Updated by collaborator');
    });

    it('should forbid user without permission from updating note', async () => {
      mockNotesRepo.findOne.mockResolvedValue({
        id: 'note-1',
        userId: 'owner-user',
        sharedWith: [{ userId: 'viewer-user', permission: 'view' }],
      });

      await expect(
        service.updateNote('note-1', { title: 'Hacker' }, 'stranger-user'),
      ).rejects.toThrow(ForbiddenException);
      await expect(
        service.updateNote('note-1', { title: 'Hacker' }, 'viewer-user'),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('Claim Guest Notes on Login', () => {
    it('should claim guest notes and associate with user', async () => {
      mockNotesRepo.find
        .mockResolvedValueOnce([
          { id: 'g-note-1', guestToken: 'g-tok', userId: null },
          { id: 'g-note-2', guestToken: 'g-tok', userId: null },
        ])
        .mockResolvedValue([]);

      const result = await service.claimGuestNotes('logged-user', 'g-tok');
      expect(result.claimed).toBe(2);
      expect(mockNotesRepo.save).toHaveBeenCalledTimes(2);
    });
  });

  describe('Expired Invites Cleanup', () => {
    it('should clean up expired invites without deleting notes', async () => {
      await service.cleanupExpiredNotes();
      expect(mockNotesRepo.delete).not.toHaveBeenCalled();
      expect(mockInviteRepo.delete).toHaveBeenCalled();
    });
  });

  describe('Image Attachments (Max 10 per Note)', () => {
    it('allows uploading up to 10 images and rejects the 11th image', async () => {
      const pngBuffer = await sharp({
        create: {
          width: 4,
          height: 4,
          channels: 3,
          background: { r: 52, g: 211, b: 153 },
        },
      })
        .png()
        .toBuffer();

      let storedNote: Partial<Note> = {
        id: 'note-img-10',
        userId: 'user-1',
        images: null,
      };
      mockNotesRepo.findOne.mockImplementation(() =>
        Promise.resolve(storedNote),
      );
      mockNotesRepo.save.mockImplementation((entity) => {
        storedNote = { ...storedNote, ...entity };
        return Promise.resolve(storedNote as TestNote);
      });

      const fakeImageFile = {
        buffer: pngBuffer,
        mimetype: 'image/png',
        originalname: 'sample.png',
        size: pngBuffer.length,
      } as Express.Multer.File;

      for (let i = 1; i <= 10; i++) {
        const res = await service.uploadImage(
          'note-img-10',
          fakeImageFile,
          'user-1',
        );
        expect(res.image.filename).toMatch(/^[a-f0-9]{24}\.webp$/);
      }

      expect(storedNote.images).toHaveLength(10);

      await expect(
        service.uploadImage('note-img-10', fakeImageFile, 'user-1'),
      ).rejects.toThrow(BadRequestException);
    });
  });

  describe('Audio Attachments (Max 10 per Note)', () => {
    it('uploads, reads, and deletes audio attachments and enforces the 10-file limit', async () => {
      const audioBuffer = Buffer.from('ID3-fake-mp3-audio-payload');
      let storedNote: Partial<Note> = {
        id: 'note-audio-1',
        userId: 'user-1',
        audios: null,
        shareMode: 'edit',
        shareToken: 'share-audio-tok',
      };

      mockNotesRepo.findOne.mockImplementation(() =>
        Promise.resolve(storedNote),
      );
      mockNotesRepo.save.mockImplementation((entity) => {
        storedNote = { ...storedNote, ...entity };
        return Promise.resolve(storedNote as TestNote);
      });
      mockObjectStorage.get.mockResolvedValue(audioBuffer);

      const makeAudioFile = (idx: number): Express.Multer.File =>
        ({
          buffer: audioBuffer,
          mimetype: 'audio/mpeg',
          originalname: `track-${idx}.mp3`,
          size: audioBuffer.length,
        }) as Express.Multer.File;

      for (let i = 1; i <= 10; i++) {
        const uploaded = await service.uploadAudio(
          'note-audio-1',
          makeAudioFile(i),
          'user-1',
        );
        expect(uploaded.audio.filename).toMatch(/^[a-f0-9]{24}\.mp3$/);
        expect(uploaded.audio.mimeType).toBe('audio/mpeg');
        expect(uploaded.audio.originalName).toBe(`track-${i}.mp3`);
        expect(uploaded.audio.url).toBe(
          `/notes/note-audio-1/audios/${uploaded.audio.filename}`,
        );
      }

      expect(storedNote.audios).toHaveLength(10);

      await expect(
        service.uploadAudio('note-audio-1', makeAudioFile(11), 'user-1'),
      ).rejects.toThrow(BadRequestException);

      const firstFilename = storedNote.audios![0].filename;
      const readRes = await service.getAudio(
        'note-audio-1',
        firstFilename,
        'user-1',
      );
      expect(readRes.buffer).toEqual(audioBuffer);
      expect(readRes.mimeType).toBe('audio/mpeg');

      const sharedRead = await service.getAudioByShareToken(
        'share-audio-tok',
        firstFilename,
      );
      expect(sharedRead.buffer).toEqual(audioBuffer);

      const delRes = await service.deleteAudio('note-audio-1', 0, 'user-1');
      expect(delRes.success).toBe(true);
      expect(storedNote.audios).toHaveLength(9);
      expect(mockObjectStorage.delete).toHaveBeenCalledWith(
        `notes/${firstFilename}`,
      );
    });

    it('deletes both images and audios from object storage when deleting a note', async () => {
      mockNotesRepo.findOne.mockResolvedValue({
        id: 'note-del-media',
        userId: 'user-1',
        images: [
          {
            filename: '0123456789abcdef01234567.webp',
            url: '/notes/note-del-media/images/0123456789abcdef01234567.webp',
            width: 100,
            height: 100,
            size: 1234,
          },
        ],
        audios: [
          {
            filename: 'abcdef0123456789abcdef01.mp3',
            url: '/notes/note-del-media/audios/abcdef0123456789abcdef01.mp3',
            originalName: 'voice.mp3',
            mimeType: 'audio/mpeg',
            size: 5678,
          },
        ],
      });
      mockNotesRepo.find.mockResolvedValue([]);

      await service.deleteNote('note-del-media', 'user-1');

      expect(mockObjectStorage.delete).toHaveBeenCalledWith(
        'notes/0123456789abcdef01234567.webp',
      );
      expect(mockObjectStorage.delete).toHaveBeenCalledWith(
        'notes/abcdef0123456789abcdef01.mp3',
      );
      expect(mockNotesRepo.delete).toHaveBeenCalledWith('note-del-media');
    });

    it('normalizes browser/OS voice recording container MIME types (video/webm, video/mp4, audio/opus)', async () => {
      const payload = Buffer.from('WEBM-OPUS-AUDIO');
      let storedNote: Partial<Note> = {
        id: 'note-voice-mime',
        userId: 'user-1',
        audios: null,
      };
      mockNotesRepo.findOne.mockImplementation(() =>
        Promise.resolve(storedNote),
      );
      mockNotesRepo.save.mockImplementation((entity) => {
        storedNote = { ...storedNote, ...entity };
        return Promise.resolve(storedNote as TestNote);
      });

      const webmRes = await service.uploadAudio(
        'note-voice-mime',
        {
          buffer: payload,
          mimetype: 'video/webm;codecs=opus',
          originalname: 'ghi-am-1.webm',
          size: payload.length,
        } as Express.Multer.File,
        'user-1',
      );
      expect(webmRes.audio.filename).toMatch(/^[a-f0-9]{24}\.webm$/);
      expect(webmRes.audio.mimeType).toBe('audio/webm');

      const mp4Res = await service.uploadAudio(
        'note-voice-mime',
        {
          buffer: payload,
          mimetype: 'video/mp4',
          originalname: 'ghi-am-2.m4a',
          size: payload.length,
        } as Express.Multer.File,
        'user-1',
      );
      expect(mp4Res.audio.filename).toMatch(/^[a-f0-9]{24}\.m4a$/);
      expect(mp4Res.audio.mimeType).toBe('audio/mp4');
    });
  });
});
