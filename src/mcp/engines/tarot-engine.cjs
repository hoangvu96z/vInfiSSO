var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../../../private/var/folders/xc/zz1y1wrs61dbnd2zdrys5hdr0000gn/T/huyenhoc-engines-TcA4e0/tarot-entry.mjs
var tarot_entry_exports = {};
__export(tarot_entry_exports, {
  DEFAULT_SPREAD_ID: () => DEFAULT_SPREAD_ID,
  PERSPECTIVES: () => PERSPECTIVES,
  SPREADS: () => SPREADS,
  analyzeSpreadPatterns: () => analyzeSpreadPatterns,
  buildTarotPromptText: () => buildTarotPromptText,
  composeSpreadSummary: () => composeSpreadSummary,
  computeArchetypeClusters: () => computeArchetypeClusters,
  computeElementalDignities: () => computeElementalDignities,
  drawTarotCards: () => drawTarotCards,
  getCardMeaning: () => getCardMeaning,
  normalizeSpreadId: () => normalizeSpreadId
});
module.exports = __toCommonJS(tarot_entry_exports);

// ../IChingNow/tarotnow/src/utils/tarotLogic.js
function drawTarotCards(deck, count, weights, reversedEnabled, reversedRate = 0.5) {
  if (!deck || deck.length === 0) {
    throw new Error("Deck is empty or not loaded");
  }
  let availableDeck = [...deck];
  const results = [];
  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
  if (totalWeight <= 0) {
    throw new Error("T\u1ED5ng tr\u1ECDng s\u1ED1 ph\u1EA3i l\u1EDBn h\u01A1n 0");
  }
  const drawCount = Math.min(count, availableDeck.length);
  for (let i = 0; i < drawCount; i++) {
    const groups = {
      major: availableDeck.filter((c) => c.arcana === "Major"),
      cups: availableDeck.filter((c) => c.suit === "Cups"),
      pentacles: availableDeck.filter((c) => c.suit === "Pentacles"),
      swords: availableDeck.filter((c) => c.suit === "Swords"),
      wands: availableDeck.filter((c) => c.suit === "Wands")
    };
    const activeGroups = [];
    let activeWeightsSum = 0;
    for (const [key, value] of Object.entries(weights)) {
      if (value > 0 && groups[key] && groups[key].length > 0) {
        activeGroups.push({ groupKey: key, weight: value, cards: groups[key] });
        activeWeightsSum += value;
      }
    }
    if (activeGroups.length === 0) {
      break;
    }
    let randomWeightVal = Math.random() * activeWeightsSum;
    let chosenGroupObj = null;
    for (const groupObj of activeGroups) {
      randomWeightVal -= groupObj.weight;
      if (randomWeightVal <= 0) {
        chosenGroupObj = groupObj;
        break;
      }
    }
    if (!chosenGroupObj) {
      chosenGroupObj = activeGroups[activeGroups.length - 1];
    }
    const groupCards = chosenGroupObj.cards;
    const randomCardIndex = Math.floor(Math.random() * groupCards.length);
    const chosenCard = groupCards[randomCardIndex];
    let orientation = "upright";
    if (reversedEnabled) {
      orientation = Math.random() < reversedRate ? "reversed" : "upright";
    }
    results.push({
      ...chosenCard,
      orientation,
      drawPosition: i + 1
    });
    availableDeck = availableDeck.filter((c) => c.id !== chosenCard.id);
  }
  return results;
}
function createSeededRandom(seed) {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return function() {
    state = state * 16807 % 2147483647;
    return (state - 1) / 2147483646;
  };
}
var SPREADS = [
  { id: "single", name: "1 L\xE1 (R\xFAt nhanh)", count: 1, positions: ["\u0110\u1EA1i di\u1EC7n cho t\xECnh h\xECnh c\u1EE7a b\u1EA1n"] },
  // ── Yes / No ──────────────────────────────────────────────────────────────
  {
    id: "yes-no",
    name: "Yes / No (C\xE2u tr\u1EA3 l\u1EDDi nhanh)",
    count: 1,
    positions: ["C\xE2u tr\u1EA3 l\u1EDDi"],
    layout: "yes-no",
    description: "R\xFAt 1 l\xE1 duy nh\u1EA5t \u0111\u1EC3 nh\u1EADn c\xE2u tr\u1EA3 l\u1EDDi Yes / No tr\u1EF1c ti\u1EBFp t\u1EEB v\u0169 tr\u1EE5.",
    icon: "\u26A1",
    category: "quick"
  },
  // ── 3-card spreads ────────────────────────────────────────────────────────
  {
    id: "ppf",
    name: "3 L\xE1 \u2014 Qu\xE1 kh\u1EE9 \xB7 Hi\u1EC7n t\u1EA1i \xB7 T\u01B0\u01A1ng lai",
    count: 3,
    positions: ["Qu\xE1 kh\u1EE9 (Past)", "Hi\u1EC7n t\u1EA1i (Present)", "T\u01B0\u01A1ng lai (Future)"],
    layout: "row",
    description: "Tr\u1EA3i b\xE0i kinh \u0111i\u1EC3n nh\u1EA5t \u2014 nh\xECn l\u1EA1i h\xE0nh tr\xECnh, n\u1EAFm b\u1EAFt hi\u1EC7n t\u1EA1i, h\u01B0\u1EDBng t\u1EDBi t\u01B0\u01A1ng lai.",
    icon: "\u23F3",
    category: "classic"
  },
  {
    id: "soa",
    name: "3 L\xE1 \u2014 T\xECnh hu\u1ED1ng \xB7 Tr\u1EDF ng\u1EA1i \xB7 L\u1EDDi khuy\xEAn",
    count: 3,
    positions: ["T\xECnh hu\u1ED1ng (Situation)", "Tr\u1EDF ng\u1EA1i (Obstacle)", "L\u1EDDi khuy\xEAn (Advice)"],
    layout: "row",
    icon: "\u{1F3AF}",
    category: "decision"
  },
  {
    id: "mha",
    name: "3 L\xE1 \u2014 Suy ngh\u0129 \xB7 C\u1EA3m x\xFAc \xB7 H\xE0nh \u0111\u1ED9ng",
    count: 3,
    positions: ["Suy ngh\u0129 (Mind)", "C\u1EA3m x\xFAc (Heart)", "H\xE0nh \u0111\u1ED9ng (Action)"],
    layout: "row",
    icon: "\u{1F4A1}",
    category: "insight"
  },
  {
    id: "opt",
    name: "3 L\xE1 \u2014 L\u1EF1a ch\u1ECDn A \xB7 B \xB7 G\u1EE3i \xFD",
    count: 3,
    positions: ["L\u1EF1a ch\u1ECDn A (Option A)", "L\u1EF1a ch\u1ECDn B (Option B)", "G\u1EE3i \xFD (Guidance)"],
    layout: "row",
    icon: "\u{1F500}",
    category: "decision"
  },
  {
    id: "hbp",
    name: "3 L\xE1 \u2014 H\u1ED7 tr\u1EE3 \xB7 C\u1EA3n tr\u1EDF \xB7 Ti\u1EC1m n\u0103ng",
    count: 3,
    positions: ["\u0110i\u1EC1u h\u1ED7 tr\u1EE3 (What Helps)", "\u0110i\u1EC1u c\u1EA3n tr\u1EDF (What Blocks)", "Ti\u1EC1m n\u0103ng (Potential)"],
    layout: "row",
    icon: "\u{1F331}",
    category: "insight"
  },
  // ── 5-card spreads ────────────────────────────────────────────────────────
  {
    id: "five-cross",
    name: "5 L\xE1 \u2014 Ch\u1EEF th\u1EADp (Cross)",
    count: 5,
    positions: ["N\u1EC1n t\u1EA3ng/Qu\xE1 kh\u1EE9", "Hi\u1EC7n tr\u1EA1ng", "Tr\u1EDF ng\u1EA1i/Th\xE1ch th\u1EE9c", "L\u1EDDi khuy\xEAn", "K\u1EBFt qu\u1EA3 t\u01B0\u01A1ng lai"],
    layout: "cross-5",
    description: "H\xECnh ch\u1EEF th\u1EADp 5 l\xE1 \u2014 nh\xECn t\u1ED5ng quan t\xECnh h\xECnh t\u1EEB nhi\u1EC1u ph\u01B0\u01A1ng di\u1EC7n.",
    icon: "\u271A",
    category: "classic"
  },
  {
    id: "five-decision",
    name: "5 L\xE1 \u2014 Ng\xE3 r\u1EBD l\u1EF1a ch\u1ECDn",
    count: 5,
    positions: ["L\u1EF1a ch\u1ECDn A", "L\u1EF1a ch\u1ECDn B", "Y\u1EBFu t\u1ED1 c\u1EA7n bi\u1EBFt", "Y\u1EBFu t\u1ED1 n\xEAn tr\xE1nh", "L\u1EDDi khuy\xEAn t\u1ED5ng h\u1EE3p"],
    layout: "row",
    icon: "\u{1F531}",
    category: "decision"
  },
  {
    id: "five-relationship",
    name: "5 L\xE1 \u2014 T\xECnh c\u1EA3m & M\u1ED1i quan h\u1EC7",
    count: 5,
    positions: ["B\u1EA1n (Self)", "\u0110\u1ED1i ph\u01B0\u01A1ng (Partner)", "Li\xEAn k\u1EBFt chung (Dynamic)", "R\xE0o c\u1EA3n/Th\xE1ch th\u1EE9c", "Xu h\u01B0\u1EDBng t\u01B0\u01A1ng lai"],
    layout: "row",
    description: "Tr\u1EA3i b\xE0i kh\xE1m ph\xE1 n\u0103ng l\u01B0\u1EE3ng trong m\u1ED1i quan h\u1EC7 t\xECnh c\u1EA3m ho\u1EB7c \u0111\u1ED1i t\xE1c.",
    icon: "\u{1F491}",
    category: "relationship"
  },
  {
    id: "career-5",
    name: "5 L\xE1 \u2014 S\u1EF1 nghi\u1EC7p & C\xF4ng vi\u1EC7c",
    count: 5,
    positions: ["Hi\u1EC7n tr\u1EA1ng c\xF4ng vi\u1EC7c", "\u0110i\u1EC3m m\u1EA1nh c\u1EE7a b\u1EA1n", "Th\xE1ch th\u1EE9c ph\xEDa tr\u01B0\u1EDBc", "C\u01A1 h\u1ED9i ti\u1EC1m \u1EA9n", "K\u1EBFt qu\u1EA3 n\u1EBFu h\xE0nh \u0111\u1ED9ng ngay"],
    layout: "row",
    description: "Tr\u1EA3i b\xE0i chuy\xEAn cho s\u1EF1 nghi\u1EC7p \u2014 ph\xE2n t\xEDch th\u1EF1c l\u1EF1c, th\xE1ch th\u1EE9c v\xE0 h\u01B0\u1EDBng ph\xE1t tri\u1EC3n.",
    icon: "\u{1F4BC}",
    category: "career"
  },
  // ── 7-card spreads ────────────────────────────────────────────────────────
  {
    id: "horseshoe",
    name: "7 L\xE1 \u2014 M\xF3ng ng\u1EF1a (Horseshoe)",
    count: 7,
    positions: [
      "Qu\xE1 kh\u1EE9 xa (Distant Past)",
      "Qu\xE1 kh\u1EE9 g\u1EA7n (Recent Past)",
      "Hi\u1EC7n t\u1EA1i (Present)",
      "T\u01B0\u01A1ng lai g\u1EA7n (Near Future)",
      "\u1EA2nh h\u01B0\u1EDFng xung quanh (Influences)",
      "R\xE0o c\u1EA3n/Th\xE1ch th\u1EE9c (Obstacle)",
      "K\u1EBFt qu\u1EA3 cu\u1ED1i c\xF9ng (Outcome)"
    ],
    layout: "horseshoe",
    description: "V\xF2ng cung 7 l\xE1 h\xECnh m\xF3ng ng\u1EF1a \u2014 d\xF2ng ch\u1EA3y th\u1EDDi gian to\xE0n di\u1EC7n t\u1EEB qu\xE1 kh\u1EE9 \u0111\u1EBFn t\u01B0\u01A1ng lai.",
    icon: "\u{1F9F2}",
    category: "classic"
  },
  {
    id: "relationship-7",
    name: "7 L\xE1 \u2014 Ph\xE2n t\xEDch m\u1ED1i quan h\u1EC7 chuy\xEAn s\xE2u",
    count: 7,
    positions: [
      "B\u1EA1n nh\xECn nh\u1EADn m\u1ED1i quan h\u1EC7 th\u1EBF n\xE0o",
      "\u0110\u1ED1i ph\u01B0\u01A1ng nh\xECn nh\u1EADn th\u1EBF n\xE0o",
      "N\u1EC1n t\u1EA3ng m\u1ED1i quan h\u1EC7",
      "\u0110i\u1EC3m m\u1EA1nh chung",
      "\u0110i\u1EC3m c\u1EA7n c\u1EA3i thi\u1EC7n",
      "Th\xE1ch th\u1EE9c l\u1EDBn nh\u1EA5t",
      "Ti\u1EC1m n\u0103ng t\u01B0\u01A1ng lai"
    ],
    layout: "horseshoe",
    description: "Ph\xE2n t\xEDch s\xE2u n\u0103ng l\u01B0\u1EE3ng c\u1EA3 hai ph\xEDa trong m\u1ED1i quan h\u1EC7.",
    icon: "\u{1F49E}",
    category: "relationship"
  },
  // ── Celtic Cross (10 lá) ──────────────────────────────────────────────────
  {
    id: "celtic-cross",
    name: "10 L\xE1 \u2014 Celtic Cross (Th\xE1nh gi\xE1 Celtic)",
    count: 10,
    positions: [
      "T\xECnh hu\u1ED1ng hi\u1EC7n t\u1EA1i (Present Situation)",
      // 1 — center
      "Th\xE1ch th\u1EE9c / Giao thoa (Challenge)",
      // 2 — crosses #1
      "N\u1EC1n t\u1EA3ng / G\u1ED1c r\u1EC5 (Foundation)",
      // 3 — below
      "Qu\xE1 kh\u1EE9 g\u1EA7n (Recent Past)",
      // 4 — left
      "Kh\u1EA3 n\u0103ng t\u1ED1t nh\u1EA5t (Best Outcome)",
      // 5 — above
      "T\u01B0\u01A1ng lai g\u1EA7n (Near Future)",
      // 6 — right
      "B\u1EA1n trong t\xECnh hu\u1ED1ng n\xE0y (You/Your Attitude)",
      // 7 — staff bottom
      "\u1EA2nh h\u01B0\u1EDFng b\xEAn ngo\xE0i (External Influences)",
      // 8 — staff 2nd
      "Hy v\u1ECDng & N\u1ED7i s\u1EE3 (Hopes & Fears)",
      // 9 — staff 3rd
      "K\u1EBFt qu\u1EA3 cu\u1ED1i c\xF9ng (Final Outcome)"
      // 10 — staff top
    ],
    layout: "celtic-cross",
    description: "Tr\u1EA3i b\xE0i n\u1ED5i ti\u1EBFng nh\u1EA5t th\u1EBF gi\u1EDBi \u2014 10 l\xE1 b\xE0i cho c\xE1i nh\xECn to\xE0n di\u1EC7n nh\u1EA5t v\u1EC1 t\xECnh hu\u1ED1ng c\u1EE7a b\u1EA1n.",
    icon: "\u271F",
    category: "classic"
  },
  // ── Custom ────────────────────────────────────────────────────────────────
  {
    id: "custom",
    name: "T\xF9y ch\u1EC9nh X L\xE1 (Narrative spread)",
    count: 3,
    positions: [],
    layout: "row",
    icon: "\u{1F3A8}",
    category: "custom"
  }
];
var DEFAULT_SPREAD_ID = "ppf";
var LEGACY_SPREAD_IDS = {
  "past-present-future": "ppf",
  "1-card": "single"
};
function normalizeSpreadId(spreadId) {
  const normalizedId = LEGACY_SPREAD_IDS[spreadId] || spreadId;
  return SPREADS.some((spread) => spread.id === normalizedId) ? normalizedId : DEFAULT_SPREAD_ID;
}
var PERSPECTIVES = [
  { key: "general", id: "general", name: "T\u1ED5ng quan (General)" },
  { key: "love", id: "love", name: "T\xECnh c\u1EA3m (Love)" },
  { key: "career", id: "career", name: "C\xF4ng vi\u1EC7c (Career)" },
  { key: "money", id: "money", name: "T\xE0i ch\xEDnh (Money)" },
  { key: "family", id: "family", name: "Gia \u0111\xECnh (Family)" },
  { key: "feelings", id: "feelings", name: "C\u1EA3m x\xFAc (Feelings)" },
  { key: "action", id: "action", name: "H\xE0nh \u0111\u1ED9ng (Action)" }
];
function getCardRole(card, orientation) {
  const isUpright = orientation === "upright";
  if (card.arcana === "Major") {
    const positiveMajorNumbers = [19, 17, 21, 7, 8, 10, 11, 1, 14, 3, 4, 5, 6];
    if (positiveMajorNumbers.includes(card.number)) {
      return isUpright ? "support" : "neutral";
    }
    const challengingMajorNumbers = [16, 13, 15, 18, 12, 20];
    if (challengingMajorNumbers.includes(card.number)) {
      return "block";
    }
  } else if (card.arcana === "Minor") {
    const isCourt = ["Page", "Knight", "Queen", "King"].includes(card.rank);
    if (!isCourt) {
      if (card.suit === "Wands" || card.suit === "Cups") {
        return isUpright ? "support" : "neutral";
      }
      if (card.suit === "Swords" && ["Three", "Five", "Seven", "Nine", "Ten"].includes(card.rank)) {
        return "block";
      }
      if (card.suit === "Pentacles" && card.rank === "Five") {
        return "block";
      }
    }
  }
  return "neutral";
}
function getMeaningField(card, perspective, orientation) {
  if (!card) return "";
  const map = {
    love: card.meanings?.love_upright ? card.meanings : null,
    career: card.meanings?.career_upright ? card.meanings : null,
    money: card.meanings?.money_upright ? card.meanings : null,
    family: card.meanings?.family_upright ? card.meanings : null,
    feelings: card.meanings?.feelings_upright ? card.meanings : null,
    action: card.meanings?.action_upright ? card.meanings : null
  };
  const meaningObj = map[perspective];
  if (meaningObj) {
    const key = `${perspective}_${orientation}`;
    return meaningObj[key] || meaningObj[`${perspective}_upright`] || "";
  }
  const fallbackKey = `general_${orientation}`;
  return card.meanings?.[fallbackKey] || card.meanings?.general_upright || "";
}
function getCardMeaning(card, context = "general", orientation = "upright") {
  return getMeaningField(card, context, orientation);
}
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
function computePatternMetrics(cards) {
  if (!Array.isArray(cards) || cards.length === 0) {
    return {
      total: 0,
      majorRatio: 0,
      reversedRatio: 0,
      dominantSuit: null,
      dominantSuitRatio: 0,
      supportCount: 0,
      blockCount: 0,
      courtRatio: 0
    };
  }
  const total = cards.length;
  const majorCount = cards.filter((c) => c?.arcana === "Major").length;
  const reversedCount = cards.filter((c) => c?.orientation === "reversed").length;
  const suits = { Cups: 0, Pentacles: 0, Swords: 0, Wands: 0 };
  let supportCount = 0;
  let blockCount = 0;
  cards.forEach((c) => {
    if (!c) return;
    if (c.suit && c.suit in suits) suits[c.suit]++;
    const role = getCardRole(c, c.orientation);
    if (role === "support") supportCount++;
    if (role === "block") blockCount++;
  });
  const maxSuitCount = Math.max(...Object.values(suits));
  const dominantSuit = maxSuitCount > 0 ? Object.keys(suits).reduce((a, b) => suits[a] > suits[b] ? a : b) : null;
  const dominantSuitRatio = dominantSuit ? suits[dominantSuit] / total : 0;
  const courtCount = cards.filter((c) => c && ["Page", "Knight", "Queen", "King"].includes(c.rank)).length;
  return {
    total,
    majorRatio: majorCount / total,
    reversedRatio: reversedCount / total,
    dominantSuit,
    dominantSuitRatio,
    supportCount,
    blockCount,
    courtRatio: courtCount / total
  };
}
var POSITION_TABLE = {
  one_card: {
    general: {
      vi: "\u0110i\u1EC1u b\u1EA1n c\u1EA7n bi\u1EBFt ngay l\xFAc n\xE0y",
      en: "What you need to know right now"
    },
    love: {
      vi: "\u0110i\u1EC1u \u0111ang th\u1EADt s\u1EF1 di\u1EC5n ra trong l\xF2ng b\u1EA1n ho\u1EB7c gi\u1EEFa hai ng\u01B0\u1EDDi",
      en: "What is truly happening in your heart or between you two"
    },
    career: {
      vi: "\u0110i\u1EC1u \u0111ang chi ph\u1ED1i c\xF4ng vi\u1EC7c c\u1EE7a b\u1EA1n l\xFAc n\xE0y",
      en: "What is governing your work right now"
    },
    money: {
      vi: "\u0110i\u1EC1u b\u1EA1n c\u1EA7n l\u01B0u t\xE2m v\u1EC1 t\xE0i ch\xEDnh l\xFAc n\xE0y",
      en: "What you need to keep in mind about finance right now"
    },
    family: {
      vi: "\u0110i\u1EC1u \u0111ang t\xE1c \u0111\u1ED9ng \u0111\u1EBFn kh\xF4ng kh\xED gia \u0111\xECnh l\xFAc n\xE0y",
      en: "What is impacting the family atmosphere right now"
    },
    feelings: {
      vi: "C\u1EA3m x\xFAc th\u1EADt b\u1EA1n \u0111ang mang m\xE0 ch\u01B0a g\u1ECDi t\xEAn",
      en: "True feelings you carry but haven't named"
    },
    action: {
      vi: "Vi\u1EC7c c\u1EE5 th\u1EC3 b\u1EA1n n\xEAn l\xE0m ngay",
      en: "Specific action you should take right now"
    }
  },
  three_card: {
    general: {
      vi: ["\u0110i\u1EC1u \u0111ang n\xE2ng \u0111\u1EE1 b\u1EA1n", "\u0110i\u1EC1u \u0111ang l\xE0m b\u1EA1n k\u1EB9t", "H\u01B0\u1EDBng c\xF3 th\u1EC3 m\u1EDF ra"],
      en: ["What is supporting you", "What is keeping you stuck", "Paths that can open up"]
    },
    love: {
      vi: ["\u0110i\u1EC1u b\u1EA1n \u0111ang c\u1EA3m nh\u1EADn th\u1EADt", "\u0110i\u1EC1u \u0111ang c\u1EA3n tr\u1EDF k\u1EBFt n\u1ED1i", "\u0110i\u1EC1u n\xEAn l\xE0m ti\u1EBFp theo"],
      en: ["What you are truly feeling", "What is hindering connection", "What you should do next"]
    },
    career: {
      vi: ["\u0110i\u1EC3m m\u1EA1nh b\u1EA1n \u0111ang c\xF3", "Tr\u1EDF ng\u1EA1i trong c\xF4ng vi\u1EC7c", "B\u01B0\u1EDBc ti\u1EBFn kh\u1EA3 thi"],
      en: ["Your current strengths", "Obstacles in your career", "Possible next step"]
    },
    money: {
      vi: ["Ngu\u1ED3n l\u1EF1c b\u1EA1n \u0111ang c\xF3", "R\u1EE7i ro \u0111ang t\u1ED3n t\u1EA1i", "H\u01B0\u1EDBng x\u1EED l\xFD h\u1EE3p l\xFD"],
      en: ["Resources you have", "Existing risks", "Reasonable path to handle"]
    },
    family: {
      vi: ["\u0110i\u1EC1u \u0111ang gi\u1EEF gia \u0111\xECnh \u1ED5n \u0111\u1ECBnh", "C\u0103ng th\u1EB3ng \u0111ang \xE2m \u1EC9", "C\xE1ch ho\xE0 gi\u1EA3i kh\u1EA3 thi"],
      en: ["What keeps family stable", "Simmering tension", "Possible reconciliation path"]
    },
    feelings: {
      vi: ["C\u1EA3m x\xFAc b\u1EC1 m\u1EB7t b\u1EA1n nh\u1EADn ra", "C\u1EA3m x\xFAc s\xE2u b\u1EA1n \u0111ang n\xE9", "\u0110i\u1EC1u c\u1EA3m x\xFAc n\xE0y \u0111ang c\u1EA7n"],
      en: ["Surface feelings you recognize", "Deep feelings you avoid", "What this feeling needs"]
    },
    action: {
      vi: ["Vi\u1EC7c n\xEAn b\u1EAFt \u0111\u1EA7u tr\u01B0\u1EDBc", "Vi\u1EC7c n\xEAn t\u1EA1m d\u1EEBng", "Vi\u1EC7c n\xEAn chu\u1EA9n b\u1ECB ti\u1EBFp theo"],
      en: ["What to start first", "What to temporarily pause", "What to prepare next"]
    }
  },
  five_card: {
    general: {
      vi: ["G\u1ED1c r\u1EC5 c\u1EE7a chuy\u1EC7n n\xE0y", "\u0110i\u1EC1u \u0111ang di\u1EC5n ra ngay l\xFAc n\xE0y", "\u0110i\u1EC3m m\xF9 ho\u1EB7c n\xFAt th\u1EAFt ch\xEDnh", "\u0110i\u1EC1u n\xEAn \u01B0u ti\xEAn l\xFAc n\xE0y", "K\u1EBFt qu\u1EA3 n\u1EBFu gi\u1EEF nguy\xEAn nh\u1ECBp hi\u1EC7n t\u1EA1i"],
      en: ["Root of the matter", "What is happening right now", "Blind spot or core knot", "What to prioritize right now", "Outcome if current rhythm is kept"]
    },
    love: {
      vi: ["G\u1ED1c r\u1EC5 c\u1EE7a c\u1EA3m x\xFAc ho\u1EB7c m\u1ED1i quan h\u1EC7", "Tr\u1EA1ng th\xE1i hi\u1EC7n t\u1EA1i gi\u1EEFa hai ng\u01B0\u1EDDi", "\u0110i\u1EC1u ch\u01B0a ai n\xF3i ra", "\u0110i\u1EC1u n\xEAn \u01B0u ti\xEAn trong c\xE1ch c\u01B0 x\u1EED", "Chi\u1EC1u h\u01B0\u1EDBng m\u1ED1i quan h\u1EC7 s\u1EBD \u0111i"],
      en: ["Root of the emotions or relationship", "Current state between the two of you", "What has gone unsaid", "What to prioritize in behavior", "Trend the relationship will take"]
    },
    career: {
      vi: ["Nguy\xEAn nh\xE2n s\xE2u c\u1EE7a t\xECnh tr\u1EA1ng c\xF4ng vi\u1EC7c", "Di\u1EC5n bi\u1EBFn c\xF4ng vi\u1EC7c hi\u1EC7n t\u1EA1i", "R\xE0o c\u1EA3n ch\u01B0a \u0111\u01B0\u1EE3c nh\xECn th\u1EB3ng", "K\u1EF9 n\u0103ng ho\u1EB7c quy\u1EBFt \u0111\u1ECBnh c\u1EA7n \u01B0u ti\xEAn", "K\u1EBFt qu\u1EA3 n\u1EBFu gi\u1EEF c\xE1ch l\xE0m hi\u1EC7n t\u1EA1i"],
      en: ["Deep cause of the work situation", "Current work developments", "Obstacles not faced directly", "Skill or decision to prioritize", "Outcome if current method is kept"]
    },
    money: {
      vi: ["G\u1ED1c c\u1EE7a v\u1EA5n \u0111\u1EC1 t\xE0i ch\xEDnh", "T\xECnh tr\u1EA1ng t\xE0i ch\xEDnh hi\u1EC7n t\u1EA1i", "R\u1EE7i ro b\u1ECB b\u1ECF qua", "H\xE0nh \u0111\u1ED9ng t\xE0i ch\xEDnh c\u1EA7n \u01B0u ti\xEAn", "K\u1EBFt qu\u1EA3 n\u1EBFu kh\xF4ng thay \u0111\u1ED5i"],
      en: ["Root of the financial issue", "Current financial status", "Risks being overlooked", "Financial action to prioritize", "Outcome if unchanged"]
    },
    family: {
      vi: ["G\u1ED1c r\u1EC5 c\u1EE7a t\xECnh hu\u1ED1ng gia \u0111\xECnh", "Kh\xF4ng kh\xED gia \u0111\xECnh hi\u1EC7n t\u1EA1i", "Hi\u1EC3u l\u1EA7m ch\u01B0a \u0111\u01B0\u1EE3c g\u1EE1", "\u0110i\u1EC1u c\u1EA7n \u01B0u ti\xEAn \u0111\u1EC3 ho\xE0 gi\u1EA3i", "Chi\u1EC1u h\u01B0\u1EDBng gia \u0111\xECnh s\u1EBD \u0111i"],
      en: ["Root of the family situation", "Current family atmosphere", "Unresolved misunderstandings", "What to prioritize to reconcile", "Trend the family will take"]
    },
    feelings: {
      vi: ["G\u1ED1c c\u1EE7a c\u1EA3m x\xFAc \u0111ang mang", "C\u1EA3m x\xFAc \u0111ang chi ph\u1ED1i hi\u1EC7n t\u1EA1i", "Ph\u1EA7n c\u1EA3m x\xFAc b\u1ECB n\xE9 tr\xE1nh", "\u0110i\u1EC1u c\u1EA3m x\xFAc c\u1EA7n \u0111\u01B0\u1EE3c \u0111\xE1p \u1EE9ng", "Tr\u1EA1ng th\xE1i c\u1EA3m x\xFAc s\u1EBD t\u1EDBi n\u1EBFu kh\xF4ng x\u1EED l\xFD"],
      en: ["Root of the current emotion", "Emotion dominating right now", "Part of emotion being avoided", "What the emotion needs to be met", "Future emotional state if unaddressed"]
    },
    action: {
      vi: ["L\xFD do c\u1EA7n h\xE0nh \u0111\u1ED9ng", "H\xE0nh \u0111\u1ED9ng \u0111ang \u0111\u01B0\u1EE3c th\u1EF1c hi\u1EC7n ho\u1EB7c tr\xEC ho\xE3n", "R\xE0o c\u1EA3n khi\u1EBFn ch\u01B0a h\xE0nh \u0111\u1ED9ng", "H\xE0nh \u0111\u1ED9ng c\u1EA7n \u01B0u ti\xEAn ngay", "K\u1EBFt qu\u1EA3 n\u1EBFu h\xE0nh \u0111\u1ED9ng \u0111\xFAng l\xFAc"],
      en: ["Reason action is needed", "Action being taken or delayed", "Barrier preventing action", "Action to prioritize immediately", "Outcome if acted timely"]
    }
  },
  ten_card: {
    general: {
      vi: [
        "T\xECnh hu\u1ED1ng hi\u1EC7n t\u1EA1i",
        "Th\u1EED th\xE1ch tr\u1EF1c ti\u1EBFp \u0111ang \u0111\u1ED1i m\u1EB7t",
        "N\u1EC1n t\u1EA3ng ho\u1EB7c nguy\xEAn nh\xE2n t\u1EEB tr\u01B0\u1EDBc",
        "H\u01B0\u1EDBng \u0111ang ti\u1EBFn t\u1EDBi trong ng\u1EAFn h\u1EA1n",
        "\u0110i\u1EC1u \u0111ang \u1EA3nh h\u01B0\u1EDFng t\u1EEB b\xEAn tr\xEAn, ngo\xE0i t\u1EA7m ki\u1EC3m so\xE1t tr\u1EF1c ti\u1EBFp",
        "\u0110i\u1EC1u \u0111ang \xE2m th\u1EA7m t\xE1c \u0111\u1ED9ng t\u1EEB b\xEAn trong",
        "C\xE1ch b\u1EA1n nh\xECn nh\u1EADn b\u1EA3n th\xE2n trong chuy\u1EC7n n\xE0y",
        "C\xE1ch ng\u01B0\u1EDDi kh\xE1c ho\u1EB7c ho\xE0n c\u1EA3nh nh\xECn nh\u1EADn b\u1EA1n",
        "\u0110i\u1EC1u b\u1EA1n \u0111ang hy v\u1ECDng ho\u1EB7c lo s\u1EE3",
        "K\u1EBFt qu\u1EA3 n\u1EBFu gi\u1EEF nguy\xEAn nh\u1ECBp hi\u1EC7n t\u1EA1i"
      ],
      en: [
        "Current situation",
        "Direct challenge being faced",
        "Foundation or past cause",
        "Short-term direction ahead",
        "External influence beyond control",
        "Silent influence from within",
        "How you perceive yourself here",
        "How others or circumstances perceive you",
        "What you hope for or fear",
        "Outcome if current rhythm is kept"
      ]
    }
  }
};
var PRESET_POSITION_ROLES = {
  "yes-no": {
    vi: ["C\xE2u tr\u1EA3 l\u1EDDi"],
    en: ["Answer"]
  },
  horseshoe: {
    vi: [
      "Qu\xE1 kh\u1EE9 xa",
      "Qu\xE1 kh\u1EE9 g\u1EA7n",
      "Hi\u1EC7n t\u1EA1i",
      "T\u01B0\u01A1ng lai g\u1EA7n",
      "\u1EA2nh h\u01B0\u1EDFng xung quanh",
      "R\xE0o c\u1EA3n ho\u1EB7c th\xE1ch th\u1EE9c",
      "K\u1EBFt qu\u1EA3 cu\u1ED1i c\xF9ng"
    ],
    en: [
      "Distant past",
      "Recent past",
      "Present",
      "Near future",
      "Surrounding influences",
      "Obstacle or challenge",
      "Final outcome"
    ]
  },
  "relationship-7": {
    vi: [
      "C\xE1ch b\u1EA1n nh\xECn nh\u1EADn m\u1ED1i quan h\u1EC7",
      "C\xE1ch \u0111\u1ED1i ph\u01B0\u01A1ng nh\xECn nh\u1EADn m\u1ED1i quan h\u1EC7",
      "N\u1EC1n t\u1EA3ng c\u1EE7a m\u1ED1i quan h\u1EC7",
      "\u0110i\u1EC3m m\u1EA1nh chung",
      "\u0110i\u1EC3m c\u1EA7n c\u1EA3i thi\u1EC7n",
      "Th\xE1ch th\u1EE9c l\u1EDBn nh\u1EA5t",
      "Ti\u1EC1m n\u0103ng t\u01B0\u01A1ng lai"
    ],
    en: [
      "How you see the relationship",
      "How your partner sees the relationship",
      "The relationship's foundation",
      "Shared strengths",
      "What needs improvement",
      "The greatest challenge",
      "Future potential"
    ]
  }
};
function getPositionRoles(spreadType, perspective, language = "vi") {
  const normalizedType = normalizeSpreadId(spreadType);
  const presetRoles = PRESET_POSITION_ROLES[normalizedType] || PRESET_POSITION_ROLES[spreadType];
  if (presetRoles) return presetRoles[language] || presetRoles.vi;
  let spreadKey = "three_card";
  if (normalizedType === "single") spreadKey = "one_card";
  else if (["five-cross", "five-decision", "five-relationship", "career-5"].includes(normalizedType)) spreadKey = "five-card";
  else if (["celtic-cross", "ten_card"].includes(normalizedType)) spreadKey = "ten_card";
  const mapKey = spreadKey.replace("-", "_");
  const spreadMap = POSITION_TABLE[mapKey] || POSITION_TABLE.three_card;
  const pMap = spreadMap[perspective] || spreadMap.general;
  return pMap[language] || pMap.vi;
}
var IMPACT_VOICE = {
  general: {
    upright: {
      vi: "\u0110\xE2y l\xE0 \u0111i\u1EC1u b\u1EA1n c\xF3 th\u1EC3 d\xF9ng ngay \u0111\u1EC3 nh\xECn t\xECnh hu\u1ED1ng r\xF5 h\u01A1n.",
      en: "This is something you can use immediately to see the situation more clearly."
    },
    reversed: {
      vi: "\u0110\xE2y l\xE0 \u0111i\u1EC1u \u0111ang b\u1ECB b\u1ECF qua v\xE0 khi\u1EBFn t\xECnh hu\u1ED1ng r\u1ED1i h\u01A1n c\u1EA7n thi\u1EBFt.",
      en: "This is something being overlooked, making the situation more complicated than necessary."
    }
  },
  love: {
    upright: {
      vi: "\u0110i\u1EC1u n\xE0y \u0111ang \u0111\u1ECBnh h\xECnh c\xE1ch hai ng\u01B0\u1EDDi hi\u1EC3u nhau l\xFAc n\xE0y.",
      en: "This is currently shaping the way you two understand each other."
    },
    reversed: {
      vi: "\u0110i\u1EC1u n\xE0y \u0111ang b\u1ECB hi\u1EC3u l\u1EC7ch v\xE0 c\u1EA7n \u0111\u01B0\u1EE3c l\xE0m r\xF5 s\u1EDBm.",
      en: "This is being misunderstood and needs to be clarified soon."
    }
  },
  career: {
    upright: {
      vi: "\u0110i\u1EC1u n\xE0y \u1EA3nh h\u01B0\u1EDFng tr\u1EF1c ti\u1EBFp \u0111\u1EBFn nh\u1ECBp l\xE0m vi\u1EC7c c\u1EE7a b\u1EA1n.",
      en: "This directly affects your working rhythm."
    },
    reversed: {
      vi: "\u0110i\u1EC1u n\xE0y \u0111ang c\u1EA3n b\u1EA1n ph\xE1t huy \u0111\xFAng n\u0103ng l\u1EF1c.",
      en: "This is preventing you from demonstrating your true capacity."
    }
  },
  money: {
    upright: {
      vi: "\u0110i\u1EC1u n\xE0y li\xEAn quan tr\u1EF1c ti\u1EBFp \u0111\u1EBFn quy\u1EBFt \u0111\u1ECBnh t\xE0i ch\xEDnh s\u1EAFp t\u1EDBi.",
      en: "This is directly related to your upcoming financial decisions."
    },
    reversed: {
      vi: "\u0110i\u1EC1u n\xE0y l\xE0 \u0111i\u1EC3m r\u1EE7i ro t\xE0i ch\xEDnh c\u1EA7n ch\xFA \xFD ngay.",
      en: "This is a financial risk point that needs immediate attention."
    }
  },
  family: {
    upright: {
      vi: "\u0110i\u1EC1u n\xE0y \u1EA3nh h\u01B0\u1EDFng \u0111\u1EBFn kh\xF4ng kh\xED chung trong nh\xE0.",
      en: "This affects the general atmosphere in the house."
    },
    reversed: {
      vi: "\u0110i\u1EC1u n\xE0y l\xE0 ngu\u1ED3n c\u0103ng th\u1EB3ng ch\u01B0a \u0111\u01B0\u1EE3c gi\u1EA3i quy\u1EBFt.",
      en: "This is a source of unresolved tension."
    }
  },
  feelings: {
    upright: {
      vi: "\u0110\xE2y l\xE0 ph\u1EA7n c\u1EA3m x\xFAc b\u1EA1n n\xEAn th\u1EEBa nh\u1EADn v\u1EDBi ch\xEDnh m\xECnh.",
      en: "This is the part of your emotions you should admit to yourself."
    },
    reversed: {
      vi: "\u0110\xE2y l\xE0 ph\u1EA7n c\u1EA3m x\xFAc b\u1EA1n \u0111ang n\xE9 tr\xE1nh g\u1ECDi t\xEAn.",
      en: "This is the emotion you are avoiding calling by name."
    }
  },
  action: {
    upright: {
      vi: "\u0110\xE2y l\xE0 h\xE0nh \u0111\u1ED9ng n\xEAn \u0111\u01B0\u1EE3c \u01B0u ti\xEAn.",
      en: "This is the action that should be prioritized."
    },
    reversed: {
      vi: "\u0110\xE2y l\xE0 h\xE0nh \u0111\u1ED9ng \u0111ang b\u1ECB tr\xEC ho\xE3n m\u1ED9t c\xE1ch v\xF4 \xEDch.",
      en: "This is an action that is being pointlessly delayed."
    }
  }
};
function getImpactSentence(perspective, orientation, language = "vi") {
  const pMap = IMPACT_VOICE[perspective] || IMPACT_VOICE.general;
  const oMap = pMap[orientation] || pMap.upright;
  return oMap[language] || oMap.vi;
}
var TENSION_TEXTS = {
  TENSION_HIDDEN_BLOCK: {
    general: {
      vi: "V\u1EA5n \u0111\u1EC1 kh\xF4ng thi\u1EBFu c\u01A1 h\u1ED9i, m\xE0 \u0111ang b\u1ECB tr\xEC l\u1EA1i v\xEC \u0111i\u1EC1u g\xEC \u0111\xF3 ch\u01B0a \u0111\u01B0\u1EE3c nh\xECn th\u1EB3ng.",
      en: "The issue is not a lack of opportunities, but rather being held back because something isn't being faced directly."
    },
    love: {
      vi: "C\u1EA3m x\xFAc gi\u1EEFa hai ng\u01B0\u1EDDi kh\xF4ng thi\u1EBFu, ch\u1EC9 \u0111ang b\u1ECB che b\u1EDFi \u0111i\u1EC1u ch\u01B0a ai ch\u1ECBu n\xF3i ra.",
      en: "There is no lack of feelings between you two, they are just obscured by things that no one has spoken aloud."
    },
    career: {
      vi: "C\xF4ng vi\u1EC7c kh\xF4ng thi\u1EBFu ti\u1EC1m n\u0103ng, ch\u1EC9 \u0111ang b\u1ECB ch\u1EB7n b\u1EDFi m\u1ED9t \u0111i\u1EC1u b\u1EA1n ch\u01B0a mu\u1ED1n \u0111\u1ED1i di\u1EC7n.",
      en: "Your work does not lack potential, it is just blocked by something you haven't wanted to face."
    },
    money: {
      vi: "T\xE0i ch\xEDnh kh\xF4ng thi\u1EBFu c\xE1ch g\u1EE1, ch\u1EC9 \u0111ang b\u1ECB tr\xEC tr\u1EC7 v\xEC c\xF3 kho\u1EA3n chi ti\xEAu ch\u01B0a \u0111\u01B0\u1EE3c ki\u1EC3m so\xE1t th\u1EF1c t\u1EBF.",
      en: "Finance is not without a way out, it is just stagnant because expenses haven't been practically controlled."
    },
    family: {
      vi: "Gia \u0111\xECnh kh\xF4ng thi\u1EBFu s\u1EF1 g\u1EAFn k\u1EBFt, ch\u1EC9 l\xE0 m\xE2u thu\u1EABn \u0111ang \xE2m \u1EC9 v\xEC ch\u01B0a ai ch\u1ECBu m\u1EDF l\u1EDDi tr\u01B0\u1EDBc.",
      en: "The family does not lack connection, it's just that conflict is simmering because no one has spoken first."
    },
    feelings: {
      vi: "N\u1ED9i t\xE2m b\u1EA1n \u0111ang c\xF3 xung \u0111\u1ED9t l\u1EDBn, m\u1EC7t m\u1ECFi t\xEDch t\u1EE5 v\xEC b\u1EA1n ch\u01B0a ch\u1ECBu th\u1EEBa nh\u1EADn c\u1EA3m x\xFAc th\u1EADt.",
      en: "You have a major internal conflict; fatigue has built up because you haven't admitted your true feelings."
    },
    action: {
      vi: "N\u1ED7 l\u1EF1c h\xE0nh \u0111\u1ED9ng \u0111ang b\u1ECB c\u1EA3n tr\u1EDF b\u1EDFi s\u1EF1 tr\xEC ho\xE3n ho\u1EB7c e ng\u1EA1i thay \u0111\u1ED5i c\u1EE7a b\u1EA3n th\xE2n.",
      en: "Your efforts to act are being hindered by your own procrastination or fear of change."
    }
  },
  TENSION_OVERTHINKING: {
    general: {
      vi: "B\u1EA1n \u0111ang ngh\u0129 nhi\u1EC1u h\u01A1n c\u1EA3m, khi\u1EBFn m\u1ECDi th\u1EE9 c\u0103ng trong \u0111\u1EA7u h\u01A1n ngo\xE0i th\u1EF1c t\u1EBF.",
      en: "You are thinking more than feeling, making things more tense in your head than in reality."
    },
    love: {
      vi: "B\u1EA1n \u0111ang ph\xE2n t\xEDch c\u1EA3m x\xFAc qu\xE1 nhi\u1EC1u thay v\xEC c\u1EA3m nh\u1EADn th\u1EADt.",
      en: "You are analyzing emotions too much instead of truly feeling them."
    },
    career: {
      vi: "B\u1EA1n \u0111ang l\u0103n t\u0103n qu\xE1 nhi\u1EC1u v\u1EDBi nh\u1EEFng vi\u1EC7c ch\u01B0a ch\u1EAFc \u0111\xE3 x\u1EA3y ra.",
      en: "You are worrying too much about things that might not even happen."
    },
    money: {
      vi: "S\u1EF1 lo l\u1EAFng th\xE1i qu\xE1 v\u1EC1 ti\u1EC1n b\u1EA1c \u0111ang c\u1EA3n tr\u1EDF b\u1EA1n \u0111\u01B0a ra c\xE1c quy\u1EBFt \u0111\u1ECBnh t\xE0i ch\xEDnh h\u1EE3p l\xFD.",
      en: "Excessive worry about money is preventing you from making rational financial decisions."
    },
    family: {
      vi: "Nh\u1EEFng suy di\u1EC5n v\xE0 ph\xE1n x\xE9t trong \u0111\u1EA7u \u0111ang l\xE0m kho\u1EA3ng c\xE1ch gi\u1EEFa c\xE1c th\xE0nh vi\xEAn xa h\u01A1n.",
      en: "Speculations and judgments in your mind are widening the distance between family members."
    },
    feelings: {
      vi: "\u0110\u1EA7u \xF3c b\u1EA1n \u0111ang qu\xE1 t\u1EA3i v\xEC c\u1ED1 ph\xE2n t\xEDch v\xE0 d\xE1n nh\xE3n cho m\u1ECDi c\u1EA3m x\xFAc hi\u1EC7n t\u1EA1i.",
      en: "Your mind is overloaded trying to analyze and label every current emotion."
    },
    action: {
      vi: "S\u1EF1 do d\u1EF1 v\xE0 ph\xE2n t\xEDch qu\xE1 nhi\u1EC1u ph\u01B0\u01A1ng \xE1n \u0111ang khi\u1EBFn b\u1EA1n d\u1EADm ch\xE2n t\u1EA1i ch\u1ED7.",
      en: "Hesitation and over-analyzing too many options are keeping you stationary."
    }
  },
  TENSION_STABILITY_FOCUS: {
    general: {
      vi: "C\xE2u chuy\u1EC7n \u0111ang xoay quanh vi\u1EC7c gi\u1EEF \u1ED5n \u0111\u1ECBnh h\u01A1n l\xE0 t\xECm \u0111i\u1EC1u m\u1EDBi.",
      en: "The story revolves around maintaining stability rather than seeking something new."
    },
    love: {
      vi: "M\u1ED1i quan h\u1EC7 \u0111ang c\u1EA7n m\u1ED9t n\u1EC1n t\u1EA3ng ch\u1EAFc h\u01A1n l\xE0 c\u1EA3m x\xFAc b\xF9ng n\u1ED5.",
      en: "The relationship needs a solid foundation rather than explosive emotions."
    },
    career: {
      vi: "C\xF4ng vi\u1EC7c \u0111ang c\u1EA7n b\u1EA1n gi\u1EEF nh\u1ECBp \u1ED5n \u0111\u1ECBnh h\u01A1n l\xE0 b\u1EE9t ph\xE1 v\u1ED9i.",
      en: "Your work needs you to maintain a steady rhythm rather than rushing to break through."
    },
    money: {
      vi: "Ti\u1EBFt ki\u1EC7m v\xE0 b\u1EA3o v\u1EC7 ngu\u1ED3n l\u1EF1c \u0111ang l\xE0 \u01B0u ti\xEAn h\xE0ng \u0111\u1EA7u c\u1EE7a b\u1EA1n l\xFAc n\xE0y.",
      en: "Saving and protecting resources is your top priority right now."
    },
    family: {
      vi: "Gia \u0111\xECnh c\u1EA7n s\u1EF1 \u1ED5n \u0111\u1ECBnh th\u1EF1c t\u1EBF v\xE0 tr\xE1ch nhi\u1EC7m h\u01A1n l\xE0 nh\u1EEFng l\u1EDDi n\xF3i su\xF4ng.",
      en: "The family needs practical stability and responsibility rather than empty words."
    },
    feelings: {
      vi: "N\u1ED9i t\xE2m b\u1EA1n \u0111ang t\xECm ki\u1EBFm c\u1EA3m gi\xE1c an to\xE0n v\xE0 \u0111\u01B0\u1EE3c che ch\u1EDF h\u01A1n l\xE0 nh\u1EEFng th\u1EED th\xE1ch.",
      en: "Your inner self is seeking a sense of safety and shelter rather than challenges."
    },
    action: {
      vi: "H\xE0nh \u0111\u1ED9ng c\u1EA7n s\u1EF1 ki\xEAn tr\xEC, t\u1EEBng b\u01B0\u1EDBc v\u1EEFng ch\u1EAFc thay v\xEC nh\u1EA3y v\u1ECDt m\u1EA1o hi\u1EC3m.",
      en: "Actions require persistence, solid steps rather than risky leaps."
    }
  },
  TENSION_EMOTION_FOCUS: {
    general: {
      vi: "C\u1EA3m x\xFAc \u0111ang l\xE0 y\u1EBFu t\u1ED1 chi ph\u1ED1i ch\xEDnh trong t\xECnh hu\u1ED1ng n\xE0y.",
      en: "Emotion is the main dominating factor in this situation."
    },
    love: {
      vi: "C\u1EA3m x\xFAc th\u1EADt \u0111ang l\u1EDBn h\u01A1n nh\u1EEFng g\xEC b\u1EA1n th\u1EC3 hi\u1EC7n ra ngo\xE0i.",
      en: "True feelings are much stronger than what you are showing outwardly."
    },
    career: {
      vi: "C\u1EA3m x\xFAc c\xE1 nh\xE2n \u0111ang \u1EA3nh h\u01B0\u1EDFng nhi\u1EC1u \u0111\u1EBFn c\xE1ch b\u1EA1n nh\xECn c\xF4ng vi\u1EC7c.",
      en: "Personal emotions are heavily affecting the way you view your work."
    },
    money: {
      vi: "Vi\u1EC7c chi ti\xEAu \u0111ang b\u1ECB d\u1EABn d\u1EAFt b\u1EDFi c\u1EA3m x\xFAc nh\u1EA5t th\u1EDDi nhi\u1EC1u h\u01A1n l\xE0 l\xFD tr\xED.",
      en: "Spending is driven by temporary emotions rather than reason."
    },
    family: {
      vi: "S\u1EF1 nh\u1EA1y c\u1EA3m v\xE0 t\xECnh th\u01B0\u01A1ng y\xEAu s\xE2u s\u1EAFc \u0111ang c\u1EA7n \u0111\u01B0\u1EE3c th\u1EC3 hi\u1EC7n \u0111\xFAng c\xE1ch.",
      en: "Sensitivity and deep love need to be expressed in the right way."
    },
    feelings: {
      vi: "L\xF2ng b\u1EA1n \u0111ang d\xE2ng tr\xE0o nhi\u1EC1u c\u1EA3m x\xFAc ph\u1EE9c t\u1EA1p, c\u1EA7n \u0111\u01B0\u1EE3c xoa d\u1ECBu.",
      en: "Your heart is overflowing with complex emotions that need to be soothed."
    },
    action: {
      vi: "M\u1ECDi quy\u1EBFt \u0111\u1ECBnh h\xE0nh \u0111\u1ED9ng n\xEAn xu\u1EA5t ph\xE1t t\u1EEB s\u1EF1 th\u1EA5u hi\u1EC3u v\xE0 \u0111\u1ED3ng c\u1EA3m ch\xE2n th\xE0nh.",
      en: "Every action decision should stem from understanding and sincere empathy."
    }
  },
  TENSION_ACTION_ENERGY: {
    general: {
      vi: "N\u0103ng l\u01B0\u1EE3ng h\xE0nh \u0111\u1ED9ng \u0111ang r\u1EA5t m\u1EA1nh, ch\u1EC9 c\u1EA7n m\u1ED9t h\u01B0\u1EDBng r\xF5 \u0111\u1EC3 d\xF9ng \u0111\xFAng ch\u1ED7.",
      en: "The energy of action is very strong; you just need a clear direction to apply it."
    },
    love: {
      vi: "C\u1EA3m x\xFAc \u0111ang th\xFAc b\u1EA1n h\xE0nh \u0111\u1ED9ng nhanh, c\u1EA7n ch\u1ECDn \u0111\xFAng th\u1EDDi \u0111i\u1EC3m.",
      en: "Feelings are pushing you to act quickly; you need to choose the right moment."
    },
    career: {
      vi: "B\u1EA1n \u0111ang c\xF3 \u0111\u1ED9ng l\u1EF1c l\u1EDBn, ch\u1EC9 c\u1EA7n ch\u1ECDn \u0111\xFAng vi\u1EC7c \u0111\u1EC3 d\u1ED3n s\u1EE9c v\xE0o.",
      en: "You have great motivation; you just need to choose the right task to focus on."
    },
    money: {
      vi: "C\u01A1 h\u1ED9i gia t\u0103ng thu nh\u1EADp \u0111ang m\u1EDF ra, c\u1EA7n h\xE0nh \u0111\u1ED9ng quy\u1EBFt \u0111o\xE1n \u0111\u1EC3 n\u1EAFm gi\u1EEF.",
      en: "Opportunities to increase income are opening up; decisive action is needed to seize them."
    },
    family: {
      vi: "Gia \u0111\xECnh c\u1EA7n nh\u1EEFng b\u01B0\u1EDBc chuy\u1EC3n d\u1ECBch ho\u1EB7c thay \u0111\u1ED5i kh\xF4ng gian s\u1ED1ng t\xEDch c\u1EF1c.",
      en: "The family needs dynamic shifts or positive changes in living space."
    },
    feelings: {
      vi: "B\u1EA1n \u0111ang tr\xE0n tr\u1EC1 nhi\u1EC7t huy\u1EBFt v\xE0 s\u1EB5n s\xE0ng b\xF9ng n\u1ED5, h\xE3y \u0111i\u1EC1u h\u01B0\u1EDBng n\xF3 h\u1EE3p l\xFD.",
      en: "You are full of enthusiasm and ready to burst; direct it reasonably."
    },
    action: {
      vi: "H\xE3y h\xE0nh \u0111\u1ED9ng ngay l\u1EADp t\u1EE9c, s\u1EF1 ch\u1EA7n ch\u1EEB s\u1EBD l\xE0m m\u1EA5t \u0111i th\u1EDDi c\u01A1 v\xE0ng.",
      en: "Take action immediately; hesitation will lose the golden window."
    }
  },
  TENSION_MIXED_SIGNAL: {
    general: {
      vi: "B\u1EA1n c\xF3 kh\u1EA3 n\u0103ng \u0111i ti\u1EBFp, nh\u01B0ng \u0111ang b\u1ECB k\u1EB9t \u1EDF c\xE1ch ph\u1EA3n \u1EE9ng ho\u1EB7c ni\u1EC1m tin hi\u1EC7n t\u1EA1i.",
      en: "You have the ability to move forward, but you are stuck in your current reaction or belief."
    },
    love: {
      vi: "C\u1EA3 hai \u0111\u1EC1u c\xF3 \u0111i\u1EC3m t\u1ED1t, nh\u01B0ng c\xE1ch ph\u1EA3n \u1EE9ng hi\u1EC7n t\u1EA1i \u0111ang c\u1EA3n s\u1EF1 k\u1EBFt n\u1ED1i.",
      en: "Both of you have good points, but your current reactions are blocking the connection."
    },
    career: {
      vi: "B\u1EA1n \u0111\u1EE7 n\u0103ng l\u1EF1c, nh\u01B0ng c\xE1ch ph\u1EA3n \u1EE9ng v\u1EDBi \xE1p l\u1EF1c \u0111ang c\u1EA3n b\u1EA1n ti\u1EBFn.",
      en: "You are competent enough, but your way of reacting to pressure is hindering your progress."
    },
    money: {
      vi: "Ngu\u1ED3n t\xE0i ch\xEDnh c\xF3 tri\u1EC3n v\u1ECDng nh\u01B0ng th\xF3i quen c\u0169 \u0111ang c\u1EA3n tr\u1EDF s\u1EF1 t\xEDch l\u0169y.",
      en: "Financial resources look promising, but old habits are hindering accumulation."
    },
    family: {
      vi: "M\u1ECDi ng\u01B0\u1EDDi \u0111\u1EC1u mu\u1ED1n h\xF2a h\u1EE3p, nh\u01B0ng nh\u1EEFng \u0111\u1ECBnh ki\u1EBFn c\u0169 \u0111ang t\u1EA1o kho\u1EA3ng c\xE1ch.",
      en: "Everyone wants harmony, but old prejudices are creating distance."
    },
    feelings: {
      vi: "C\u1EA3m x\xFAc c\u1EE7a b\u1EA1n \u0111ang m\xE2u thu\u1EABn gi\u1EEFa mong mu\u1ED1n t\u1EF1 do v\xE0 nhu c\u1EA7u an to\xE0n.",
      en: "Your emotions are conflicted between the desire for freedom and the need for safety."
    },
    action: {
      vi: "B\u1EA1n mu\u1ED1n ti\u1EBFn h\xE0nh nh\u01B0ng n\u1ED7i s\u1EE3 th\u1EA5t b\u1EA1i \u0111ang gi\u1EEF ch\xE2n b\u1EA1n l\u1EA1i.",
      en: "You want to proceed, but the fear of failure is holding you back."
    }
  },
  TENSION_BIG_LESSON: {
    general: {
      vi: "T\xECnh hu\u1ED1ng n\xE0y ch\u1EE9a m\u1ED9t b\xE0i h\u1ECDc l\u1EDBn h\u01A1n v\u1EBB ngo\xE0i c\u1EE7a n\xF3.",
      en: "This situation contains a lesson larger than it appears outwardly."
    },
    love: {
      vi: "\u0110\xE2y l\xE0 giai \u0111o\u1EA1n h\u1ECDc m\u1ED9t b\xE0i h\u1ECDc quan tr\u1ECDng v\u1EC1 c\xE1ch y\xEAu v\xE0 \u0111\u01B0\u1EE3c y\xEAu.",
      en: "This is a stage to learn an important lesson about how to love and be loved."
    },
    career: {
      vi: "\u0110\xE2y l\xE0 giai \u0111o\u1EA1n \u0111\u1ECBnh h\xECnh l\u1EA1i c\xE1ch b\u1EA1n nh\xECn v\u1EC1 s\u1EF1 nghi\u1EC7p.",
      en: "This is a phase to reshape how you view your career."
    },
    money: {
      vi: "B\xE0i h\u1ECDc v\u1EC1 c\xE1ch tr\xE2n tr\u1ECDng gi\xE1 tr\u1ECB v\xE0 qu\u1EA3n l\xFD t\xE0i s\u1EA3n l\xE2u d\xE0i \u0111ang hi\u1EC3n l\u1ED9.",
      en: "The lesson of appreciating value and managing long-term assets is manifesting."
    },
    family: {
      vi: "S\u1EF1 ki\u1EC7n n\xE0y l\xE0 c\u01A1 h\u1ED9i \u0111\u1EC3 ch\u1EEFa l\xE0nh nh\u1EEFng t\u1ED5n th\u01B0\u01A1ng th\u1EBF h\u1EC7 trong gia \u0111\xECnh.",
      en: "This event is an opportunity to heal generational wounds within the family."
    },
    feelings: {
      vi: "Tr\u1EA3i nghi\u1EC7m n\xE0y th\xFAc \u0111\u1EA9y b\u1EA1n tr\u01B0\u1EDFng th\xE0nh v\u01B0\u1EE3t b\u1EADc v\u1EC1 nh\u1EADn th\u1EE9c t\xE2m h\u1ED3n.",
      en: "This experience drives you to grow mature in spiritual awareness."
    },
    action: {
      vi: "H\xE3y h\xE0nh \u0111\u1ED9ng nh\u01B0 m\u1ED9t phi\xEAn b\u1EA3n tr\u01B0\u1EDFng th\xE0nh v\xE0 t\u1EF1 ch\u1ECBu tr\xE1ch nhi\u1EC7m t\u1ED1i \u0111a.",
      en: "Act as a mature version of yourself and take maximum responsibility."
    }
  },
  TENSION_EXTERNAL_INFLUENCE: {
    general: {
      vi: "Ng\u01B0\u1EDDi kh\xE1c ho\u1EB7c ho\xE0n c\u1EA3nh b\xEAn ngo\xE0i \u0111ang \u1EA3nh h\u01B0\u1EDFng nhi\u1EC1u \u0111\u1EBFn quy\u1EBFt \u0111\u1ECBnh c\u1EE7a b\u1EA1n.",
      en: "Others or external circumstances are heavily influencing your decisions."
    },
    love: {
      vi: "\xDD ki\u1EBFn ho\u1EB7c ph\u1EA3n \u1EE9ng c\u1EE7a ng\u01B0\u1EDDi kh\xE1c \u0111ang \u1EA3nh h\u01B0\u1EDFng \u0111\u1EBFn c\xE1ch b\u1EA1n nh\xECn m\u1ED1i quan h\u1EC7.",
      en: "Others' opinions or reactions are affecting how you view the relationship."
    },
    career: {
      vi: "Ng\u01B0\u1EDDi xung quanh ho\u1EB7c m\xF4i tr\u01B0\u1EDDng l\xE0m vi\u1EC7c \u0111ang \u1EA3nh h\u01B0\u1EDFng nhi\u1EC1u \u0111\u1EBFn b\u1EA1n.",
      en: "People around you or the working environment are heavily affecting you."
    },
    money: {
      vi: "Bi\u1EBFn \u0111\u1ED9ng th\u1ECB tr\u01B0\u1EDDng ho\u1EB7c l\u1EDDi khuy\xEAn c\u1EE7a ng\u01B0\u1EDDi kh\xE1c \u0111ang l\xE0m b\u1EA1n ph\xE2n t\xE2m.",
      en: "Market fluctuations or advice from others is distracting you."
    },
    family: {
      vi: "\xC1p l\u1EF1c t\u1EEB h\u1ECD h\xE0ng ho\u1EB7c d\u01B0 lu\u1EADn x\xE3 h\u1ED9i \u0111ang \u0111\xE8 n\u1EB7ng l\xEAn gia \u0111\xECnh b\u1EA1n.",
      en: "Pressure from relatives or public opinion is weighing on your family."
    },
    feelings: {
      vi: "C\u1EA3m x\xFAc c\u1EE7a b\u1EA1n \u0111ang d\u1EC5 b\u1ECB cu\u1ED1n theo t\xE2m tr\u1EA1ng c\u1EE7a nh\u1EEFng ng\u01B0\u1EDDi xung quanh.",
      en: "Your emotions are easily swept away by the moods of those around you."
    },
    action: {
      vi: "C\u1EA7n t\xE1ch b\u1EA1ch \xFD ki\u1EBFn \u0111\xE1m \u0111\xF4ng \u0111\u1EC3 h\xE0nh \u0111\u1ED9ng \u0111\u1ED9c l\u1EADp theo ti\u1EBFng n\xF3i b\xEAn trong.",
      en: "Separate crowd opinions to act independently based on your inner voice."
    }
  },
  TENSION_NEUTRAL_TRANSITION: {
    general: {
      vi: "B\u1EA1n \u0111ang \u1EDF giai \u0111o\u1EA1n c\u1EA7n r\xF5 \u0111i\u1EC1u g\xEC n\xEAn gi\u1EEF v\xE0 \u0111i\u1EC1u g\xEC n\xEAn bu\xF4ng.",
      en: "You are at a stage where you need to be clear about what to keep and what to let go."
    },
    love: {
      vi: "M\u1ED1i quan h\u1EC7 \u0111ang \u1EDF giai \u0111o\u1EA1n chuy\u1EC3n ti\u1EBFp, c\u1EA7n th\u1EDDi gian \u0111\u1EC3 r\xF5 h\u01B0\u1EDBng.",
      en: "The relationship is in a transitional phase; time is needed to clarify the path."
    },
    career: {
      vi: "C\xF4ng vi\u1EC7c \u0111ang \u1EDF giai \u0111o\u1EA1n chuy\u1EC3n ti\u1EBFp, ch\u01B0a c\u1EA7n v\u1ED9i quy\u1EBFt \u0111\u1ECBnh l\u1EDBn.",
      en: "Work is in a transitional phase; no need to rush into major decisions."
    },
    money: {
      vi: "T\xE0i ch\xEDnh \u0111ang \u0111i v\xE0o th\u1EBF c\xE2n b\u1EB1ng t\u0129nh, h\xE3y quan s\xE1t th\xEAm tr\u01B0\u1EDBc khi \u0111\u1EA7u t\u01B0.",
      en: "Finance is entering a static equilibrium; observe more before investing."
    },
    family: {
      vi: "Kh\xF4ng gian gia \u0111\xECnh \u0111ang c\xF3 s\u1EF1 l\u1EAFng xu\u1ED1ng \u0111\u1EC3 chu\u1EA9n b\u1ECB cho nh\u1EEFng thay \u0111\u1ED5i m\u1EDBi.",
      en: "The family space is quietening down to prepare for new changes."
    },
    feelings: {
      vi: "C\u1EA3m x\xFAc \u0111ang t\u1EA1m l\u1EAFng d\u1ECBu, m\u1ED9t tr\u1EA1ng th\xE1i b\xECnh y\xEAn trung dung \u0111ang tr\u1EDF l\u1EA1i.",
      en: "Emotions are temporarily calming; a neutral peaceful state is returning."
    },
    action: {
      vi: "Ch\u01B0a ph\u1EA3i l\xFAc h\xE0nh \u0111\u1ED9ng m\u1EA1nh m\u1EBD, h\xE3y ti\u1EBFp t\u1EE5c t\xEDch l\u0169y v\xE0 ch\u1EDD th\u1EDDi c\u01A1.",
      en: "It is not the time for aggressive action; continue accumulating and wait for opportunities."
    }
  }
};
function renderTensionText(code, perspective, language = "vi") {
  const tMap = TENSION_TEXTS[code] || TENSION_TEXTS.TENSION_NEUTRAL_TRANSITION;
  const pMap = tMap[perspective] || tMap.general;
  return pMap[language] || pMap.vi;
}
function pickMainTension(cards, metrics, perspective, language = "vi") {
  const safeMetrics = metrics || computePatternMetrics(cards);
  const candidates = [];
  if (safeMetrics.reversedRatio >= 0.4) {
    let score = 30;
    if (safeMetrics.blockCount > safeMetrics.supportCount) score += 10;
    if (safeMetrics.reversedRatio >= 0.6) score += 15;
    candidates.push({ code: "TENSION_HIDDEN_BLOCK", score });
  }
  if (safeMetrics.dominantSuit === "Swords" && safeMetrics.dominantSuitRatio >= 0.4) {
    let score = 25;
    if (safeMetrics.total >= 5 && safeMetrics.dominantSuitRatio >= 0.6) score += 10;
    candidates.push({ code: "TENSION_OVERTHINKING", score });
  }
  if (safeMetrics.dominantSuit === "Pentacles" && safeMetrics.dominantSuitRatio >= 0.4) {
    let score = 25;
    if (safeMetrics.total >= 5 && safeMetrics.dominantSuitRatio >= 0.6) score += 10;
    candidates.push({ code: "TENSION_STABILITY_FOCUS", score });
  }
  if (safeMetrics.dominantSuit === "Cups" && safeMetrics.dominantSuitRatio >= 0.4) {
    let score = 25;
    if (safeMetrics.total >= 5 && safeMetrics.dominantSuitRatio >= 0.6) score += 10;
    candidates.push({ code: "TENSION_EMOTION_FOCUS", score });
  }
  if (safeMetrics.dominantSuit === "Wands" && safeMetrics.dominantSuitRatio >= 0.4) {
    let score = 25;
    if (safeMetrics.total >= 5 && safeMetrics.dominantSuitRatio >= 0.6) score += 10;
    candidates.push({ code: "TENSION_ACTION_ENERGY", score });
  }
  if (safeMetrics.supportCount > 0 && safeMetrics.blockCount > 0) {
    let score = 20;
    if (safeMetrics.supportCount > safeMetrics.blockCount) score -= 10;
    candidates.push({ code: "TENSION_MIXED_SIGNAL", score });
  }
  if (safeMetrics.majorRatio >= 0.5) {
    let score = 35;
    if (safeMetrics.majorRatio >= 0.7) score += 15;
    candidates.push({ code: "TENSION_BIG_LESSON", score });
  }
  if (safeMetrics.courtRatio >= 0.3) {
    candidates.push({ code: "TENSION_EXTERNAL_INFLUENCE", score: 20 });
  }
  if (candidates.length === 0) {
    candidates.push({ code: "TENSION_NEUTRAL_TRANSITION", score: 10 });
  }
  candidates.sort((a, b) => b.score - a.score);
  const winner = candidates[0];
  return renderTensionText(winner.code, perspective, language);
}
function pickTemplate(bank, rng) {
  return bank[Math.floor(rng() * bank.length)];
}
var INTRO_BANK = {
  general: {
    vi: [
      "Tr\u1EA3i b\xE0i n\xE0y cho th\u1EA5y b\u1EA1n kh\xF4ng thi\u1EBFu c\u01A1 h\u1ED9i hay kh\u1EA3 n\u0103ng, v\u1EA5n \u0111\u1EC1 n\u1EB1m \u1EDF c\xE1ch b\u1EA1n \u0111ang x\u1EED l\xFD t\xECnh hu\u1ED1ng.",
      "Nh\xECn t\u1ED5ng th\u1EC3, \u0111\xE2y kh\xF4ng ph\u1EA3i giai \u0111o\u1EA1n qu\xE1 x\u1EA5u, ch\u1EC9 l\xE0 l\xFAc c\u1EA7n m\u1ED9t quy\u1EBFt \u0111\u1ECBnh r\xF5 r\xE0ng h\u01A1n.",
      "B\u1EE9c tranh chung \u1EDF \u0111\xE2y kh\xF4ng n\u1EB7ng n\u1EC1 nh\u01B0 b\u1EA1n ngh\u0129, nh\u01B0ng c\u1EA7n b\u1EA1n ch\u1EE7 \u0111\u1ED9ng h\u01A1n m\u1ED9t ch\xFAt.",
      "\u0110\xE2y l\xE0 giai \u0111o\u1EA1n c\u1EA7n ch\u1ECDn l\u1ECDc thay v\xEC \xF4m \u0111\u1ED3m m\u1ECDi th\u1EE9 c\xF9ng l\xFAc.",
      "Tr\u1EA3i b\xE0i n\xE0y ph\u1EA3n \xE1nh m\u1ED9t t\xECnh hu\u1ED1ng \u0111ang ch\u1EDD b\u1EA1n \u0111\u1ECBnh h\u01B0\u1EDBng r\xF5 h\u01A1n l\xE0 ch\u1EDD v\u1EADn may."
    ],
    en: [
      "This spread shows that you do not lack opportunities or capabilities; the issue lies in how you handle the situation.",
      "Overall, this is not a bad phase, just a time when a clearer decision is needed.",
      "The general picture here is not as heavy as you think, but it requires you to be a bit more proactive.",
      "This is a stage where you need to filter and select rather than taking on everything at once.",
      "This spread reflects a situation waiting for you to guide it clearly rather than waiting for luck."
    ]
  },
  love: {
    vi: [
      "Tr\u1EA3i b\xE0i n\xE0y kh\xF4ng cho th\u1EA5y m\u1ED9t bi\u1EBFn c\u1ED1 qu\xE1 l\u1EDBn, m\xE0 gi\u1ED1ng nh\u01B0 b\u1EA1n \u0111ang c\u1EA7n nh\xECn l\u1EA1i c\u1EA3m x\xFAc th\u1EADt c\u1EE7a m\xECnh.",
      "Nh\xECn chung, m\u1ED1i quan h\u1EC7 n\xE0y \u0111ang \u1EDF giai \u0111o\u1EA1n c\u1EA7n s\u1EF1 r\xF5 r\xE0ng h\u01A1n l\xE0 c\u1EA7n th\xEAm th\u1EDDi gian ch\u1EDD \u0111\u1EE3i.",
      "\u0110\xE2y l\xE0 l\xFAc c\u1EA3m x\xFAc v\xE0 h\xE0nh \u0111\u1ED9ng c\u1EA7n \u0111i c\xF9ng nhau h\u01A1n l\xE0 ch\u1EC9 ngh\u0129 trong \u0111\u1EA7u.",
      "B\u1EE9c tranh t\xECnh c\u1EA3m \u1EDF \u0111\xE2y cho th\u1EA5y c\u1EA3 hai \u0111\u1EC1u c\xF3 ph\u1EA7n \u0111\xFAng, ch\u1EC9 thi\u1EBFu m\u1ED9t cu\u1ED9c n\xF3i chuy\u1EC7n th\u1EB3ng.",
      "Tr\u1EA3i b\xE0i n\xE0y g\u1EE3i \xFD r\u1EB1ng c\u1EA3m x\xFAc b\u1EA1n \u0111ang c\xF3 x\u1EE9ng \u0111\xE1ng \u0111\u01B0\u1EE3c nh\xECn nh\u1EADn r\xF5 r\xE0ng h\u01A1n."
    ],
    en: [
      "This spread does not show a major crisis, but rather that you need to look back at your true feelings.",
      "Generally, this relationship is at a stage that needs clarity rather than more waiting time.",
      "This is a time when feelings and actions need to go together rather than just staying in your head.",
      "The romantic picture here shows both sides have point, only lacking a direct conversation.",
      "This spread suggests that the emotions you have deserve to be recognized more clearly."
    ]
  },
  career: {
    vi: [
      "Nh\xECn t\u1ED5ng th\u1EC3, \u0111\xE2y kh\xF4ng ph\u1EA3i giai \u0111o\u1EA1n kh\u1EE7ng ho\u1EA3ng m\xE0 l\xE0 l\xFAc c\u1EA7n \u0111i\u1EC1u ch\u1EC9nh c\xE1ch b\u1EA1n \u0111ang l\xE0m vi\u1EC7c.",
      "C\xF4ng vi\u1EC7c c\u1EE7a b\u1EA1n \u0111ang kh\xF4ng thi\u1EBFu c\u01A1 h\u1ED9i, ch\u1EC9 thi\u1EBFu m\u1ED9t h\u01B0\u1EDBng \u0111i r\xF5 r\xE0ng \u0111\u1EC3 d\u1ED3n s\u1EE9c v\xE0o.",
      "\u0110\xE2y l\xE0 giai \u0111o\u1EA1n c\u1EA7n ch\u1ECDn \u01B0u ti\xEAn \u0111\xFAng h\u01A1n l\xE0 c\u1ED1 l\xE0m t\u1EA5t c\u1EA3 m\u1ECDi th\u1EE9.",
      "B\u1EE9c tranh c\xF4ng vi\u1EC7c \u1EDF \u0111\xE2y cho th\u1EA5y b\u1EA1n \u0111\u1EE7 n\u0103ng l\u1EF1c, ch\u1EC9 c\u1EA7n \u0111i\u1EC1u ch\u1EC9nh c\xE1ch ti\u1EBFp c\u1EADn.",
      "Tr\u1EA3i b\xE0i n\xE0y g\u1EE3i \xFD r\u1EB1ng \u0111\xE2y l\xE0 l\xFAc n\xEAn nh\xECn l\u1EA1i nh\u1ECBp l\xE0m vi\u1EC7c tr\u01B0\u1EDBc khi quy\u1EBFt \u0111\u1ECBnh \u0111i\u1EC1u l\u1EDBn."
    ],
    en: [
      "Overall, this is not a crisis phase, but rather a time when you need to adjust how you work.",
      "Your work is not short of opportunities, only lacking a clear direction to focus on.",
      "This is a stage where you need to choose the right priority rather than trying to do everything.",
      "The work picture here shows you are competent enough, just need to adjust your approach.",
      "This spread suggests that this is a time to look back at your work rhythm before deciding on big things."
    ]
  },
  money: {
    vi: [
      "T\xECnh h\xECnh t\xE0i ch\xEDnh c\u1EE7a b\u1EA1n \u0111ang ph\u1EA3n \xE1nh tr\u1EF1c ti\u1EBFp th\xF3i quen chi ti\xEAu h\xE0ng ng\xE0y.",
      "\u0110\xE2y l\xE0 giai \u0111o\u1EA1n c\u1EA7n qu\u1EA3n l\xFD ch\u1EB7t ch\u1EBD d\xF2ng ti\u1EC1n h\u01A1n l\xE0 t\xECm ki\u1EBFm l\u1EE3i nhu\u1EADn nhanh.",
      "B\u1EE9c tranh t\xE0i l\u1ED9c cho th\u1EA5y b\u1EA1n \u0111ang \u0111\u1EE9ng tr\u01B0\u1EDBc nh\u1EEFng l\u1EF1a ch\u1ECDn \u0111\u1EA7u t\u01B0 c\u1EA7n s\u1EF1 t\u1EC9nh t\xE1o.",
      "H\xE3y ki\xEAn nh\u1EABn t\xEDch l\u0169y, c\xE1c c\u01A1 h\u1ED9i gia t\u0103ng t\xE0i s\u1EA3n s\u1EBD d\u1EA7n t\u1EF1 r\xF5 r\xE0ng.",
      "Tr\u1EA3i b\xE0i khuy\xEAn b\u1EA1n n\xEAn ki\u1EC3m so\xE1t r\u1EE7i ro tr\u01B0\u1EDBc khi ngh\u0129 \u0111\u1EBFn vi\u1EC7c m\u1EDF r\u1ED9ng quy m\xF4 kinh doanh."
    ],
    en: [
      "Your financial situation directly reflects your daily spending habits.",
      "This is a stage where tight cash flow management is needed rather than seeking quick profits.",
      "The wealth picture shows you are facing investment options that require alertness.",
      "Be patient in accumulating; opportunities to increase assets will gradually clarify.",
      "The spread advises you to control risks before thinking about expanding business scale."
    ]
  },
  family: {
    vi: [
      "Tr\u1EA3i b\xE0i gia \u0111\xECnh cho th\u1EA5y s\u1EF1 g\u1EAFn k\u1EBFt \u0111ang c\u1EA7n \u0111\u01B0\u1EE3c x\xE2y d\u1EF1ng l\u1EA1i t\u1EEB nh\u1EEFng h\xE0nh \u0111\u1ED9ng nh\u1ECF.",
      "Kh\xF4ng kh\xED trong nh\xE0 \u0111ang ch\u1ECBu \u1EA3nh h\u01B0\u1EDFng b\u1EDFi nh\u1EEFng suy ngh\u0129 ch\u01B0a \u0111\u01B0\u1EE3c n\xF3i ra.",
      "\u0110\xE2y l\xE0 giai \u0111o\u1EA1n c\u1EA7n s\u1EF1 th\u1EA5u hi\u1EC3u v\xE0 bao dung gi\u1EEFa c\xE1c th\xE0nh vi\xEAn.",
      "M\u1ECDi chuy\u1EC7n trong gia \u0111\xECnh s\u1EBD \xEAm \u0111\u1EB9p n\u1EBFu m\u1ED7i ng\u01B0\u1EDDi b\u1EDBt \u0111i m\u1ED9t ch\xFAt c\xE1i t\xF4i.",
      "B\u1EE9c tranh gia \u0111\u1EA1o g\u1EE3i \xFD \u0111\xE2y l\xE0 l\xFAc b\u1EA1n n\xEAn d\xE0nh nhi\u1EC1u th\u1EDDi gian h\u01A1n cho ng\u01B0\u1EDDi th\xE2n."
    ],
    en: [
      "The family reading shows that connection needs to be rebuilt from small actions.",
      "The atmosphere at home is influenced by unspoken thoughts.",
      "This is a stage that requires understanding and tolerance between family members.",
      "Everything in the family will be fine if each person reduces their ego a bit.",
      "The domestic picture suggests this is the time you should spend more time with relatives."
    ]
  },
  feelings: {
    vi: [
      "Tr\u1EA1ng th\xE1i tinh th\u1EA7n c\u1EE7a b\u1EA1n \u0111ang ph\u1EA3n chi\u1EBFu tr\u1EF1c ti\u1EBFp nh\u1EEFng \xE1p l\u1EF1c ch\u01B0a \u0111\u01B0\u1EE3c gi\u1EA3i t\u1ECFa.",
      "N\u1ED9i t\xE2m b\u1EA1n \u0111ang c\u1EA7n m\u1ED9t kho\u1EA3ng l\u1EB7ng th\u1EADt s\u1EF1 \u0111\u1EC3 l\u1EAFng nghe ch\xEDnh m\xECnh.",
      "H\xE3y t\xF4n tr\u1ECDng m\u1ECDi c\u1EA3m x\xFAc hi\u1EC7n t\u1EA1i, k\u1EC3 c\u1EA3 nh\u1EEFng n\u1ED7i bu\u1ED3n hay s\u1EF1 m\u1EC7t m\u1ECFi.",
      "B\u1EE9c tranh c\u1EA3m x\xFAc cho th\u1EA5y b\u1EA1n \u0111ang t\u1EF1 t\u1EA1o \xE1p l\u1EF1c cho m\xECnh nhi\u1EC1u h\u01A1n m\u1EE9c c\u1EA7n thi\u1EBFt.",
      "\u0110\xE2y l\xE0 giai \u0111o\u1EA1n th\xEDch h\u1EE3p \u0111\u1EC3 k\u1EBFt n\u1ED1i s\xE2u s\u1EAFc v\u1EDBi th\u1EBF gi\u1EDBi n\u1ED9i t\xE2m c\u1EE7a b\u1EA1n."
    ],
    en: [
      "Your mental state directly reflects unreleased pressures.",
      "Your inner self is in need of a true pause to listen to yourself.",
      "Respect all current emotions, including sadness or fatigue.",
      "The emotional picture shows you are putting more pressure on yourself than necessary.",
      "This is a suitable stage to connect deeply with your inner world."
    ]
  },
  action: {
    vi: [
      "H\xE0nh \u0111\u1ED9ng quy\u1EBFt \u0111o\xE1n v\xE0o l\xFAc n\xE0y s\u1EBD t\u1EA1o n\xEAn b\u01B0\u1EDBc ngo\u1EB7t l\u1EDBn cho t\xECnh hu\u1ED1ng.",
      "\u0110\xE2y kh\xF4ng ph\u1EA3i l\xE0 l\xFAc ch\u1EC9 l\xEAn k\u1EBF ho\u1EA1ch, h\xE3y b\u1EAFt tay v\xE0o th\u1EF1c hi\u1EC7n ngay.",
      "B\u1EE9c tranh h\xE0nh \u0111\u1ED9ng khuy\xEAn b\u1EA1n n\xEAn \u0111i t\u1EEBng b\u01B0\u1EDBc v\u1EEFng ch\u1EAFc thay v\xEC v\u1ED9i v\xE3.",
      "H\xE3y chu\u1EA9n b\u1ECB k\u1EF9 l\u01B0\u1EE1ng m\u1ECDi kh\xEDa c\u1EA1nh tr\u01B0\u1EDBc khi th\u1EF1c hi\u1EC7n b\u01B0\u1EDBc \u0111i ti\u1EBFp theo.",
      "Tr\u1EA3i b\xE0i g\u1EE3i \xFD b\u1EA1n c\u1EA7n m\u1ED9t \u0111\u1ED9ng l\u1EF1c m\u1EA1nh m\u1EBD h\u01A1n \u0111\u1EC3 ph\xE1 v\u1EE1 s\u1EF1 tr\xEC tr\u1EC7 hi\u1EC7n t\u1EA1i."
    ],
    en: [
      "Decisive action at this moment will create a major turning point for the situation.",
      "This is not the time to just plan; start executing immediately.",
      "The action picture advises you to take solid steps instead of rushing.",
      "Prepare all aspects thoroughly before taking your next step.",
      "The spread suggests you need stronger motivation to break the current stagnation."
    ]
  }
};
var ADVICE_BANK = {
  general: {
    vi: [
      "H\xE3y ch\u1EADm l\u1EA1i m\u1ED9t nh\u1ECBp, nh\xECn r\xF5 \u0111i\u1EC1u \u0111ang l\u1EB7p l\u1EA1i, r\u1ED3i m\u1EDBi quy\u1EBFt \u0111\u1ECBnh b\u01B0\u1EDBc ti\u1EBFp theo.",
      "\u0110\xF4i khi im l\u1EB7ng quan s\xE1t th\xEAm m\u1ED9t ch\xFAt s\u1EBD t\u1ED1t h\u01A1n ph\u1EA3n \u1EE9ng ngay l\xFAc n\xF3ng gi\u1EADn.",
      "N\u1EBFu c\xF2n ph\xE2n v\xE2n, h\xE3y li\u1EC7t k\xEA r\xF5 \u0111i\u1EC1u g\xEC th\u1EF1c s\u1EF1 quan tr\u1ECDng nh\u1EA5t \u0111\u1ED1i v\u1EDBi b\u1EA1n.",
      "H\xE3y t\xECm ki\u1EBFm l\u1EDDi khuy\xEAn t\u1EEB m\u1ED9t ng\u01B0\u1EDDi \u0111i tr\u01B0\u1EDBc c\xF3 kinh nghi\u1EC7m v\xE0 kh\xE1ch quan.",
      "H\xE3y cho b\u1EA3n th\xE2n th\xEAm th\u1EDDi gian ngh\u1EC9 ng\u01A1i \u0111\u1EC3 ph\u1EE5c h\u1ED3i n\u0103ng l\u01B0\u1EE3ng tr\u01B0\u1EDBc khi ti\u1EBFp t\u1EE5c."
    ],
    en: [
      "Slow down a bit, see clearly what is repeating, then decide on the next step.",
      "Sometimes silently observing a bit more is better than reacting in anger.",
      "If still hesitant, list clearly what is truly most important to you.",
      "Seek advice from an experienced and objective mentor.",
      "Give yourself more rest time to recover energy before continuing."
    ]
  },
  love: {
    vi: [
      "\u0110\u1EEBng c\u1ED1 \u0111o\xE1n suy ngh\u0129 c\u1EE7a ng\u01B0\u1EDDi kia qu\xE1 nhi\u1EC1u, m\u1ED9t cu\u1ED9c n\xF3i chuy\u1EC7n r\xF5 r\xE0ng s\u1EBD c\xF3 \xEDch h\u01A1n vi\u1EC7c t\u1EF1 suy di\u1EC5n.",
      "H\xE3y cho b\u1EA3n th\xE2n v\xE0 c\u1EA3 ng\u01B0\u1EDDi kia th\xEAm th\u1EDDi gian tr\u01B0\u1EDBc khi \u0111\u01B0a ra quy\u1EBFt \u0111\u1ECBnh l\u1EDBn v\u1EC1 m\u1ED1i quan h\u1EC7.",
      "N\u1EBFu c\xF2n ph\xE2n v\xE2n, h\xE3y h\u1ECFi l\u1EA1i ch\xEDnh m\xECnh \u0111i\u1EC1u g\xEC th\u1EF1c s\u1EF1 quan tr\u1ECDng trong m\u1ED1i quan h\u1EC7 n\xE0y.",
      "Th\u1EED b\xE0y t\u1ECF c\u1EA3m x\xFAc th\u1EADt m\u1ED9t c\xE1ch nh\u1EB9 nh\xE0ng, thay v\xEC ch\u1EDD ng\u01B0\u1EDDi kh\xE1c t\u1EF1 hi\u1EC3u.",
      "\u0110\xF4i khi im l\u1EB7ng quan s\xE1t th\xEAm m\u1ED9t ch\xFAt s\u1EBD t\u1ED1t h\u01A1n ph\u1EA3n \u1EE9ng ngay l\xFAc c\u1EA3m x\xFAc c\xF2n d\xE2ng cao."
    ],
    en: [
      "Do not try to guess the other person's thoughts too much; a clear conversation will be more useful than self-speculation.",
      "Give yourself and the other person more time before making major decisions about the relationship.",
      "If still hesitating, ask yourself what is truly important in this relationship.",
      "Try to express your true feelings gently instead of waiting for others to automatically understand.",
      "Sometimes silently observing a bit more is better than reacting when emotions are high."
    ]
  },
  career: {
    vi: [
      "Vi\u1EC7c c\u1EA7n l\xE0m tr\u01B0\u1EDBc m\u1EAFt l\xE0 ch\u1ECDn m\u1ED9t \u01B0u ti\xEAn r\xF5 r\xE0ng v\xE0 d\u1ED3n s\u1EE9c v\xE0o \u0111\xF3, thay v\xEC t\u1EA3n n\u0103ng l\u01B0\u1EE3ng ra nhi\u1EC1u vi\u1EC7c c\xF9ng l\xFAc.",
      "H\xE3y d\xE0nh th\u1EDDi gian li\u1EC7t k\xEA \u0111i\u1EC1u g\xEC th\u1EADt s\u1EF1 quan tr\u1ECDng trong c\xF4ng vi\u1EC7c l\xFAc n\xE0y tr\u01B0\u1EDBc khi quy\u1EBFt \u0111\u1ECBnh b\u01B0\u1EDBc ti\u1EBFp.",
      "\u0110\u1EEBng v\u1ED9i \u0111\u01B0a ra quy\u1EBFt \u0111\u1ECBnh l\u1EDBn khi \u0111ang m\u1EC7t, h\xE3y ch\u1ECDn th\u1EDDi \u0111i\u1EC3m \u0111\u1EA7u \xF3c t\u1EC9nh t\xE1o h\u01A1n.",
      "M\u1ED9t cu\u1ED9c tr\xF2 chuy\u1EC7n th\u1EB3ng v\u1EDBi ng\u01B0\u1EDDi c\xF3 li\xEAn quan s\u1EBD h\u1EEFu \xEDch h\u01A1n l\xE0 t\u1EF1 suy \u0111o\xE1n m\u1ED9t m\xECnh.",
      "H\xE3y th\u1EED chia nh\u1ECF m\u1EE5c ti\xEAu c\xF4ng vi\u1EC7c th\xE0nh t\u1EEBng b\u01B0\u1EDBc c\u1EE5 th\u1EC3 \u0111\u1EC3 d\u1EC5 theo d\xF5i ti\u1EBFn \u0111\u1ED9."
    ],
    en: [
      "The immediate thing to do is to choose a clear priority and focus on it, rather than spreading your energy across multiple tasks.",
      "Take time to list what is truly important in your work right now before deciding on the next step.",
      "Do not rush to make big decisions when tired; choose a time when your mind is clearer.",
      "A straight talk with the person involved will be more useful than speculating alone.",
      "Try breaking down work goals into specific steps for easy progress tracking."
    ]
  },
  money: {
    vi: [
      "Tr\u01B0\u1EDBc khi ra quy\u1EBFt \u0111\u1ECBnh t\xE0i ch\xEDnh l\u1EDBn, h\xE3y d\xE0nh th\xEAm th\u1EDDi gian ki\u1EC3m tra l\u1EA1i th\xF4ng tin.",
      "H\xE3y l\u1EADp b\u1EA3ng thu chi chi ti\u1EBFt v\xE0 c\u1EAFt b\u1ECF nh\u1EEFng kho\u1EA3n kh\xF4ng th\u1EF1c s\u1EF1 c\u1EA7n thi\u1EBFt l\xFAc n\xE0y.",
      "Tr\xE1nh c\xE1c l\u1EDDi m\u1EDDi g\u1ECDi \u0111\u1EA7u t\u01B0 cam k\u1EBFt l\u1EE3i nhu\u1EADn cao nh\u01B0ng thi\u1EBFu c\u01A1 s\u1EDF th\u1EF1c t\u1EBF.",
      "H\xE3y t\u1EADp trung thanh to\xE1n c\xE1c kho\u1EA3n n\u1EE3 ng\u1EAFn h\u1EA1n tr\u01B0\u1EDBc khi ngh\u0129 \u0111\u1EBFn vi\u1EC7c \u0111\u1EA7u t\u01B0 m\u1EDBi.",
      "D\xE0nh m\u1ED9t ph\u1EA7n nh\u1ECF t\xEDch l\u0169y l\xE0m qu\u1EF9 d\u1EF1 ph\xF2ng kh\u1EA9n c\u1EA5p l\xE0 vi\u1EC7c n\xEAn l\xE0m ngay."
    ],
    en: [
      "Before making a major financial decision, take some extra time to verify information.",
      "Make a detailed income/expense sheet and cut off unnecessary items right now.",
      "Avoid investment invitations promising high returns but lacking realistic grounds.",
      "Focus on clearing short-term debts before thinking about new investments.",
      "Setting aside a small accumulation as an emergency fund is something to do immediately."
    ]
  },
  family: {
    vi: [
      "H\xE3y ch\u1ECDn th\u1EDDi \u0111i\u1EC3m b\xECnh t\u0129nh \u0111\u1EC3 n\xF3i chuy\u1EC7n th\u1EB3ng, thay v\xEC \u0111\u1EC3 m\u1ECDi th\u1EE9 t\xEDch t\u1EE5 th\xEAm.",
      "H\xE3y l\u1EAFng nghe quan \u0111i\u1EC3m c\u1EE7a ng\u01B0\u1EDDi th\xE2n b\u1EB1ng th\xE1i \u0111\u1ED9 bao dung v\xE0 t\xF4n tr\u1ECDng.",
      "M\u1ED9t b\u1EEFa t\u1ED1i chung ho\u1EB7c ho\u1EA1t \u0111\u1ED9ng g\u1EAFn k\u1EBFt nh\u1ECF s\u1EBD gi\xFAp l\xE0m m\u1EC1m kh\xF4ng kh\xED c\u0103ng th\u1EB3ng.",
      "\u0110\u1EEBng \u0111\u1EC3 nh\u1EEFng b\u1EA5t h\xF2a b\xEAn ngo\xE0i \u1EA3nh h\u01B0\u1EDFng \u0111\u1EBFn s\u1EF1 b\xECnh y\xEAn v\u1ED1n c\xF3 trong gia \u0111\xECnh.",
      "H\xE3y ch\u1EE7 \u0111\u1ED9ng b\xE0y t\u1ECF s\u1EF1 quan t\xE2m v\xE0 gi\xFAp \u0111\u1EE1 ng\u01B0\u1EDDi th\xE2n t\u1EEB nh\u1EEFng h\xE0nh \u0111\u1ED9ng c\u1EE5 th\u1EC3."
    ],
    en: [
      "Choose a calm moment to speak directly rather than letting things pile up.",
      "Listen to your relative's views with a tolerant and respectful attitude.",
      "A shared dinner or a small bonding activity will help soften the tense atmosphere.",
      "Do not let external disagreements affect the inherent peace of the family.",
      "Proactively express care and help relatives through concrete actions."
    ]
  },
  feelings: {
    vi: [
      "H\xE3y cho ph\xE9p b\u1EA3n th\xE2n \u0111\u01B0\u1EE3c y\u1EBFu l\xF2ng v\xE0 kh\xF3c n\u1EBFu c\u1EA7n, \u0111\u1EEBng c\u1ED1 g\u1ED3ng m\xECnh qu\xE1 m\u1EE9c.",
      "H\xE3y vi\u1EBFt nh\u1EADt k\xFD c\u1EA3m x\xFAc m\u1ED7i ng\xE0y \u0111\u1EC3 gi\u1EA3i t\u1ECFa nh\u1EEFng suy ngh\u0129 h\u1ED7n \u0111\u1ED9n trong \u0111\u1EA7u.",
      "D\xE0nh th\u1EDDi gian h\xF2a m\xECnh v\xE0o thi\xEAn nhi\xEAn ho\u1EB7c th\u1EF1c h\xE0nh thi\u1EC1n \u0111\u1ECBnh \u0111\u1EC3 t\xECm l\u1EA1i s\u1EF1 b\xECnh y\xEAn.",
      "H\xE3y h\u1ECDc c\xE1ch n\xF3i l\u1EDDi t\u1EEB ch\u1ED1i v\u1EDBi nh\u1EEFng y\xEAu c\u1EA7u l\xE0m t\u1ED5n hao n\u0103ng l\u01B0\u1EE3ng tinh th\u1EA7n c\u1EE7a b\u1EA1n.",
      "H\xE3y t\u1EF1 th\u01B0\u1EDFng cho b\u1EA3n th\xE2n m\u1ED9t ng\xE0y ngh\u1EC9 ng\u01A1i tr\u1ECDn v\u1EB9n v\xE0 kh\xF4ng suy ngh\u0129 v\u1EC1 c\xF4ng vi\u1EC7c."
    ],
    en: [
      "Allow yourself to be vulnerable and cry if needed; do not push yourself too hard.",
      "Write an emotional journal daily to release chaotic thoughts in your head.",
      "Spend time immersing in nature or practicing meditation to find peace again.",
      "Learn to say no to requests that drain your spiritual energy.",
      "Reward yourself with a day of complete rest without thinking about work."
    ]
  },
  action: {
    vi: [
      "H\xE3y b\u1EAFt tay v\xE0o l\xE0m vi\u1EC7c nh\u1ECF nh\u1EA5t ngay b\xE2y gi\u1EDD, \u0111\xE0 h\xE0nh \u0111\u1ED9ng s\u1EBD cu\u1ED1n tr\xF4i s\u1EF1 tr\xEC tr\u1EC7.",
      "L\u1EADp danh s\xE1ch vi\u1EC7c c\u1EA7n l\xE0m trong ng\xE0y v\xE0 k\u1EF7 lu\u1EADt th\u1EF1c hi\u1EC7n theo \u0111\xFAng k\u1EBF ho\u1EA1ch.",
      "H\xE3y lo\u1EA1i b\u1ECF c\xE1c y\u1EBFu t\u1ED1 g\xE2y m\u1EA5t t\u1EADp trung xung quanh b\u1EA1n tr\u01B0\u1EDBc khi b\u1EAFt \u0111\u1EA7u l\xE0m vi\u1EC7c.",
      "T\xECm m\u1ED9t ng\u01B0\u1EDDi \u0111\u1ED3ng h\xE0nh c\xF9ng cam k\u1EBFt h\xE0nh \u0111\u1ED9ng \u0111\u1EC3 \u0111\xF4n \u0111\u1ED1c ti\u1EBFn \u0111\u1ED9 l\u1EABn nhau.",
      "H\xE3y t\u1EF1 th\u01B0\u1EDFng cho b\u1EA3n th\xE2n sau khi ho\xE0n th\xE0nh m\u1ED7i c\u1ED9t m\u1ED1c c\xF4ng vi\u1EC7c nh\u1ECF."
    ],
    en: [
      "Start working on the smallest task right now; momentum will wash away stagnation.",
      "Make a daily to-do list and disciplinedly execute according to plan.",
      "Eliminate distractions around you before starting work.",
      "Find a partner committed to action to monitor progress mutually.",
      "Reward yourself after completing each small milestone."
    ]
  }
};
function deriveSummarySeed(drawnCards, spreadPresetId, perspective, language, question, customPositions = null) {
  const cleanCustom = Array.isArray(customPositions) ? customPositions.map((p) => typeof p === "string" ? p.trim() : "").filter(Boolean) : [];
  const basePayload = {
    spreadPresetId,
    perspective,
    language,
    question,
    cards: drawnCards.map((card) => [card.id ?? card.name, card.orientation || "upright"])
  };
  if (cleanCustom.length > 0) {
    basePayload.customPositions = cleanCustom;
  }
  const seedInput = JSON.stringify(basePayload);
  let hash = 2166136261;
  for (let index = 0; index < seedInput.length; index += 1) {
    hash ^= seedInput.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
var MAJOR_ARCANA_ELEMENTS = {
  0: "Air",
  // The Fool (Uranus / Air)
  1: "Air",
  // The Magician (Mercury)
  2: "Water",
  // The High Priestess (Moon)
  3: "Earth",
  // The Empress (Venus)
  4: "Fire",
  // The Emperor (Aries)
  5: "Earth",
  // The Hierophant (Taurus)
  6: "Air",
  // The Lovers (Gemini)
  7: "Water",
  // The Chariot (Cancer)
  8: "Fire",
  // Strength (Leo)
  9: "Earth",
  // The Hermit (Virgo)
  10: "Fire",
  // Wheel of Fortune (Jupiter)
  11: "Air",
  // Justice (Libra)
  12: "Water",
  // The Hanged Man (Neptune / Water)
  13: "Water",
  // Death (Scorpio)
  14: "Fire",
  // Temperance (Sagittarius)
  15: "Earth",
  // The Devil (Capricorn)
  16: "Fire",
  // The Tower (Mars)
  17: "Air",
  // The Star (Aquarius)
  18: "Water",
  // The Moon (Pisces)
  19: "Fire",
  // The Sun (Sun)
  20: "Fire",
  // Judgement (Pluto / Fire)
  21: "Earth"
  // The World (Saturn / Earth)
};
var SUIT_TO_ELEMENT = {
  wands: "Fire",
  cups: "Water",
  swords: "Air",
  pentacles: "Earth",
  coins: "Earth",
  disks: "Earth"
};
var ELEMENT_METADATA = {
  Fire: {
    key: "Fire",
    vi: "L\u1EEDa (H\u1ECFa)",
    en: "Fire",
    shortVi: "L\u1EEDa",
    icon: "\u{1F525}",
    domainVi: "\xFD ch\xED, nhi\u1EC7t huy\u1EBFt, h\xE0nh \u0111\u1ED9ng kh\u1EDFi x\u01B0\u1EDBng",
    domainEn: "willpower, passion, decisive initiative"
  },
  Water: {
    key: "Water",
    vi: "N\u01B0\u1EDBc (Th\u1EE7y)",
    en: "Water",
    shortVi: "N\u01B0\u1EDBc",
    icon: "\u{1F4A7}",
    domainVi: "c\u1EA3m x\xFAc, tr\u1EF1c gi\xE1c, s\u1EF1 g\u1EAFn k\u1EBFt n\u1ED9i t\xE2m",
    domainEn: "emotion, intuition, relational receptivity"
  },
  Air: {
    key: "Air",
    vi: "Kh\xED (Phong)",
    en: "Air",
    shortVi: "Kh\xED",
    icon: "\u{1F32C}\uFE0F",
    domainVi: "t\u01B0 duy logic, giao ti\u1EBFp, ph\xE2n t\xEDch s\u1EF1 th\u1EADt",
    domainEn: "intellect, communication, objective clarity"
  },
  Earth: {
    key: "Earth",
    vi: "\u0110\u1EA5t (Th\u1ED5)",
    en: "Earth",
    shortVi: "\u0110\u1EA5t",
    icon: "\u{1F33F}",
    domainVi: "th\u1EF1c thi c\u1EE5 th\u1EC3, ngu\u1ED3n l\u1EF1c v\u1EADt ch\u1EA5t, \u0111\u1ED9 b\u1EC1n",
    domainEn: "tangible execution, material resources, grounding"
  }
};
var MAJOR_NAME_TO_NUMBER = [
  [/\bfool\b/i, 0],
  [/\bmagician\b/i, 1],
  [/\bhigh priestess\b|\bpriestess\b/i, 2],
  [/\bempress\b/i, 3],
  [/\bemperor\b/i, 4],
  [/\bhierophant\b/i, 5],
  [/\blovers\b/i, 6],
  [/\bchariot\b/i, 7],
  [/\bstrength\b/i, 8],
  [/\bhermit\b/i, 9],
  [/\bwheel\b/i, 10],
  [/\bjustice\b/i, 11],
  [/\bhanged man\b/i, 12],
  [/\bdeath\b/i, 13],
  [/\btemperance\b/i, 14],
  [/\bdevil\b/i, 15],
  [/\btower\b/i, 16],
  [/\bstar\b/i, 17],
  [/\bmoon\b/i, 18],
  [/\bsun\b/i, 19],
  [/\bjudg(?:e)?ment\b/i, 20],
  [/\bworld\b/i, 21]
];
function resolveCardElement(card) {
  if (!card || typeof card !== "object") return null;
  if (typeof card.suit === "string" && card.suit.trim()) {
    const bySuit = SUIT_TO_ELEMENT[card.suit.trim().toLowerCase()];
    if (bySuit) return bySuit;
  }
  const idStr = typeof card.id === "string" ? card.id.trim().toLowerCase() : "";
  if (idStr) {
    const majorIdMatch = idStr.match(/^major-(\d{1,2})$/);
    if (majorIdMatch) {
      const num = Number(majorIdMatch[1]);
      if (num in MAJOR_ARCANA_ELEMENTS) return MAJOR_ARCANA_ELEMENTS[num];
    }
    for (const [suitKey, elem] of Object.entries(SUIT_TO_ELEMENT)) {
      if (idStr.startsWith(`${suitKey}-`)) return elem;
    }
  }
  const isMajor = card.arcana === "Major" || typeof card.arcana === "string" && card.arcana.toLowerCase() === "major" || idStr.startsWith("major-");
  if (isMajor) {
    const candidateNum = Number.isInteger(card.number) ? card.number : Number.isInteger(card.rank) ? card.rank : null;
    if (candidateNum !== null && candidateNum in MAJOR_ARCANA_ELEMENTS) {
      return MAJOR_ARCANA_ELEMENTS[candidateNum];
    }
  }
  const nameStr = typeof card.name === "string" ? card.name.trim() : "";
  if (nameStr) {
    const suitNameMatch = nameStr.match(/\bof\s+(wands|cups|swords|pentacles|coins|disks)\b/i);
    if (suitNameMatch) {
      return SUIT_TO_ELEMENT[suitNameMatch[1].toLowerCase()] || null;
    }
    for (const [pattern, majorNum] of MAJOR_NAME_TO_NUMBER) {
      if (pattern.test(nameStr)) {
        return MAJOR_ARCANA_ELEMENTS[majorNum];
      }
    }
  }
  if (!card.suit && Number.isInteger(card.number) && card.number in MAJOR_ARCANA_ELEMENTS) {
    return MAJOR_ARCANA_ELEMENTS[card.number];
  }
  return null;
}
function classifyElementalDignity(elemA, elemB, language = "vi") {
  if (!elemA || !elemB || !ELEMENT_METADATA[elemA] || !ELEMENT_METADATA[elemB]) {
    return null;
  }
  const isEn = language === "en";
  const pairKey = [elemA, elemB].sort().join("+");
  if (elemA === elemB) {
    const cautionsVi = {
      Fire: "L\u01B0u \xFD ti\u1EBFt ch\u1EBF \u0111\u1EC3 tr\xE1nh n\xF3ng v\u1ED9i, b\u1ED1c \u0111\u1ED3ng ho\u1EB7c ki\u1EC7t s\u1EE9c.",
      Water: "L\u01B0u \xFD gi\u1EEF ranh gi\u1EDBi \u0111\u1EC3 tr\xE1nh ng\u1EADp trong c\u1EA3m x\xFAc ho\u1EB7c nh\u1EA1y c\u1EA3m qu\xE1 m\u1EE9c.",
      Air: "L\u01B0u \xFD tr\xE1nh suy ngh\u0129 qu\xE1 t\u1EA3i (overthinking) ho\u1EB7c l\u1EDDi n\xF3i s\u1EAFc l\u1EA1nh.",
      Earth: "L\u01B0u \xFD linh ho\u1EA1t \u0111\u1EC3 tr\xE1nh b\u1EA3o th\u1EE7, tr\xEC tr\u1EC7 ho\u1EB7c qu\xE1 n\u1EB7ng t\xEDnh v\u1EADt ch\u1EA5t."
    };
    const cautionsEn = {
      Fire: "Pace yourself to avoid impulsivity, friction, or burnout.",
      Water: "Keep healthy boundaries to avoid emotional overwhelm or escapism.",
      Air: "Guard against overthinking, analysis paralysis, or overly sharp critique.",
      Earth: "Stay adaptable so stability does not harden into rigidity or stagnation."
    };
    const meta = ELEMENT_METADATA[elemA];
    return {
      type: "identical",
      score: 2,
      badge: isEn ? "Identical Resonance (Amplified)" : "C\u1ED9ng h\u01B0\u1EDFng thu\u1EA7n nh\u1EA5t (Amplified)",
      description: isEn ? `Pure ${meta.en} amplification (${meta.domainEn}). ${cautionsEn[elemA]}` : `Khu\u1EBFch \u0111\u1EA1i m\u1EA1nh n\u0103ng l\u01B0\u1EE3ng ${meta.shortVi} (${meta.domainVi}). ${cautionsVi[elemA]}`,
      caution: isEn ? cautionsEn[elemA] : cautionsVi[elemA]
    };
  }
  if (pairKey === "Air+Fire") {
    return {
      type: "friendly",
      score: 1,
      badge: isEn ? "Mutually Strengthening (Friendly)" : "T\u01B0\u01A1ng tr\u1EE3 \u0111\u1EAFc l\u1EF1c (Mutually Strengthening)",
      description: isEn ? "Fire + Air actively reinforce each other: clear strategy fans decisive action and momentum." : "L\u1EEDa g\u1EB7p Kh\xED t\u01B0\u01A1ng tr\u1EE3 m\u1EA1nh m\u1EBD: t\u01B0 duy s\xE1ng r\xF5 ti\u1EBFp oxy cho h\xE0nh \u0111\u1ED9ng quy\u1EBFt \u0111o\xE1n v\xE0 t\u1ED1c \u0111\u1ED9 b\u1EE9t ph\xE1.",
      caution: null
    };
  }
  if (pairKey === "Earth+Water") {
    return {
      type: "friendly",
      score: 1,
      badge: isEn ? "Mutually Strengthening (Friendly)" : "T\u01B0\u01A1ng tr\u1EE3 \u0111\u1EAFc l\u1EF1c (Mutually Strengthening)",
      description: isEn ? "Water + Earth nourish each other: emotional sincerity grounds into fertile, lasting stability." : "N\u01B0\u1EDBc t\u01B0\u1EDBi \u0110\u1EA5t sinh tr\u01B0\u1EDFng b\u1EC1n v\u1EEFng: c\u1EA3m x\xFAc ch\xE2n th\xE0nh \u0111\u01B0\u1EE3c nu\xF4i d\u01B0\u1EE1ng th\xE0nh k\u1EBFt qu\u1EA3 th\u1EF1c t\u1EBF v\u1EEFng ch\u1EAFc.",
      caution: null
    };
  }
  if (pairKey === "Fire+Water") {
    return {
      type: "contrary",
      score: -1,
      badge: isEn ? "Contrary / Ill-Dignified (Weakening)" : "Xung kh\u1EAFc / Ki\u1EC1m t\u1ECFa (Contrary / Ill-Dignified)",
      description: isEn ? "Fire + Water clash creates steam and hesitation: raw impulse collides with sensitive emotion, requiring conscious pacing." : "L\u1EEDa g\u1EB7p N\u01B0\u1EDBc t\u1EA1o h\u01A1i m\xF9 gi\u1EB1ng co: nhi\u1EC7t huy\u1EBFt mu\u1ED1n ti\u1EBFn nhanh va ch\u1EA1m v\u1EDBi c\u1EA3m x\xFAc nh\u1EA1y c\u1EA3m, d\u1EC5 g\xE2y do d\u1EF1 ho\u1EB7c h\u1EE5t h\u01A1i.",
      caution: isEn ? "Align emotional readiness before forcing rapid action." : "C\u1EA7n th\u1ED1ng nh\u1EA5t c\u1EA3m x\xFAc b\xEAn trong tr\u01B0\u1EDBc khi \xE9p b\u1EA3n th\xE2n h\xE0nh \u0111\u1ED9ng g\u1EA5p."
    };
  }
  if (pairKey === "Air+Earth") {
    return {
      type: "contrary",
      score: -1,
      badge: isEn ? "Contrary / Ill-Dignified (Weakening)" : "Xung kh\u1EAFc / Ki\u1EC1m t\u1ECFa (Contrary / Ill-Dignified)",
      description: isEn ? "Air + Earth tension pits abstract ideas and ideals against rigid material constraints and practical limits." : "Kh\xED g\u1EB7p \u0110\u1EA5t \u0111\u1ED1i ngh\u1ECBch gi\u1EEFa l\xFD thuy\u1EBFt/k\u1EBF ho\u1EA1ch tr\xEAn gi\u1EA5y v\xE0 gi\u1EDBi h\u1EA1n th\u1EF1c t\u1EBF c\u1EE9ng nh\u1EAFc, \u0111\xF2i h\u1ECFi c\u1EA7u n\u1ED1i th\u1EF1c thi.",
      caution: isEn ? "Translate abstract plans into small, verifiable milestones." : "H\xE3y chuy\u1EC3n h\xF3a \xFD t\u01B0\u1EDFng th\xE0nh t\u1EEBng b\u01B0\u1EDBc ki\u1EC3m ch\u1EE9ng th\u1EF1c t\u1EBF nh\u1ECF."
    };
  }
  const isFireEarth = pairKey === "Earth+Fire";
  return {
    type: "neutral",
    score: 0,
    badge: isEn ? "Neutral / Mediated (Balanced)" : "Trung t\xEDnh / B\u1ED5 khuy\u1EBFt (Neutral)",
    description: isEn ? isFireEarth ? "Fire + Earth coexist steadily: ambition channels into structured endurance without canceling out." : "Water + Air coexist neutrally: intuition and reason stand side-by-side, inviting mindful integration." : isFireEarth ? "L\u1EEDa \u0111i c\xF9ng \u0110\u1EA5t trung t\xEDnh \u1ED5n \u0111\u1ECBnh: nhi\u1EC7t huy\u1EBFt \u0111\u01B0\u1EE3c \u0111\u1EB7t v\xE0o khu\xF4n kh\u1ED5 th\u1EF1c t\u1EBF m\xE0 kh\xF4ng tri\u1EC7t ti\xEAu nhau." : "N\u01B0\u1EDBc \u0111i c\xF9ng Kh\xED trung t\xEDnh b\u1ED5 khuy\u1EBFt: tr\u1EF1c gi\xE1c v\xE0 l\xFD tr\xED song h\xE0nh, m\u1EDDi g\u1ECDi s\u1EF1 k\u1EBFt h\u1EE3p t\u1EC9nh t\xE1o.",
    caution: null
  };
}
function buildMissingElementInsights(missingElements, totalCards, perspective, language) {
  if (totalCards < 2 || missingElements.length === 0) return [];
  const isEn = language === "en";
  const insights = [];
  for (const elem of missingElements) {
    const meta = ELEMENT_METADATA[elem];
    let message = "";
    if (elem === "Earth") {
      if (perspective === "career" || perspective === "money") {
        message = isEn ? "0 Earth in a career/finance reading: plenty of drive or ideas, but lacking a concrete execution plan, budget, or grounded timeline." : "V\u1EAFng nguy\xEAn t\u1ED1 \u0110\u1EA5t trong tr\u1EA3i b\xE0i c\xF4ng vi\u1EC7c/t\xE0i ch\xEDnh: kh\xF4ng thi\u1EBFu \xFD t\u01B0\u1EDFng ho\u1EB7c c\u1EA3m x\xFAc nh\u01B0ng \u0111ang thi\u1EBFu k\u1EBF ho\u1EA1ch th\u1EF1c thi c\u1EE5 th\u1EC3, ng\xE2n s\xE1ch r\xF5 r\xE0ng v\xE0 m\u1ED1c \u0111o l\u01B0\u1EDDng th\u1EF1c t\u1EBF.";
      } else {
        message = isEn ? "Missing Earth: anchor insights into tangible daily habits and practical commitments." : "V\u1EAFng nguy\xEAn t\u1ED1 \u0110\u1EA5t: c\u1EA7n neo c\xE1c suy ngh\u0129/c\u1EA3m x\xFAc xu\u1ED1ng h\xE0nh \u0111\u1ED9ng th\u1EF1c t\u1EBF v\xE0 cam k\u1EBFt c\u1EE5 th\u1EC3 h\xE0ng ng\xE0y.";
      }
    } else if (elem === "Water") {
      if (perspective === "love" || perspective === "family" || perspective === "feelings") {
        message = isEn ? "0 Water in a relationship/emotional reading: energy leans overly rational or guarded\u2014leave room for vulnerability and empathy." : "V\u1EAFng nguy\xEAn t\u1ED1 N\u01B0\u1EDBc trong tr\u1EA3i b\xE0i t\xECnh c\u1EA3m/gia \u0111\xECnh: g\xF3c nh\xECn \u0111ang thi\xEAn v\u1EC1 l\xFD tr\xED ho\u1EB7c ph\xF2ng v\u1EC7, c\u1EA7n m\u1EDF l\xF2ng l\u1EAFng nghe s\u1EF1 t\u1ED5n th\u01B0\u01A1ng v\xE0 th\u1EA5u c\u1EA3m s\xE2u h\u01A1n.";
      } else {
        message = isEn ? "Missing Water: remember to check intuition and emotional sustainable well-being alongside external goals." : "V\u1EAFng nguy\xEAn t\u1ED1 N\u01B0\u1EDBc: \u0111\u1EEBng qu\xEAn l\u1EAFng nghe tr\u1EF1c gi\xE1c v\xE0 s\u1EF1 tho\u1EA3i m\xE1i tinh th\u1EA7n b\xEAn c\u1EA1nh m\u1EE5c ti\xEAu b\u1EC1 n\u1ED5i.";
      }
    } else if (elem === "Air") {
      message = isEn ? "Missing Air: step back for objective perspective, clear boundaries, and direct communication." : "V\u1EAFng nguy\xEAn t\u1ED1 Kh\xED: c\u1EA7n l\xF9i l\u1EA1i m\u1ED9t b\u01B0\u1EDBc \u0111\u1EC3 nh\xECn nh\u1EADn kh\xE1ch quan, \u0111\u1EB7t ranh gi\u1EDBi r\xF5 r\xE0ng v\xE0 trao \u0111\u1ED5i th\u1EB3ng th\u1EAFn.";
    } else if (elem === "Fire") {
      message = isEn ? "Missing Fire: passive or reflective energy dominates\u2014you will need a deliberate spark of initiative to move things forward." : "V\u1EAFng nguy\xEAn t\u1ED1 L\u1EEDa: n\u0103ng l\u01B0\u1EE3ng \u0111ang nghi\xEAng v\u1EC1 quan s\xE1t/ch\u1EDD \u0111\u1EE3i, c\u1EA7n ch\u1EE7 \u0111\u1ED9ng t\u1EA1o c\xFA h\xEDch kh\u1EDFi x\u01B0\u1EDBng \u0111\u1EC3 ph\xE1 v\u1EE1 qu\xE1n t\xEDnh.";
    }
    insights.push({
      element: elem,
      elementLabel: isEn ? meta.en : meta.shortVi,
      icon: meta.icon,
      message
    });
  }
  return insights;
}
function computeElementalDignities(cards, positions = [], options = {}) {
  const safeCards = Array.isArray(cards) ? cards.filter(Boolean) : [];
  const opts = typeof options === "string" ? { language: options } : options || {};
  const language = opts.language === "en" ? "en" : "vi";
  const perspective = opts.perspective || "general";
  const isEn = language === "en";
  const counts = { Fire: 0, Water: 0, Air: 0, Earth: 0 };
  const percentages = { Fire: 0, Water: 0, Air: 0, Earth: 0 };
  if (safeCards.length === 0) {
    return {
      cardElements: [],
      pairs: [],
      triads: [],
      counts,
      percentages,
      dominantElement: null,
      missingElements: ["Fire", "Water", "Air", "Earth"],
      missingInsights: [],
      harmonyScore: 0,
      overallHarmony: "balanced",
      summaryText: "",
      promptDigest: ""
    };
  }
  const cardElements = safeCards.map((card, index) => {
    const element = resolveCardElement(card);
    if (element && element in counts) {
      counts[element] += 1;
    }
    const fallbackPos = isEn ? `Position ${index + 1}` : `V\u1ECB tr\xED ${index + 1}`;
    const rawPos = Array.isArray(positions) ? positions[index] : null;
    const position = typeof rawPos === "string" && rawPos.trim() ? rawPos.trim() : fallbackPos;
    const meta = element ? ELEMENT_METADATA[element] : null;
    return {
      index,
      card,
      position,
      element,
      elementLabel: meta ? isEn ? meta.en : meta.shortVi : isEn ? "Unknown" : "Ch\u01B0a r\xF5",
      icon: meta ? meta.icon : "\u2728"
    };
  });
  const totalResolved = Object.values(counts).reduce((sum, n) => sum + n, 0);
  if (totalResolved > 0) {
    for (const key of ["Fire", "Water", "Air", "Earth"]) {
      percentages[key] = Math.round(counts[key] / totalResolved * 100);
    }
  }
  const maxElemCount = Math.max(...Object.values(counts));
  const dominantElement = maxElemCount > 0 ? ["Fire", "Water", "Air", "Earth"].find((k) => counts[k] === maxElemCount) || null : null;
  const missingElements = ["Fire", "Water", "Air", "Earth"].filter((k) => counts[k] === 0);
  const missingInsights = buildMissingElementInsights(missingElements, safeCards.length, perspective, language);
  const pairs = [];
  let harmonyScore = 0;
  for (let i = 0; i < cardElements.length - 1; i += 1) {
    const left = cardElements[i];
    const right = cardElements[i + 1];
    if (!left.element || !right.element) continue;
    const relation = classifyElementalDignity(left.element, right.element, language);
    if (!relation) continue;
    harmonyScore += relation.score;
    pairs.push({
      fromIndex: i,
      toIndex: i + 1,
      leftCard: left.card,
      rightCard: right.card,
      leftPosition: left.position,
      rightPosition: right.position,
      leftElement: left.element,
      rightElement: right.element,
      leftIcon: left.icon,
      rightIcon: right.icon,
      ...relation
    });
  }
  const triads = [];
  for (let i = 1; i < cardElements.length - 1; i += 1) {
    const left = cardElements[i - 1];
    const center = cardElements[i];
    const right = cardElements[i + 1];
    if (!left.element || !center.element || !right.element) continue;
    const relLeft = classifyElementalDignity(left.element, center.element, language);
    const relRight = classifyElementalDignity(center.element, right.element, language);
    const flankRel = classifyElementalDignity(left.element, right.element, language);
    const leftSupport = relLeft.type === "identical" || relLeft.type === "friendly";
    const rightSupport = relRight.type === "identical" || relRight.type === "friendly";
    const leftContrary = relLeft.type === "contrary";
    const rightContrary = relRight.type === "contrary";
    let status = "mixed-dignified";
    let label = "";
    let description = "";
    if (leftSupport && rightSupport) {
      status = "strongly-dignified";
      label = isEn ? "Well-Dignified Triad (Strongly Supported)" : "Tam h\u1EE3p n\xE2ng \u0111\u1EE1 m\u1EA1nh (Well-Dignified)";
      description = isEn ? `${center.card.name} (${center.position}) is flanked by supportive ${left.element} & ${right.element}, allowing its core potential to express fully and constructively.` : `L\xE1 trung t\xE2m ${center.card.name} (${center.position}) \u0111\u01B0\u1EE3c c\u1EA3 ${left.card.name} (${left.elementLabel}) l\u1EABn ${right.card.name} (${right.elementLabel}) ti\u1EBFp s\u1EE9c, gi\xFAp n\u0103ng l\u01B0\u1EE3ng c\u1ED1t l\xF5i ph\xE1t huy tr\u1ECDn v\u1EB9n v\xE0 thu\u1EADn l\u1EE3i.`;
    } else if (leftContrary && rightContrary) {
      status = "ill-dignified";
      label = isEn ? "Ill-Dignified Triad (Double Constraint)" : "Tam cung ki\u1EC1m t\u1ECFa k\xE9p (Ill-Dignified)";
      description = isEn ? `${center.card.name} (${center.position}) is boxed in by contrary ${left.element} & ${right.element}, meaning its energy feels blocked or internalized unless consciously mediated.` : `L\xE1 trung t\xE2m ${center.card.name} (${center.position}) b\u1ECB hai nguy\xEAn t\u1ED1 \u0111\u1ED1i ngh\u1ECBch (${left.elementLabel} & ${right.elementLabel}) k\u1EB9p hai b\xEAn, khi\u1EBFn n\u0103ng l\u01B0\u1EE3ng d\u1EC5 b\u1ECB n\xE9n l\u1EA1i ho\u1EB7c c\u1EA3n tr\u1EDF n\u1EBFu kh\xF4ng th\xE1o g\u1EE1 ch\u1EE7 \u0111\u1ED9ng.`;
    } else if (flankRel?.type === "contrary") {
      status = "flanks-neutralized";
      label = isEn ? "Flanking Forces Neutralized" : "Hai c\xE1nh \u0111\u1ED1i kh\xE1ng t\u1EF1 c\xE2n b\u1EB1ng";
      description = isEn ? `Flanking cards ${left.card.name} (${left.element}) and ${right.card.name} (${right.element}) are contrary to each other and cancel out, leaving ${center.card.name} (${center.position}) as the decisive pivot.` : `Hai l\xE1 k\u1EC1 b\xEAn (${left.card.name} - ${left.elementLabel} & ${right.card.name} - ${right.elementLabel}) xung kh\u1EAFc t\u1EF1 tri\u1EC7t ti\xEAu l\u1EF1c k\xE9o c\u1EE7a nhau, \u0111\u1EB7t to\xE0n b\u1ED9 quy\u1EC1n quy\u1EBFt \u0111\u1ECBnh v\xE0o l\xE1 tr\u1EE5c gi\u1EEFa ${center.card.name} (${center.position}).`;
    } else {
      status = "mixed-dignified";
      label = isEn ? "Moderately Dignified Triad" : "Tam cung \u0111an xen tr\u1EE3 l\u1EF1c & th\u1EED th\xE1ch";
      description = isEn ? `${center.card.name} (${center.position}) receives mixed elemental input from ${left.element} and ${right.element}, blending partial momentum with practical adjustment.` : `L\xE1 trung t\xE2m ${center.card.name} (${center.position}) v\u1EEBa nh\u1EADn tr\u1EE3 l\u1EF1c v\u1EEBa g\u1EB7p l\u1EF1c \u0111i\u1EC1u ch\u1EC9nh t\u1EEB ${left.elementLabel} v\xE0 ${right.elementLabel}, c\u1EA7n kh\xE9o l\xE9o dung h\xF2a nh\u1ECBp \u0111\u1ED9.`;
    }
    triads.push({
      indices: [i - 1, i, i + 1],
      centerIndex: i,
      centerCard: center.card,
      centerPosition: center.position,
      centerElement: center.element,
      flankElements: [left.element, right.element],
      status,
      label,
      description
    });
  }
  const overallHarmony = harmonyScore >= 1 ? "harmonious" : harmonyScore <= -1 ? "tense" : "balanced";
  const summaryParts = [];
  if (dominantElement) {
    const domMeta = ELEMENT_METADATA[dominantElement];
    summaryParts.push(
      isEn ? `Dominant element: ${domMeta.icon} ${domMeta.en} (${percentages[dominantElement]}% \u2014 ${domMeta.domainEn}).` : `Nguy\xEAn t\u1ED1 ch\u1EE7 \u0111\u1EA1o: ${domMeta.icon} ${domMeta.shortVi} (${percentages[dominantElement]}% \u2014 ${domMeta.domainVi}).`
    );
  }
  if (pairs.length > 0) {
    const friendlyCount = pairs.filter((p) => p.type === "friendly" || p.type === "identical").length;
    const contraryCount = pairs.filter((p) => p.type === "contrary").length;
    if (contraryCount > 0 && friendlyCount > 0) {
      summaryParts.push(
        isEn ? `Flow blends ${friendlyCount} reinforcing link(s) with ${contraryCount} contrary friction point(s).` : `D\xF2ng ch\u1EA3y k\u1EBFt h\u1EE3p ${friendlyCount} c\u1EB7p t\u01B0\u01A1ng tr\u1EE3/c\u1ED9ng h\u01B0\u1EDFng v\xE0 ${contraryCount} \u0111i\u1EC3m xung kh\u1EAFc c\u1EA7n h\xF3a gi\u1EA3i.`
      );
    } else if (contraryCount > 0) {
      summaryParts.push(
        isEn ? `${contraryCount} contrary elemental clash(es) signal internal friction that requires conscious mediation.` : `Xu\u1EA5t hi\u1EC7n ${contraryCount} c\u1EB7p nguy\xEAn t\u1ED1 xung kh\u1EAFc b\xE1o hi\u1EC7u s\u1EF1 gi\u1EB1ng co n\u1ED9i t\u1EA1i c\u1EA7n ch\u1EE7 \u0111\u1ED9ng \u0111i\u1EC1u ti\u1EBFt.`
      );
    } else if (friendlyCount > 0) {
      summaryParts.push(
        isEn ? `Adjacent cards flow harmoniously (${friendlyCount} supportive elemental link(s)).` : `C\xE1c l\xE1 b\xE0i li\u1EC1n k\u1EC1 n\xE2ng \u0111\u1EE1 nhau thu\u1EADn chi\u1EC1u (${friendlyCount} c\u1EB7p t\u01B0\u01A1ng tr\u1EE3/c\u1ED9ng h\u01B0\u1EDFng).`
      );
    }
  }
  if (missingInsights.length > 0 && safeCards.length >= 3) {
    summaryParts.push(missingInsights[0].message);
  }
  const summaryText = summaryParts.join(" ");
  const digestLines = [
    isEn ? `- Elemental Balance: Fire ${counts.Fire}, Water ${counts.Water}, Air ${counts.Air}, Earth ${counts.Earth}${missingElements.length > 0 && safeCards.length >= 3 ? ` (Missing: ${missingElements.join(", ")})` : ""}` : `- C\xE2n b\u1EB1ng Nguy\xEAn t\u1ED1: L\u1EEDa ${counts.Fire}, N\u01B0\u1EDBc ${counts.Water}, Kh\xED ${counts.Air}, \u0110\u1EA5t ${counts.Earth}${missingElements.length > 0 && safeCards.length >= 3 ? ` (V\u1EAFng: ${missingElements.map((e) => ELEMENT_METADATA[e].shortVi).join(", ")})` : ""}`
  ];
  pairs.forEach((p) => {
    digestLines.push(
      `- [${p.leftPosition}: ${p.leftCard.name} (${p.leftElement})] \u2194 [${p.rightPosition}: ${p.rightCard.name} (${p.rightElement})]: ${p.badge} \u2014 ${p.description}`
    );
  });
  triads.forEach((tr) => {
    digestLines.push(`- Triad (${tr.centerPosition}): ${tr.label} \u2014 ${tr.description}`);
  });
  if (missingInsights.length > 0 && safeCards.length >= 3) {
    digestLines.push(`- ${missingInsights[0].message}`);
  }
  return {
    cardElements,
    pairs,
    triads,
    counts,
    percentages,
    dominantElement,
    missingElements,
    missingInsights,
    harmonyScore,
    overallHarmony,
    summaryText,
    promptDigest: digestLines.join("\n")
  };
}
var PIP_RANK_TO_NUMBER = {
  ace: 1,
  "1": 1,
  one: 1,
  two: 2,
  "2": 2,
  three: 3,
  "3": 3,
  four: 4,
  "4": 4,
  five: 5,
  "5": 5,
  six: 6,
  "6": 6,
  seven: 7,
  "7": 7,
  eight: 8,
  "8": 8,
  nine: 9,
  "9": 9,
  ten: 10,
  "10": 10
};
var PIP_ARCHETYPE_MEANINGS = {
  1: {
    rankLabel: "Ace (1)",
    vi: "M\u1EA7m m\u1ED1ng kh\u1EDFi \u0111\u1EA7u m\u1EDBi, c\u01A1 h\u1ED9i nguy\xEAn s\u01A1 & ti\u1EC1m n\u0103ng thu\u1EA7n khi\u1EBFt",
    en: "Seeds, raw new beginnings, and pure untapped potential"
  },
  2: {
    rankLabel: "2 (Two)",
    vi: "T\xEDnh nh\u1ECB nguy\xEAn, \u0111\u1EE9ng tr\u01B0\u1EDBc l\u1EF1a ch\u1ECDn c\xE2n b\u1EB1ng ho\u1EB7c s\u1EF1 k\u1EBFt n\u1ED1i \u0111\xF4i",
    en: "Duality, weighing a pivotal choice, and partnership balance"
  },
  3: {
    rankLabel: "3 (Three)",
    vi: "T\u0103ng tr\u01B0\u1EDFng b\u01B0\u1EDBc \u0111\u1EA7u, s\u1EF1 ph\u1ED1i h\u1EE3p nh\xF3m & bi\u1EC3u \u0111\u1EA1t s\xE1ng t\u1EA1o",
    en: "Initial growth, collaboration, and creative expression"
  },
  4: {
    rankLabel: "4 (Four)",
    vi: "X\xE2y n\u1EC1n t\u1EA3ng v\u1EEFng ch\u1EAFc, khu\xF4n kh\u1ED5 b\u1EA3o to\xE0n ho\u1EB7c nguy c\u01A1 tr\xEC tr\u1EC7",
    en: "Structure, consolidation, stability, or risk of stagnation"
  },
  5: {
    rankLabel: "5 (Five)",
    vi: "Bi\u1EBFn \u0111\u1ED9ng, va ch\u1EA1m th\u1EED th\xE1ch & l\u1EDDi nh\u1EAFc linh ho\u1EA1t thay \u0111\u1ED5i",
    en: "Disruption, friction/conflict, and necessary adaptation"
  },
  6: {
    rankLabel: "6 (Six)",
    vi: "H\xE0i h\xF2a tr\u1EDF l\u1EA1i, s\u1EF1 h\u1ED3i ph\u1EE5c, ch\u1EEFa l\xE0nh & trao nh\u1EADn c\xE2n x\u1EE9ng",
    en: "Harmony restored, recovery, healing, and reciprocity"
  },
  7: {
    rankLabel: "7 (Seven)",
    vi: "\u0110\xE1nh gi\xE1 l\u1EA1i chi\u1EBFn l\u01B0\u1EE3c, th\u1EED th\xE1ch \u0111\u1EE9c tin & chi\u1EC1u s\xE2u n\u1ED9i t\xE2m",
    en: "Strategic assessment, testing faith, and inner discernment"
  },
  8: {
    rankLabel: "8 (Eight)",
    vi: "Chuy\u1EC3n \u0111\u1ED9ng t\u0103ng t\u1ED1c, r\xE8n gi\u0169a l\xE0m ch\u1EE7 k\u1EF9 n\u0103ng & k\u1EF7 lu\u1EADt",
    en: "Rapid movement, dedicated mastery, and focused execution"
  },
  9: {
    rankLabel: "9 (Nine)",
    vi: "\u0110\u1ED9 ch\xEDn mu\u1ED3i, t\u1EF1 l\u1EF1c vi\xEAn m\xE3n ho\u1EB7c ng\u01B0\u1EE1ng th\u1EED th\xE1ch cu\u1ED1i c\xF9ng",
    en: "Culmination, personal fruition, and resilience near the finish line"
  },
  10: {
    rankLabel: "10 (Ten)",
    vi: "Ho\xE0n t\u1EA5t m\u1ED9t chu k\u1EF3 l\u1EDBn, di s\u1EA3n tr\u1ECDn v\u1EB9n ho\u1EB7c g\xE1nh n\u1EB7ng qu\xE1 t\u1EA3i",
    en: "Cycle completion, full realization, or carrying excess overload"
  }
};
var COURT_RANK_THEMES = {
  Page: {
    vi: "Th\xF4ng \u0111i\u1EC7p m\u1EDBi, tinh th\u1EA7n h\u1ECDc h\u1ECFi v\xE0 s\u1EF1 t\xF2 m\xF2 kh\u1EDFi ph\xE1t",
    en: "Fresh messages, curiosity, and a student mindset"
  },
  Knight: {
    vi: "Chuy\u1EC3n \u0111\u1ED9ng m\u1EA1nh, h\xE0nh \u0111\u1ED9ng theo \u0111u\u1ED5i m\u1EE5c ti\xEAu v\xE0 thay \u0111\u1ED5i nhanh",
    en: "Active pursuit, swift movement, and catalytic change"
  },
  Queen: {
    vi: "L\xE0m ch\u1EE7 n\u1ED9i t\xE2m, s\u1EF1 th\u1EA5u c\u1EA3m s\xE2u s\u1EAFc v\xE0 s\u1EE9c \u1EA3nh h\u01B0\u1EDFng tinh t\u1EBF",
    en: "Inner mastery, emotional depth, and receptive influence"
  },
  King: {
    vi: "Quy\u1EC1n quy\u1EBFt \u0111\u1ECBnh, n\u0103ng l\u1EF1c d\u1EABn d\u1EAFt v\xE0 tr\xE1ch nhi\u1EC7m \u0111i\u1EC1u ph\u1ED1i",
    en: "Mature authority, strategic leadership, and decisive structure"
  }
};
function detectCourtRank(card) {
  if (!card || typeof card !== "object") return null;
  const rawRank = typeof card.rank === "string" ? card.rank.trim().toLowerCase() : "";
  if (rawRank === "page") return "Page";
  if (rawRank === "knight") return "Knight";
  if (rawRank === "queen") return "Queen";
  if (rawRank === "king") return "King";
  const idStr = typeof card.id === "string" ? card.id.trim().toLowerCase() : "";
  const idMatch = idStr.match(/-(page|knight|queen|king)$/);
  if (idMatch) return capitalize(idMatch[1]);
  const nameStr = typeof card.name === "string" ? card.name.trim() : "";
  const nameMatch = nameStr.match(/^(Page|Knight|Queen|King)\s+of\b/i);
  if (nameMatch) return capitalize(nameMatch[1].toLowerCase());
  return null;
}
function detectIsMajorCard(card) {
  if (!card || typeof card !== "object") return false;
  if (card.arcana === "Major" || typeof card.arcana === "string" && card.arcana.toLowerCase() === "major") {
    return true;
  }
  if (typeof card.id === "string" && card.id.trim().toLowerCase().startsWith("major-")) {
    return true;
  }
  if (!card.suit && typeof card.name === "string") {
    return MAJOR_NAME_TO_NUMBER.some(([pattern]) => pattern.test(card.name));
  }
  return false;
}
function resolvePipNumber(card) {
  if (!card || typeof card !== "object") return null;
  if (detectIsMajorCard(card) || detectCourtRank(card)) return null;
  if (typeof card.rank === "string") {
    const mapped = PIP_RANK_TO_NUMBER[card.rank.trim().toLowerCase()];
    if (mapped) return mapped;
  } else if (Number.isInteger(card.rank) && card.rank >= 1 && card.rank <= 10) {
    return card.rank;
  }
  if (Number.isInteger(card.number) && card.number >= 1 && card.number <= 10) {
    return card.number;
  }
  const idStr = typeof card.id === "string" ? card.id.trim().toLowerCase() : "";
  const idParts = idStr.split("-");
  if (idParts.length === 2 && PIP_RANK_TO_NUMBER[idParts[1]]) {
    return PIP_RANK_TO_NUMBER[idParts[1]];
  }
  const nameStr = typeof card.name === "string" ? card.name.trim() : "";
  const nameMatch = nameStr.match(/^(Ace|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|\d{1,2})\s+of\b/i);
  if (nameMatch) {
    return PIP_RANK_TO_NUMBER[nameMatch[1].toLowerCase()] || null;
  }
  return null;
}
function computeArchetypeClusters(cards, language = "vi") {
  const safeCards = Array.isArray(cards) ? cards.filter(Boolean) : [];
  const isEn = language === "en";
  const total = safeCards.length;
  if (total === 0) {
    return {
      repeatedRanks: [],
      progression: { direction: "none", sequence: [], description: "" },
      courtCards: { count: 0, ratio: 0, isCluster: false, byRank: {}, cards: [], interpretation: "" },
      majorArcana: { count: 0, total: 0, ratio: 0, isMajorHeavy: false, isKarmicTurningPoint: false, interpretation: "" },
      highlights: [],
      promptDigest: ""
    };
  }
  const pipBuckets = /* @__PURE__ */ new Map();
  const pipSequence = [];
  safeCards.forEach((card, index) => {
    const pip = resolvePipNumber(card);
    if (pip !== null) {
      pipSequence.push({ index, number: pip, card });
      if (!pipBuckets.has(pip)) pipBuckets.set(pip, []);
      pipBuckets.get(pip).push(card);
    }
  });
  const repeatedRanks = [];
  for (const [pipNum, groupCards] of pipBuckets.entries()) {
    if (groupCards.length >= 2) {
      const meta = PIP_ARCHETYPE_MEANINGS[pipNum];
      repeatedRanks.push({
        number: pipNum,
        rankLabel: meta.rankLabel,
        count: groupCards.length,
        cards: groupCards,
        meaning: isEn ? meta.en : meta.vi,
        summary: isEn ? `${groupCards.length}x Rank ${meta.rankLabel} (${groupCards.map((c) => c.name).join(", ")}): ${meta.en}.` : `L\u1EB7p ${groupCards.length} l\xE1 s\u1ED1 ${meta.rankLabel} (${groupCards.map((c) => c.name).join(", ")}): ${meta.vi}.`
      });
    }
  }
  repeatedRanks.sort((a, b) => b.count - a.count || a.number - b.number);
  let seqItems = pipSequence;
  if (seqItems.length < 3) {
    seqItems = safeCards.map((card, index) => {
      const pip = resolvePipNumber(card);
      if (pip !== null) return { index, number: pip, card };
      if (detectIsMajorCard(card) && Number.isInteger(card.number)) {
        return { index, number: card.number, card };
      }
      return null;
    }).filter(Boolean);
  }
  let progression = { direction: "none", sequence: seqItems.map((s) => s.number), description: "" };
  if (seqItems.length >= 3) {
    const nums = seqItems.map((s) => s.number);
    let nonDecreasing = true;
    let nonIncreasing = true;
    let strictUpSteps = 0;
    let strictDownSteps = 0;
    for (let i = 0; i < nums.length - 1; i += 1) {
      if (nums[i + 1] > nums[i]) {
        nonIncreasing = false;
        strictUpSteps += 1;
      } else if (nums[i + 1] < nums[i]) {
        nonDecreasing = false;
        strictDownSteps += 1;
      }
    }
    if (nonDecreasing && strictUpSteps >= 2) {
      progression = {
        direction: "ascending",
        sequence: nums,
        description: isEn ? `Ascending number progression (${nums.join(" \u2192 ")}): evolving momentum\u2014energy is building step-by-step toward expansion.` : `Chu\u1ED7i s\u1ED1 t\u0103ng ti\u1EBFn (${nums.join(" \u2192 ")}): \u0111\xE0 n\u0103ng l\u01B0\u1EE3ng \u0111ang ph\xE1t tri\u1EC3n m\u1EDF r\u1ED9ng t\u1EEBng b\u01B0\u1EDBc t\u1EEB kh\u1EDFi \u0111i\u1EC3m l\xEAn cao tr\xE0o.`
      };
    } else if (nonIncreasing && strictDownSteps >= 2) {
      progression = {
        direction: "descending",
        sequence: nums,
        description: isEn ? `Descending number progression (${nums.join(" \u2192 ")}): winding down complexity to release pressure and return to core basics.` : `Chu\u1ED7i s\u1ED1 gi\u1EA3m d\u1EA7n (${nums.join(" \u2192 ")}): xu h\u01B0\u1EDBng thu g\u1ECDn \xE1p l\u1EF1c, kh\xE9p l\u1EA1i s\u1EF1 ph\u1EE9c t\u1EA1p \u0111\u1EC3 quay v\u1EC1 gi\xE1 tr\u1ECB c\u1ED1t l\xF5i ban \u0111\u1EA7u.`
      };
    }
  }
  const foundCourts = [];
  const courtByRank = { Page: 0, Knight: 0, Queen: 0, King: 0 };
  safeCards.forEach((card) => {
    const cRank = detectCourtRank(card);
    if (cRank) {
      foundCourts.push({ card, courtRank: cRank });
      courtByRank[cRank] = (courtByRank[cRank] || 0) + 1;
    }
  });
  const isCourtCluster = foundCourts.length >= 2;
  let courtInterpretation = "";
  if (isCourtCluster) {
    const dominantCourtRank = Object.entries(courtByRank).filter(([, cnt]) => cnt > 0).sort((a, b) => b[1] - a[1])[0]?.[0];
    const rankHint = dominantCourtRank ? isEn ? COURT_RANK_THEMES[dominantCourtRank].en : COURT_RANK_THEMES[dominantCourtRank].vi : "";
    courtInterpretation = isEn ? `High Court Card density (${foundCourts.length} cards: ${foundCourts.map((f) => f.card.name).join(", ")}): external people/stakeholders or distinct inner persona facets are actively shaping this situation. ${rankHint}.` : `M\u1EADt \u0111\u1ED9 l\xE1 Ho\xE0ng gia cao (${foundCourts.length} l\xE1: ${foundCourts.map((f) => f.card.name).join(", ")}): c\xF3 s\u1EF1 can d\u1EF1 r\xF5 n\xE9t c\u1EE7a nh\u1EEFng nh\xE2n v\u1EADt xung quanh ho\u1EB7c c\xE1c m\u1EB7t t\xEDnh c\xE1ch n\u1ED9i t\xE2m \u0111ang tr\u1EF1c ti\u1EBFp chi ph\u1ED1i c\u1EE5c di\u1EC7n (${rankHint.toLowerCase()}).`;
  }
  const majorCards = safeCards.filter(detectIsMajorCard);
  const majorCount = majorCards.length;
  const majorRatio = majorCount / total;
  const isKarmicTurningPoint = total >= 3 && majorRatio >= 0.5;
  let majorInterpretation = "";
  if (isKarmicTurningPoint) {
    majorInterpretation = isEn ? `High Major Arcana ratio (${majorCount}/${total} \u2014 ${Math.round(majorRatio * 100)}%): marks a structural or karmic life-chapter turning point rather than a minor day-to-day fluctuation.` : `T\u1EF7 l\u1EC7 \u1EA8n Ch\xEDnh \xE1p \u0111\u1EA3o (${majorCount}/${total} l\xE1 \u2014 ${Math.round(majorRatio * 100)}%): b\xE1o hi\u1EC7u m\u1ED9t b\u01B0\u1EDBc ngo\u1EB7t mang t\xEDnh c\u1EA5u tr\xFAc l\u1EDBn ho\u1EB7c b\xE0i h\u1ECDc chuy\u1EC3n giao ch\u01B0\u01A1ng \u0111\u1EDDi quan tr\u1ECDng, kh\xF4ng ch\u1EC9 l\xE0 bi\u1EBFn \u0111\u1ED9ng v\u1EE5n v\u1EB7t th\u01B0\u1EDDng ng\xE0y.`;
  } else if (total >= 3 && majorCount === 0) {
    majorInterpretation = isEn ? `100% Minor Arcana (${total} cards): outcomes rest largely in your practical day-to-day choices and immediate habits.` : `100% \u1EA8n Ph\u1EE5 (${total} l\xE1): c\u1EE5c di\u1EC7n n\u1EB1m tr\u1ECDn trong t\u1EA7m ki\u1EC3m so\xE1t v\xE0 th\xF3i quen \u1EE9ng x\u1EED th\u1EF1c t\u1EBF h\xE0ng ng\xE0y c\u1EE7a b\u1EA1n.`;
  }
  const highlights = [];
  if (majorInterpretation) highlights.push(majorInterpretation);
  repeatedRanks.forEach((r) => highlights.push(r.summary));
  if (progression.direction !== "none") highlights.push(progression.description);
  if (courtInterpretation) highlights.push(courtInterpretation);
  return {
    repeatedRanks,
    progression,
    courtCards: {
      count: foundCourts.length,
      ratio: foundCourts.length / total,
      isCluster: isCourtCluster,
      byRank: courtByRank,
      cards: foundCourts.map((f) => f.card),
      interpretation: courtInterpretation
    },
    majorArcana: {
      count: majorCount,
      total,
      ratio: majorRatio,
      isMajorHeavy: isKarmicTurningPoint,
      isKarmicTurningPoint,
      interpretation: majorInterpretation
    },
    highlights,
    promptDigest: highlights.map((h) => `- ${h}`).join("\n")
  };
}
function composeSpreadSummary(drawnCards, spreadPresetId, perspective = "general", language = "vi", question = "", seed, customPositions = null) {
  if (!Array.isArray(drawnCards) || drawnCards.length === 0) return null;
  const normalizedSpreadId = normalizeSpreadId(spreadPresetId);
  const activePerspective = PERSPECTIVES.some((p) => p.key === perspective) ? perspective : "general";
  const positions = getPositionRoles(normalizedSpreadId, activePerspective, language);
  const metrics = computePatternMetrics(drawnCards);
  const tension = pickMainTension(drawnCards, metrics, activePerspective, language);
  const summarySeed = Number.isFinite(seed) ? seed : deriveSummarySeed(drawnCards, normalizedSpreadId, activePerspective, language, question, customPositions);
  const rng = createSeededRandom(summarySeed + 2);
  const introBankPerspective = INTRO_BANK[activePerspective] || INTRO_BANK.general;
  const introText = pickTemplate(introBankPerspective[language] || introBankPerspective.vi, rng);
  const adviceBankPerspective = ADVICE_BANK[activePerspective] || ADVICE_BANK.general;
  const adviceText = pickTemplate(adviceBankPerspective[language] || adviceBankPerspective.vi, rng);
  const interpretedCards = drawnCards.map((card, index) => {
    const isEn = language === "en";
    const fallbackList = [];
    for (let i = 0; i < 20; i++) {
      fallbackList.push(isEn ? `Position ${i + 1}` : `V\u1ECB tr\xED ${i + 1}`);
    }
    const customLabel = Array.isArray(customPositions) && typeof customPositions[index] === "string" ? customPositions[index].trim() : "";
    const position = customLabel || (Array.isArray(positions) ? positions[index] : positions) || fallbackList[index];
    const orientation = card?.orientation || "upright";
    const humanMeaning = getMeaningField(card, activePerspective, orientation);
    const impact = getImpactSentence(activePerspective, orientation, language);
    return {
      card,
      position,
      humanMeaning,
      impact
    };
  });
  const resolvedPosLabels = interpretedCards.map((item) => item.position);
  const dignities = computeElementalDignities(drawnCards, resolvedPosLabels, {
    language,
    perspective: activePerspective
  });
  const clusters = computeArchetypeClusters(drawnCards, language);
  return {
    context: activePerspective,
    intro: `${introText} ${tension}`,
    positions: interpretedCards,
    coreMessage: language === "en" ? `The overall story of these cards is: ${tension}` : `C\xE2u chuy\u1EC7n chung c\u1EE7a c\xE1c l\xE1 b\xE0i n\xE0y l\xE0: ${tension}`,
    advice: adviceText,
    dignities,
    clusters
  };
}
function analyzeSpreadPatterns(cards, language = "vi") {
  const safeCards = Array.isArray(cards) ? cards : [];
  const metrics = computePatternMetrics(safeCards);
  const tone = [];
  if (metrics.dominantSuit && metrics.dominantSuitRatio >= 0.4) {
    if (language === "en") {
      if (metrics.dominantSuit === "Cups") tone.push("Emotional (Cups)");
      else if (metrics.dominantSuit === "Wands") tone.push("Action-oriented (Wands)");
      else if (metrics.dominantSuit === "Swords") tone.push("Intellectual/Challenging (Swords)");
      else if (metrics.dominantSuit === "Pentacles") tone.push("Practical/Material (Pentacles)");
    } else {
      if (metrics.dominantSuit === "Cups") tone.push("C\u1EA3m x\xFAc (Emotional)");
      else if (metrics.dominantSuit === "Wands") tone.push("\u0110\u1ED9ng l\u1EF1c/H\xE0nh \u0111\u1ED9ng (Action-oriented)");
      else if (metrics.dominantSuit === "Swords") tone.push("\xC1p l\u1EF1c tr\xED \xF3c/Th\xE1ch th\u1EE9c (Intellectual/Challenging)");
      else if (metrics.dominantSuit === "Pentacles") tone.push("Th\u1EF1c t\u1EBF/V\u1EADt ch\u1EA5t (Practical/Material)");
    }
  }
  return {
    tone,
    majorCount: safeCards.filter((c) => c?.arcana === "Major").length,
    reversedCount: safeCards.filter((c) => c?.orientation === "reversed").length
  };
}

// ../IChingNow/tarotnow/src/utils/buildTarotPromptText.mjs
function buildTarotPromptText({
  language,
  promptTemplate,
  question,
  drawnCards,
  spreadName,
  spreadPositions,
  interpretationContext,
  interpretationSummary,
  getCardMeaning: getCardMeaning2,
  t
}) {
  const isEn = language === "en";
  const translate = typeof t === "function" ? t : (_key, fallback) => fallback;
  const safeCards = Array.isArray(drawnCards) ? drawnCards : [];
  const cardsSection = safeCards.map((card, index) => {
    const orientationText = card.orientation === "reversed" ? translate("modal.orientation_reversed", "L\xE1 ng\u01B0\u1EE3c (Reversed)") : translate("modal.orientation_upright", "L\xE1 xu\xF4i (Upright)");
    const keywords = (card.orientation === "reversed" ? card.reversedKeywords : card.uprightKeywords) || [];
    const position = spreadPositions?.[index];
    const localMeaning = getCardMeaning2 ? getCardMeaning2(card, interpretationContext, card.orientation) : "";
    const elem = resolveCardElement(card);
    const elemLabel = elem && ELEMENT_METADATA[elem] ? isEn ? ELEMENT_METADATA[elem].en : ELEMENT_METADATA[elem].vi : "";
    return `${index + 1}. ${isEn ? "Card" : "L\xE1 b\xE0i"}: ${card.name}
   - ${isEn ? "Orientation" : "Tr\u1EA1ng th\xE1i"}: ${orientationText}
   - ${isEn ? "Category" : "Nh\xF3m"}: ${card.arcana}${card.suit ? ` (${card.suit})` : ""}
${elemLabel ? `   - ${isEn ? "Element" : "Nguy\xEAn t\u1ED1"}: ${elemLabel}
` : ""}   - ${isEn ? "Keywords" : "T\u1EEB kh\xF3a ch\xEDnh"}: ${keywords.join(", ")}
${position ? `   - ${isEn ? "Position in spread" : "V\u1ECB tr\xED trong tr\u1EA3i b\xE0i"}: ${position}
` : ""}${localMeaning ? `   - ${isEn ? "Preliminary meaning" : "Gi\u1EA3i ngh\u0129a c\u01A1 b\u1EA3n s\u01A1 b\u1ED9"}: ${localMeaning}
` : ""}`;
  }).join("\n").trimEnd();
  let structuralSection = "";
  if (safeCards.length >= 2) {
    const perspectiveKey = promptTemplate === "love" ? "love" : promptTemplate === "career" ? "career" : "general";
    const dignities = computeElementalDignities(safeCards, spreadPositions, {
      language,
      perspective: perspectiveKey
    });
    const clusters = computeArchetypeClusters(safeCards, language);
    const combinedLines = [dignities.promptDigest, clusters.promptDigest].filter(Boolean).join("\n");
    if (combinedLines) {
      structuralSection = `${isEn ? "Elemental Dignities & Structural Synergy (weave these card-to-card interactions into your reading):" : "T\u01B0\u01A1ng t\xE1c Nguy\xEAn t\u1ED1 & C\u1EA5u tr\xFAc Tr\u1EA3i b\xE0i (h\xE3y k\u1EBFt h\u1EE3p c\xE1c t\u01B0\u01A1ng t\xE1c gi\u1EEFa c\xE1c l\xE1 b\xE0i n\xE0y v\xE0o l\u1EDDi lu\u1EADn gi\u1EA3i):"}
${combinedLines}`;
    }
  }
  let instruction;
  if (isEn) {
    switch (promptTemplate) {
      case "love":
        instruction = "Please interpret this spread focusing on Love & Relationships. Analyze the emotions, thoughts, current blockages, and offer concrete action advice to improve this connection.";
        break;
      case "career":
        instruction = "Please interpret this spread focusing on Career, Business & Finance. Analyze potential opportunities, challenges to overcome, the best path forward, and practical steps for the present.";
        break;
      case "standard":
      default:
        instruction = "Please interpret this spread in a comprehensive and deep manner. Analyze the meaning of each card, the energetic connection between them, and compile it into a cohesive guidance message for my question.";
        break;
    }
  } else {
    switch (promptTemplate) {
      case "love":
        instruction = "H\xE3y lu\u1EADn gi\u1EA3i tr\u1EA3i b\xE0i n\xE0y theo kh\xEDa c\u1EA1nh T\xECnh c\u1EA3m & C\xE1c m\u1ED1i quan h\u1EC7. Ph\xE2n t\xEDch chi ti\u1EBFt c\u1EA3m x\xFAc, suy ngh\u0129 c\u1EE7a c\xE1c b\xEAn, r\xE0o c\u1EA3n hi\u1EC7n t\u1EA1i v\xE0 l\u1EDDi khuy\xEAn h\xE0nh \u0111\u1ED9ng c\u1EE5 th\u1EC3 \u0111\u1EC3 c\u1EA3i thi\u1EC7n m\u1ED1i quan h\u1EC7 n\xE0y.";
        break;
      case "career":
        instruction = "H\xE3y lu\u1EADn gi\u1EA3i tr\u1EA3i b\xE0i n\xE0y theo kh\xEDa c\u1EA1nh C\xF4ng vi\u1EC7c, S\u1EF1 nghi\u1EC7p & T\xE0i ch\xEDnh. Ph\xE2n t\xEDch r\xF5 c\xE1c c\u01A1 h\u1ED9i ti\u1EC1m n\u0103ng, th\xE1ch th\u1EE9c c\u1EA7n v\u01B0\u1EE3t qua, h\u01B0\u1EDBng \u0111i t\u1ED1t nh\u1EA5t v\xE0 c\xE1ch \u1EE9ng ph\xF3 th\u1EF1c t\u1EBF \u1EDF th\u1EDDi \u0111i\u1EC3m hi\u1EC7n t\u1EA1i.";
        break;
      case "standard":
      default:
        instruction = "H\xE3y lu\u1EADn gi\u1EA3i tr\u1EA3i b\xE0i n\xE0y m\u1ED9t c\xE1ch to\xE0n di\u1EC7n v\xE0 s\xE2u s\u1EAFc. Ph\xE2n t\xEDch \xFD ngh\u0129a t\u1EEBng l\xE1, m\u1ED1i li\xEAn k\u1EBFt n\u0103ng l\u01B0\u1EE3ng gi\u1EEFa ch\xFAng v\xE0 t\u1ED5ng h\u1EE3p th\xE0nh th\xF4ng \u0111i\u1EC7p khuy\xEAn b\u1EA3o c\u1EE5 th\u1EC3 cho c\xE2u h\u1ECFi c\u1EE7a t\xF4i.";
        break;
    }
  }
  let roleText = isEn ? "Act as an expert Tarot Reader and intuitive mentor. Provide a deep, insightful, and compassionate interpretation." : "H\xE3y \u0111\xF3ng vai m\u1ED9t Reader Tarot chuy\xEAn nghi\u1EC7p v\xE0 gi\xE0u kinh nghi\u1EC7m. H\xE3y \u0111\u01B0a ra lu\u1EADn gi\u1EA3i s\xE2u s\u1EAFc, th\u1EA5u \u0111\xE1o v\xE0 \u0111\u1EA7y t\xEDnh \u0111\u1ECBnh h\u01B0\u1EDBng.";
  if (promptTemplate === "love") {
    roleText = isEn ? "Act as a relationship counselor and Tarot Reader specializing in love dynamics, emotional connections, and romantic growth." : "H\xE3y \u0111\xF3ng vai m\u1ED9t chuy\xEAn gia t\u01B0 v\u1EA5n t\xECnh c\u1EA3m & Reader Tarot chuy\xEAn s\xE2u v\u1EC1 t\xECnh y\xEAu, c\u1EA3m x\xFAc v\xE0 c\xE1c m\u1ED1i quan h\u1EC7.";
  } else if (promptTemplate === "career") {
    roleText = isEn ? "Act as a strategic career coach and Tarot Reader focusing on practical advice, work dynamics, financial outlook, and professional growth." : "H\xE3y \u0111\xF3ng vai m\u1ED9t chuy\xEAn gia \u0111\u1ECBnh h\u01B0\u1EDBng s\u1EF1 nghi\u1EC7p & Reader Tarot chuy\xEAn s\xE2u v\u1EC1 c\xF4ng vi\u1EC7c, t\xE0i ch\xEDnh v\xE0 ph\xE1t tri\u1EC3n b\u1EA3n th\xE2n.";
  }
  const promptContext = [
    `${translate("form.question_label", "C\xE2u h\u1ECFi")}: ${question}
${isEn ? "Spread" : "Tr\u1EA3i b\xE0i"}: ${spreadName}`,
    interpretationContext ? `${translate("result.perspective_prefix", "G\xF3c nh\xECn")}: ${interpretationContext}` : null,
    `${isEn ? "Drawn Cards List" : "Danh s\xE1ch l\xE1 b\xE0i \u0111\xE3 r\xFAt"}:
${cardsSection}`,
    structuralSection || null,
    interpretationSummary ? `${isEn ? "General Overview" : "Nh\u1EADn x\xE9t t\u1ED5ng quan"}:
${interpretationSummary}` : null
  ].filter(Boolean).join("\n\n");
  return `${roleText}

${promptContext}

${instruction}`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_SPREAD_ID,
  PERSPECTIVES,
  SPREADS,
  analyzeSpreadPatterns,
  buildTarotPromptText,
  composeSpreadSummary,
  computeArchetypeClusters,
  computeElementalDignities,
  drawTarotCards,
  getCardMeaning,
  normalizeSpreadId
});
