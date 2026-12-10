jest.mock('@nestjs/schedule', () => ({
  Cron: () => () => {},
  CronExpression: {
    EVERY_DAY_AT_3AM: '0 3 * * *',
  },
}));

import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { McpDivinationService } from './mcp-divination.service';
import { McpServerService } from './mcp-server.service';

describe('McpServerService', () => {
  const createConnectedPair = async (
    scopes: Array<
      | 'divination:cast'
      | 'readings:read'
      | 'readings:write'
      | 'notes:read'
      | 'notes:write'
      | 'overview:read'
      | 'journal:read'
      | 'journal:write'
    > = [
      'divination:cast',
      'readings:read',
      'readings:write',
      'notes:read',
      'notes:write',
      'overview:read',
      'journal:read',
      'journal:write',
    ],
  ) => {
    const readingsService = {
      createReading: jest.fn((userId: string, dto: Record<string, unknown>) =>
        Promise.resolve({ id: 'reading-123', userId, ...dto }),
      ),
      getReadings: jest.fn(() =>
        Promise.resolve([
          {
            id: 'reading-1',
            app: 'iching',
            type: 'luc-hao',
            title: 'Thuần Càn',
            question: 'Xem công việc',
            createdAt: new Date('2026-12-10T01:00:00Z'),
          },
        ]),
      ),
      getReadingById: jest.fn(() =>
        Promise.resolve({
          id: 'reading-1',
          app: 'iching',
          type: 'luc-hao',
          title: 'Thuần Càn',
          question: 'Xem công việc',
          createdAt: new Date('2026-12-10T01:00:00Z'),
          data: { lines: [7, 7, 7, 7, 7, 7] },
        }),
      ),
    };

    const notesService = {
      listNotes: jest.fn(() =>
        Promise.resolve({
          notes: [
            {
              id: 'note-1',
              title: 'Quẻ Thuần Càn',
              content: '<p>Ghi chú nghiệm lý</p>',
              tags: ['iching'],
              updatedAt: new Date('2026-12-10T02:00:00Z'),
            },
          ],
        }),
      ),
      createNote: jest.fn((dto: Record<string, unknown>) =>
        Promise.resolve({
          id: 'note-created-1',
          title: dto.title,
          tags: dto.tags || [],
          createdAt: new Date('2026-12-10T02:00:00Z'),
        }),
      ),
    };

    const streakService = {
      get: jest.fn(() => Promise.resolve({ ownerId: 'user-1', streak: null })),
      recordActivity: jest.fn(() => Promise.resolve({ streak: 5 })),
    };

    const journalService = {
      listEntries: jest.fn(() =>
        Promise.resolve([
          {
            id: 'journal-1',
            readingId: 'reading-1',
            reflection: 'Ứng nghiệm rõ trong tháng',
            tags: ['career'],
            createdAt: new Date('2026-12-10T03:00:00Z'),
            updatedAt: new Date('2026-12-10T03:00:00Z'),
            reading: {
              id: 'reading-1',
              app: 'iching',
              type: 'luc-hao',
              createdAt: new Date('2026-12-10T01:00:00Z'),
            },
          },
        ]),
      ),
      createEntry: jest.fn((userId: string, dto: Record<string, unknown>) =>
        Promise.resolve({
          id: 'journal-created-1',
          userId,
          ...dto,
        }),
      ),
    };

    const serverService = new McpServerService(
      new McpDivinationService(),
      readingsService as never,
      notesService as never,
      streakService as never,
      journalService as never,
    );

    const server = serverService.createServerForContext({
      tokenId: 'tok-1',
      userId: 'user-1',
      scopes,
    });
    const client = new Client(
      { name: 'test-client', version: '1.0.0' },
      { capabilities: {} },
    );

    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair();
    await Promise.all([
      server.connect(serverTransport),
      client.connect(clientTransport),
    ]);

    return {
      client,
      server,
      readingsService,
      notesService,
      streakService,
      journalService,
    };
  };

  it('lists all 14 tools & 4 prompts and executes IChing, Tarot, TuVi, SpiritNow & Journal tools via MCP', async () => {
    const {
      client,
      server,
      readingsService,
      notesService,
      streakService,
      journalService,
    } = await createConnectedPair();

    try {
      const tools = await client.listTools();
      expect(tools.tools).toHaveLength(14);
      expect(tools.tools.map((t) => t.name)).toEqual(
        expect.arrayContaining([
          'iching_cast_coins',
          'iching_cast_mai_hoa',
          'iching_build_from_lines',
          'tarot_draw_spread',
          'tuvi_calculate_chart',
          'tuvi_annual_forecast',
          'tuvi_list_saved_charts',
          'spiritnow_get_overview',
          'journal_list',
          'journal_create',
          'readings_list',
          'readings_get',
          'note_search',
          'note_create',
        ]),
      );

      const prompts = await client.listPrompts();
      expect(prompts.prompts).toHaveLength(4);
      expect(prompts.prompts.map((p) => p.name)).toEqual(
        expect.arrayContaining([
          'iching_luc_hao_reading',
          'iching_mai_hoa_reading',
          'tarot_spread_reading',
          'tuvi_annual_deep_review',
        ]),
      );

      const ichingRes = await client.callTool({
        name: 'iching_cast_coins',
        arguments: {
          question: 'Tháng này có thuận lợi cho dự án mới?',
          save: true,
        },
      });
      expect(ichingRes.isError).not.toBe(true);
      const ichingText = (
        ichingRes.content as Array<{ type: string; text: string }>
      )[0].text;
      const ichingParsed = JSON.parse(ichingText) as Record<string, unknown>;
      expect(ichingParsed.method).toBe('three-coin-luc-hao');
      expect(ichingParsed.saved).toEqual({
        savedId: 'reading-123',
        app: 'iching',
        url: 'https://kinhdich.huyenhocapp.com/',
      });
      expect(readingsService.createReading).toHaveBeenCalledTimes(1);
      expect(streakService.recordActivity).toHaveBeenCalledWith(
        'user-1',
        'iching',
        expect.objectContaining({
          ownerId: 'user-1',
          eventId: 'mcp-reading-123',
        }),
      );

      const tarotRes = await client.callTool({
        name: 'tarot_draw_spread',
        arguments: {
          question: 'Nên tập trung điều gì tuần này?',
          spreadId: 'ppf',
          save: false,
        },
      });
      expect(tarotRes.isError).not.toBe(true);
      expect(readingsService.createReading).toHaveBeenCalledTimes(1);

      const noteRes = await client.callTool({
        name: 'note_create',
        arguments: {
          title: 'Luận quẻ dự án',
          content: 'Chi tiết nghiệm lý',
          tags: ['iching'],
        },
      });
      expect(noteRes.isError).not.toBe(true);
      expect(notesService.createNote).toHaveBeenCalledTimes(1);

      const tuviRes = await client.callTool({
        name: 'tuvi_annual_forecast',
        arguments: {
          birthDate: '1996-04-06',
          birthHourIndex: 3,
          gender: 'Nam',
          targetYear: 2026,
        },
      });
      expect(tuviRes.isError).not.toBe(true);

      const overviewRes = await client.callTool({
        name: 'spiritnow_get_overview',
        arguments: {},
      });
      expect(overviewRes.isError).not.toBe(true);

      const journalRes = await client.callTool({
        name: 'journal_list',
        arguments: { limit: 5 },
      });
      expect(journalRes.isError).not.toBe(true);
      expect(journalService.listEntries).toHaveBeenCalledTimes(1);
    } finally {
      await Promise.all([client.close(), server.close()]);
    }
  });

  it('rejects tool calls when token lacks required scope', async () => {
    const { client, server, readingsService } = await createConnectedPair([
      'divination:cast',
    ]);

    try {
      const castNoSave = await client.callTool({
        name: 'iching_cast_coins',
        arguments: { question: 'Chỉ gieo không lưu', save: false },
      });
      expect(castNoSave.isError).not.toBe(true);

      const castWithSave = await client.callTool({
        name: 'iching_cast_coins',
        arguments: { question: 'Thử lưu khi thiếu quyền', save: true },
      });
      expect(castWithSave.isError).toBe(true);
      expect(readingsService.createReading).not.toHaveBeenCalled();

      const readList = await client.callTool({
        name: 'readings_list',
        arguments: {},
      });
      expect(readList.isError).toBe(true);
    } finally {
      await Promise.all([client.close(), server.close()]);
    }
  });
});
