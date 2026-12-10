import { ForbiddenException, Injectable } from '@nestjs/common';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { JOURNAL_TAGS } from '../journal/dto/journal-write.dto';
import { JournalService } from '../journal/journal.service';
import { NotesService } from '../notes/notes.service';
import { ReadingsService } from '../readings/readings.service';
import { StreakService } from '../streak/streak.service';
import { McpDivinationService } from './mcp-divination.service';
import { type McpScope } from './mcp-scopes';
import { type McpAuthContext } from './mcp-tokens.service';

const ECOSYSTEM_READING_URLS: Record<string, string> = {
  iching: 'https://kinhdich.huyenhocapp.com/',
  tarot: 'https://tarot.huyenhocapp.com/',
  tuvi: 'https://tuvi.huyenhocapp.com/',
  spiritnow: 'https://spiritnow.huyenhocapp.com/',
  notenow: 'https://note.huyenhocapp.com/',
};

function jsonToolResponse(payload: Record<string, unknown>) {
  return {
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

function assertScope(auth: McpAuthContext, requiredScope: McpScope): void {
  if (!auth.scopes.includes(requiredScope)) {
    throw new ForbiddenException(
      `MCP token thiếu quyền '${requiredScope}'. Hãy cấp quyền này trong cài đặt MCP token.`,
    );
  }
}

@Injectable()
export class McpServerService {
  constructor(
    private readonly divinationService: McpDivinationService,
    private readonly readingsService: ReadingsService,
    private readonly notesService: NotesService,
    private readonly streakService: StreakService,
    private readonly journalService: JournalService,
  ) {}

  private getVietnamDateString(): string {
    const vnNow = new Date(Date.now() + 7 * 3600_000);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${vnNow.getUTCFullYear()}-${pad(vnNow.getUTCMonth() + 1)}-${pad(vnNow.getUTCDate())}`;
  }

  private async maybePersistReading(
    auth: McpAuthContext,
    save: boolean,
    savePayload: {
      app: 'iching' | 'tarot' | 'tuvi';
      type: string;
      question: string;
      title: string;
      data: Record<string, unknown>;
    },
  ) {
    if (!save) return null;
    assertScope(auth, 'readings:write');
    const saved = await this.readingsService.createReading(
      auth.userId,
      savePayload,
    );
    await this.streakService
      .get(auth.userId, savePayload.app)
      .then((existing) =>
        this.streakService.recordActivity(auth.userId, savePayload.app, {
          ownerId: auth.userId,
          eventId: `mcp-${saved.id}`,
          activityDate: this.getVietnamDateString(),
          snapshot: existing?.streak || {
            currentStreak: 0,
            longestStreak: 0,
            totalReadings: 0,
            lastActiveDate: null,
            streakFreezeUsed: false,
          },
        }),
      )
      .catch(() => undefined);

    return {
      savedId: saved.id,
      app: saved.app,
      url: ECOSYSTEM_READING_URLS[saved.app] || 'https://huyenhocapp.com/',
    };
  }

  createServerForContext(auth: McpAuthContext): McpServer {
    const server = new McpServer({
      name: 'huyenhocapp-mcp',
      version: '1.0.0',
    });

    server.registerTool(
      'iching_cast_coins',
      {
        title: 'Gieo quẻ Kinh Dịch Lục Hào (3 đồng xu)',
        description:
          'Gieo 1 quẻ Kinh Dịch Lục Hào bằng 3 đồng xu (CSPRNG phía server) và tính đầy đủ Quẻ Chủ, Quẻ Biến, Hào Động, Can Chi, Nạp Giáp, Lục Thân, Lục Thú, Thế/Ứng, Phục Thần, Tuần Không, Ứng Kỳ. Đặt save=true để lưu thẳng vào lịch sử IChingNow và cập nhật streak.',
        inputSchema: {
          question: z
            .string()
            .min(2)
            .max(500)
            .describe('Câu hỏi hoặc việc cần xem quẻ'),
          topic: z
            .string()
            .optional()
            .describe(
              'Chủ đề tùy chọn: general, career, wealth, love, exam, health, travel, legal, lost...',
            ),
          castDate: z
            .string()
            .regex(/^\d{4}-\d{2}-\d{2}$/)
            .optional()
            .describe(
              'Ngày dương lịch YYYY-MM-DD (mặc định giờ hiện tại Việt Nam)',
            ),
          castTime: z
            .string()
            .regex(/^\d{2}:\d{2}$/)
            .optional()
            .describe('Giờ HH:mm (mặc định giờ hiện tại Việt Nam)'),
          save: z
            .boolean()
            .optional()
            .default(true)
            .describe(
              'Lưu quẻ vào lịch sử tài khoản IChingNow (mặc định true)',
            ),
        },
      },
      async (args) => {
        assertScope(auth, 'divination:cast');
        const cast = this.divinationService.castIChingCoins({
          question: args.question,
          topic: args.topic,
          castDate: args.castDate,
          castTime: args.castTime,
        });
        const saved = await this.maybePersistReading(
          auth,
          args.save ?? true,
          cast.savePayload,
        );
        return jsonToolResponse({
          method: 'three-coin-luc-hao',
          ...cast.reading,
          saved,
        });
      },
    );

    server.registerTool(
      'iching_cast_mai_hoa',
      {
        title: 'Lập quẻ Mai Hoa Dịch Số',
        description:
          'Lập quẻ Mai Hoa Dịch Số theo thời gian động tâm hoặc theo dãy số người dùng nghĩ ra (2-8 chữ số). Trả về Quẻ Chủ, Quẻ Hỗ, Quẻ Biến và quan hệ Thể/Dụng.',
        inputSchema: {
          question: z.string().min(2).max(500).describe('Câu hỏi cần xem'),
          mode: z
            .enum(['time', 'numbers'])
            .default('time')
            .describe('time: theo ngày giờ hiện tại; numbers: theo con số'),
          serial: z
            .string()
            .optional()
            .describe(
              'Chuỗi 2-8 chữ số khi mode=numbers (ví dụ "1986" hoặc "27")',
            ),
          dateStr: z
            .string()
            .regex(/^\d{4}-\d{2}-\d{2}$/)
            .optional()
            .describe('Ngày YYYY-MM-DD khi muốn chỉ định giờ'),
          timeStr: z
            .string()
            .regex(/^\d{2}:\d{2}$/)
            .optional()
            .describe('Giờ HH:mm khi muốn chỉ định giờ'),
          save: z
            .boolean()
            .optional()
            .default(true)
            .describe('Lưu quẻ vào lịch sử IChingNow (mặc định true)'),
        },
      },
      async (args) => {
        assertScope(auth, 'divination:cast');
        const cast = this.divinationService.castIChingMaiHoa({
          question: args.question,
          mode: args.mode,
          serial: args.serial,
          dateStr: args.dateStr,
          timeStr: args.timeStr,
        });
        const saved = await this.maybePersistReading(
          auth,
          args.save ?? true,
          cast.savePayload,
        );
        return jsonToolResponse({
          method: 'mai-hoa-dich-so',
          ...cast.reading,
          saved,
        });
      },
    );

    server.registerTool(
      'iching_build_from_lines',
      {
        title: 'Lập bảng Lục Hào từ 6 hào đã gieo',
        description:
          'Dùng khi người dùng tự tung 3 đồng xu thật ở ngoài và đọc 6 trị số hào theo thứ tự Hào 1 -> Hào 6 (6=Lão Âm/động, 7=Thiếu Dương, 8=Thiếu Âm, 9=Lão Dương/động).',
        inputSchema: {
          question: z.string().min(2).max(500).describe('Câu hỏi cần xem'),
          lines: z
            .array(z.number().int().min(6).max(9))
            .length(6)
            .describe('Mảng 6 số nguyên [6|7|8|9] từ Hào 1 đến Hào 6'),
          topic: z.string().optional().describe('Chủ đề tùy chọn'),
          castDate: z
            .string()
            .regex(/^\d{4}-\d{2}-\d{2}$/)
            .optional(),
          castTime: z
            .string()
            .regex(/^\d{2}:\d{2}$/)
            .optional(),
          save: z.boolean().optional().default(true),
        },
      },
      async (args) => {
        assertScope(auth, 'divination:cast');
        const cast = this.divinationService.buildIChingFromLines({
          question: args.question,
          lines: args.lines,
          topic: args.topic,
          castDate: args.castDate,
          castTime: args.castTime,
        });
        const saved = await this.maybePersistReading(
          auth,
          args.save ?? true,
          cast.savePayload,
        );
        return jsonToolResponse({
          method: 'manual-lines-luc-hao',
          ...cast.reading,
          saved,
        });
      },
    );

    server.registerTool(
      'tarot_draw_spread',
      {
        title: 'Rút bài Tarot theo trải bài chuẩn',
        description:
          'Xào và rút ngẫu nhiên bộ bài 78 lá Tarot bằng CSPRNG (không trùng lá), tính ý nghĩa xuôi/ngược, Elemental Dignities, Archetype Clusters và tùy chọn lưu vào lịch sử TarotNow.',
        inputSchema: {
          question: z.string().min(2).max(500).describe('Câu hỏi trải bài'),
          spreadId: z
            .string()
            .optional()
            .default('ppf')
            .describe(
              'Mã trải bài: single (1 lá), yes-no, ppf (3 lá Quá khứ-Hiện tại-Tương lai), soa (3 lá Tình huống-Trở ngại-Lời khuyên), mha (3 lá), five-cross (5 lá), five-decision, five-relationship, career-5, horseshoe (7 lá), celtic-cross (10 lá)',
            ),
          perspective: z
            .enum([
              'general',
              'love',
              'career',
              'money',
              'family',
              'feelings',
              'action',
            ])
            .optional()
            .default('general')
            .describe('Góc nhìn luận giải'),
          reversedEnabled: z
            .boolean()
            .optional()
            .default(true)
            .describe('Cho phép lá ngược (Reversed)'),
          save: z
            .boolean()
            .optional()
            .default(true)
            .describe('Lưu trải bài vào lịch sử TarotNow (mặc định true)'),
        },
      },
      async (args) => {
        assertScope(auth, 'divination:cast');
        const draw = this.divinationService.drawTarotSpread({
          question: args.question,
          spreadId: args.spreadId,
          perspective: args.perspective,
          reversedEnabled: args.reversedEnabled,
        });
        const saved = await this.maybePersistReading(
          auth,
          args.save ?? true,
          draw.savePayload,
        );
        return jsonToolResponse({
          ...draw.reading,
          saved,
        });
      },
    );

    server.registerTool(
      'readings_list',
      {
        title: 'Liệt kê lịch sử quẻ / trải bài / lá số đã lưu',
        description:
          'Lấy danh sách các lượt xem gần đây trong tài khoản HuyenHocApp (lọc theo app: iching, tarot, tuvi).',
        inputSchema: {
          app: z
            .enum(['iching', 'tarot', 'tuvi'])
            .optional()
            .describe('Bỏ trống để lấy tất cả các app'),
          limit: z.number().int().min(1).max(30).optional().default(10),
        },
      },
      async (args) => {
        assertScope(auth, 'readings:read');
        const rows = await this.readingsService.getReadings(
          auth.userId,
          args.app,
        );
        const limit = args.limit ?? 10;
        const items = rows.slice(0, limit).map((r) => ({
          id: r.id,
          app: r.app,
          type: r.type,
          title: r.title,
          question: r.question,
          createdAt: r.createdAt,
        }));
        return jsonToolResponse({
          total: rows.length,
          returned: items.length,
          items,
        });
      },
    );

    server.registerTool(
      'readings_get',
      {
        title: 'Đọc chi tiết 1 quẻ / trải bài / lá số đã lưu',
        description:
          'Trả về đầy đủ dữ liệu chi tiết của 1 reading theo ID thuộc tài khoản hiện tại.',
        inputSchema: {
          id: z.string().uuid().describe('UUID của bản ghi reading'),
        },
      },
      async (args) => {
        assertScope(auth, 'readings:read');
        const reading = await this.readingsService.getReadingById(
          auth.userId,
          args.id,
        );
        return jsonToolResponse({
          reading: {
            id: reading.id,
            app: reading.app,
            type: reading.type,
            title: reading.title,
            question: reading.question,
            createdAt: reading.createdAt,
            data: reading.data,
          },
        });
      },
    );

    server.registerTool(
      'note_search',
      {
        title: 'Tìm kiếm ghi chú trên NoteNow',
        description:
          'Tìm kiếm danh sách ghi chú của người dùng trên NoteNow theo từ khóa hoặc tag.',
        inputSchema: {
          query: z
            .string()
            .optional()
            .describe('Từ khóa tìm trong tiêu đề/nội dung'),
          tag: z.string().optional().describe('Lọc theo tên tag'),
          limit: z.number().int().min(1).max(30).optional().default(10),
        },
      },
      async (args) => {
        assertScope(auth, 'notes:read');
        const result = await this.notesService.listNotes(auth.userId);
        const q = args.query?.trim().toLowerCase() || '';
        const tagFilter = args.tag?.trim().toLowerCase() || '';
        const filtered = result.notes.filter((note) => {
          const matchesQuery =
            !q ||
            (note.title || '').toLowerCase().includes(q) ||
            (note.content || '').toLowerCase().includes(q);
          const tags = Array.isArray(note.tags) ? note.tags : [];
          const matchesTag =
            !tagFilter ||
            tags.some((t) => String(t).toLowerCase() === tagFilter);
          return matchesQuery && matchesTag;
        });
        const limit = args.limit ?? 10;
        const items = filtered.slice(0, limit).map((n) => ({
          id: n.id,
          title: n.title,
          tags: n.tags || [],
          excerpt: (n.content || '').replace(/<[^>]+>/g, ' ').slice(0, 260),
          updatedAt: n.updatedAt,
        }));
        return jsonToolResponse({
          total: filtered.length,
          returned: items.length,
          items,
        });
      },
    );

    server.registerTool(
      'note_create',
      {
        title: 'Lưu ghi chú mới sang NoteNow',
        description:
          'Tạo ghi chú mới trên NoteNow để lưu kết quả luận giải quẻ Kinh Dịch, Tarot hoặc chiêm nghiệm cá nhân.',
        inputSchema: {
          title: z.string().min(1).max(200).describe('Tiêu đề ghi chú'),
          content: z.string().min(1).max(50000).describe('Nội dung ghi chú'),
          tags: z.array(z.string().max(32)).max(12).optional(),
          bgColor: z.string().max(32).optional(),
        },
      },
      async (args) => {
        assertScope(auth, 'notes:write');
        const created = await this.notesService.createNote(
          {
            title: args.title,
            content: args.content,
            tags: args.tags,
            bgColor: args.bgColor || 'amber',
          },
          auth.userId,
        );
        return jsonToolResponse({
          note: {
            id: created.id,
            title: created.title,
            tags: created.tags || [],
            url: ECOSYSTEM_READING_URLS.notenow,
            createdAt: created.createdAt,
          },
        });
      },
    );

    server.registerTool(
      'tuvi_calculate_chart',
      {
        title: 'An sao lập lá số Tử Vi Đẩu Số',
        description:
          'Lập lá số Tử Vi 12 cung đầy đủ (chính tinh, phụ tinh, Tứ Hóa, Đại Hạn, Tuần/Triệt, Tiểu Hạn) theo ngày giờ sinh dương lịch hoặc âm lịch. Đặt save=true để lưu thẳng vào lịch sử TuViNow.',
        inputSchema: {
          name: z
            .string()
            .max(120)
            .optional()
            .describe('Họ tên đương số (mặc định "Đương số")'),
          birthDate: z
            .string()
            .regex(/^\d{4}-\d{2}-\d{2}$/)
            .describe('Ngày sinh YYYY-MM-DD'),
          birthHourIndex: z
            .number()
            .int()
            .min(0)
            .max(11)
            .optional()
            .default(0)
            .describe(
              'Chỉ số giờ sinh 0..11 (0=Tý 23-1h, 1=Sửu, 2=Dần, 3=Mão, 4=Thìn, 5=Tỵ, 6=Ngọ, 7=Mùi, 8=Thân, 9=Dậu, 10=Tuất, 11=Hợi)',
            ),
          gender: z
            .enum(['Nam', 'Nữ'])
            .optional()
            .default('Nam')
            .describe('Giới tính: Nam hoặc Nữ'),
          isLunar: z
            .boolean()
            .optional()
            .default(false)
            .describe('true nếu birthDate là ngày Âm lịch'),
          viewYear: z
            .number()
            .int()
            .min(1920)
            .max(2150)
            .optional()
            .describe('Năm xem lưu niên (mặc định năm hiện tại)'),
          save: z
            .boolean()
            .optional()
            .default(true)
            .describe('Lưu lá số vào lịch sử TuViNow (mặc định true)'),
        },
      },
      async (args) => {
        assertScope(auth, 'divination:cast');
        const calculated = this.divinationService.calculateTuViChart({
          name: args.name,
          birthDate: args.birthDate,
          birthHourIndex: args.birthHourIndex,
          gender: args.gender,
          isLunar: args.isLunar,
          viewYear: args.viewYear,
        });
        const saved = await this.maybePersistReading(
          auth,
          args.save ?? true,
          calculated.savePayload,
        );
        return jsonToolResponse({
          ...calculated.chart,
          saved,
        });
      },
    );

    server.registerTool(
      'tuvi_annual_forecast',
      {
        title: 'Luận điểm Tử Vi Lưu Niên 12 tháng & 6 chủ đề',
        description:
          'Tính điểm tổng quan cả năm, Tứ Hóa Lưu Niên, top tháng cát/hung, điểm 12 tháng âm lịch và lời khuyên theo 6 chủ đề (Tổng quan, Sự nghiệp, Tài lộc, Tình duyên, Sức khỏe, Quý nhân).',
        inputSchema: {
          name: z.string().max(120).optional(),
          birthDate: z
            .string()
            .regex(/^\d{4}-\d{2}-\d{2}$/)
            .describe('Ngày sinh YYYY-MM-DD'),
          birthHourIndex: z.number().int().min(0).max(11).optional().default(0),
          gender: z.enum(['Nam', 'Nữ']).optional().default('Nam'),
          isLunar: z.boolean().optional().default(false),
          targetYear: z
            .number()
            .int()
            .min(1920)
            .max(2150)
            .optional()
            .describe('Năm cần xem hạn (mặc định năm hiện tại)'),
        },
      },
      (args) => {
        assertScope(auth, 'divination:cast');
        const forecast = this.divinationService.calculateTuViAnnualForecast({
          name: args.name,
          birthDate: args.birthDate,
          birthHourIndex: args.birthHourIndex,
          gender: args.gender,
          isLunar: args.isLunar,
          targetYear: args.targetYear,
        });
        return jsonToolResponse(forecast);
      },
    );

    server.registerTool(
      'tuvi_list_saved_charts',
      {
        title: 'Danh sách lá số Tử Vi đã lưu (đã khử trùng)',
        description:
          'Lấy danh sách lá số Tử Vi đã lưu của tài khoản (tự động gộp trùng theo cùng tên + giờ sinh).',
        inputSchema: {
          limit: z.number().int().min(1).max(30).optional().default(15),
        },
      },
      async (args) => {
        assertScope(auth, 'readings:read');
        const rows = await this.readingsService.getReadings(
          auth.userId,
          'tuvi',
        );
        const deduped = this.divinationService.dedupeTuViCharts(
          rows as unknown as Array<Record<string, unknown>>,
        );
        const limit = args.limit ?? 15;
        const items = deduped.slice(0, limit).map((r) => {
          const data = (r.data ?? {}) as Record<string, unknown>;
          const inputData = (data.inputData ?? {}) as Record<string, unknown>;
          return {
            id: r.id,
            title: r.title,
            name: inputData.name ?? null,
            gender: inputData.gender ?? null,
            solarDateStr: inputData.solarDateStr ?? null,
            lunarDateStr: inputData.lunarDateStr ?? null,
            lunarHourIndex: inputData.lunarHourIndex ?? null,
            createdAt: r.createdAt,
          };
        });
        return jsonToolResponse({
          rawTotal: rows.length,
          dedupedTotal: deduped.length,
          returned: items.length,
          items,
        });
      },
    );

    server.registerTool(
      'spiritnow_get_overview',
      {
        title: 'Tổng quan chuỗi ngày & trạng thái hệ sinh thái SpiritNow',
        description:
          'Lấy chuỗi ngày liên tiếp (streak), kỷ lục và liên kết của IChingNow, TarotNow, TuViNow trong tài khoản.',
      },
      async () => {
        assertScope(auth, 'overview:read');
        const apps = [
          {
            id: 'iching',
            label: 'IChingNow',
            url: ECOSYSTEM_READING_URLS.iching,
          },
          {
            id: 'tarot',
            label: 'TarotNow',
            url: ECOSYSTEM_READING_URLS.tarot,
          },
          { id: 'tuvi', label: 'TuViNow', url: ECOSYSTEM_READING_URLS.tuvi },
        ] as const;

        const streaks = await Promise.all(
          apps.map((app) =>
            this.streakService
              .get(auth.userId, app.id)
              .then((res) => res.streak),
          ),
        );

        return jsonToolResponse({
          spiritnowUrl: ECOSYSTEM_READING_URLS.spiritnow,
          apps: apps.map((app, index) => ({
            ...app,
            streak: streaks[index],
          })),
        });
      },
    );

    server.registerTool(
      'journal_list',
      {
        title: 'Đọc Nhật ký chiêm nghiệm',
        description:
          'Lấy các ghi chép Nhật ký chiêm nghiệm gần đây gắn với từng quẻ Kinh Dịch, trải bài Tarot hoặc lá số Tử Vi.',
        inputSchema: {
          app: z.enum(['iching', 'tarot', 'tuvi']).optional(),
          tag: z.enum(JOURNAL_TAGS).optional(),
          limit: z.number().int().min(1).max(30).optional().default(10),
        },
      },
      async (args) => {
        assertScope(auth, 'journal:read');
        const entries = await this.journalService.listEntries(auth.userId, {
          app: args.app,
          tag: args.tag,
          limit: args.limit ?? 10,
        });
        return jsonToolResponse({
          returned: entries.length,
          entries,
        });
      },
    );

    server.registerTool(
      'journal_create',
      {
        title: 'Ghi Nhật ký chiêm nghiệm cho 1 lượt xem',
        description:
          'Lưu nhận xét/nghiệm lý thực tế của người dùng gắn với ID 1 quẻ/trải bài/lá số đã lưu.',
        inputSchema: {
          readingId: z.string().uuid().describe('UUID của bản ghi reading'),
          reflection: z
            .string()
            .min(1)
            .max(2000)
            .describe('Nội dung chiêm nghiệm / nghiệm lý thực tế'),
          tags: z.array(z.enum(JOURNAL_TAGS)).max(5).optional(),
        },
      },
      async (args) => {
        assertScope(auth, 'journal:write');
        const entry = await this.journalService.createEntry(auth.userId, {
          readingId: args.readingId,
          reflection: args.reflection,
          tags: args.tags,
        });
        return jsonToolResponse({ entry });
      },
    );

    server.registerPrompt(
      'iching_luc_hao_reading',
      {
        title: 'Luận giải quẻ Lục Hào chuẩn Tăng San Bốc Dịch',
        description:
          'Hướng dẫn AI gọi iching_cast_coins và luận giải chuẩn theo Dụng Thần, Nhật/Nguyệt kiến, Tuần Không, Động/Biến hào.',
        argsSchema: {
          question: z.string().describe('Câu hỏi người dùng cần xem'),
        },
      },
      (args) => ({
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text:
                `Hãy dùng tool \`iching_cast_coins\` với question="${args.question}" (save=true). ` +
                `Sau khi nhận kết quả, luận giải mạch lạc theo các bước: ` +
                `(1) Quẻ Chủ, Quẻ Biến, Nhật/Nguyệt kiến & Tuần Không; ` +
                `(2) Dụng Thần & Nguyên/Kỵ/Cừu Thần vượng suy thế nào; ` +
                `(3) Tác động của Hào Động / Biến / Phục Thần; ` +
                `(4) Kết luận cát hung, Ứng Kỳ và lời khuyên hành động thực tế. Cuối cùng hỏi người dùng có muốn lưu sang NoteNow qua \`note_create\` không.`,
            },
          },
        ],
      }),
    );

    server.registerPrompt(
      'iching_mai_hoa_reading',
      {
        title: 'Luận giải quẻ Mai Hoa Dịch Số',
        description:
          'Hướng dẫn AI lập và luận quẻ Mai Hoa theo Thể/Dụng và Quẻ Chủ -> Hỗ -> Biến.',
        argsSchema: {
          question: z.string().describe('Câu hỏi cần xem'),
          serial: z.string().optional().describe('Số động tâm 2-8 chữ số'),
        },
      },
      (args) => ({
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text: args.serial
                ? `Gọi \`iching_cast_mai_hoa\` với mode="numbers", serial="${args.serial}", question="${args.question}" rồi luận theo Quẻ Chủ, Quẻ Hỗ, Quẻ Biến và quan hệ sinh khắc Thể/Dụng.`
                : `Gọi \`iching_cast_mai_hoa\` với mode="time", question="${args.question}" rồi luận theo Quẻ Chủ, Quẻ Hỗ, Quẻ Biến và quan hệ sinh khắc Thể/Dụng.`,
            },
          },
        ],
      }),
    );

    server.registerPrompt(
      'tarot_spread_reading',
      {
        title: 'Luận giải trải bài Tarot',
        description:
          'Hướng dẫn AI rút bài Tarot qua tool và phân tích từng vị trí + Elemental Dignities.',
        argsSchema: {
          question: z.string().describe('Câu hỏi trải bài'),
          spreadId: z
            .string()
            .optional()
            .describe('Mã trải bài (single, ppf, five-cross, celtic-cross...)'),
        },
      },
      (args) => ({
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text:
                `Gọi \`tarot_draw_spread\` với question="${args.question}", spreadId="${args.spreadId || 'ppf'}" (save=true). ` +
                `Luận từng lá theo vị trí, xuôi/ngược, phân tích Elemental Dignities + Archetype Clusters và đúc kết lời khuyên cụ thể.`,
            },
          },
        ],
      }),
    );

    server.registerPrompt(
      'tuvi_annual_deep_review',
      {
        title: 'Luận giải Tử Vi Lưu Niên chuyên sâu 6 chủ đề',
        description:
          'Hướng dẫn AI gọi tuvi_annual_forecast và phân tích chi tiết theo 6 lĩnh vực + top tháng cát/hung.',
        argsSchema: {
          birthDate: z.string().describe('Ngày sinh YYYY-MM-DD'),
          birthHourIndex: z.string().optional().describe('Chỉ số giờ 0..11'),
          gender: z.string().optional().describe('Nam hoặc Nữ'),
          targetYear: z.string().optional().describe('Năm xem'),
        },
      },
      (args) => ({
        messages: [
          {
            role: 'user',
            content: {
              type: 'text',
              text:
                `Hãy gọi \`tuvi_annual_forecast\` (birthDate="${args.birthDate}", birthHourIndex=${Number(args.birthHourIndex || 0)}, gender="${args.gender || 'Nam'}", targetYear=${Number(args.targetYear || new Date().getFullYear())}). ` +
                `Sau đó luận giải chi tiết theo đúng 6 chủ đề: Tổng quan, Sự nghiệp, Tài lộc, Tình duyên, Sức khỏe, Quý nhân; nêu rõ Tứ Hóa lưu niên, top 3 tháng thuận lợi nhất, 3 tháng cần giữ nhịp và hành động cụ thể nên làm.`,
            },
          },
        ],
      }),
    );

    return server;
  }
}
