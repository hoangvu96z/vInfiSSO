import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const vInfiSsoRoot = path.resolve(__dirname, '..');
const iChingNowRoot = path.resolve(
  process.env.ICHINGNOW_ROOT || path.resolve(vInfiSsoRoot, '../IChingNow'),
);
const enginesDir = path.join(vInfiSsoRoot, 'src', 'mcp', 'engines');

mkdirSync(enginesDir, { recursive: true });
const tempDir = mkdtempSync(path.join(tmpdir(), 'huyenhoc-engines-'));

try {
  const ichingEntry = path.join(tempDir, 'iching-entry.mjs');
  const tarotEntry = path.join(tempDir, 'tarot-entry.mjs');
  const tuviEntry = path.join(tempDir, 'tuvi-entry.mjs');

  writeFileSync(
    ichingEntry,
    [
      `export { buildLucHaoResult, buildHexagram, lineValueToLine, findPalaceInfo } from ${JSON.stringify(path.join(iChingNowRoot, 'iching/src/logic/buildHexagram.js'))};`,
      `export { buildMaiHoaResult } from ${JSON.stringify(path.join(iChingNowRoot, 'iching/src/logic/maiHoa.js'))};`,
      `export { analyzeLucHao } from ${JSON.stringify(path.join(iChingNowRoot, 'iching/src/logic/lucHaoAnalysis.js'))};`,
      `export { inferTopicFromQuestion, resolveTopicKey, TOPICS } from ${JSON.stringify(path.join(iChingNowRoot, 'iching/src/data/lucHaoRules.js'))};`,
      `export { HEXAGRAMS, findHexagram, findChangedHexagram } from ${JSON.stringify(path.join(iChingNowRoot, 'iching/src/data/hexagrams.js'))};`,
      '',
    ].join('\n'),
    'utf8',
  );

  writeFileSync(
    tarotEntry,
    [
      `export { drawTarotCards, SPREADS, DEFAULT_SPREAD_ID, normalizeSpreadId, PERSPECTIVES, getCardMeaning, computeElementalDignities, computeArchetypeClusters, composeSpreadSummary, analyzeSpreadPatterns } from ${JSON.stringify(path.join(iChingNowRoot, 'tarotnow/src/utils/tarotLogic.js'))};`,
      `export { buildTarotPromptText } from ${JSON.stringify(path.join(iChingNowRoot, 'tarotnow/src/utils/buildTarotPromptText.mjs'))};`,
      '',
    ].join('\n'),
    'utf8',
  );

  writeFileSync(
    tuviEntry,
    [
      `export { anLaSoTuVi } from ${JSON.stringify(path.join(iChingNowRoot, 'tuvinow/src/utils/tuViEngine.js'))};`,
      `export { buildAnnual12MonthForecast, normalizeBirthInputForAnnual } from ${JSON.stringify(path.join(iChingNowRoot, 'tuvinow/src/utils/tuviAnnualEngine.js'))};`,
      `export { dedupeTuviHistoryRows } from ${JSON.stringify(path.join(iChingNowRoot, 'tuvinow/src/utils/historyDedup.js'))};`,
      `export { solarToLunar, GIO_SINH_OPTIONS } from ${JSON.stringify(path.join(iChingNowRoot, 'tuvinow/src/utils/lunarConverter.js'))};`,
      '',
    ].join('\n'),
    'utf8',
  );

  const esbuildArgs = [
    '--yes',
    'esbuild',
    '--bundle',
    '--platform=node',
    '--format=cjs',
    '--target=node22',
    '--external:lunar-javascript',
    `--alias:@shared=${path.join(iChingNowRoot, 'shared/src')}`,
  ];

  execFileSync(
    'npx',
    [
      ...esbuildArgs,
      ichingEntry,
      `--outfile=${path.join(enginesDir, 'iching-engine.cjs')}`,
    ],
    { cwd: vInfiSsoRoot, stdio: 'inherit' },
  );

  execFileSync(
    'npx',
    [
      ...esbuildArgs,
      tarotEntry,
      `--outfile=${path.join(enginesDir, 'tarot-engine.cjs')}`,
    ],
    { cwd: vInfiSsoRoot, stdio: 'inherit' },
  );

  execFileSync(
    'npx',
    [
      ...esbuildArgs,
      tuviEntry,
      `--outfile=${path.join(enginesDir, 'tuvi-engine.cjs')}`,
    ],
    { cwd: vInfiSsoRoot, stdio: 'inherit' },
  );

  copyFileSync(
    path.join(iChingNowRoot, 'tarotnow/public/data/cards.json'),
    path.join(enginesDir, 'tarot-cards.json'),
  );

  console.log('Synced IChing, Tarot & TuVi engines into src/mcp/engines/');
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
