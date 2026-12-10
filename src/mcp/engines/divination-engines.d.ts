export interface IChingLineInput {
  index: number;
  value: 6 | 7 | 8 | 9;
  yinYang: 'yang' | 'yin';
  moving: boolean;
}

export interface IChingHexagramRef {
  number?: number;
  id?: number;
  nameVi?: string;
  nameZh?: string;
  pinyin?: string;
  binary?: string;
  palace?: string;
  judgment?: string;
  description?: unknown;
  [key: string]: unknown;
}

export interface IChingBuildResult {
  question?: string;
  castDate?: string;
  castTime?: string;
  createdAt?: string;
  mode?: string;
  subMode?: string;
  serial?: string;
  canChi?: Record<string, unknown>;
  palaceInfo?: Record<string, unknown>;
  primaryHexagram?: IChingHexagramRef;
  changedHexagram?: IChingHexagramRef | null;
  queHo?: IChingHexagramRef | null;
  movingLines?: number[];
  lines?: Array<Record<string, unknown>>;
  theDung?: Record<string, unknown>;
  lunarInfo?: Record<string, unknown>;
  lucHaoResult?: IChingBuildResult;
  [key: string]: unknown;
}

export interface IChingTopicMeta {
  key?: string;
  labelVi?: string;
  label?: string;
  primaryDungThan?: string;
  secondaryDungThan?: string;
  [key: string]: unknown;
}

export interface IChingEngineModule {
  lineValueToLine(value: 6 | 7 | 8 | 9, index: number): IChingLineInput;
  buildLucHaoResult(params: {
    formData: {
      question?: string;
      castDate: string;
      castTime: string;
      topic?: string;
    };
    lines: IChingLineInput[];
    mode?: string;
  }): IChingBuildResult | null;
  buildMaiHoaResult(params: {
    subMode: 'time' | 'serial';
    dateStr?: string;
    timeStr?: string;
    serial?: string;
    question?: string;
  }): IChingBuildResult | null;
  analyzeLucHao(
    result: IChingBuildResult,
    topicKey?: string,
  ): Record<string, unknown> | null;
  inferTopicFromQuestion(question?: string): string;
  resolveTopicKey(topicKey?: string): string;
  TOPICS: Record<string, IChingTopicMeta>;
}

export interface TarotCardRecord {
  id: number | string;
  name: string;
  arcana?: string;
  suit?: string;
  number?: number | string;
  image?: string;
  uprightKeywords?: string[];
  reversedKeywords?: string[];
  orientation?: 'upright' | 'reversed';
  position?: number;
  [key: string]: unknown;
}

export interface TarotSpreadConfig {
  id: string;
  name: string;
  nameEn?: string;
  count?: number;
  cardCount?: number;
  positions?: string[];
  positionsEn?: string[];
  [key: string]: unknown;
}

export interface TarotEngineModule {
  SPREADS: TarotSpreadConfig[];
  DEFAULT_SPREAD_ID: string;
  PERSPECTIVES: Array<{ id: string; label?: string; [key: string]: unknown }>;
  normalizeSpreadId(spreadId?: string): string;
  getCardMeaning(
    card: TarotCardRecord,
    context?: string,
    orientation?: 'upright' | 'reversed',
  ): string;
  computeElementalDignities(
    cards: TarotCardRecord[],
    positions?: string[],
    options?: Record<string, unknown>,
  ): Record<string, unknown> | null;
  computeArchetypeClusters(
    cards: TarotCardRecord[],
    language?: string,
  ): Record<string, unknown> | null;
  composeSpreadSummary(
    drawnCards: TarotCardRecord[],
    spreadPresetId?: string,
    perspective?: string,
    language?: string,
    question?: string,
    seed?: string | number,
    customPositions?: string[] | null,
  ): string | null;
}

export interface TuViNormalizedBirthInput {
  name: string;
  year: number;
  month: number;
  day: number;
  lunarHourIndex: number;
  gender: 0 | 1;
  calendarType: 'solar' | 'lunar';
  isLunar: boolean;
  solarInput: { day: number; month: number; year: number };
  lunarYear: number;
  lunarMonth: number;
  lunarDay: number;
  isLeap: boolean;
  isLeapMonth: boolean;
  yearCanIndex: number;
  yearChiIndex: number;
  yearCanName: string;
  yearChiName: string;
  lunarDateStr: string;
  solarDateStr: string;
  [key: string]: unknown;
}

export interface TuViPalate {
  chiIndex: number;
  chiName: string;
  canName: string;
  chucNang: string;
  daiHan?: unknown;
  trangSinh?: string;
  isTuan?: boolean;
  isTriet?: boolean;
  isTieuHan?: boolean;
  isLuuDaiHan?: boolean;
  luuNienChucNang?: string;
  chinhTinh?: Array<Record<string, unknown>>;
  phuTinh?: Array<Record<string, unknown>>;
  isMenh?: boolean;
  isThan?: boolean;
  [key: string]: unknown;
}

export interface TuViChartResult {
  amDuongNamNu?: string;
  canChiNam?: string;
  banMenhNapAm?: string;
  cucName?: string;
  cucNumber?: number;
  chuMenh?: string;
  chuThan?: string;
  menhCung?: string;
  thanCung?: string;
  canLuongStr?: string;
  tuoiAm?: number;
  tieuHanCung?: string;
  luuDaiHanCung?: string;
  viewYearStr?: string;
  tuanCung?: unknown;
  trietCung?: unknown;
  palates: TuViPalate[];
  engineVersion?: string;
  [key: string]: unknown;
}

export interface TuViEngineModule {
  normalizeBirthInputForAnnual(
    rawInput: Record<string, unknown>,
  ): TuViNormalizedBirthInput;
  anLaSoTuVi(input: Record<string, unknown>): TuViChartResult;
  buildAnnual12MonthForecast(
    rawInput: Record<string, unknown>,
    targetYear: number,
    options?: Record<string, unknown>,
  ): Record<string, unknown>;
  dedupeTuviHistoryRows<T extends Record<string, unknown>>(history: T[]): T[];
  solarToLunar(
    year: number,
    month: number,
    day: number,
  ): {
    year: number;
    month: number;
    day: number;
    isLeap: boolean;
    [key: string]: unknown;
  };
  GIO_SINH_OPTIONS: Array<{
    value: number;
    label: string;
    [key: string]: unknown;
  }>;
}
