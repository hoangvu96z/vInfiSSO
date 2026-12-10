import { BadRequestException, Injectable } from '@nestjs/common';
import { randomInt } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import * as path from 'node:path';
import type {
  IChingBuildResult,
  IChingEngineModule,
  IChingHexagramRef,
  TarotCardRecord,
  TarotEngineModule,
  TuViEngineModule,
  TuViNormalizedBirthInput,
} from './engines/divination-engines';

export type IChingLineValue = 6 | 7 | 8 | 9;

export interface DivinationSavePayload {
  app: 'iching' | 'tarot' | 'tuvi';
  type: string;
  question: string;
  title: string;
  data: Record<string, unknown>;
}

const VALID_LINE_VALUES = new Set<number>([6, 7, 8, 9]);

function getVietnamDateTimeNow(): { castDate: string; castTime: string } {
  const vnNow = new Date(Date.now() + 7 * 3600_000);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    castDate: `${vnNow.getUTCFullYear()}-${pad(vnNow.getUTCMonth() + 1)}-${pad(vnNow.getUTCDate())}`,
    castTime: `${pad(vnNow.getUTCHours())}:${pad(vnNow.getUTCMinutes())}`,
  };
}

function resolveEngineAssetPath(fileName: string): string {
  const candidates = [
    path.join(__dirname, 'engines', fileName),
    path.join(process.cwd(), 'dist', 'src', 'mcp', 'engines', fileName),
    path.join(process.cwd(), 'dist', 'mcp', 'engines', fileName),
    path.join(process.cwd(), 'src', 'mcp', 'engines', fileName),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(`Missing MCP engine asset: ${fileName}`);
}

function summarizeLucHaoHexagram(
  result: IChingBuildResult,
  analysis: Record<string, unknown> | null,
  topic: string,
  lineValues?: number[],
) {
  const rawLines = Array.isArray(result.lines) ? result.lines : [];
  const rawChangedLines = Array.isArray(result.changedLines)
    ? result.changedLines
    : [];
  const compactLines = rawLines.map((line, idx) => {
    const changed = rawChangedLines[idx] as Record<string, unknown> | undefined;
    return {
      index: line.index,
      value: lineValues?.[idx] ?? null,
      yinYang: line.yinYang,
      moving: Boolean(line.moving),
      chi: line.chi,
      can: line.can,
      element: line.nguHanhHao ?? line.displayElement ?? null,
      lucThan: line.lucThan,
      lucThu: line.lucThu,
      isThe: Boolean(line.isThe),
      isUng: Boolean(line.isUng),
      isKhongVong: Boolean(line.isKhongVong),
      tsNgay: line.tsNgay ?? null,
      tsThang: line.tsThang ?? null,
      phucThan: line.phucThan ?? null,
      changedChi: line.moving ? (changed?.chi ?? null) : null,
      changedElement: line.moving ? (changed?.nguHanhHao ?? null) : null,
      changedLucThan: line.moving ? (changed?.lucThan ?? null) : null,
    };
  });

  const queHoHex = (result.queHo as Record<string, unknown> | undefined)
    ?.hexagram as IChingHexagramRef | undefined;

  return {
    question: result.question || '',
    castDate: result.castDate,
    castTime: result.castTime,
    createdAt: result.createdAt,
    topic,
    ...(lineValues ? { lineValues } : {}),
    canChi: result.canChi ?? null,
    palaceInfo: {
      palaceName: result.palaceName ?? null,
      palaceElement: result.palaceElement ?? null,
      queType: result.queType ?? null,
      theHao: result.theHao ?? null,
      ungHao: result.ungHao ?? null,
    },
    movingLines: result.movingLines ?? [],
    primaryHexagram: result.primaryHexagram
      ? {
          id: result.primaryHexagram.id ?? result.primaryHexagram.number,
          nameVi: result.primaryHexagram.nameVi,
          nameZh: result.primaryHexagram.nameZh,
          description: result.primaryHexagram.description ?? null,
        }
      : null,
    changedHexagram: result.changedHexagram
      ? {
          id: result.changedHexagram.id ?? result.changedHexagram.number,
          nameVi: result.changedHexagram.nameVi,
          nameZh: result.changedHexagram.nameZh,
          description: result.changedHexagram.description ?? null,
        }
      : null,
    queHo: queHoHex
      ? {
          id: queHoHex.id ?? queHoHex.number,
          nameVi: queHoHex.nameVi,
          nameZh: queHoHex.nameZh,
          description: queHoHex.description ?? null,
        }
      : null,
    lines: compactLines,
    analysis: analysis
      ? {
          topic: analysis.topic,
          dungThan: analysis.dungThan,
          dungThanName: analysis.dungThanName,
          dungThanLines: analysis.dungThanLines,
          score: analysis.score,
          verdict: analysis.verdict,
          verdictLabel: analysis.verdictLabel,
          factors: analysis.factors,
          advice: analysis.advice,
          ungKy: analysis.ungKy,
        }
      : null,
  };
}

@Injectable()
export class McpDivinationService {
  private ichingEngineCache: IChingEngineModule | null = null;
  private tarotEngineCache: TarotEngineModule | null = null;
  private tuviEngineCache: TuViEngineModule | null = null;
  private tarotDeckCache: TarotCardRecord[] | null = null;

  private getIChingEngine(): IChingEngineModule {
    if (!this.ichingEngineCache) {
      const nodeRequire = createRequire(
        path.join(process.cwd(), 'package.json'),
      );
      this.ichingEngineCache = nodeRequire(
        resolveEngineAssetPath('iching-engine.cjs'),
      ) as IChingEngineModule;
    }
    return this.ichingEngineCache;
  }

  private getTarotEngine(): TarotEngineModule {
    if (!this.tarotEngineCache) {
      const nodeRequire = createRequire(
        path.join(process.cwd(), 'package.json'),
      );
      this.tarotEngineCache = nodeRequire(
        resolveEngineAssetPath('tarot-engine.cjs'),
      ) as TarotEngineModule;
    }
    return this.tarotEngineCache;
  }

  private getTuViEngine(): TuViEngineModule {
    if (!this.tuviEngineCache) {
      const nodeRequire = createRequire(
        path.join(process.cwd(), 'package.json'),
      );
      this.tuviEngineCache = nodeRequire(
        resolveEngineAssetPath('tuvi-engine.cjs'),
      ) as TuViEngineModule;
    }
    return this.tuviEngineCache;
  }

  private getTarotDeck(): TarotCardRecord[] {
    if (!this.tarotDeckCache) {
      const raw = readFileSync(
        resolveEngineAssetPath('tarot-cards.json'),
        'utf8',
      );
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error('Invalid tarot-cards.json deck');
      }
      this.tarotDeckCache = parsed as TarotCardRecord[];
    }
    return this.tarotDeckCache;
  }

  castIChingCoins(input: {
    question: string;
    topic?: string;
    castDate?: string;
    castTime?: string;
  }) {
    const lineValues: IChingLineValue[] = [];
    for (let i = 0; i < 6; i += 1) {
      const sum =
        (randomInt(0, 2) === 1 ? 3 : 2) +
        (randomInt(0, 2) === 1 ? 3 : 2) +
        (randomInt(0, 2) === 1 ? 3 : 2);
      lineValues.push(sum as IChingLineValue);
    }

    return this.buildIChingFromLines({
      question: input.question,
      lines: lineValues,
      topic: input.topic,
      castDate: input.castDate,
      castTime: input.castTime,
      mode: 'mcp-coins',
    });
  }

  buildIChingFromLines(input: {
    question: string;
    lines: number[];
    topic?: string;
    castDate?: string;
    castTime?: string;
    mode?: string;
  }) {
    const question =
      typeof input.question === 'string' ? input.question.trim() : '';
    if (!question) {
      throw new BadRequestException('Câu hỏi gieo quẻ không được để trống');
    }
    if (
      !Array.isArray(input.lines) ||
      input.lines.length !== 6 ||
      input.lines.some((v) => !Number.isInteger(v) || !VALID_LINE_VALUES.has(v))
    ) {
      throw new BadRequestException(
        'lines phải gồm đúng 6 số nguyên thuộc [6, 7, 8, 9] theo thứ tự Hào 1 -> Hào 6',
      );
    }

    const engine = this.getIChingEngine();
    const now = getVietnamDateTimeNow();
    const castDate = input.castDate?.trim() || now.castDate;
    const castTime = input.castTime?.trim() || now.castTime;
    const topic = input.topic?.trim()
      ? engine.resolveTopicKey(input.topic.trim())
      : engine.inferTopicFromQuestion(question);

    const lineObjects = input.lines.map((val, idx) =>
      engine.lineValueToLine(val as IChingLineValue, idx + 1),
    );
    const result = engine.buildLucHaoResult({
      formData: { question, castDate, castTime, topic },
      lines: lineObjects,
      mode: input.mode || 'mcp-manual',
    });
    if (!result) {
      throw new BadRequestException('Không thể lập quẻ Lục Hào từ đầu vào');
    }

    const analysis = engine.analyzeLucHao(result, topic);
    const primaryName = result.primaryHexagram?.nameVi || 'Quẻ Chủ';
    const changedName = result.changedHexagram?.nameVi;
    const title = changedName ? `${primaryName} ➔ ${changedName}` : primaryName;

    const dataToSave: Record<string, unknown> = {
      ...result,
      topic,
      ...(analysis ? { analysis } : {}),
      question,
    };

    return {
      reading: summarizeLucHaoHexagram(result, analysis, topic, input.lines),
      savePayload: {
        app: 'iching',
        type: 'luc-hao',
        question,
        title,
        data: dataToSave,
      } satisfies DivinationSavePayload,
    };
  }

  castIChingMaiHoa(input: {
    question: string;
    mode?: 'time' | 'numbers';
    serial?: string;
    dateStr?: string;
    timeStr?: string;
  }) {
    const question =
      typeof input.question === 'string' ? input.question.trim() : '';
    if (!question) {
      throw new BadRequestException(
        'Câu hỏi lập quẻ Mai Hoa không được để trống',
      );
    }

    const mode = input.mode === 'numbers' ? 'numbers' : 'time';
    const engine = this.getIChingEngine();
    const now = getVietnamDateTimeNow();

    let result: IChingBuildResult | null = null;
    if (mode === 'numbers') {
      const cleaned = (input.serial || '').replace(/\D/g, '');
      if (cleaned.length < 2 || cleaned.length > 8) {
        throw new BadRequestException(
          'Chuỗi số Mai Hoa cần từ 2 đến 8 chữ số (ví dụ "1986" hoặc "274")',
        );
      }
      result = engine.buildMaiHoaResult({
        subMode: 'serial',
        serial: cleaned,
        dateStr: input.dateStr?.trim() || now.castDate,
        timeStr: input.timeStr?.trim() || now.castTime,
        question,
      });
    } else {
      result = engine.buildMaiHoaResult({
        subMode: 'time',
        dateStr: input.dateStr?.trim() || now.castDate,
        timeStr: input.timeStr?.trim() || now.castTime,
        question,
      });
    }

    if (!result) {
      throw new BadRequestException('Không thể lập quẻ Mai Hoa từ tham số này');
    }

    const primaryName = result.primaryHexagram?.nameVi || 'Quẻ Chủ';
    const changedName = result.changedHexagram?.nameVi || 'Quẻ Biến';
    const title = `${primaryName} (Chủ) ➔ ${changedName} (Biến)`;
    const inputs = (result.inputs ?? {}) as Record<string, unknown>;
    const queHoHex = (result.queHo as Record<string, unknown> | undefined)
      ?.hexagram as IChingHexagramRef | undefined;

    return {
      reading: {
        question,
        subMode: result.subMode,
        serial: inputs.serial ?? null,
        movingLine: result.movingLine ?? null,
        lunarInfo: inputs.lunarInfo ?? null,
        primaryHexagram: result.primaryHexagram ?? null,
        queHo: queHoHex
          ? {
              id: queHoHex.id ?? queHoHex.number,
              nameVi: queHoHex.nameVi,
              nameZh: queHoHex.nameZh,
              description: queHoHex.description ?? null,
            }
          : null,
        changedHexagram: result.changedHexagram ?? null,
        theDung: result.theDung ?? null,
        createdAt: result.createdAt ?? null,
      },
      savePayload: {
        app: 'iching',
        type: 'mai-hoa',
        question,
        title,
        data: { ...result, question } as Record<string, unknown>,
      } satisfies DivinationSavePayload,
    };
  }

  drawTarotSpread(input: {
    question: string;
    spreadId?: string;
    perspective?: string;
    reversedEnabled?: boolean;
  }) {
    const question =
      typeof input.question === 'string' ? input.question.trim() : '';
    if (!question) {
      throw new BadRequestException(
        'Câu hỏi rút bài Tarot không được để trống',
      );
    }

    const engine = this.getTarotEngine();
    const deck = [...this.getTarotDeck()];
    const normalizedSpreadId = engine.normalizeSpreadId(
      input.spreadId || engine.DEFAULT_SPREAD_ID,
    );
    const spreadConfig =
      engine.SPREADS.find((s) => s.id === normalizedSpreadId) ||
      engine.SPREADS.find((s) => s.id === engine.DEFAULT_SPREAD_ID) ||
      engine.SPREADS[0];

    const validPerspective = engine.PERSPECTIVES.some(
      (p) => p.id === input.perspective || p.key === input.perspective,
    )
      ? (input.perspective as string)
      : 'general';

    const cardCount = Math.min(
      deck.length,
      Math.max(1, spreadConfig?.count || spreadConfig?.positions?.length || 3),
    );

    // Cryptographically unbiased Fisher-Yates shuffle over the 78-card deck
    for (let i = deck.length - 1; i > 0; i -= 1) {
      const j = randomInt(0, i + 1);
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }

    const allowReversed = input.reversedEnabled !== false;
    const positions = spreadConfig?.positions || [];

    const drawnCards: TarotCardRecord[] = deck
      .slice(0, cardCount)
      .map((card, index) => {
        const orientation: 'upright' | 'reversed' =
          allowReversed && randomInt(0, 2) === 1 ? 'reversed' : 'upright';
        return {
          ...card,
          orientation,
          position: index + 1,
          positionName: positions[index] || `Lá ${index + 1}`,
        };
      });

    const elementalDignities =
      drawnCards.length >= 2
        ? engine.computeElementalDignities(drawnCards, positions)
        : null;
    const archetypeClusters =
      drawnCards.length >= 2
        ? engine.computeArchetypeClusters(drawnCards, 'vi')
        : null;
    const summary =
      engine.composeSpreadSummary(
        drawnCards,
        normalizedSpreadId,
        validPerspective,
        'vi',
        question,
      ) || '';

    const cardsSummary = drawnCards.map((card) => ({
      position: card.position,
      positionName: card.positionName,
      id: card.id,
      name: card.name,
      arcana: card.arcana,
      suit: card.suit ?? null,
      orientation: card.orientation,
      keywords:
        card.orientation === 'reversed'
          ? card.reversedKeywords || []
          : card.uprightKeywords || [],
      meaning: engine.getCardMeaning(
        card,
        validPerspective,
        card.orientation || 'upright',
      ),
    }));

    const createdAt = new Date().toISOString();
    const spreadName = spreadConfig?.name || normalizedSpreadId;
    const title = `${spreadName}: ${drawnCards.map((c) => c.name).join(', ')}`;

    return {
      reading: {
        question,
        spreadId: normalizedSpreadId,
        spreadName,
        perspective: validPerspective,
        createdAt,
        cards: cardsSummary,
        elementalDignities,
        archetypeClusters,
        summary,
      },
      savePayload: {
        app: 'tarot',
        type: normalizedSpreadId,
        question,
        title,
        data: {
          createdAt,
          question,
          spread: normalizedSpreadId,
          spreadId: normalizedSpreadId,
          spreadName,
          interpretationContext: validPerspective,
          cards: drawnCards,
          interpretations: { summary },
        },
      } satisfies DivinationSavePayload,
    };
  }

  private normalizeTuViBirthInput(input: {
    name?: string;
    birthDate: string;
    birthHourIndex?: number;
    gender?: string;
    isLunar?: boolean;
  }): {
    engine: TuViEngineModule;
    norm: TuViNormalizedBirthInput;
    genderLabel: 'Nam' | 'Nữ';
  } {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(
      (input.birthDate || '').trim(),
    );
    if (!match) {
      throw new BadRequestException(
        'birthDate phải đúng định dạng YYYY-MM-DD (ví dụ "1996-04-06")',
      );
    }
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const hourRaw = input.birthHourIndex ?? 0;
    if (!Number.isInteger(hourRaw) || hourRaw < 0 || hourRaw > 11) {
      throw new BadRequestException(
        'birthHourIndex phải là số nguyên 0..11 (0=Tý, 1=Sửu, ..., 3=Mão, ..., 11=Hợi)',
      );
    }

    const genderStr = (input.gender || 'Nam').trim().toLowerCase();
    const isFemale = ['nữ', 'nu', 'female', 'f', '0'].includes(genderStr);
    const genderLabel: 'Nam' | 'Nữ' = isFemale ? 'Nữ' : 'Nam';
    const name = (input.name || 'Đương số').trim().slice(0, 120) || 'Đương số';

    const engine = this.getTuViEngine();
    const norm = engine.normalizeBirthInputForAnnual({
      name,
      year,
      month,
      day,
      lunarHourIndex: hourRaw,
      gender: genderLabel,
      calendarType: input.isLunar ? 'lunar' : 'solar',
    });
    return { engine, norm, genderLabel };
  }

  calculateTuViChart(input: {
    name?: string;
    birthDate: string;
    birthHourIndex?: number;
    gender?: string;
    isLunar?: boolean;
    viewYear?: number;
  }) {
    const { engine, norm, genderLabel } = this.normalizeTuViBirthInput(input);
    const currentYear = new Date(Date.now() + 7 * 3600_000).getUTCFullYear();
    const viewYear =
      typeof input.viewYear === 'number' && Number.isInteger(input.viewYear)
        ? input.viewYear
        : currentYear;

    const chart = engine.anLaSoTuVi({
      ...norm,
      viewYear,
      namXem: viewYear,
    });

    const compactPalaces = (chart.palates || []).map((p) => ({
      chiIndex: p.chiIndex,
      chiName: p.chiName,
      canName: p.canName,
      chucNang: p.chucNang,
      isMenh: Boolean(p.isMenh),
      isThan: Boolean(p.isThan),
      isTuan: Boolean(p.isTuan),
      isTriet: Boolean(p.isTriet),
      daiHan: p.daiHan ?? null,
      trangSinh: p.trangSinh ?? null,
      luuNienChucNang: p.luuNienChucNang ?? null,
      chinhTinh: (p.chinhTinh || []).map((s) => ({
        name: s.name,
        trangThai: s.trangThai ?? null,
        hoa: s.hoa ?? null,
      })),
      phuTinh: (p.phuTinh || []).map((s) => ({
        name: s.name,
        loai: s.loai ?? null,
        hoa: s.hoa ?? null,
      })),
    }));

    const createdAt = new Date().toISOString();
    const title = `${norm.name} · ${chart.menhCung || 'Lá số Tử Vi'} (${chart.cucName || ''})`;
    const question = `${norm.name} · ${genderLabel} · ${norm.solarDateStr || input.birthDate}`;

    return {
      chart: {
        name: norm.name,
        gender: genderLabel,
        birthDateSolar: norm.solarDateStr,
        birthDateLunar: norm.lunarDateStr,
        birthHourIndex: norm.lunarHourIndex,
        viewYear,
        amDuongNamNu: chart.amDuongNamNu,
        canChiNam: chart.canChiNam,
        banMenhNapAm: chart.banMenhNapAm,
        cucName: chart.cucName,
        chuMenh: chart.chuMenh,
        chuThan: chart.chuThan,
        menhCung: chart.menhCung,
        thanCung: chart.thanCung,
        canLuongStr: chart.canLuongStr,
        tuoiAm: chart.tuoiAm,
        tieuHanCung: chart.tieuHanCung,
        palaces: compactPalaces,
      },
      savePayload: {
        app: 'tuvi',
        type: 'natal',
        question,
        title,
        data: {
          createdAt,
          inputData: {
            ...norm,
            gender: genderLabel,
            viewYear,
          },
          result: chart,
        },
      } satisfies DivinationSavePayload,
    };
  }

  calculateTuViAnnualForecast(input: {
    name?: string;
    birthDate: string;
    birthHourIndex?: number;
    gender?: string;
    isLunar?: boolean;
    targetYear?: number;
  }) {
    const { engine, norm, genderLabel } = this.normalizeTuViBirthInput(input);
    const currentYear = new Date(Date.now() + 7 * 3600_000).getUTCFullYear();
    const targetYear =
      typeof input.targetYear === 'number' && Number.isInteger(input.targetYear)
        ? input.targetYear
        : currentYear;

    let forecast: Record<string, unknown>;
    try {
      forecast = engine.buildAnnual12MonthForecast(
        { ...norm, gender: genderLabel },
        targetYear,
      );
    } catch (error) {
      throw new BadRequestException(
        error instanceof Error
          ? error.message
          : 'Không thể tính Tử Vi lưu niên cho năm này',
      );
    }

    const months = Array.isArray(forecast.months)
      ? (forecast.months as Array<Record<string, unknown>>).map((m) => ({
          month: m.month,
          label: m.label,
          lunarLabel: m.lunarLabel,
          canChiMonth: m.canChiMonth,
          palaceChiName: m.palaceChiName,
          natalPalaceRole: m.natalPalaceRole,
          focusDomainLabel: m.focusDomainLabel,
          solarRangeLabel: m.solarRangeLabel,
          scores100: m.scores100,
          starsText: m.starsText,
          tierLabel: m.tierLabel,
          postureLabel: m.postureLabel,
          shouldDo: m.shouldDo,
          avoid: m.avoid,
          domainTips: m.domainTips,
        }))
      : [];

    return {
      name: norm.name,
      gender: genderLabel,
      birthDateSolar: norm.solarDateStr,
      birthDateLunar: norm.lunarDateStr,
      targetYear: forecast.targetYear,
      yearCanChi: forecast.yearCanChi,
      age: forecast.age,
      tieuHanCung: forecast.tieuHanCung,
      luuThaiTueCung: forecast.luuThaiTueCung,
      activeDaXian: forecast.activeDaXian,
      liuNianSihua: forecast.liuNianSihua,
      annualOverallScore100: forecast.annualOverallScore100,
      annualStarsText: forecast.annualStarsText,
      annualTier: forecast.annualTier,
      annualPostureLabel: forecast.annualPostureLabel,
      yearHumanSummary: forecast.yearHumanSummary,
      annualDomainGuidance: forecast.annualDomainGuidance,
      topMonths: forecast.topMonths,
      cautionMonths: forecast.cautionMonths,
      months,
    };
  }

  dedupeTuViCharts<T extends Record<string, unknown>>(readings: T[]): T[] {
    return this.getTuViEngine().dedupeTuviHistoryRows(readings);
  }
}
