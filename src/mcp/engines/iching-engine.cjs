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

// ../../../../private/var/folders/xc/zz1y1wrs61dbnd2zdrys5hdr0000gn/T/huyenhoc-engines-TcA4e0/iching-entry.mjs
var iching_entry_exports = {};
__export(iching_entry_exports, {
  HEXAGRAMS: () => HEXAGRAMS,
  TOPICS: () => TOPICS,
  analyzeLucHao: () => analyzeLucHao,
  buildHexagram: () => buildHexagram,
  buildLucHaoResult: () => buildLucHaoResult,
  buildMaiHoaResult: () => buildMaiHoaResult,
  findChangedHexagram: () => findChangedHexagram,
  findHexagram: () => findHexagram,
  findPalaceInfo: () => findPalaceInfo,
  inferTopicFromQuestion: () => inferTopicFromQuestion,
  lineValueToLine: () => lineValueToLine,
  resolveTopicKey: () => resolveTopicKey
});
module.exports = __toCommonJS(iching_entry_exports);

// ../IChingNow/iching/src/data/hexagrams.js
var TRIGRAMS = {
  "111": { nameVi: "C\xE0n", nameZh: "\u4E7E", element: "Kim", nature: "Tr\u1EDDi" },
  "000": { nameVi: "Kh\xF4n", nameZh: "\u5764", element: "Th\u1ED5", nature: "\u0110\u1EA5t" },
  "100": { nameVi: "Ch\u1EA5n", nameZh: "\u9707", element: "M\u1ED9c", nature: "S\u1EA5m" },
  "011": { nameVi: "T\u1ED1n", nameZh: "\u5DFD", element: "M\u1ED9c", nature: "Gi\xF3" },
  "010": { nameVi: "Kh\u1EA3m", nameZh: "\u574E", element: "Th\u1EE7y", nature: "N\u01B0\u1EDBc" },
  "101": { nameVi: "Ly", nameZh: "\u96E2", element: "H\u1ECFa", nature: "L\u1EEDa" },
  "001": { nameVi: "C\u1EA5n", nameZh: "\u826E", element: "Th\u1ED5", nature: "N\xFAi" },
  "110": { nameVi: "\u0110o\xE0i", nameZh: "\u514C", element: "Kim", nature: "\u0110\u1EA7m" }
};
var HEXAGRAMS = [
  { id: 1, binary: "111111", nameVi: "Thu\u1EA7n C\xE0n", nameZh: "\u4E7E", lower: "111", upper: "111" },
  { id: 2, binary: "000000", nameVi: "Thu\u1EA7n Kh\xF4n", nameZh: "\u5764", lower: "000", upper: "000" },
  { id: 3, binary: "100010", nameVi: "Th\u1EE7y L\xF4i Tru\xE2n", nameZh: "\u5C6F", lower: "100", upper: "010" },
  { id: 4, binary: "010001", nameVi: "S\u01A1n Th\u1EE7y M\xF4ng", nameZh: "\u8499", lower: "010", upper: "001" },
  { id: 5, binary: "111010", nameVi: "Th\u1EE7y Thi\xEAn Nhu", nameZh: "\u9700", lower: "111", upper: "010" },
  { id: 6, binary: "010111", nameVi: "Thi\xEAn Th\u1EE7y T\u1EE5ng", nameZh: "\u8A1F", lower: "010", upper: "111" },
  { id: 7, binary: "010000", nameVi: "\u0110\u1ECBa Th\u1EE7y S\u01B0", nameZh: "\u5E2B", lower: "010", upper: "000" },
  // fixed
  { id: 8, binary: "000010", nameVi: "Th\u1EE7y \u0110\u1ECBa T\u1EF7", nameZh: "\u6BD4", lower: "000", upper: "010" },
  // fixed
  { id: 9, binary: "111011", nameVi: "Phong Thi\xEAn Ti\u1EC3u S\xFAc", nameZh: "\u5C0F\u755C", lower: "111", upper: "011" },
  { id: 10, binary: "110111", nameVi: "Thi\xEAn Tr\u1EA1ch L\xFD", nameZh: "\u5C65", lower: "110", upper: "111" },
  { id: 11, binary: "111000", nameVi: "\u0110\u1ECBa Thi\xEAn Th\xE1i", nameZh: "\u6CF0", lower: "111", upper: "000" },
  { id: 12, binary: "000111", nameVi: "Thi\xEAn \u0110\u1ECBa B\u0129", nameZh: "\u5426", lower: "000", upper: "111" },
  { id: 13, binary: "101111", nameVi: "Thi\xEAn H\u1ECFa \u0110\u1ED3ng Nh\xE2n", nameZh: "\u540C\u4EBA", lower: "101", upper: "111" },
  { id: 14, binary: "111101", nameVi: "H\u1ECFa Thi\xEAn \u0110\u1EA1i H\u1EEFu", nameZh: "\u5927\u6709", lower: "111", upper: "101" },
  { id: 15, binary: "001000", nameVi: "\u0110\u1ECBa S\u01A1n Khi\xEAm", nameZh: "\u8B19", lower: "001", upper: "000" },
  { id: 16, binary: "000100", nameVi: "L\xF4i \u0110\u1ECBa D\u1EF1", nameZh: "\u8C6B", lower: "000", upper: "100" },
  // fixed
  { id: 17, binary: "100110", nameVi: "Tr\u1EA1ch L\xF4i T\xF9y", nameZh: "\u96A8", lower: "100", upper: "110" },
  { id: 18, binary: "011001", nameVi: "S\u01A1n Phong C\u1ED5", nameZh: "\u8831", lower: "011", upper: "001" },
  { id: 19, binary: "110000", nameVi: "\u0110\u1ECBa Tr\u1EA1ch L\xE2m", nameZh: "\u81E8", lower: "110", upper: "000" },
  { id: 20, binary: "000011", nameVi: "Phong \u0110\u1ECBa Quan", nameZh: "\u89C0", lower: "000", upper: "011" },
  { id: 21, binary: "100101", nameVi: "H\u1ECFa L\xF4i Ph\u1EC7 H\u1EA1p", nameZh: "\u566C\u55D1", lower: "100", upper: "101" },
  { id: 22, binary: "101001", nameVi: "S\u01A1n H\u1ECFa B\xED", nameZh: "\u8CC1", lower: "101", upper: "001" },
  { id: 23, binary: "000001", nameVi: "S\u01A1n \u0110\u1ECBa B\xE1c", nameZh: "\u525D", lower: "000", upper: "001" },
  { id: 24, binary: "100000", nameVi: "\u0110\u1ECBa L\xF4i Ph\u1EE5c", nameZh: "\u5FA9", lower: "100", upper: "000" },
  // fixed
  { id: 25, binary: "100111", nameVi: "Thi\xEAn L\xF4i V\xF4 V\u1ECDng", nameZh: "\u7121\u5984", lower: "100", upper: "111" },
  { id: 26, binary: "111001", nameVi: "S\u01A1n Thi\xEAn \u0110\u1EA1i S\xFAc", nameZh: "\u5927\u755C", lower: "111", upper: "001" },
  { id: 27, binary: "100001", nameVi: "S\u01A1n L\xF4i Di", nameZh: "\u9824", lower: "100", upper: "001" },
  { id: 28, binary: "011110", nameVi: "Tr\u1EA1ch Phong \u0110\u1EA1i Qu\xE1", nameZh: "\u5927\u904E", lower: "011", upper: "110" },
  { id: 29, binary: "010010", nameVi: "Thu\u1EA7n Kh\u1EA3m", nameZh: "\u574E", lower: "010", upper: "010" },
  { id: 30, binary: "101101", nameVi: "Thu\u1EA7n Ly", nameZh: "\u96E2", lower: "101", upper: "101" },
  { id: 31, binary: "001110", nameVi: "Tr\u1EA1ch S\u01A1n H\xE0m", nameZh: "\u54B8", lower: "001", upper: "110" },
  { id: 32, binary: "011100", nameVi: "L\xF4i Phong H\u1EB1ng", nameZh: "\u6046", lower: "011", upper: "100" },
  { id: 33, binary: "001111", nameVi: "Thi\xEAn S\u01A1n \u0110\u1ED9n", nameZh: "\u906F", lower: "001", upper: "111" },
  { id: 34, binary: "111100", nameVi: "L\xF4i Thi\xEAn \u0110\u1EA1i Tr\xE1ng", nameZh: "\u5927\u58EF", lower: "111", upper: "100" },
  { id: 35, binary: "000101", nameVi: "H\u1ECFa \u0110\u1ECBa T\u1EA5n", nameZh: "\u6649", lower: "000", upper: "101" },
  { id: 36, binary: "101000", nameVi: "\u0110\u1ECBa H\u1ECFa Minh Di", nameZh: "\u660E\u5937", lower: "101", upper: "000" },
  { id: 37, binary: "101011", nameVi: "Phong H\u1ECFa Gia Nh\xE2n", nameZh: "\u5BB6\u4EBA", lower: "101", upper: "011" },
  { id: 38, binary: "110101", nameVi: "H\u1ECFa Tr\u1EA1ch Khu\xEA", nameZh: "\u777D", lower: "110", upper: "101" },
  { id: 39, binary: "001010", nameVi: "Th\u1EE7y S\u01A1n Ki\u1EC3n", nameZh: "\u8E47", lower: "001", upper: "010" },
  { id: 40, binary: "010100", nameVi: "L\xF4i Th\u1EE7y Gi\u1EA3i", nameZh: "\u89E3", lower: "010", upper: "100" },
  // fixed
  { id: 41, binary: "110001", nameVi: "S\u01A1n Tr\u1EA1ch T\u1ED5n", nameZh: "\u640D", lower: "110", upper: "001" },
  { id: 42, binary: "100011", nameVi: "Phong L\xF4i \xCDch", nameZh: "\u76CA", lower: "100", upper: "011" },
  { id: 43, binary: "111110", nameVi: "Tr\u1EA1ch Thi\xEAn Qu\u1EA3i", nameZh: "\u592C", lower: "111", upper: "110" },
  { id: 44, binary: "011111", nameVi: "Thi\xEAn Phong C\u1EA5u", nameZh: "\u59E4", lower: "011", upper: "111" },
  { id: 45, binary: "000110", nameVi: "Tr\u1EA1ch \u0110\u1ECBa T\u1EE5y", nameZh: "\u8403", lower: "000", upper: "110" },
  { id: 46, binary: "011000", nameVi: "\u0110\u1ECBa Phong Th\u0103ng", nameZh: "\u5347", lower: "011", upper: "000" },
  { id: 47, binary: "010110", nameVi: "Tr\u1EA1ch Th\u1EE7y Kh\u1ED1n", nameZh: "\u56F0", lower: "010", upper: "110" },
  { id: 48, binary: "011010", nameVi: "Th\u1EE7y Phong T\u1EC9nh", nameZh: "\u4E95", lower: "011", upper: "010" },
  { id: 49, binary: "101110", nameVi: "Tr\u1EA1ch H\u1ECFa C\xE1ch", nameZh: "\u9769", lower: "101", upper: "110" },
  { id: 50, binary: "011101", nameVi: "H\u1ECFa Phong \u0110\u1EC9nh", nameZh: "\u9F0E", lower: "011", upper: "101" },
  { id: 51, binary: "100100", nameVi: "Thu\u1EA7n Ch\u1EA5n", nameZh: "\u9707", lower: "100", upper: "100" },
  { id: 52, binary: "001001", nameVi: "Thu\u1EA7n C\u1EA5n", nameZh: "\u826E", lower: "001", upper: "001" },
  { id: 53, binary: "001011", nameVi: "Phong S\u01A1n Ti\u1EC7m", nameZh: "\u6F38", lower: "001", upper: "011" },
  { id: 54, binary: "110100", nameVi: "L\xF4i Tr\u1EA1ch Quy Mu\u1ED9i", nameZh: "\u6B78\u59B9", lower: "110", upper: "100" },
  { id: 55, binary: "101100", nameVi: "L\xF4i H\u1ECFa Phong", nameZh: "\u8C50", lower: "101", upper: "100" },
  { id: 56, binary: "001101", nameVi: "H\u1ECFa S\u01A1n L\u1EEF", nameZh: "\u65C5", lower: "001", upper: "101" },
  { id: 57, binary: "011011", nameVi: "Thu\u1EA7n T\u1ED1n", nameZh: "\u5DFD", lower: "011", upper: "011" },
  { id: 58, binary: "110110", nameVi: "Thu\u1EA7n \u0110o\xE0i", nameZh: "\u514C", lower: "110", upper: "110" },
  { id: 59, binary: "010011", nameVi: "Phong Th\u1EE7y Ho\xE1n", nameZh: "\u6E19", lower: "010", upper: "011" },
  { id: 60, binary: "110010", nameVi: "Th\u1EE7y Tr\u1EA1ch Ti\u1EBFt", nameZh: "\u7BC0", lower: "110", upper: "010" },
  { id: 61, binary: "110011", nameVi: "Phong Tr\u1EA1ch Trung Phu", nameZh: "\u4E2D\u5B5A", lower: "110", upper: "011" },
  { id: 62, binary: "001100", nameVi: "L\xF4i S\u01A1n Ti\u1EC3u Qu\xE1", nameZh: "\u5C0F\u904E", lower: "001", upper: "100" },
  { id: 63, binary: "101010", nameVi: "Th\u1EE7y H\u1ECFa K\xFD T\u1EBF", nameZh: "\u65E2\u6FDF", lower: "101", upper: "010" },
  { id: 64, binary: "010101", nameVi: "H\u1ECFa Th\u1EE7y V\u1ECB T\u1EBF", nameZh: "\u672A\u6FDF", lower: "010", upper: "101" }
];
var _lookup = {};
HEXAGRAMS.forEach((h) => {
  const key = h.lower + h.upper;
  _lookup[key] = h;
});
function findHexagram(lines) {
  if (!lines || lines.length < 6) return null;
  const sorted = [...lines].sort((a, b) => a.index - b.index);
  const bits = sorted.map((l) => l.yinYang === "yang" ? "1" : "0");
  const lower = bits.slice(0, 3).join("");
  const upper = bits.slice(3, 6).join("");
  return _lookup[lower + upper] || null;
}
function findChangedHexagram(lines) {
  if (!lines || lines.length < 6) return null;
  const changed = lines.map((l) => ({
    ...l,
    yinYang: l.moving ? l.yinYang === "yang" ? "yin" : "yang" : l.yinYang
  }));
  return findHexagram(changed);
}

// ../IChingNow/iching/src/data/lucYao.js
var HEAVENLY_STEMS = [
  { id: 0, name: "Gi\xE1p", element: "M\u1ED9c", yin: false },
  { id: 1, name: "\u1EA4t", element: "M\u1ED9c", yin: true },
  { id: 2, name: "B\xEDnh", element: "H\u1ECFa", yin: false },
  { id: 3, name: "\u0110inh", element: "H\u1ECFa", yin: true },
  { id: 4, name: "M\u1EADu", element: "Th\u1ED5", yin: false },
  { id: 5, name: "K\u1EF7", element: "Th\u1ED5", yin: true },
  { id: 6, name: "Canh", element: "Kim", yin: false },
  { id: 7, name: "T\xE2n", element: "Kim", yin: true },
  { id: 8, name: "Nh\xE2m", element: "Th\u1EE7y", yin: false },
  { id: 9, name: "Qu\xFD", element: "Th\u1EE7y", yin: true }
];
var EARTHLY_BRANCHES = [
  { id: 0, name: "T\xFD", element: "Th\u1EE7y", yin: true, hour: [23, 0] },
  { id: 1, name: "S\u1EEDu", element: "Th\u1ED5", yin: true, hour: [1, 2] },
  { id: 2, name: "D\u1EA7n", element: "M\u1ED9c", yin: false, hour: [3, 4] },
  { id: 3, name: "M\xE3o", element: "M\u1ED9c", yin: true, hour: [5, 6] },
  { id: 4, name: "Th\xECn", element: "Th\u1ED5", yin: false, hour: [7, 8] },
  { id: 5, name: "T\u1EF5", element: "H\u1ECFa", yin: true, hour: [9, 10] },
  { id: 6, name: "Ng\u1ECD", element: "H\u1ECFa", yin: false, hour: [11, 12] },
  { id: 7, name: "M\xF9i", element: "Th\u1ED5", yin: true, hour: [13, 14] },
  { id: 8, name: "Th\xE2n", element: "Kim", yin: false, hour: [15, 16] },
  { id: 9, name: "D\u1EADu", element: "Kim", yin: true, hour: [17, 18] },
  { id: 10, name: "Tu\u1EA5t", element: "Th\u1ED5", yin: false, hour: [19, 20] },
  { id: 11, name: "H\u1EE3i", element: "Th\u1EE7y", yin: true, hour: [21, 22] }
];
var STEM_BY_NAME = Object.fromEntries(HEAVENLY_STEMS.map((s) => [s.name, s]));
var BRANCH_BY_NAME = Object.fromEntries(EARTHLY_BRANCHES.map((b) => [b.name, b]));
var STEM_BY_ID = Object.fromEntries(HEAVENLY_STEMS.map((s) => [s.id, s]));
var BRANCH_BY_ID = Object.fromEntries(EARTHLY_BRANCHES.map((b) => [b.id, b]));
var WU_XING = {
  M\u1ED9c: { generates: "H\u1ECFa", overcomes: "Th\u1ED5", generatedBy: "Th\u1EE7y", overcomeBy: "Kim" },
  H\u1ECFa: { generates: "Th\u1ED5", overcomes: "Kim", generatedBy: "M\u1ED9c", overcomeBy: "Th\u1EE7y" },
  Th\u1ED5: { generates: "Kim", overcomes: "Th\u1EE7y", generatedBy: "H\u1ECFa", overcomeBy: "M\u1ED9c" },
  Kim: { generates: "Th\u1EE7y", overcomes: "M\u1ED9c", generatedBy: "Th\u1ED5", overcomeBy: "H\u1ECFa" },
  Th\u1EE7y: { generates: "M\u1ED9c", overcomes: "H\u1ECFa", generatedBy: "Kim", overcomeBy: "Th\u1ED5" }
};
var PALACES = {
  "C\xE0n": { element: "Kim", binary: "111111", nameVi: "Thu\u1EA7n C\xE0n" },
  "Kh\u1EA3m": { element: "Th\u1EE7y", binary: "010010", nameVi: "Thu\u1EA7n Kh\u1EA3m" },
  "C\u1EA5n": { element: "Th\u1ED5", binary: "001001", nameVi: "Thu\u1EA7n C\u1EA5n" },
  "Ch\u1EA5n": { element: "M\u1ED9c", binary: "100100", nameVi: "Thu\u1EA7n Ch\u1EA5n" },
  "T\u1ED1n": { element: "M\u1ED9c", binary: "011011", nameVi: "Thu\u1EA7n T\u1ED1n" },
  "Ly": { element: "H\u1ECFa", binary: "101101", nameVi: "Thu\u1EA7n Ly" },
  "Kh\xF4n": { element: "Th\u1ED5", binary: "000000", nameVi: "Thu\u1EA7n Kh\xF4n" },
  "\u0110o\xE0i": { element: "Kim", binary: "110110", nameVi: "Thu\u1EA7n \u0110o\xE0i" }
};
var NAP_GIAP_CHI = {
  "C\xE0n": { inner: ["T\xFD", "D\u1EA7n", "Th\xECn"], outer: ["Ng\u1ECD", "Th\xE2n", "Tu\u1EA5t"] },
  "Kh\u1EA3m": { inner: ["D\u1EA7n", "Th\xECn", "Ng\u1ECD"], outer: ["Th\xE2n", "Tu\u1EA5t", "T\xFD"] },
  "C\u1EA5n": { inner: ["Th\xECn", "Ng\u1ECD", "Th\xE2n"], outer: ["Tu\u1EA5t", "T\xFD", "D\u1EA7n"] },
  "Ch\u1EA5n": { inner: ["T\xFD", "D\u1EA7n", "Th\xECn"], outer: ["Ng\u1ECD", "Th\xE2n", "Tu\u1EA5t"] },
  "T\u1ED1n": { inner: ["S\u1EEDu", "H\u1EE3i", "D\u1EADu"], outer: ["M\xF9i", "T\u1EF5", "M\xE3o"] },
  "Ly": { inner: ["M\xE3o", "S\u1EEDu", "H\u1EE3i"], outer: ["D\u1EADu", "M\xF9i", "T\u1EF5"] },
  "Kh\xF4n": { inner: ["M\xF9i", "T\u1EF5", "M\xE3o"], outer: ["S\u1EEDu", "H\u1EE3i", "D\u1EADu"] },
  "\u0110o\xE0i": { inner: ["T\u1EF5", "M\xE3o", "S\u1EEDu"], outer: ["H\u1EE3i", "D\u1EADu", "M\xF9i"] }
};
var NAP_GIAP_CAN = {
  "C\xE0n": { inner: ["Gi\xE1p", "Gi\xE1p", "Gi\xE1p"], outer: ["Nh\xE2m", "Nh\xE2m", "Nh\xE2m"] },
  "Kh\u1EA3m": { inner: ["M\u1EADu", "M\u1EADu", "M\u1EADu"], outer: ["M\u1EADu", "M\u1EADu", "M\u1EADu"] },
  "C\u1EA5n": { inner: ["B\xEDnh", "B\xEDnh", "B\xEDnh"], outer: ["B\xEDnh", "B\xEDnh", "B\xEDnh"] },
  "Ch\u1EA5n": { inner: ["Canh", "Canh", "Canh"], outer: ["Canh", "Canh", "Canh"] },
  "T\u1ED1n": { inner: ["T\xE2n", "T\xE2n", "T\xE2n"], outer: ["T\xE2n", "T\xE2n", "T\xE2n"] },
  "Ly": { inner: ["K\u1EF7", "K\u1EF7", "K\u1EF7"], outer: ["K\u1EF7", "K\u1EF7", "K\u1EF7"] },
  "Kh\xF4n": { inner: ["\u1EA4t", "\u1EA4t", "\u1EA4t"], outer: ["Qu\xFD", "Qu\xFD", "Qu\xFD"] },
  "\u0110o\xE0i": { inner: ["\u0110inh", "\u0110inh", "\u0110inh"], outer: ["\u0110inh", "\u0110inh", "\u0110inh"] }
};
var LUC_THU = ["Thanh Long", "Chu T\u01B0\u1EDBc", "C\xE2u Tr\u1EADn", "\u0110\u1EB1ng X\xE0", "B\u1EA1ch H\u1ED5", "Huy\u1EC1n V\u0169"];
var LUC_THU_START = {
  "Gi\xE1p": 0,
  "\u1EA4t": 0,
  // Thanh Long
  "B\xEDnh": 1,
  "\u0110inh": 1,
  // Chu Tước
  "M\u1EADu": 2,
  // Câu Trận
  "K\u1EF7": 3,
  // Đằng Xà
  "Canh": 4,
  "T\xE2n": 4,
  // Bạch Hổ
  "Nh\xE2m": 5,
  "Qu\xFD": 5
  // Huyền Vũ
};
var PALACE_MAP_64 = buildPalaceMap();
function buildPalaceMap() {
  return {};
}
function buildDefinitivePalaceTable() {
  const TRIGRAMS_LOCAL = {
    "C\xE0n": [1, 1, 1],
    "Kh\xF4n": [0, 0, 0],
    "Ch\u1EA5n": [1, 0, 0],
    "T\u1ED1n": [0, 1, 1],
    "Kh\u1EA3m": [0, 1, 0],
    "Ly": [1, 0, 1],
    "C\u1EA5n": [0, 0, 1],
    "\u0110o\xE0i": [1, 1, 0]
  };
  const table = {};
  for (const [palaceName, t] of Object.entries(TRIGRAMS_LOCAL)) {
    const steps = [
      { queType: "bat-thuan", theHao: 6, line: [t[0], t[1], t[2], t[0], t[1], t[2]] },
      { queType: "nhat-the", theHao: 1, line: [1 - t[0], t[1], t[2], t[0], t[1], t[2]] },
      { queType: "nhi-the", theHao: 2, line: [1 - t[0], 1 - t[1], t[2], t[0], t[1], t[2]] },
      { queType: "tam-the", theHao: 3, line: [1 - t[0], 1 - t[1], 1 - t[2], t[0], t[1], t[2]] },
      { queType: "tu-the", theHao: 4, line: [1 - t[0], 1 - t[1], 1 - t[2], 1 - t[0], t[1], t[2]] },
      { queType: "ngu-the", theHao: 5, line: [1 - t[0], 1 - t[1], 1 - t[2], 1 - t[0], 1 - t[1], t[2]] },
      { queType: "du-hon", theHao: 4, line: [1 - t[0], 1 - t[1], 1 - t[2], t[0], 1 - t[1], t[2]] },
      { queType: "quy-hon", theHao: 3, line: [t[0], t[1], t[2], t[0], 1 - t[1], t[2]] }
    ];
    steps.forEach((step) => {
      const binary = step.line.join("");
      table[binary] = { palace: palaceName, queType: step.queType, theHao: step.theHao };
    });
  }
  return table;
}
var DEFINITIVE_PALACE_TABLE = buildDefinitivePalaceTable();
function getUngHao(theHao) {
  return theHao <= 3 ? theHao + 3 : theHao - 3;
}
var JIAZI_60 = buildJiazi60();
var KHONG_VONG_MAP = buildKhongVongMap();
function buildJiazi60() {
  const list = [];
  for (let i = 0; i < 60; i++) {
    list.push({
      index: i,
      stemId: i % 10,
      branchId: i % 12,
      stem: HEAVENLY_STEMS[i % 10].name,
      branch: EARTHLY_BRANCHES[i % 12].name
    });
  }
  return list;
}
function buildKhongVongMap() {
  const map = {};
  for (let tuanStart = 0; tuanStart < 60; tuanStart += 10) {
    const kv1 = EARTHLY_BRANCHES[(tuanStart + 10) % 12].name;
    const kv2 = EARTHLY_BRANCHES[(tuanStart + 11) % 12].name;
    for (let j = 0; j < 10; j++) {
      const day = JIAZI_60[tuanStart + j];
      map[`${day.stem}-${day.branch}`] = [kv1, kv2];
    }
  }
  return map;
}
function getKhongVong(stemName, branchName) {
  return KHONG_VONG_MAP[`${stemName}-${branchName}`] || [];
}
var LUC_XUNG_BRANCHES = {
  T\u00FD: "Ng\u1ECD",
  Ng\u1ECD: "T\xFD",
  S\u1EEDu: "M\xF9i",
  M\u00F9i: "S\u1EEDu",
  D\u1EA7n: "Th\xE2n",
  Th\u00E2n: "D\u1EA7n",
  M\u00E3o: "D\u1EADu",
  D\u1EADu: "M\xE3o",
  Th\u00ECn: "Tu\u1EA5t",
  Tu\u1EA5t: "Th\xECn",
  T\u1EF5: "H\u1EE3i",
  H\u1EE3i: "T\u1EF5"
};
var LUC_HOP_BRANCHES = {
  T\u00FD: "S\u1EEDu",
  S\u1EEDu: "T\xFD",
  D\u1EA7n: "H\u1EE3i",
  H\u1EE3i: "D\u1EA7n",
  M\u00E3o: "Tu\u1EA5t",
  Tu\u1EA5t: "M\xE3o",
  Th\u00ECn: "D\u1EADu",
  D\u1EADu: "Th\xECn",
  T\u1EF5: "Th\xE2n",
  Th\u00E2n: "T\u1EF5",
  Ng\u1ECD: "M\xF9i",
  M\u00F9i: "Ng\u1ECD"
};
function getHexagramTrait(chis, queType) {
  if (Array.isArray(chis) && chis.length === 6) {
    const isXung = LUC_XUNG_BRANCHES[chis[0]] === chis[3] && LUC_XUNG_BRANCHES[chis[1]] === chis[4] && LUC_XUNG_BRANCHES[chis[2]] === chis[5];
    if (isXung) {
      return { code: "luc-xung", labelVi: "L\u1EE5c Xung", labelEn: "Six Clashes" };
    }
    const isHop = LUC_HOP_BRANCHES[chis[0]] === chis[3] && LUC_HOP_BRANCHES[chis[1]] === chis[4] && LUC_HOP_BRANCHES[chis[2]] === chis[5];
    if (isHop) {
      return { code: "luc-hop", labelVi: "L\u1EE5c H\u1EE3p", labelEn: "Six Harmonies" };
    }
  }
  if (queType === "du-hon") {
    return { code: "du-hon", labelVi: "Du H\u1ED3n", labelEn: "Wandering Soul" };
  }
  if (queType === "quy-hon") {
    return { code: "quy-hon", labelVi: "Quy H\u1ED3n", labelEn: "Returning Soul" };
  }
  return { code: null, labelVi: "", labelEn: "" };
}
function getQuaiThanChi(theHao, theYinYang) {
  if (!theHao || theHao < 1 || theHao > 6) return null;
  const startBranchId = theYinYang === "yin" ? 6 : 0;
  const branchId = (startBranchId + (theHao - 1)) % 12;
  return EARTHLY_BRANCHES[branchId]?.name || null;
}
var TRUONG_SINH_STAGES = [
  { id: 0, name: "Tr\u01B0\u1EDDng Sinh", shortVi: "T.Sinh", shortEn: "Birth" },
  { id: 1, name: "M\u1ED9c D\u1EE5c", shortVi: "M.D\u1EE5c", shortEn: "Bath" },
  { id: 2, name: "Quan \u0110\u1EDBi", shortVi: "Q.\u0110\u1EDBi", shortEn: "Crown" },
  { id: 3, name: "L\xE2m Quan", shortVi: "L.Quan", shortEn: "Official" },
  { id: 4, name: "\u0110\u1EBF V\u01B0\u1EE3ng", shortVi: "\u0110.V\u01B0\u1EE3ng", shortEn: "Peak" },
  { id: 5, name: "Suy", shortVi: "Suy", shortEn: "Decline" },
  { id: 6, name: "B\u1EC7nh", shortVi: "B\u1EC7nh", shortEn: "Sickness" },
  { id: 7, name: "T\u1EED", shortVi: "T\u1EED", shortEn: "Death" },
  { id: 8, name: "M\u1ED9", shortVi: "M\u1ED9", shortEn: "Tomb" },
  { id: 9, name: "Tuy\u1EC7t", shortVi: "Tuy\u1EC7t", shortEn: "Extinction" },
  { id: 10, name: "Thai", shortVi: "Thai", shortEn: "Conception" },
  { id: 11, name: "D\u01B0\u1EE1ng", shortVi: "D\u01B0\u1EE1ng", shortEn: "Nurture" }
];
var TRUONG_SINH_START_BRANCH = {
  M\u1ED9c: "H\u1EE3i",
  H\u1ECFa: "D\u1EA7n",
  Kim: "T\u1EF5",
  Th\u1EE7y: "Th\xE2n",
  Th\u1ED5: "Th\xE2n"
};
function getTruongSinhStage(haoElement, targetBranchName) {
  const startName = TRUONG_SINH_START_BRANCH[haoElement];
  const startObj = BRANCH_BY_NAME[startName];
  const targetObj = BRANCH_BY_NAME[targetBranchName];
  if (!startObj || !targetObj) return null;
  const idx = (targetObj.id - startObj.id + 12) % 12;
  return TRUONG_SINH_STAGES[idx] || null;
}
var LOC_BY_DAY_STEM = {
  Gi\u00E1p: "D\u1EA7n",
  \u1EA4t: "M\xE3o",
  B\u00EDnh: "T\u1EF5",
  \u0110inh: "Ng\u1ECD",
  M\u1EADu: "T\u1EF5",
  K\u1EF7: "Ng\u1ECD",
  Canh: "Th\xE2n",
  T\u00E2n: "D\u1EADu",
  Nh\u00E2m: "H\u1EE3i",
  Qu\u00FD: "T\xFD"
};
var DICH_MA_BY_DAY_BRANCH = {
  D\u1EA7n: "Th\xE2n",
  Ng\u1ECD: "Th\xE2n",
  Tu\u1EA5t: "Th\xE2n",
  Th\u00E2n: "D\u1EA7n",
  T\u00FD: "D\u1EA7n",
  Th\u00ECn: "D\u1EA7n",
  T\u1EF5: "H\u1EE3i",
  D\u1EADu: "H\u1EE3i",
  S\u1EEDu: "H\u1EE3i",
  H\u1EE3i: "T\u1EF5",
  M\u00E3o: "T\u1EF5",
  M\u00F9i: "T\u1EF5"
};
var DAO_HOA_BY_DAY_BRANCH = {
  D\u1EA7n: "M\xE3o",
  Ng\u1ECD: "M\xE3o",
  Tu\u1EA5t: "M\xE3o",
  Th\u00E2n: "D\u1EADu",
  T\u00FD: "D\u1EADu",
  Th\u00ECn: "D\u1EADu",
  T\u1EF5: "Ng\u1ECD",
  D\u1EADu: "Ng\u1ECD",
  S\u1EEDu: "Ng\u1ECD",
  H\u1EE3i: "T\xFD",
  M\u00E3o: "T\xFD",
  M\u00F9i: "T\xFD"
};
function getDayShenSha(ngayCan, ngayChi) {
  return {
    locChi: LOC_BY_DAY_STEM[ngayCan] || null,
    maChi: DICH_MA_BY_DAY_BRANCH[ngayChi] || null,
    daoHoaChi: DAO_HOA_BY_DAY_BRANCH[ngayChi] || null
  };
}

// ../IChingNow/iching/src/logic/canChi.js
var import_lunar_javascript2 = require("lunar-javascript");

// ../IChingNow/iching/src/data/solarTerms.js
var import_lunar_javascript = require("lunar-javascript");
var SOLAR_TERMS = [
  { id: "lap-xuan", nameVi: "L\u1EADp Xu\xE2n", nameEn: "Start of Spring (Lichun)", nameZh: "\u7ACB\u6625", zhSimplified: "\u7ACB\u6625", month: 2, dayApprox: 4 },
  { id: "vu-thuy", nameVi: "V\u0169 Th\u1EE7y", nameEn: "Rain Water (Yushui)", nameZh: "\u96E8\u6C34", zhSimplified: "\u96E8\u6C34", month: 2, dayApprox: 19 },
  { id: "kinh-trap", nameVi: "Kinh Tr\u1EADp", nameEn: "Awakening of Insects (Jingzhe)", nameZh: "\u9A5A\u87C4", zhSimplified: "\u60CA\u86F0", month: 3, dayApprox: 6 },
  { id: "xuan-phan", nameVi: "Xu\xE2n Ph\xE2n", nameEn: "Spring Equinox (Chunfen)", nameZh: "\u6625\u5206", zhSimplified: "\u6625\u5206", month: 3, dayApprox: 21 },
  { id: "thanh-minh", nameVi: "Thanh Minh", nameEn: "Pure Brightness (Qingming)", nameZh: "\u6E05\u660E", zhSimplified: "\u6E05\u660E", month: 4, dayApprox: 5 },
  { id: "coc-vu", nameVi: "C\u1ED1c V\u0169", nameEn: "Grain Rain (Guyu)", nameZh: "\u7A40\u96E8", zhSimplified: "\u8C37\u96E8", month: 4, dayApprox: 20 },
  { id: "lap-ha", nameVi: "L\u1EADp H\u1EA1", nameEn: "Start of Summer (Lixia)", nameZh: "\u7ACB\u590F", zhSimplified: "\u7ACB\u590F", month: 5, dayApprox: 6 },
  { id: "tieu-man", nameVi: "Ti\u1EC3u M\xE3n", nameEn: "Grain Buds (Xiaoman)", nameZh: "\u5C0F\u6EFF", zhSimplified: "\u5C0F\u6EE1", month: 5, dayApprox: 21 },
  { id: "mang-chung", nameVi: "Mang Ch\u1EE7ng", nameEn: "Grain in Ear (Mangzhong)", nameZh: "\u8292\u7A2E", zhSimplified: "\u8292\u79CD", month: 6, dayApprox: 6 },
  { id: "ha-chi", nameVi: "H\u1EA1 Ch\xED", nameEn: "Summer Solstice (Xiazhi)", nameZh: "\u590F\u81F3", zhSimplified: "\u590F\u81F3", month: 6, dayApprox: 21 },
  { id: "tieu-thu", nameVi: "Ti\u1EC3u Th\u1EED", nameEn: "Minor Heat (Xiaoshu)", nameZh: "\u5C0F\u6691", zhSimplified: "\u5C0F\u6691", month: 7, dayApprox: 7 },
  { id: "dai-thu", nameVi: "\u0110\u1EA1i Th\u1EED", nameEn: "Major Heat (Dashu)", nameZh: "\u5927\u6691", zhSimplified: "\u5927\u6691", month: 7, dayApprox: 23 },
  { id: "lap-thu", nameVi: "L\u1EADp Thu", nameEn: "Start of Autumn (Liqiu)", nameZh: "\u7ACB\u79CB", zhSimplified: "\u7ACB\u79CB", month: 8, dayApprox: 7 },
  { id: "xu-thu", nameVi: "X\u1EED Th\u1EED", nameEn: "End of Heat (Chushu)", nameZh: "\u8655\u6691", zhSimplified: "\u5904\u6691", month: 8, dayApprox: 23 },
  { id: "bach-lo", nameVi: "B\u1EA1ch L\u1ED9", nameEn: "White Dew (Bailu)", nameZh: "\u767D\u9732", zhSimplified: "\u767D\u9732", month: 9, dayApprox: 8 },
  { id: "thu-phan", nameVi: "Thu Ph\xE2n", nameEn: "Autumn Equinox (Qiufen)", nameZh: "\u79CB\u5206", zhSimplified: "\u79CB\u5206", month: 9, dayApprox: 23 },
  { id: "han-lo", nameVi: "H\xE0n L\u1ED9", nameEn: "Cold Dew (Hanlu)", nameZh: "\u5BD2\u9732", zhSimplified: "\u5BD2\u9732", month: 10, dayApprox: 8 },
  { id: "suong-giang", nameVi: "S\u01B0\u01A1ng Gi\xE1ng", nameEn: "Frost's Descent (Shuangjiang)", nameZh: "\u971C\u964D", zhSimplified: "\u971C\u964D", month: 10, dayApprox: 23 },
  { id: "lap-dong", nameVi: "L\u1EADp \u0110\xF4ng", nameEn: "Start of Winter (Lidong)", nameZh: "\u7ACB\u51AC", zhSimplified: "\u7ACB\u51AC", month: 11, dayApprox: 7 },
  { id: "tieu-tuyet", nameVi: "Ti\u1EC3u Tuy\u1EBFt", nameEn: "Minor Snow (Xiaoxue)", nameZh: "\u5C0F\u96EA", zhSimplified: "\u5C0F\u96EA", month: 11, dayApprox: 22 },
  { id: "dai-tuyet", nameVi: "\u0110\u1EA1i Tuy\u1EBFt", nameEn: "Major Snow (Daxue)", nameZh: "\u5927\u96EA", zhSimplified: "\u5927\u96EA", month: 12, dayApprox: 7 },
  { id: "dong-chi", nameVi: "\u0110\xF4ng Ch\xED", nameEn: "Winter Solstice (Dongzhi)", nameZh: "\u51AC\u81F3", zhSimplified: "\u51AC\u81F3", month: 12, dayApprox: 22 },
  { id: "tieu-han", nameVi: "Ti\u1EC3u H\xE0n", nameEn: "Minor Cold (Xiaohan)", nameZh: "\u5C0F\u5BD2", zhSimplified: "\u5C0F\u5BD2", month: 1, dayApprox: 6 },
  { id: "dai-han", nameVi: "\u0110\u1EA1i H\xE0n", nameEn: "Major Cold (Dahan)", nameZh: "\u5927\u5BD2", zhSimplified: "\u5927\u5BD2", month: 1, dayApprox: 20 }
];
var SOLAR_TERM_BY_ZH = Object.fromEntries(
  SOLAR_TERMS.flatMap((t) => [
    [t.nameZh, t],
    [t.zhSimplified, t]
  ])
);

// ../IChingNow/iching/src/logic/canChi.js
var ZH_STEM_TO_VI = {
  "\u7532": "Gi\xE1p",
  "\u4E59": "\u1EA4t",
  "\u4E19": "B\xEDnh",
  "\u4E01": "\u0110inh",
  "\u620A": "M\u1EADu",
  "\u5DF1": "K\u1EF7",
  "\u5E9A": "Canh",
  "\u8F9B": "T\xE2n",
  "\u58EC": "Nh\xE2m",
  "\u7678": "Qu\xFD"
};
var ZH_BRANCH_TO_VI = {
  "\u5B50": "T\xFD",
  "\u4E11": "S\u1EEDu",
  "\u5BC5": "D\u1EA7n",
  "\u536F": "M\xE3o",
  "\u8FB0": "Th\xECn",
  "\u5DF3": "T\u1EF5",
  "\u5348": "Ng\u1ECD",
  "\u672A": "M\xF9i",
  "\u7533": "Th\xE2n",
  "\u9149": "D\u1EADu",
  "\u620C": "Tu\u1EA5t",
  "\u4EA5": "H\u1EE3i"
};
function toViStem(zh) {
  return ZH_STEM_TO_VI[zh] || zh;
}
function toViBranch(zh) {
  return ZH_BRANCH_TO_VI[zh] || zh;
}
function getCanChiFromDate(dateStr, timeStr = "00:00") {
  if (!dateStr) return null;
  try {
    const [year, month, day] = dateStr.split("-").map(Number);
    const [hour = 0, minute = 0] = (timeStr || "00:00").split(":").map(Number);
    const hourBranchId = getHourBranchId(hour);
    const solarDay = import_lunar_javascript2.Solar.fromYmd(year, month, day);
    const solarHms = import_lunar_javascript2.Solar.fromYmdHms(year, month, day, hour, minute, 0);
    const lunarDay = solarDay.getLunar();
    const lunarHms = solarHms.getLunar();
    const eightCharDay = lunarDay.getEightChar();
    const eightCharHms = lunarHms.getEightChar();
    const namCan = toViStem(eightCharHms.getYearGan());
    const namChi = toViBranch(eightCharHms.getYearZhi());
    const thangCan = toViStem(eightCharHms.getMonthGan());
    const thangChi = toViBranch(eightCharHms.getMonthZhi());
    const ngayCan = toViStem(eightCharDay.getDayGan());
    const ngayChi = toViBranch(eightCharDay.getDayZhi());
    const ngayCanId = STEM_BY_NAME[ngayCan]?.id ?? 0;
    const gioCanId = getHourStemId(ngayCanId, hourBranchId);
    const gioCan = HEAVENLY_STEMS[gioCanId]?.name ?? "?";
    const gioChi = EARTHLY_BRANCHES[hourBranchId]?.name ?? "?";
    const khongVong = getKhongVong(ngayCan, ngayChi);
    const shenSha = getDayShenSha(ngayCan, ngayChi);
    const prevJieQi = lunarHms.getPrevJieQi(true);
    const jieQiZh = prevJieQi?.getName?.() || "";
    const solarTermObj = SOLAR_TERM_BY_ZH[jieQiZh] || null;
    const lunarYear = lunarDay.getYear();
    const lunarMonth = lunarDay.getMonth();
    const lunarDayNum = lunarDay.getDay();
    const ngayChiObj = BRANCH_BY_NAME[ngayChi] || null;
    const thangChiObj = BRANCH_BY_NAME[thangChi] || null;
    return {
      // Năm
      namCan,
      namChi,
      namCanObj: STEM_BY_NAME[namCan] || null,
      namChiObj: BRANCH_BY_NAME[namChi] || null,
      // Tháng
      thangCan,
      thangChi,
      thangCanObj: STEM_BY_NAME[thangCan] || null,
      thangChiObj,
      // Ngày
      ngayCan,
      ngayChi,
      ngayCanObj: STEM_BY_NAME[ngayCan] || null,
      ngayChiObj,
      // Giờ
      gioCan,
      gioChi,
      gioCanObj: STEM_BY_NAME[gioCan] || null,
      gioChiObj: BRANCH_BY_NAME[gioChi] || null,
      // Nhật thần & Nguyệt lệnh
      nhatThan: ngayChiObj ? `${ngayChi}-${ngayChiObj.element}` : ngayChi,
      nguyetLenh: thangChiObj ? `${thangChi}-${thangChiObj.element}` : thangChi,
      // Tiết khí
      tietKhi: solarTermObj?.nameVi || jieQiZh || "",
      tietKhiEn: solarTermObj?.nameEn || "",
      solarTermObj,
      // Không Vong & Thần Sát (Lộc, Mã, Đào Hoa)
      khongVong,
      locChi: shenSha.locChi,
      maChi: shenSha.maChi,
      daoHoaChi: shenSha.daoHoaChi,
      // Âm lịch
      lunarDate: `${lunarYear}/${lunarMonth < 0 ? "(N)" + Math.abs(lunarMonth) : lunarMonth}/${lunarDayNum}`,
      // Hiển thị đầy đủ
      label: `${ngayCan} ${ngayChi}, ${thangCan} ${thangChi}, ${namCan} ${namChi}`
    };
  } catch (e) {
    console.error("getCanChiFromDate error:", e);
    return getFallbackCanChi(dateStr, timeStr);
  }
}
function getHourBranchId(hour) {
  if (hour === 23) return 0;
  return Math.floor((hour + 1) / 2) % 12;
}
function getHourStemId(dayStemId, hourBranchId) {
  const base = [0, 2, 4, 6, 8][dayStemId % 5];
  return (base + hourBranchId) % 10;
}
function getFallbackCanChi(dateStr, timeStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hour = 0] = (timeStr || "00:00").split(":").map(Number);
  const targetDate = new Date(y, m - 1, d);
  const baseDate = new Date(1900, 1, 20);
  const diffDays = Math.round((targetDate - baseDate) / 864e5);
  const ngayCanId = (diffDays % 10 + 10) % 10;
  const ngayChiId = (diffDays % 12 + 12) % 12;
  const ngayCan = HEAVENLY_STEMS[ngayCanId].name;
  const ngayChi = EARTHLY_BRANCHES[ngayChiId].name;
  const hourBranchId = getHourBranchId(hour);
  const gioCanId = getHourStemId(ngayCanId, hourBranchId);
  const khongVong = getKhongVong(ngayCan, ngayChi);
  const shenSha = getDayShenSha(ngayCan, ngayChi);
  const ngayChiObj = EARTHLY_BRANCHES[ngayChiId];
  return {
    namCan: "?",
    namChi: "?",
    thangCan: "?",
    thangChi: "?",
    ngayCan,
    ngayChi,
    ngayCanObj: HEAVENLY_STEMS[ngayCanId],
    ngayChiObj,
    gioCan: HEAVENLY_STEMS[gioCanId].name,
    gioChi: EARTHLY_BRANCHES[hourBranchId].name,
    gioCanObj: HEAVENLY_STEMS[gioCanId],
    gioChiObj: EARTHLY_BRANCHES[hourBranchId],
    nhatThan: `${ngayChi}-${ngayChiObj.element}`,
    nguyetLenh: "?",
    tietKhi: "",
    tietKhiEn: "",
    solarTermObj: null,
    khongVong,
    locChi: shenSha.locChi,
    maChi: shenSha.maChi,
    daoHoaChi: shenSha.daoHoaChi,
    lunarDate: "(t\xEDnh g\u1EA7n \u0111\xFAng)",
    label: `${ngayCan} ${ngayChi} (g\u1EA7n \u0111\xFAng)`,
    isFallback: true
  };
}

// ../IChingNow/iching/src/logic/napGiap.js
function getTrigramName(bits3) {
  const t = TRIGRAMS[bits3];
  return t ? t.nameVi : null;
}
function computeNapGiap(hexBinary) {
  if (!hexBinary || hexBinary.length !== 6) return [];
  const innerBits = hexBinary.slice(0, 3);
  const outerBits = hexBinary.slice(3, 6);
  const innerName = getTrigramName(innerBits);
  const outerName = getTrigramName(outerBits);
  if (!innerName || !outerName) return [];
  const innerChi = NAP_GIAP_CHI[innerName]?.inner || [];
  const outerChi = NAP_GIAP_CHI[outerName]?.outer || [];
  const innerCan = NAP_GIAP_CAN[innerName]?.inner || [];
  const outerCan = NAP_GIAP_CAN[outerName]?.outer || [];
  const result = [];
  for (let i = 0; i < 3; i++) {
    const chi = innerChi[i] || "?";
    const can = innerCan[i] || "?";
    const chiObj = BRANCH_BY_NAME[chi] || null;
    const canObj = STEM_BY_NAME[can] || null;
    result.push({
      index: i + 1,
      can,
      chi,
      chiObj,
      canObj,
      nguHanhHao: chiObj?.element || "?",
      displayLabel: `${can} ${chi}`,
      // e.g. "Giáp Tý"
      displayElement: chiObj?.element || "?"
      // e.g. "Thủy"
    });
  }
  for (let i = 0; i < 3; i++) {
    const chi = outerChi[i] || "?";
    const can = outerCan[i] || "?";
    const chiObj = BRANCH_BY_NAME[chi] || null;
    const canObj = STEM_BY_NAME[can] || null;
    result.push({
      index: i + 4,
      can,
      chi,
      chiObj,
      canObj,
      nguHanhHao: chiObj?.element || "?",
      displayLabel: `${can} ${chi}`,
      displayElement: chiObj?.element || "?"
    });
  }
  return result;
}

// ../IChingNow/iching/src/logic/lucThan.js
var LUC_THAN = {
  PHU_MAU: "Ph\u1EE5 M\u1EABu",
  TU_TON: "T\u1EED T\xF4n",
  QUAN_QUY: "Quan Qu\u1EF7",
  THE_TAI: "Th\xEA T\xE0i",
  HUYNH_DE: "Huynh \u0110\u1EC7"
};
function getLucThan(haoElement, cungElement) {
  if (!haoElement || !cungElement) return "?";
  if (haoElement === cungElement) {
    return LUC_THAN.HUYNH_DE;
  }
  const haoInfo = WU_XING[haoElement];
  if (!haoInfo) return "?";
  if (haoInfo.generates === cungElement) {
    return LUC_THAN.PHU_MAU;
  }
  if (haoInfo.overcomes === cungElement) {
    return LUC_THAN.QUAN_QUY;
  }
  if (haoInfo.generatedBy === cungElement) {
    return LUC_THAN.TU_TON;
  }
  if (haoInfo.overcomeBy === cungElement) {
    return LUC_THAN.THE_TAI;
  }
  return "?";
}
function computeLucThan(napGiapLines, cungElement) {
  return napGiapLines.map((line) => ({
    ...line,
    lucThan: getLucThan(line.nguHanhHao, cungElement)
  }));
}

// ../IChingNow/iching/src/logic/lucThu.js
function getLucThuStartIndex(ngayCan) {
  return LUC_THU_START[ngayCan] ?? 0;
}
function computeLucThu(ngayCan) {
  const startIdx = getLucThuStartIndex(ngayCan);
  return Array.from({ length: 6 }, (_, i) => LUC_THU[(startIdx + i) % 6]);
}
function attachLucThu(annotatedLines, ngayCan) {
  const thuList = computeLucThu(ngayCan);
  return annotatedLines.map((line) => ({
    ...line,
    lucThu: thuList[line.index - 1] || "?"
  }));
}

// ../IChingNow/iching/src/logic/phucThan.js
function computePhucThan(primaryAnnotated, palaceName, cungElement) {
  const result = {};
  const existingThans = new Set(primaryAnnotated.map((l) => l.lucThan).filter(Boolean));
  const allThans = Object.values(LUC_THAN);
  const missingThans = allThans.filter((t) => !existingThans.has(t));
  if (missingThans.length === 0) return result;
  const batThuanBinary = PALACES[palaceName]?.binary;
  if (!batThuanBinary) return result;
  const batThuanNapGiap = computeNapGiap(batThuanBinary);
  const batThuanAnnotated = batThuanNapGiap.map((line) => ({
    ...line,
    lucThan: getLucThan(line.nguHanhHao, cungElement)
  }));
  for (const missingThan of missingThans) {
    const batThuanLine = batThuanAnnotated.find((l) => l.lucThan === missingThan);
    if (!batThuanLine) continue;
    const targetLineIdx = batThuanLine.index;
    if (result[targetLineIdx]) continue;
    result[targetLineIdx] = {
      lucThan: missingThan,
      chi: batThuanLine.chi,
      can: batThuanLine.can,
      nguHanh: batThuanLine.nguHanhHao,
      displayLabel: batThuanLine.displayLabel
    };
  }
  return result;
}

// ../IChingNow/iching/src/data/hexagramDescriptions.js
var HEXAGRAM_DESCRIPTIONS = {
  // ─── Thượng Càn (1) ─────────────────────────────────────────────────────────
  "1-1": {
    id: 1,
    name: "Thu\u1EA7n C\xE0n",
    tong_quat: 'C\xE1t. \u0110\u1EA1i bi\u1EC3u cho s\u1EE9c m\u1EA1nh c\u1EE7a Tr\u1EDDi, s\u1EF1 kh\u1EDFi \u0111\u1EA7u v\u0129 \u0111\u1EA1i, ch\xEDnh tr\u1EF1c, c\u01B0\u01A1ng ki\u1EC7n. Th\u1EDDi c\u01A1 v\xF4 c\xF9ng m\u1EA1nh m\u1EBD nh\u01B0ng c\u1EA7n tr\xE1nh t\u1EF1 cao t\u1EF1 \u0111\u1EA1i, "kh\xE1ng long h\u1EEFu h\u1ED1i" (r\u1ED3ng bay qu\xE1 cao s\u1EBD c\xF3 h\u1ED1i h\u1EADn).',
    tinh_cam: "Nam gi\u1EDBi ch\u1EE7 \u0111\u1ED9ng, n\u1EEF gi\u1EDBi g\u1EB7p \u0111\u1ED1i ph\u01B0\u01A1ng m\u1EA1nh m\u1EBD. Ban \u0111\u1EA7u n\u1ED3ng nhi\u1EC7t nh\u01B0ng d\u1EC5 c\xF3 s\u1EF1 tranh ch\u1EA5p quy\u1EC1n l\u1EF1c, c\u1EA7n nh\u01B0\u1EDDng nh\u1ECBn nhau.",
    gia_dao: "Gia \u0111\xECnh c\xF3 gia phong nghi\xEAm t\xFAc, ng\u01B0\u1EDDi cha/ng\u01B0\u1EDDi ch\u1ED3ng gi\u1EEF vai tr\xF2 tr\u1EE5 c\u1ED9t. \u0110\xF4i khi h\u01A1i \u0111\u1ED9c \u0111o\xE1n, c\u1EA7n l\u1EAFng nghe \xFD ki\u1EBFn ng\u01B0\u1EDDi th\xE2n.",
    cong_viec: "C\u01A1 h\u1ED9i th\u0103ng ti\u1EBFn l\u1EDBn, r\u1EA5t t\u1ED1t cho vi\u1EC7c kh\u1EDFi nghi\u1EC7p, l\xE0m l\xE3nh \u0111\u1EA1o ho\u1EB7c tri\u1EC3n khai d\u1EF1 \xE1n m\u1EDBi. T\xE0i l\u1ED9c d\u1ED3i d\xE0o nh\u1EDD t\u1EF1 l\u1EF1c c\xE1nh sinh.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 \u0111\u1EA7u, n\xE3o, huy\u1EBFt \xE1p cao ho\u1EB7c ch\u1EE9ng n\xF3ng trong ng\u01B0\u1EDDi."
  },
  "1-2": {
    id: 10,
    name: "Thi\xEAn Tr\u1EA1ch L\xFD",
    tong_quat: 'B\xECnh h\xF2a. Mang h\xECnh t\u01B0\u1EE3ng "Gi\u1EABm \u0111u\xF4i c\u1ECDp", nh\u1EAFc nh\u1EDF h\xE0nh s\u1EF1 ph\u1EA3i c\u1EF1c k\u1EF3 gi\u1EEF l\u1EC5 ngh\u0129a, kh\xE9o l\xE9o v\xE0 bi\u1EBFt ng\u01B0\u1EDDi bi\u1EBFt ta th\xEC d\u1EEF s\u1EBD h\xF3a l\xE0nh.',
    tinh_cam: "C\xF3 kho\u1EA3ng c\xE1ch ho\u1EB7c th\u1EED th\xE1ch. C\u1EA7n t\xF4n tr\u1ECDng \u0111\u1ED1i ph\u01B0\u01A1ng, \u1EE9ng x\u1EED kh\xE9o l\xE9o, tr\xE1nh n\xF3ng n\u1EA3y d\u1EABn \u0111\u1EBFn \u0111\u1ED5 v\u1EE1.",
    gia_dao: "C\u1EA7n ch\xFA \xFD gi\u1EEF g\xECn l\u1EC5 ngh\u0129a gi\u1EEFa c\xE1c th\u1EBF h\u1EC7, tr\xE1nh n\xF3i n\u0103ng thi\u1EBFu ki\u1EC3m so\xE1t g\xE2y b\u1EA5t h\xF2a.",
    cong_viec: "\u0110ang \u0111\u1ED1i m\u1EB7t v\u1EDBi nhi\u1EC7m v\u1EE5 kh\xF3 kh\u0103n ho\u1EB7c c\u1EA5p tr\xEAn nghi\xEAm kh\u1EAFc. C\u1EE9 l\xE0m \u0111\xFAng b\u1ED5n ph\u1EADn, kh\xF4ng \u0111i \u0111\u01B0\u1EDDng t\u1EAFt th\xEC vi\u1EC7c s\u1EBD th\xE0nh. T\xE0i l\u1ED9c b\xECnh th\u01B0\u1EDDng.",
    suc_khoe: "\xC1p l\u1EF1c t\xE2m l\xFD cao, c\u0103ng th\u1EB3ng \u0111\u1EA7u \xF3c. Ch\xFA \xFD h\u1EC7 th\u1EA7n kinh v\xE0 c\xE1c ch\u1EA5n th\u01B0\u01A1ng ngo\u1EA1i l\u1EF1c."
  },
  "1-3": {
    id: 13,
    name: "Thi\xEAn H\u1ECFa \u0110\u1ED3ng Nh\xE2n",
    tong_quat: "\u0110\u1EA1i C\xE1t. Qu\u1EBB v\u1EC1 s\u1EF1 \u0111\u1ED3ng l\xF2ng, h\u1EE3p t\xE1c, bang giao v\xE0 k\u1EBFt th\xE2n b\xE8 b\u1EA1n. G\u1EB7p ng\u01B0\u1EDDi c\xF9ng ch\xED h\u01B0\u1EDBng th\xEC vi\u1EC7c l\u1EDBn m\u1EA5y c\u0169ng th\xE0nh.",
    tinh_cam: "R\u1EA5t t\u1ED1t. T\xECnh c\u1EA3m ti\u1EBFn tri\u1EC3n t\u1EEB t\xECnh b\u1EA1n l\xEAn t\xECnh y\xEAu, \u0111\xF4i b\xEAn c\xF3 s\u1EF1 th\u1EA5u hi\u1EC3u s\xE2u s\u1EAFc v\xE0 \u0111\u1ED3ng \u0111i\u1EC7u v\u1EC1 l\xFD t\u01B0\u1EDFng s\u1ED1ng.",
    gia_dao: "Gia \u0111\xECnh h\xF2a thu\u1EADn, th\u01B0\u1EDDng xuy\xEAn c\xF3 kh\xE1ch qu\xFD gh\xE9 th\u0103m ho\u1EB7c c\xF3 tin vui t\u1EEB h\u1ECD h\xE0ng.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho vi\u1EC7c l\xE0m \u0103n chung, l\u1EADp \u0111\u1ED9i nh\xF3m, k\xFD k\u1EBFt h\u1EE3p \u0111\u1ED3ng th\u01B0\u01A1ng m\u1EA1i. C\xF3 qu\xFD nh\xE2n ph\xF9 tr\u1EE3. T\xE0i l\u1ED9c hanh th\xF4ng nh\u1EDD t\u1EADp th\u1EC3.",
    suc_khoe: "S\u1EE9c kh\u1ECFe \u1ED5n \u0111\u1ECBnh, l\u01B0u \xFD m\u1ED9t ch\xFAt v\u1EC1 tim m\u1EA1ch ho\u1EB7c th\u1ECB l\u1EF1c."
  },
  "1-4": {
    id: 25,
    name: "Thi\xEAn L\xF4i V\xF4 V\u1ECDng",
    tong_quat: 'B\xECnh h\xF2a (C\u1EA9n tr\u1ECDng). \xDD ngh\u0129a l\xE0 "Kh\xF4ng \u0111\u01B0\u1EE3c l\xE0m li\u1EC1u", ph\u1EA3i thu\u1EADn theo t\u1EF1 nhi\xEAn v\xE0 lu\u1EADt ph\xE1p. \u0110\u1EC1 ph\xF2ng tai bay v\u1EA1 gi\xF3 b\u1EA5t ng\u1EDD ngo\xE0i t\u1EA7m ki\u1EC3m so\xE1t.',
    tinh_cam: "\u0110\u1EEBng g\u01B0\u1EE3ng \xE9p. H\xE3y \u0111\u1EC3 t\xECnh c\u1EA3m ti\u1EBFn tri\u1EC3n t\u1EF1 nhi\xEAn. Tr\xE1nh ghen tu\xF4ng v\xF4 c\u1EDB ho\u1EB7c mong c\u1EA7u qu\xE1 m\u1EE9c.",
    gia_dao: "C\xF3 nh\u1EEFng chuy\u1EC7n nh\u1ECF nh\u1EB7t ph\xE1t sinh b\u1EA5t ng\u1EDD g\xE2y lo l\u1EAFng. C\u1EA7n gi\u1EEF b\xECnh t\u0129nh x\u1EED l\xFD n\u1ED9i b\u1ED9.",
    cong_viec: "Gi\u1EEF nguy\xEAn tr\u1EA1ng, l\xE0m t\u1ED1t vi\u1EC7c hi\u1EC7n t\u1EA1i, tuy\u1EC7t \u0111\u1ED1i kh\xF4ng \u0111\u1EA7u t\u01B0 m\u1EA1o hi\u1EC3m ho\u1EB7c k\xFD k\u1EBFt c\xE1c th\u01B0\u01A1ng v\u1EE5 m\u01A1 h\u1ED3. T\xE0i l\u1ED9c d\u1EC5 b\u1ECB hao h\u1EE5t ngo\xE0i d\u1EF1 t\xEDnh.",
    suc_khoe: "Ph\xF2ng tr\xE1nh tai n\u1EA1n b\u1EA5t ng\u1EDD khi \u0111i l\u1EA1i. Ch\xFA \xFD c\xE1c b\u1EC7nh ph\xE1t t\xE1c nhanh nh\u01B0 c\u1EA3m s\u1ED1t, ng\u1ED9 \u0111\u1ED9c."
  },
  "1-5": {
    id: 44,
    name: "Thi\xEAn Phong C\u1EA5u",
    tong_quat: "Hung (X\u1EA5u). Mang \u0111i\u1EC1m b\xE1o v\u1EC1 s\u1EF1 c\u1EA5u k\u1EBFt ng\u1EA7m, ti\u1EC3u nh\xE2n \u1EA9n n\u1EA5p ho\u1EB7c m\u1ED9t th\u1EBF l\u1EF1c ti\xEAu c\u1EF1c b\u1EA5t ng\u1EDD xu\u1EA5t hi\u1EC7n ph\xE1 ho\u1EA1i t\u1EEB b\xEAn trong.",
    tinh_cam: "K\xE9m b\u1EC1n v\u1EEFng. \u0110\u1EC1 ph\xF2ng c\xF3 ng\u01B0\u1EDDi th\u1EE9 ba xen v\xE0o ho\u1EB7c m\u1ED1i quan h\u1EC7 t\xECnh c\u1EA3m d\u1EF1a tr\xEAn l\u1EE3i \xEDch v\u1EADt ch\u1EA5t, thi\u1EBFu ch\xE2n th\xE0nh.",
    gia_dao: "B\u1EA5t an. Trong nh\xE0 c\xF3 s\u1EF1 r\u1EA1n n\u1EE9t ng\u1EA7m, c\xE1c th\xE0nh vi\xEAn nghi k\u1EF5 l\u1EABn nhau ho\u1EB7c c\xF3 ng\u01B0\u1EDDi ngo\xE0i gi\xE8m pha.",
    cong_viec: "\u0110\u1EC1 ph\xF2ng ti\u1EC3u nh\xE2n h\xE3m h\u1EA1i, c\u01B0\u1EDBp c\xF4ng ho\u1EB7c \u0111\u1ED1i t\xE1c l\u1EADt k\xE8o ph\xFAt ch\xF3t. Kh\xF4ng n\xEAn tin l\u1EDDi h\u1EE9a h\u1EB9n ngon ng\u1ECDt. T\xE0i l\u1ED9c k\xE9m, d\u1EC5 m\u1EA5t m\xE1t.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh l\xE2y nhi\u1EC5m, b\u1EC7nh v\u1EC1 \u0111\u01B0\u1EDDng h\xF4 h\u1EA5p ho\u1EB7c suy nh\u01B0\u1EE3c c\u01A1 th\u1EC3."
  },
  "1-6": {
    id: 6,
    name: "Thi\xEAn Th\u1EE7y T\u1EE5ng",
    tong_quat: '\u0110\u1EA1i Hung. Ch\u1EE7 v\u1EC1 tranh ch\u1EA5p, c\xE3i v\xE3, ki\u1EC7n t\u1EE5ng, b\u1EA5t h\xF2a s\xE2u s\u1EAFc. "D\u1EE5c t\u1ED1c b\u1EA5t \u0111\u1EA1t", c\xE0ng c\u1ED1 tranh th\u1EAFng thua th\xEC c\xE0ng r\u01B0\u1EDBc h\u1ECDa v\xE0o th\xE2n.',
    tinh_cam: "R\u1EA1n n\u1EE9t gay g\u1EAFt. \u0110\xF4i b\xEAn th\u01B0\u1EDDng xuy\xEAn tranh lu\u1EADn, kh\xF4ng ai nh\u01B0\u1EDDng ai, c\xF3 nguy c\u01A1 \u0111\u1ED5 v\u1EE1 ho\u1EB7c \u0111\u01B0a nhau ra ph\xE1p l\xFD.",
    gia_dao: "Gia \u0111\xECnh x\xE1o tr\u1ED9n, tranh ch\u1EA5p t\xE0i s\u1EA3n ho\u1EB7c \u0111\u1EA5t \u0111ai gi\u1EEFa c\xE1c th\xE0nh vi\xEAn.",
    cong_viec: "G\u1EB7p r\u1EAFc r\u1ED1i l\u1EDBn v\u1EC1 th\u1EE7 t\u1EE5c ph\xE1p l\xFD, h\u1EE3p \u0111\u1ED3ng ho\u1EB7c b\u1ECB \u0111\u1ED3ng nghi\u1EC7p c\xF4 l\u1EADp. Tr\xE1nh k\xFD k\u1EBFt hay \u0111\u1EA7u t\u01B0 v\xE0o l\xFAc n\xE0y. T\xE0i l\u1ED9c hao t\u1ED5n nghi\xEAm tr\u1ECDng.",
    suc_khoe: "Th\u1EA7n kinh c\u0103ng th\u1EB3ng qu\xE1 \u0111\u1ED9 g\xE2y suy nh\u01B0\u1EE3c, ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 h\u1EC7 b\xE0i ti\u1EBFt ho\u1EB7c m\u1EA5t ng\u1EE7 k\xE9o d\xE0i."
  },
  "1-7": {
    id: 33,
    name: "Thi\xEAn S\u01A1n \u0110\u1ED9n",
    tong_quat: 'B\xECnh h\xF2a. \xDD ngh\u0129a l\xE0 "R\xFAt lui, \u1EA9n n\xE1u". Th\u1EDDi c\u01A1 ch\u01B0a t\u1EDBi, c\xE0ng ti\u1EBFn l\xEAn c\xE0ng g\u1EB7p nguy hi\u1EC3m, l\xF9i l\u1EA1i m\u1ED9t b\u01B0\u1EDBc \u0111\u1EC3 b\u1EA3o to\xE0n l\u1EF1c l\u01B0\u1EE3ng m\u1EDBi l\xE0 th\u01B0\u1EE3ng s\xE1ch.',
    tinh_cam: "Tr\u1EA7m l\u1EAFng. M\u1ED1i quan h\u1EC7 c\xF3 d\u1EA5u hi\u1EC7u ngu\u1ED9i l\u1EA1nh, \u0111\xF4i b\xEAn c\u1EA7n kh\xF4ng gian ri\xEAng \u0111\u1EC3 suy ngh\u0129 l\u1EA1i, kh\xF4ng n\xEAn th\xFAc \xE9p.",
    gia_dao: "Y\xEAn t\u0129nh nh\u01B0ng thi\u1EBFu s\u1EF1 k\u1EBFt n\u1ED1i. C\u1EA7n quan t\xE2m \u0111\u1EBFn t\xE2m t\u01B0 c\u1EE7a con c\xE1i ho\u1EB7c ng\u01B0\u1EDDi l\u1EDBn tu\u1ED5i nhi\u1EC1u h\u01A1n.",
    cong_viec: "Kh\xF4ng th\xEDch h\u1EE3p \u0111\u1EC3 kh\u1EDFi nghi\u1EC7p hay \u0111\u1ED5i vi\u1EC7c. H\xE3y l\xE0m t\u1ED1t vi\u1EC7c c\u0169 v\xE0 chu\u1EA9n b\u1ECB n\u0103ng l\u1EF1c ng\u1EA7m. T\xE0i l\u1ED9c d\u1EADm ch\xE2n t\u1EA1i ch\u1ED7.",
    suc_khoe: "C\u1EA7n ngh\u1EC9 ng\u01A1i, \u0111i du l\u1ECBch ho\u1EB7c thi\u1EC1n \u0111\u1ECBnh \u0111\u1EC3 ph\u1EE5c h\u1ED3i n\u0103ng l\u01B0\u1EE3ng. Ch\xFA \xFD x\u01B0\u01A1ng kh\u1EDBp."
  },
  "1-8": {
    id: 12,
    name: "Thi\xEAn \u0110\u1ECBa B\u0129",
    tong_quat: "Hung. Th\u1EDDi k\u1EF3 b\u1EBF t\u1EAFc, \xE2m d\u01B0\u01A1ng kh\xF4ng giao h\xF2a, ti\u1EC3u nh\xE2n \u0111\u1EAFc th\u1EBF, qu\xE2n t\u1EED ph\u1EA3i ch\u1ECBu \u1EA9n m\xECnh. M\u1ECDi vi\u1EC7c \u0111\u1EC1u b\u1ECB tr\xEC tr\u1EC7, t\u1EAFc ngh\u1EBDn.",
    tinh_cam: "\u0110\u1ED3ng s\xE0ng d\u1ECB m\u1ED9ng. \u0110\xF4i b\xEAn kh\xF4ng t\xECm \u0111\u01B0\u1EE3c ti\u1EBFng n\xF3i chung, giao ti\u1EBFp b\u1ECB \u0111\xF3ng b\u0103ng, c\u1EA3m gi\xE1c xa c\xE1ch d\xF9 \u1EDF c\u1EA1nh nhau.",
    gia_dao: "M\u1EA5t h\xF2a kh\xED nghi\xEAm tr\u1ECDng, c\xE1c th\xE0nh vi\xEAn c\xF4 l\u1EADp l\u1EABn nhau, thi\u1EBFu s\u1EF1 chia s\u1EBB v\xE0 c\u1EA3m th\xF4ng.",
    cong_viec: "D\u1EF1 \xE1n b\u1ECB \u0111\xECnh tr\u1EC7, h\xE0ng h\xF3a t\u1ED3n \u0111\u1ECDng, \u0111\u1EA7u t\u01B0 thua l\u1ED7. \u0110\u1EC1 ph\xF2ng b\u1ECB c\u1EAFt gi\u1EA3m nh\xE2n s\u1EF1 ho\u1EB7c c\xF4ng ty g\u1EB7p kh\u1EE7ng ho\u1EA3ng. T\xE0i l\u1ED9c c\u1EA1n ki\u1EC7t.",
    suc_khoe: "\u0110\u1EC1 ph\xF2ng c\xE1c b\u1EC7nh m\xE3n t\xEDnh t\xE1i ph\xE1t, c\u01A1 th\u1EC3 u\u1EC3 o\u1EA3i, thi\u1EBFu s\u1EE9c s\u1ED1ng."
  },
  // ─── Thượng Đoài (2) ────────────────────────────────────────────────────────
  "2-1": {
    id: 43,
    name: "Tr\u1EA1ch Thi\xEAn Qu\u1EA3i",
    tong_quat: "B\xECnh h\xF2a (C\u1EA9n tr\u1ECDng). Mang h\xECnh t\u01B0\u1EE3ng v\u1EE1 \u0111\xEA, t\xEDch t\u1EE5 \u0111\u1EBFn m\u1EE9c ph\u1EA3i quy\u1EBFt li\u1EC7t gi\u1EA3i quy\u1EBFt, c\u1EAFt \u0111\u1EE9t c\xE1i x\u1EA5u. C\u1EA7n h\xE0nh \u0111\u1ED9ng d\u1EE9t kho\xE1t nh\u01B0ng ph\u1EA3i kh\xE9o l\xE9o, tr\xE1nh d\xF9ng b\u1EA1o l\u1EF1c.",
    tinh_cam: "\u0110\u1ED1i m\u1EB7t v\u1EDBi quy\u1EBFt \u0111\u1ECBnh d\u1EE9t kho\xE1t (ho\u1EB7c l\xE0 ti\u1EBFn t\u1EDBi h\xF4n nh\xE2n, ho\u1EB7c l\xE0 chia tay \u0111\u1EC3 gi\u1EA3i tho\xE1t). Kh\xF4ng n\xEAn d\xE2y d\u01B0a.",
    gia_dao: "C\xF3 m\xE2u thu\u1EABn t\xEDch t\u1EE5 l\xE2u ng\xE0y nay b\u1ED9c ph\xE1t. C\u1EA7n ng\u1ED3i l\u1EA1i gi\u1EA3i quy\u1EBFt m\u1ED9t l\u1EA7n cho d\u1EE9t \u0111i\u1EC3m.",
    cong_viec: "Th\u1EDDi \u0111i\u1EC3m ph\u1EA3i thanh l\u1ECDc nh\xE2n s\u1EF1, gi\u1EA3i quy\u1EBFt n\u1EE3 x\u1EA5u ho\u1EB7c d\u1EE9t kho\xE1t ch\u1EA5m d\u1EE9t c\xE1c d\u1EF1 \xE1n thua l\u1ED7. T\xE0i l\u1ED9c c\xF3 s\u1EF1 bi\u1EBFn \u0111\u1ED9ng l\u1EDBn.",
    suc_khoe: "C\u1EA7n th\u1EADn c\xE1c b\u1EC7nh li\xEAn quan \u0111\u1EBFn huy\u1EBFt \xE1p, xu\u1EA5t huy\u1EBFt ho\u1EB7c v\u1EBFt th\u01B0\u01A1ng h\u1EDF."
  },
  "2-2": {
    id: 58,
    name: "Thu\u1EA7n \u0110o\xE0i",
    tong_quat: 'C\xE1t. Mang \u0111i\u1EC1m l\xE0nh v\u1EC1 s\u1EF1 vui v\u1EBB, giao ti\u1EBFp t\u1ED1t, h\xF2a h\u1EE3p v\xE0 c\xF3 qu\xFD nh\xE2n tr\u1EE3 gi\xFAp. Tuy nhi\xEAn c\u1EA7n \u0111\u1EC1 ph\xF2ng "vui qu\xE1 h\xF3a l\u01A1 l\xE0", n\xF3i d\xE0i n\xF3i dai th\xE0nh n\xF3i d\u1EA1i.',
    tinh_cam: "R\u1EA5t t\u1ED1t. T\xECnh c\u1EA3m \u0111\xF4i l\u1EE9a ng\u1ECDt ng\xE0o, th\u1EA5u hi\u1EC3u, c\xF3 nhi\u1EC1u cu\u1ED9c tr\xF2 chuy\u1EC7n l\xE3ng m\u1EA1n. Ng\u01B0\u1EDDi \u0111\u1ED9c th\xE2n d\u1EC5 g\u1EB7p \u0111\u1ED1i t\u01B0\u1EE3ng qua giao l\u01B0u b\xE8 b\u1EA1n.",
    gia_dao: "H\xF2a thu\u1EADn. Gia \u0111\xECnh ng\u1EADp tr\xE0n ti\u1EBFng c\u01B0\u1EDDi, m\xE2u thu\u1EABn c\u0169 \u0111\u01B0\u1EE3c gi\u1EA3i quy\u1EBFt tri\u1EC7t \u0111\u1EC3 th\xF4ng qua chia s\u1EBB th\u1EB3ng th\u1EAFn.",
    cong_viec: "Hanh th\xF4ng. Thu\u1EADn l\u1EE3i cho c\xE1c c\xF4ng vi\u1EC7c li\xEAn quan \u0111\u1EBFn \u0111\xE0m ph\xE1n, ngo\u1EA1i giao, b\xE1n h\xE0ng ho\u1EB7c thuy\u1EBFt tr\xECnh. T\xE0i l\u1ED9c \u1EDF m\u1EE9c kh\xE1, c\xF3 l\u1ED9c \u0103n u\u1ED1ng.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 h\u1EC7 h\xF4 h\u1EA5p, cu\u1ED1ng h\u1ECDng ho\u1EB7c r\u0103ng mi\u1EC7ng. Tinh th\u1EA7n vui v\u1EBB gi\xFAp b\u1EC7nh mau ph\u1EE5c h\u1ED3i."
  },
  "2-3": {
    id: 49,
    name: "Tr\u1EA1ch H\u1ECFa C\xE1ch",
    tong_quat: 'C\xE1t (C\u1EA3i c\xE1ch). \xDD ngh\u0129a l\xE0 "Thay \u0111\u1ED5i, c\xE1ch t\xE2n". Th\u1EDDi \u0111i\u1EC3m c\u0169 \u0111\xE3 qua, b\u1EAFt bu\u1ED9c ph\u1EA3i l\u1ED9t x\xE1c, \u0111\u1ED5i m\u1EDBi t\u01B0 duy v\xE0 ph\u01B0\u01A1ng ph\xE1p th\xEC m\u1EDBi \u0111\u1EA1i c\xE1t.',
    tinh_cam: "C\xF3 s\u1EF1 thay \u0111\u1ED5i l\u1EDBn. C\xF3 th\u1EC3 l\xE0 b\u01B0\u1EDBc ngo\u1EB7t chuy\u1EC3n t\u1EEB ng\u01B0\u1EDDi y\xEAu th\xE0nh v\u1EE3 ch\u1ED3ng, ho\u1EB7c r\u0169 b\u1ECF m\u1ED1i quan h\u1EC7 \u0111\u1ED9c h\u1EA1i \u0111\u1EC3 b\u1EAFt \u0111\u1EA7u cu\u1ED9c s\u1ED1ng m\u1EDBi.",
    gia_dao: "Thay \u0111\u1ED5i n\u1EBFp s\u1ED1ng, s\u1EEDa sang l\u1EA1i nh\xE0 c\u1EEDa ho\u1EB7c chuy\u1EC3n ch\u1ED7 \u1EDF m\u1EDBi.",
    cong_viec: "R\u1EA5t t\u1ED1t cho vi\u1EC7c \u0111\u1ED5i vi\u1EC7c, nh\u1EA3y ng\xE0nh, thay \u0111\u1ED5i chi\u1EBFn l\u01B0\u1EE3c kinh doanh ho\u1EB7c \xE1p d\u1EE5ng c\xF4ng ngh\u1EC7 m\u1EDBi v\xE0o qu\u1EA3n l\xFD. T\xE0i l\u1ED9c chuy\u1EC3n bi\u1EBFn t\xEDch c\u1EF1c.",
    suc_khoe: "C\u01A1 th\u1EC3 \u0111ang trong giai \u0111o\u1EA1n \u0111\xE0o th\u1EA3i \u0111\u1ED9c t\u1ED1, ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 da ho\u1EB7c n\u1ED9i ti\u1EBFt."
  },
  "2-4": {
    id: 17,
    name: "Tr\u1EA1ch L\xF4i T\xF9y",
    tong_quat: 'C\xE1t. \xDD ngh\u0129a l\xE0 "Thu\u1EADn theo, t\xF9y duy\xEAn". Kh\xF4ng n\xEAn c\u1ED1 ch\u1EA5p \u0111i ng\u01B0\u1EE3c l\u1EA1i xu th\u1EBF, h\xE3y l\u1EAFng nghe \xFD ki\u1EBFn s\u1ED1 \u0111\xF4ng v\xE0 thu\u1EADn theo ho\xE0n c\u1EA3nh \u0111\u1EC3 \u0111\u1EA1t th\xE0nh c\xF4ng.',
    tinh_cam: "H\xF2a h\u1EE3p. \u0110\xF4i b\xEAn bi\u1EBFt chi\u1EC1u chu\u1ED9ng v\xE0 t\xF4n tr\u1ECDng s\u1EDF th\xEDch c\u1EE7a nhau. T\xECnh c\u1EA3m ti\u1EBFn tri\u1EC3n \xEAm \u0111\u1EC1m, kh\xF4ng s\xF3ng gi\xF3.",
    gia_dao: "V\u1EE3 ch\u1ED3ng \u0111\u1ED3ng l\xF2ng, con c\xE1i ngoan ngo\xE3n bi\u1EBFt v\xE2ng l\u1EDDi cha m\u1EB9. Cu\u1ED9c s\u1ED1ng b\xECnh y\xEAn.",
    cong_viec: "Thu\u1EADn l\u1EE3i khi l\xE0m vi\u1EC7c nh\xF3m, n\u01B0\u01A1ng theo s\u1EE9c c\u1EE7a ng\u01B0\u1EDDi m\u1EA1nh h\u01A1n ho\u1EB7c \u0111i theo xu h\u01B0\u1EDBng th\u1ECB tr\u01B0\u1EDDng \u0111ang th\u1ECBnh h\xE0nh. T\xE0i l\u1ED9c \u1ED5n \u0111\u1ECBnh.",
    suc_khoe: "S\u1EE9c kh\u1ECFe kh\xE1 t\u1ED1t, tinh th\u1EA7n tho\u1EA3i m\xE1i. Ch\xFA \xFD ngh\u1EC9 ng\u01A1i \u0111i\u1EC1u \u0111\u1ED9, tr\xE1nh th\u1EE9c khuya."
  },
  "2-5": {
    id: 28,
    name: "Tr\u1EA1ch Phong \u0110\u1EA1i Qu\xE1",
    tong_quat: 'Hung. H\xECnh t\u01B0\u1EE3ng "C\xE2y c\u1ED9t nh\xE0 b\u1ECB cong", g\xE1nh n\u1EB7ng qu\xE1 t\u1EA3i v\u01B0\u1EE3t m\u1EE9c ch\u1ECBu \u0111\u1EF1ng. M\u1ECDi vi\u1EC7c \u0111ang \u0111i \u0111\u1EBFn gi\u1EDBi h\u1EA1n nguy hi\u1EC3m, d\u1EC5 b\u1ECB s\u1EE5p \u0111\u1ED5 n\u1EBFu c\u1ED1 r\u01B0\u1EDBn.',
    tinh_cam: "\xC1p l\u1EF1c n\u1EB7ng n\u1EC1. \u0110\xF4i b\xEAn c\xF3 qu\xE1 nhi\u1EC1u g\xE1nh n\u1EB7ng v\u1EC1 ti\u1EC1n b\u1EA1c ho\u1EB7c \u0111\u1ECBnh ki\u1EBFn gia \u0111\xECnh, d\u1EC5 d\u1EABn \u0111\u1EBFn m\u1EC7t m\u1ECFi, mu\u1ED1n bu\xF4ng xu\xF4i.",
    gia_dao: "Tr\u1EE5 c\u1ED9t gia \u0111\xECnh \u0111ang g\u1EB7p kh\u1EE7ng ho\u1EA3ng l\u1EDBn. Chi ti\xEAu v\u01B0\u1EE3t qu\xE1 thu nh\u1EADp, c\xF3 nguy c\u01A1 n\u1EE3 n\u1EA7n.",
    cong_viec: "C\xF4ng vi\u1EC7c qu\xE1 t\u1EA3i, \xE1p l\u1EF1c ch\u1EC9 ti\xEAu qu\xE1 cao, nguy c\u01A1 th\u1EA5t b\u1EA1i l\u1EDBn do t\xEDnh to\xE1n sai n\u0103ng l\u1EF1c th\u1EF1c t\u1EBF. Tuy\u1EC7t \u0111\u1ED1i kh\xF4ng \xF4m \u0111\u1ED3m th\xEAm vi\u1EC7c. T\xE0i l\u1ED9c hao h\u1EE5t.",
    suc_khoe: "Nguy c\u01A1 suy nh\u01B0\u1EE3c c\u01A1 th\u1EC3 nghi\xEAm tr\u1ECDng do l\xE0m vi\u1EC7c qu\xE1 s\u1EE9c, ch\xFA \xFD h\u1EC7 x\u01B0\u01A1ng kh\u1EDBp v\xE0 c\u1ED9t s\u1ED1ng."
  },
  "2-6": {
    id: 47,
    name: "Tr\u1EA1ch Th\u1EE7y Kh\u1ED1n",
    tong_quat: '\u0110\u1EA1i Hung. Qu\u1EBB x\u1EA5u nh\u1EA5t v\u1EC1 m\u1EB7t t\xE0i l\u1ED9c v\xE0 danh ti\u1EBFng. \xDD ngh\u0129a l\xE0 "B\u1ECB v\xE2y kh\u1ED1n, c\u1EA1n ki\u1EC7t" (\u0111\u1EA7m l\u1EA7y kh\xF4ng c\xF3 n\u01B0\u1EDBc). L\xFAc n\xE0y n\xF3i ch\u1EB3ng ai tin, l\xE0m g\xEC c\u0169ng b\u1ECB tr\xF3i bu\u1ED9c.',
    tinh_cam: "Kh\u1ED1n \u0111\u1ED1n. T\xECnh c\u1EA3m b\u1ECB gia \u0111\xECnh c\u1EA5m c\u1EA3n ho\u1EB7c g\u1EB7p \xE1p l\u1EF1c r\u1EA5t l\u1EDBn t\u1EEB ngh\xE8o kh\xF3 t\xE0i ch\xEDnh. \u0110\xF4i b\xEAn d\u1EC5 n\u1EA3y sinh ch\xE1n n\u1EA3n.",
    gia_dao: "Kinh t\u1EBF gia \u0111\xECnh ki\u1EC7t qu\u1EC7, th\u01B0\u1EDDng xuy\xEAn x\u1EA3y ra c\xE3i v\xE3 v\xEC \xE1p l\u1EF1c c\u01A1m \xE1o g\u1EA1o ti\u1EC1n.",
    cong_viec: "B\xF3i ph\u1EA3i qu\u1EBB n\xE0y th\xEC n\u1EE3 n\u1EA7n d\u1EC5 b\u1EE7a v\xE2y, d\u1EF1 \xE1n \u0111\xF3ng b\u0103ng, kh\xF4ng c\xF3 v\u1ED1n quay v\xF2ng. \u0110\u1EC1 ph\xF2ng tai ti\u1EBFng, th\u1ECB phi gi\xE8m pha. N\xEAn ng\u1ED3i y\xEAn ph\xF2ng th\u1EE7, tr\xE1nh v\u1EABy v\xF9ng.",
    suc_khoe: "C\u01A1 th\u1EC3 thi\u1EBFu n\u01B0\u1EDBc, ch\xFA \xFD h\u1EC7 b\xE0i ti\u1EBFt, th\u1EADn v\xE0 c\xE1c b\u1EC7nh do suy gi\u1EA3m mi\u1EC5n d\u1ECBch."
  },
  "2-7": {
    id: 31,
    name: "Tr\u1EA1ch S\u01A1n H\xE0m",
    tong_quat: '\u0110\u1EA1i C\xE1t. Qu\u1EBB ch\u1EE7 v\u1EC1 s\u1EF1 "C\u1EA7m th\xF4ng, giao c\u1EA3m", s\u1EE9c h\xFAt t\u1EF1 nhi\xEAn gi\u1EEFa nam v\xE0 n\u1EEF, s\u1EF1 t\u01B0\u01A1ng t\xE1c h\xE0i h\xF2a gi\u1EEFa v\u1EA1n v\u1EADt. M\u1ECDi vi\u1EC7c ti\u1EBFn tri\u1EC3n nh\u1EDD s\u1EF1 ch\xE2n th\xE0nh.',
    tinh_cam: "Tuy\u1EC7t v\u1EDDi. T\xECnh y\xEAu \u0111\xF4i l\u1EE9a n\u1ED3ng ch\xE1y, c\xF3 s\u1EE9c h\xFAt m\xE3nh li\u1EC7t v\u1EDBi nhau. Qu\u1EBB n\xE0y xem v\u1EC1 t\xECnh duy\xEAn l\xE0 t\u1ED1t nh\u1EA5t, d\u1EC5 th\xE0nh \u0111\xF4i b\u1EA1n \u0111\u1EDDi.",
    gia_dao: "V\u1EE3 ch\u1ED3ng th\u1EA5u hi\u1EC3u, y\xEAu th\u01B0\u01A1ng nhau, kh\xF4ng kh\xED gia \u0111\xECnh \u1EA5m \xE1p, h\u1EA1nh ph\xFAc.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho vi\u1EC7c \u0111\xE0m ph\xE1n k\xFD k\u1EBFt, l\xE0m vi\u1EC7c v\u1EDBi kh\xE1ch h\xE0ng b\u1EB1ng th\xE1i \u0111\u1ED9 ch\xE2n th\xE0nh s\u1EBD thu v\u1EC1 k\u1EBFt qu\u1EA3 v\u01B0\u1EE3t mong \u0111\u1EE3i. T\xE0i l\u1ED9c hanh th\xF4ng.",
    suc_khoe: "S\u1EE9c kh\u1ECFe t\u1ED1t, tinh th\u1EA7n vui t\u01B0\u01A1i ph\u1EA5n kh\u1EDFi."
  },
  "2-8": {
    id: 45,
    name: "Tr\u1EA1ch \u0110\u1ECBa T\u1EE5y",
    tong_quat: 'C\xE1t. \xDD ngh\u0129a l\xE0 "T\u1EE5 h\u1ECDp, nh\xF3m h\u1ECDp". N\u01A1i n\xE0o c\xF3 n\u01B0\u1EDBc \u0111\u1EA7m b\u1ED3i \u0111\u1EAFp cho \u0111\u1EA5t th\xEC v\u1EA1n v\u1EADt t\u1EE5 v\u1EC1 \u0111\xF4ng \u0111\xFAc. Thu\u1EADn l\u1EE3i cho c\xE1c ho\u1EA1t \u0111\u1ED9ng mang t\xEDnh c\u1ED9ng \u0111\u1ED3ng, h\u1ED9i nh\xF3m.',
    tinh_cam: "T\u1ED1t. \u0110\xF4i b\xEAn c\xF3 xu h\u01B0\u1EDBng th\xEDch c\xF4ng khai t\xECnh c\u1EA3m v\u1EDBi b\u1EA1n b\xE8, gia \u0111\xECnh. Ng\u01B0\u1EDDi \u0111\u1ED9c th\xE2n d\u1EC5 t\xECm th\u1EA5y n\u1EEDa kia t\u1EA1i c\xE1c s\u1EF1 ki\u1EC7n \u0111\xF4ng ng\u01B0\u1EDDi.",
    gia_dao: "Gia \u0111\xECnh c\xF3 d\u1ECBp t\u1EE5 h\u1ECDp \u0111\xF4ng \u0111\u1EE7 (gi\u1ED7 ch\u1EA1p, l\u1EC5 t\u1EBFt, h\u1EF7 s\u1EF1), h\u1ECD h\xE0ng sum v\u1EA7y, \u0111o\xE0n k\u1EBFt.",
    cong_viec: "R\u1EA5t t\u1ED1t cho vi\u1EC7c g\u1ECDi v\u1ED1n, tuy\u1EC3n d\u1EE5ng nh\xE2n s\u1EF1, th\xE0nh l\u1EADp c\xF4ng ty ho\u1EB7c m\u1EDF r\u1ED9ng m\u1EA1ng l\u01B0\u1EDBi kinh doanh. T\xE0i l\u1ED9c d\u1ED3i d\xE0o nh\u1EDD bi\u1EBFt t\u1EADn d\u1EE5ng s\u1EE9c m\u1EA1nh \u0111\xE1m \u0111\xF4ng.",
    suc_khoe: "S\u1EE9c kh\u1ECFe \u1ED5n \u0111\u1ECBnh, l\u01B0u \xFD ch\u1EBF \u0111\u1ED9 \u0103n u\u1ED1ng khi tham gia ti\u1EC7c t\xF9ng \u0111\xF4ng ng\u01B0\u1EDDi \u0111\u1EC3 tr\xE1nh t\u0103ng c\xE2n ho\u1EB7c \u0111au d\u1EA1 d\xE0y."
  },
  // ─── Thượng Ly (3) ──────────────────────────────────────────────────────────
  "3-1": {
    id: 14,
    name: "H\u1ECFa Thi\xEAn \u0110\u1EA1i H\u1EEFu",
    tong_quat: '\u0110\u1EA1i C\xE1t. H\xECnh t\u01B0\u1EE3ng "M\u1EB7t tr\u1EDDi t\u1ECFa s\xE1ng tr\xEAn cao", v\u1EA1n v\u1EADt \u0111\u1EC1u \u0111\u01B0\u1EE3c s\u01B0\u1EDFi \u1EA5m v\xE0 h\u01B0\u1EDFng l\u1EE3i. Qu\u1EBB ch\u1EE7 v\u1EC1 s\u1EF1 s\u1EDF h\u1EEFu l\u1EDBn, gi\xE0u c\xF3, th\u1ECBnh v\u01B0\u1EE3ng v\xE0 c\xF3 danh ti\u1EBFng l\u1EABy l\u1EEBng.',
    tinh_cam: "R\u1EA5t t\u1ED1t \u0111\u1EB9p. M\u1ED1i quan h\u1EC7 c\xF4ng khai, \u0111\u01B0\u1EE3c m\u1ECDi ng\u01B0\u1EDDi \u1EE7ng h\u1ED9 v\xE0 ch\xFAc ph\xFAc. \u0110\u1ED1i ph\u01B0\u01A1ng c\xF3 \u0111i\u1EC1u ki\u1EC7n t\u1ED1t ho\u1EB7c t\xEDnh c\xE1ch h\xE0o s\u1EA3ng, t\u1ECFa s\xE1ng.",
    gia_dao: "Gia \u0111\xECnh h\u01B0ng v\u01B0\u1EE3ng, sung t\xFAc v\u1EC1 v\u1EADt ch\u1EA5t, con c\xE1i \u0111\u1ED7 \u0111\u1EA1t ho\u1EB7c \u0111em l\u1EA1i v\u1EBB vang cho d\xF2ng h\u1ECD.",
    cong_viec: "Th\u1EDDi k\u1EF3 \u0111\u1EC9nh cao c\u1EE7a s\u1EF1 nghi\u1EC7p. \u0110\u1EA7u t\u01B0 sinh l\u1EDDi l\u1EDBn, kinh doanh ph\xE1t \u0111\u1EA1t, d\u1EC5 \u0111\u01B0\u1EE3c th\u0103ng ch\u1EE9c l\xEAn v\u1ECB tr\xED cao. T\xE0i l\u1ED9c d\u1ED3i d\xE0o.",
    suc_khoe: "S\u1EE9c kh\u1ECFe tr\xE0n \u0111\u1EA7y n\u0103ng l\u01B0\u1EE3ng. L\u01B0u \xFD c\xE1c b\u1EC7nh v\u1EC1 m\u1EAFt, tim m\u1EA1ch ho\u1EB7c huy\u1EBFt \xE1p do c\u01A1 th\u1EC3 qu\xE1 v\u01B0\u1EE3ng h\u1ECFa."
  },
  "3-2": {
    id: 38,
    name: "H\u1ECFa Tr\u1EA1ch Khu\xEA",
    tong_quat: "Hung. Ch\u1EE7 v\u1EC1 s\u1EF1 bi\u1EBFn \u0111\u1ED9ng, ch\u1ED1ng \u0111\u1ED1i, \u0111\u1ED3ng s\xE0ng d\u1ECB m\u1ED9ng, hai b\xEAn nh\xECn v\u1EC1 hai h\u01B0\u1EDBng kh\xE1c nhau (L\u1EEDa b\u1ED1c l\xEAn cao, n\u01B0\u1EDBc \u0111\u1EA7m ch\u1EA3y xu\u1ED1ng th\u1EA5p). M\u1ECDi s\u1EF1 h\u1EE3p t\xE1c \u0111\u1EC1u d\u1EC5 g\xE3y \u0111\u1ED5.",
    tinh_cam: "K\xE9m. D\u1EC5 x\u1EA3y ra hi\u1EC3u l\u1EA7m, tranh ch\u1EA5p, chi\u1EBFn tranh l\u1EA1nh k\xE9o d\xE0i. Hai b\xEAn thi\u1EBFu s\u1EF1 \u0111\u1ED3ng \u0111i\u1EC7u, b\u1EB1ng m\u1EB7t nh\u01B0ng kh\xF4ng b\u1EB1ng l\xF2ng.",
    gia_dao: "Trong nh\xE0 d\u1EC5 c\xF3 s\u1EF1 l\u1EE5c \u0111\u1EE5c, tr\u1ED1ng \u0111\xE1nh xu\xF4i k\xE8n th\u1ED5i ng\u01B0\u1EE3c, \xFD ki\u1EBFn c\xE1c th\xE0nh vi\xEAn xung \u0111\u1ED9t gay g\u1EAFt, thi\u1EBFu \u0111i s\u1EE3i d\xE2y g\u1EAFn k\u1EBFt.",
    cong_viec: "Tr\u1EAFc tr\u1EDF, \u0111\u1EC1 ph\xF2ng ti\u1EC3u nh\xE2n gi\xE8m pha, n\u1ED9i b\u1ED9 c\u1ED9ng s\u1EF1 r\u1EA1n n\u1EE9t ho\u1EB7c \u0111\u1ED1i t\xE1c l\u1EADt k\xE8o ph\xFAt ch\xF3t. Kh\xF4ng n\xEAn k\xFD k\u1EBFt h\u1EE3p \u0111\u1ED3ng l\u1EDBn l\xFAc n\xE0y. T\xE0i l\u1ED9c sai s\xFAt.",
    suc_khoe: "H\u1ECFa kh\xED qu\xE1 v\u01B0\u1EE3ng g\xE2y m\u1EA5t ng\u1EE7, \u0111au \u0111\u1EA7u, t\xE2m tr\u1EA1ng b\u1ED3n ch\u1ED3n b\u1EE9t r\u1EE9t ho\u1EB7c c\xE1c b\u1EC7nh v\u1EC1 m\u1EAFt."
  },
  "3-3": {
    id: 30,
    name: "Thu\u1EA7n Ly",
    tong_quat: "B\xECnh h\xF2a (C\xE1t n\u1EBFu s\xE1ng su\u1ED1t). Bi\u1EC3u t\u01B0\u1EE3ng c\u1EE7a L\u1EEDa v\xE0 S\u1EF1 b\xE1m v\xEDu. L\u1EEDa mu\u1ED1n s\xE1ng ph\u1EA3i b\xE1m v\xE0o c\u1EE7i. Qu\u1EBB nh\u1EAFc nh\u1EDF ph\u1EA3i d\u1EF1a v\xE0o nh\u1EEFng \u0111i\u1EC1u ch\xEDnh ngh\u0129a, lu\u1EADt ph\xE1p v\xE0 gi\u1EEF s\u1EF1 t\u1EC9nh t\xE1o, kh\xF4ng n\xEAn h\xE0nh \u0111\u1ED9ng \u0111\u1ED9c l\u1EADp, m\xF9 qu\xE1ng.",
    tinh_cam: "Tr\u1EA3i qua nhi\u1EC1u cung b\u1EADc c\u1EA3m x\xFAc n\u1ED3ng nhi\u1EC7t nh\u01B0ng d\u1EC5 c\u1EA3 th\xE8m ch\xF3ng ch\xE1n. \u0110\xF4i b\xEAn c\u1EA7n s\u1EF1 th\u1EA5u hi\u1EC3u n\u1ED9i t\xE2m thay v\xEC ch\u1EC9 thu h\xFAt b\u1EDFi v\u1EBB b\u1EC1 ngo\xE0i.",
    gia_dao: "Gia \u0111\xECnh ch\xFA tr\u1ECDng h\xECnh th\u1EE9c ho\u1EB7c l\u1EC5 nghi b\xEAn ngo\xE0i. C\u1EA7n \u0111\u1EC1 ph\xF2ng tranh c\xE3i nh\u1ECF nh\u1EB7t do t\xEDnh kh\xED ai c\u0169ng n\xF3ng n\u1EA3y.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho c\xE1c c\xF4ng vi\u1EC7c li\xEAn quan \u0111\u1EBFn truy\u1EC1n th\xF4ng, ngh\u1EC7 thu\u1EADt, h\u1ECDc thu\u1EADt, gi\u1EA5y t\u1EDD v\u0103n b\u1EA3n. T\xE0i l\u1ED9c kh\xE1 nh\u01B0ng chi ti\xEAu c\u0169ng nhi\u1EC1u cho v\u1EBB b\u1EC1 ngo\xE0i.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 tim, h\u1EC7 tu\u1EA7n ho\xE0n m\xE1u v\xE0 c\xE1c t\u1EADt v\u1EC1 m\u1EAFt."
  },
  "3-4": {
    id: 21,
    name: "H\u1ECFa L\xF4i Ph\u1EC7 H\u1EA1p",
    tong_quat: 'B\xECnh h\xF2a (C\u1EA9n tr\u1ECDng). H\xECnh t\u01B0\u1EE3ng "C\u1EAFn \u0111\u1EE9t tr\u1EDF ng\u1EA1i \u1EDF gi\u1EEFa r\u0103ng". Qu\u1EBB ch\u1EE7 v\u1EC1 vi\u1EC7c th\u1EF1c thi ph\xE1p lu\u1EADt, s\u1EEDa ch\u1EEFa sai l\u1EA7m, lo\u1EA1i b\u1ECF r\xE0o c\u1EA3n. C\u1EA7n h\xE0nh s\u1EF1 nghi\xEAm minh, d\u1EE9t kho\xE1t, kh\xF4ng n\u1EC3 nang.',
    tinh_cam: "G\u1EB7p r\xE0o c\u1EA3n ho\u1EB7c hi\u1EC3u l\u1EA7m l\u1EDBn t\u1EEB t\xE1c \u0111\u1ED9ng b\xEAn ngo\xE0i. C\u1EA7n th\u1EB3ng th\u1EAFn \u0111\u1ED1i ch\u1EA5t, gi\u1EA3i quy\u1EBFt d\u1EE9t \u0111i\u1EC3m ch\u1EE9 kh\xF4ng n\xEAn n\xE9 tr\xE1nh.",
    gia_dao: "C\xF3 chuy\u1EC7n x\xEDch m\xEDch ho\u1EB7c c\xF3 th\xE0nh vi\xEAn vi ph\u1EA1m quy t\u1EAFc chung c\u1EE7a gia \u0111\xECnh, c\u1EA7n ch\u1EA5n ch\u1EC9nh l\u1EA1i n\u1EC1 n\u1EBFp.",
    cong_viec: "\u0110ang ph\u1EA3i gi\u1EA3i quy\u1EBFt tranh ch\u1EA5p, ki\u1EC7n t\u1EE5ng ho\u1EB7c n\u1EE3 x\u1EA5u. C\u1EA7n d\xF9ng \u0111\u1EBFn c\xE1c bi\u1EC7n ph\xE1p ch\u1EBF t\xE0i m\u1EA1nh m\u1EBD ho\u1EB7c ph\xE1p lu\u1EADt. T\xE0i l\u1ED9c tr\u1ED3i s\u1EE5t.",
    suc_khoe: "C\u1EA7n th\u1ED1n c\xE1c b\u1EC7nh v\u1EC1 r\u0103ng mi\u1EC7ng, h\u1EC7 ti\xEAu h\xF3a ho\u1EB7c th\u01B0\u01A1ng t\u1ED5n do va \u0111\u1EADp."
  },
  "3-5": {
    id: 50,
    name: "H\u1ECFa Phong \u0110\u1EC9nh",
    tong_quat: '\u0110\xE1i C\xE1t. H\xECnh t\u01B0\u1EE3ng "C\xE1i v\u1EA1c n\u1EA5u \u0103n", ch\u1EE7 v\u1EC1 s\u1EF1 \u0111\u1ED5i m\u1EDBi, luy\u1EC7n l\u1ECDc t\xE0i n\u0103ng, th\u0103ng ti\u1EBFn v\xE0 th\xE0nh t\u1EF1u v\u1EEFng ch\u1EAFc nh\u01B0 ki\u1EC1ng ba ch\xE2n. C\xF3 qu\xFD nh\xE2n n\xE2ng \u0111\u1EE1, thi\u1EBFt l\u1EADp c\u1EE5c di\u1EC7n m\u1EDBi th\u1ECBnh v\u01B0\u1EE3ng.',
    tinh_cam: "R\u1EA5t t\u1ED1t. M\u1ED1i quan h\u1EC7 ch\xEDn mu\u1ED3i, c\xF3 s\u1EF1 g\u1EAFn k\u1EBFt s\xE2u s\u1EAFc v\xE0 cam k\u1EBFt b\u1EC1n l\xE2u. D\u1EC5 c\xF3 tin vui v\u1EC1 h\xF4n nh\xE2n ho\u1EB7c con c\xE1i.",
    gia_dao: "Gia \u0111\xECnh \xEAm \u1EA5m, sung t\xFAc, c\xF3 s\u1EF1 \u0111\u1ED3ng l\xF2ng gi\u1EEFa v\u1EE3 ch\u1ED3ng. Danh ti\u1EBFng gia t\u1ED9c \u0111\u01B0\u1EE3c c\u1EE7ng c\u1ED1.",
    cong_viec: "C\u01A1 h\u1ED9i l\u1EDBn \u0111\u1EC3 thay \u0111\u1ED5i v\u1ECB tr\xED l\xEAn t\u1EA7m cao m\u1EDBi, \u0111\u01B0\u1EE3c c\u1EA5p tr\xEAn t\xEDn nhi\u1EC7m, tr\u1ECDng d\u1EE5ng. Kinh doanh c\xF3 s\u1EF1 c\u1EA3i ti\u1EBFn mang l\u1EA1i l\u1EE3i nhu\u1EADn l\u1EDBn. T\xE0i l\u1ED9c hanh th\xF4ng.",
    suc_khoe: "S\u1EE9c kh\u1ECFe t\u1ED1t. Ch\xFA \xFD gi\u1EEF ch\u1EBF \u0111\u1ED9 \u0103n u\u1ED1ng khoa h\u1ECDc, tr\xE1nh c\xE1c b\u1EC7nh v\u1EC1 \u0111\u01B0\u1EDDng ru\u1ED9t ho\u1EB7c d\u1EA1 d\xE0y."
  },
  "3-6": {
    id: 64,
    name: "H\u1ECFa Th\u1EE7y V\u1ECB T\u1EBF",
    tong_quat: 'B\xECnh h\xF2a (Ch\u1EE9a \u0111\u1EF1ng hy v\u1ECDng). \xDD ngh\u0129a l\xE0 "Ch\u01B0a xong, ch\u01B0a ho\xE0n th\xE0nh" (L\u1EEDa tr\xEAn n\u01B0\u1EDBc d\u01B0\u1EDBi, kh\xF4ng t\u01B0\u01A1ng giao). D\xF9 hi\u1EC7n t\u1EA1i c\xF2n x\xE1o tr\u1ED9n, d\u1EDF dang nh\u01B0ng v\xEC l\xE0 qu\u1EBB cu\u1ED1i c\xF9ng c\u1EE7a kinh D\u1ECBch n\xEAn n\xF3 mang m\u1EA7m m\u1ED1ng c\u1EE7a s\u1EF1 kh\u1EDFi \u0111\u1EA7u m\u1EDBi \u0111\u1EA7y h\u1EE9a h\u1EB9n n\u1EBFu bi\u1EBFt ki\xEAn nh\u1EABn x\u1EED l\xFD t\u1EEBng b\u01B0\u1EDBc.',
    tinh_cam: "Giai \u0111o\u1EA1n m\u1EADp m\u1EDD, tr\xEAn t\xECnh b\u1EA1n d\u01B0\u1EDBi t\xECnh y\xEAu ho\u1EB7c \u0111ang t\xECm hi\u1EC3u nh\u01B0ng ch\u01B0a th\u1EC3 \u0111i \u0111\u1EBFn cam k\u1EBFt ch\xEDnh th\u1EE9c. C\u1EA7n th\xEAm th\u1EDDi gian.",
    gia_dao: "C\xE1c th\xE0nh vi\xEAn ch\u01B0a th\u1EF1c s\u1EF1 hi\u1EC3u nhau, c\xF2n nhi\u1EC1u vi\u1EC7c n\u1ED9i b\u1ED9 t\u1ED3n \u0111\u1ECDng ch\u01B0a gi\u1EA3i quy\u1EBFt xong (nh\u01B0 ph\xE2n chia t\xE0i s\u1EA3n, s\u1EEDa nh\xE0).",
    cong_viec: "D\u1EF1 \xE1n \u1EDF giai \u0111o\u1EA1n n\u01B0\u1EDBc r\xFAt, nhi\u1EC1u vi\u1EC7c ph\xE1t sinh ngo\xE0i k\u1EBF ho\u1EA1ch l\xE0m ch\u1EADm ti\u1EBFn \u0111\u1ED9. \u0110\xF2i h\u1ECFi s\u1EF1 t\u1EC9 m\u1EC9, kh\xF4ng \u0111\u01B0\u1EE3c ch\u1EE7 quan \u1EDF ph\xFAt ch\xF3t. T\xE0i l\u1ED9c ch\u01B0a v\u1EC1 ngay.",
    suc_khoe: "Th\u1EE7y h\u1ECFa ch\u01B0a c\xE2n b\u1EB1ng d\u1EC5 g\xE2y ch\u1EE9ng m\u1EA5t ng\u1EE7, b\u1ED1c h\u1ECFa, m\u1EC7t m\u1ECFi tinh th\u1EA7n."
  },
  "3-7": {
    id: 56,
    name: "H\u1ECFa S\u01A1n L\u1EEF",
    tong_quat: 'Hung (X\u1EA5u). \xDD ngh\u0129a l\xE0 "Ng\u01B0\u1EDDi l\u1EEF h\xE0nh c\xF4 \u0111\u01A1n, xa x\u1EE9" (L\u1EEDa ch\xE1y tr\xEAn n\xFAi, ch\xE1y h\u1EBFt r\u1ED3i \u0111i). Qu\u1EBB ch\u1EE7 v\u1EC1 s\u1EF1 b\u1EA5t \u0111\u1ECBnh, tr\xF4i d\u1EA1t, kh\xF4ng c\xF3 g\u1ED1c r\u1EC5 v\u1EEFng ch\u1EAFc, d\u1EC5 g\u1EB7p r\u1EE7i ro khi \u0111i xa ho\u1EB7c \u1EDF m\xF4i tr\u01B0\u1EDDng m\u1EDBi.',
    tinh_cam: "Kh\xF4ng \u1ED5n \u0111\u1ECBnh. M\u1ED1i quan h\u1EC7 ng\u1EAFn h\u1EA1n, d\u1EC5 chia ly do kho\u1EA3ng c\xE1ch \u0111\u1ECBa l\xFD ho\u1EB7c \u0111\xF4i b\xEAn kh\xF4ng c\xF3 \xFD \u0111\u1ECBnh g\u1EAFn b\xF3 l\xE2u d\xE0i.",
    gia_dao: "C\xF3 th\xE0nh vi\xEAn ph\u1EA3i \u0111i l\xE0m \u0103n xa ho\u1EB7c trong nh\xE0 thi\u1EBFu \u0111i s\u1EF1 \u1EA5m c\xFAng, m\u1ECDi ng\u01B0\u1EDDi \xEDt d\xE0nh th\u1EDDi gian cho nhau.",
    cong_viec: "G\u1EB7p nhi\u1EC1u bi\u1EBFn \u0111\u1ED9ng, c\xF4ng vi\u1EC7c mang t\xEDnh t\u1EA1m th\u1EDDi, d\u1EC5 ph\u1EA3i thuy\xEAn chuy\u1EC3n c\xF4ng t\xE1c ho\u1EB7c \u0111\u1ED5i ch\u1ED7 l\xE0m. Kh\xF4ng th\xEDch h\u1EE3p \u0111\u1EA7u t\u01B0 d\xE0i h\u1EA1n. T\xE0i l\u1ED9c b\u1EA5p b\xEAnh.",
    suc_khoe: "\u0110\u1EC1 ph\xF2ng tai n\u1EA1n, \u1ED1m \u0111au khi \u0111i du l\u1ECBch ho\u1EB7c c\xF4ng t\xE1c xa nh\xE0. Ch\xFA \xFD h\u1EC7 h\xF4 h\u1EA5p."
  },
  "3-8": {
    id: 35,
    name: "H\u1ECFa \u0110\u1ECBa T\u1EA5n",
    tong_quat: '\u0110\u1EA1i C\xE1t. H\xECnh t\u01B0\u1EE3ng "M\u1EB7t tr\u1EDDi m\u1ECDc l\xEAn t\u1EEB l\xF2ng \u0111\u1EA5t", bi\u1EC3u th\u1ECB s\u1EF1 th\u0103ng ti\u1EBFn nhanh ch\xF3ng, t\xE0i n\u0103ng \u0111\u01B0\u1EE3c c\xF4ng nh\u1EADn v\xE0 b\u01B0\u1EDBc ra \xE1nh s\xE1ng. M\u1ECDi vi\u1EC7c t\u1EEB t\u1ED1i t\u0103m chuy\u1EC3n sang r\u1EF1c r\u1EE1.',
    tinh_cam: "Ti\u1EBFn tri\u1EC3n v\u01B0\u1EE3t b\u1EADc. Ng\u01B0\u1EDDi \u0111\u1ED9c th\xE2n d\u1EC5 b\xE0y t\u1ECF t\xECnh c\u1EA3m th\xE0nh c\xF4ng. M\u1ED1i quan h\u1EC7 hi\u1EC7n t\u1EA1i nh\u1EADn \u0111\u01B0\u1EE3c s\u1EF1 t\xE1n th\u01B0\u1EDFng, ng\u01B0\u1EE1ng m\u1ED9 t\u1EEB xung quanh.",
    gia_dao: "Gia \u0111\u1EA1o r\u1EA1ng r\u1EE1, \u0111\xF3n nh\u1EADn nhi\u1EC1u tin vui li\xEAn ti\u1EBFp v\u1EC1 c\xF4ng danh c\u1EE7a c\xE1c th\xE0nh vi\xEAn.",
    cong_viec: "R\u1EA5t thu\u1EADn l\u1EE3i cho vi\u1EC7c thi c\u1EED, c\u1EA7u ch\u1EE9c quy\u1EC1n, \u1EE9ng tuy\u1EC3n. Doanh nghi\u1EC7p m\u1EDF r\u1ED9ng th\u1ECB tr\u01B0\u1EDDng nhanh ch\xF3ng, uy t\xEDn th\u01B0\u01A1ng hi\u1EC7u t\u0103ng cao. T\xE0i l\u1ED9c d\u1ED3i d\xE0o.",
    suc_khoe: "S\u1EE9c kh\u1ECFe d\u1EBBo dai, tinh th\u1EA7n minh m\u1EABn v\xE0 tr\xE0n \u0111\u1EA7y l\u1EA1c quan."
  },
  // ─── Thượng Chấn (4) ────────────────────────────────────────────────────────
  "4-1": {
    id: 34,
    name: "L\xF4i Thi\xEAn \u0110\u1EA1i Tr\xE1ng",
    tong_quat: 'C\xE1t (C\u1EA7n ti\u1EBFt ch\u1EBF). \xDD ngh\u0129a l\xE0 "S\u1EE9c m\u1EA1nh v\u0129 \u0111\u1EA1i" (S\u1EA5m vang tr\xEAn tr\u1EDDi). Th\u1EDDi th\u1EBF \u0111ang r\u1EA5t m\u1EA1nh, c\xF3 quy\u1EC1n l\u1EF1c v\xE0 n\u0103ng l\u01B0\u1EE3ng l\u1EDBn, nh\u01B0ng c\u1EA7n \u0111\u1EC1 ph\xF2ng c\u1EADy m\u1EA1nh l\xE0m li\u1EC1u, "d\xEA h\xFAc b\u1EDD r\xE0o" l\xE0m b\u1EA3n th\xE2n b\u1ECB m\u1EAFc k\u1EB9t. Gi\u1EEF s\u1EF1 \xF4n h\xF2a s\u1EBD \u0111\u1EA1i c\xE1t.',
    tinh_cam: "N\u1ED3ng nhi\u1EC7t, m\u1EA1nh m\u1EBD nh\u01B0ng c\xE1i t\xF4i c\u1EE7a c\u1EA3 hai qu\xE1 l\u1EDBn, d\u1EC5 d\u1EABn \u0111\u1EBFn l\u1EA5n l\u01B0\u1EDBt \u0111\u1ED1i ph\u01B0\u01A1ng v\xE0 x\u1EA3y ra tranh ch\u1EA5p quy\u1EC1n ki\u1EC3m so\xE1t m\u1ED1i quan h\u1EC7.",
    gia_dao: "Gia \u0111\xECnh c\xF3 \u0111i\u1EC1u ki\u1EC7n ph\xE1t tri\u1EC3n t\u1ED1t nh\u01B0ng c\u1EA7n tr\xE1nh vi\u1EC7c cha m\u1EB9 qu\xE1 \xE1p \u0111\u1EB7t con c\xE1i d\u1EABn \u0111\u1EBFn ph\u1EA3n ph\u1EA3n \u1EE9ng n\u1ED5i lo\u1EA1n.",
    cong_viec: "C\xF3 b\u01B0\u1EDBc \u0111\u1ED9t ph\xE1 l\u1EDBn, l\xE0m ch\u1EE7 c\u1EE5c di\u1EC7n, doanh s\u1ED1 t\u0103ng tr\u01B0\u1EDFng m\u1EA1nh. Tuy nhi\xEAn kh\xF4ng n\xEAn \xE9p ch\u1EBF \u0111\u1ED1i t\xE1c qu\xE1 m\u1EE9c trong \u0111\xE0m ph\xE1n. T\xE0i l\u1ED9c v\u01B0\u1EE3ng.",
    suc_khoe: "C\u01A1 th\u1EC3 kh\u1ECFe m\u1EA1nh nh\u01B0ng c\u1EA7n ch\xFA \xFD c\xE1c b\u1EC7nh b\u1ED9c ph\xE1t nhanh do th\u1EEBa n\u0103ng l\u01B0\u1EE3ng ho\u1EB7c va ch\u1EA1m th\u1EC3 thao."
  },
  "4-2": {
    id: 54,
    name: "L\xF4i Tr\u1EA1ch Quy Mu\u1ED9i",
    tong_quat: '\u0110\u1EA1i Hung. \xDD ngh\u0129a l\xE0 "Ng\u01B0\u1EDDi em g\xE1i v\u1EC1 nh\xE0 ch\u1ED3ng" nh\u01B0ng sai v\u1ECB tr\xED, sai th\u1EDDi \u0111i\u1EC3m. Qu\u1EBB ch\u1EE7 v\u1EC1 s\u1EF1 l\u1EC7ch l\u1EA1c, \u0111i sai h\u01B0\u1EDBng, kh\u1EDFi \u0111\u1EA7u kh\xF4ng ch\xEDnh \u0111\xEDnh th\xEC k\u1EBFt c\u1EE5c s\u1EBD g\xE1nh ch\u1ECBu h\u1EADu qu\u1EA3 tai h\u1EA1i.',
    tinh_cam: "R\u1EA5t x\u1EA5u. M\u1ED1i quan h\u1EC7 kh\xF4ng ch\xEDnh th\u1ED1ng (\u0111\u1EC1 ph\xF2ng ng\u01B0\u1EDDi th\u1EE9 ba, t\xECnh c\u1EA3m v\u1EE5ng tr\u1ED9m). D\u1EC5 b\u1ECB l\u1EEBa d\u1ED1i ho\u1EB7c \u0111\u1EBFn v\u1EDBi nhau v\xEC m\u1EE5c \u0111\xEDch kh\xF4ng trong s\xE1ng.",
    gia_dao: "Gia \u0111\xECnh c\xF3 s\u1EF1 \u0111\u1EA3o l\u1ED9n t\xF4n ti tr\u1EADt t\u1EF1, v\u1EE3 ch\u1ED3ng b\u1EA5t h\xF2a, con c\xE1i kh\xF4ng nghe l\u1EDDi, d\u1EC5 n\u1EA3y sinh tai ti\u1EBFng th\u1ECB phi v\u1EDBi x\xF3m gi\u1EC1ng.",
    cong_viec: "\u0110i sai chi\u1EBFn l\u01B0\u1EE3c, d\xF9ng ti\u1EC3u x\u1EA3o trong kinh doanh d\u1EABn \u0111\u1EBFn h\u1EC7 l\u1EE5y ph\xE1p l\xFD ho\u1EB7c t\u1ED5n h\u1EA1i danh ti\u1EBFng nghi\xEAm tr\u1ECDng. T\xE0i l\u1ED9c th\u1EA5t tho\xE1t l\u1EDBn.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 c\u01A1 quan sinh s\u1EA3n, n\u1ED9i ti\u1EBFt ho\u1EB7c c\xE1c t\u1EADt b\u1EA9m sinh t\xE1i ph\xE1t."
  },
  "4-3": {
    id: 55,
    name: "L\xF4i H\u1ECFa Phong",
    tong_quat: 'C\xE1t (Giai \u0111o\u1EA1n \u0111\u1EC9nh cao). \xDD ngh\u0129a l\xE0 "Th\u1ECBnh v\u01B0\u1EE3ng, phong ph\xFA, d\u1ED3i d\xE0o" (S\u1EA5m ch\u1EDBp \u0111i c\xF9ng \xE1nh s\xE1ng). Th\u1EDDi c\u01A1 c\u1EF1c t\u1ED1t \u0111\u1EC3 g\u1EB7t h\xE1i th\xE0nh qu\u1EA3. Tuy nhi\xEAn, quy lu\u1EADt t\u1EF1 nhi\xEAn "v\u1EF1c c\u1EF1c t\u1EA5t suy", \u0111\u1EA1t \u0111\u1EC9nh r\u1ED3i s\u1EBD \u0111i xu\u1ED1ng, c\u1EA7n c\xF3 ph\u01B0\u01A1ng \xE1n ph\xF2ng th\u1EE7 khi h\xE0o quang qua \u0111i.',
    tinh_cam: "Giai \u0111o\u1EA1n th\u0103ng hoa, n\u1ED3ng th\u1EAFm nh\u1EA5t c\u1EE7a t\xECnh y\xEAu. \u0110\xF4i b\xEAn c\xF9ng chia s\u1EBB ni\u1EC1m vui v\xE0 s\u1EF1 vi\xEAn m\xE3n.",
    gia_dao: "Gia \u0111\xECnh sung t\xFAc, h\xF2a thu\u1EADn, c\xF3 \u0111i\u1EC1u ki\u1EC7n v\u1EADt ch\u1EA5t d\u01B0 d\u1EA3, th\u01B0\u1EDDng xuy\xEAn t\u1ED5 ch\u1EE9c ti\u1EC7c t\xF9ng ho\u1EB7c h\u1EF7 s\u1EF1.",
    cong_viec: "\u0110\u1EA1t doanh thu k\u1EF7 l\u1EE5c, d\u1EF1 \xE1n th\xE0nh c\xF4ng vang d\u1ED9i, kh\u1EB3ng \u0111\u1ECBnh \u0111\u01B0\u1EE3c v\u1ECB th\u1EBF d\u1EABn \u0111\u1EA7u tr\xEAn th\u1ECB tr\u01B0\u1EDDng. T\xE0i l\u1ED9c d\u1ED3i d\xE0o, thu \u0111\u01B0\u1EE3c ngu\u1ED3n l\u1EE3i l\u1EDBn.",
    suc_khoe: "S\u1EE9c kh\u1ECFe t\u1ED1t nh\u01B0ng c\u1EA7n ch\xFA \xFD ngh\u1EC9 ng\u01A1i, tr\xE1nh vi\u1EC7c ti\u1EC7c t\xF9ng, bia r\u01B0\u1EE3u qu\xE1 \u0111\xE0 l\xE0m \u1EA3nh h\u01B0\u1EDFng \u0111\u1EBFn gan v\xE0 h\u1EC7 ti\xEAu h\xF3a."
  },
  "4-4": {
    id: 51,
    name: "Thu\u1EA7n Ch\u1EA5n",
    tong_quat: 'B\xECnh h\xF2a (C\xE1t n\u1EBFu \u0111\u1ECBnh th\u1EA7n). Bi\u1EC3u t\u01B0\u1EE3ng c\u1EE7a S\u1EA5m s\xE9t vang r\u1EC1n, s\u1EF1 ch\u1EA5n \u0111\u1ED9ng, kinh s\u1EE3. Qu\u1EBB d\u1EF1 b\xE1o c\xF3 bi\u1EBFn \u0111\u1ED9ng l\u1EDBn ho\u1EB7c hung tin b\u1EA5t ng\u1EDD \u1EADp \u0111\u1EBFn l\xE0m hoang mang. N\u1EBFu gi\u1EEF \u0111\u01B0\u1EE3c t\xE2m th\u1EBF b\xECnh t\u0129nh, kh\xF4ng ho\u1EA3ng lo\u1EA1n th\xEC "ti\u1EBFng s\u1EA5m qua \u0111i, tr\u1EDDi l\u1EA1i s\xE1ng", vi\u1EC7c d\u1EEF h\xF3a l\xE0nh.',
    tinh_cam: "Tr\u1EA3i qua m\u1ED9t tr\u1EADn tranh c\xE3i n\u1EA3y l\u1EEDa ho\u1EB7c ph\xE1t hi\u1EC7n b\u1EA5t ng\u1EDD g\xE2y ch\u1EA5n \u0111\u1ED9ng. C\u1EA7n b\xECnh t\u0129nh \u0111\u1ED1i tho\u1EA1i \u0111\u1EC3 gi\u1EA3i t\u1ECFa hi\u1EC3u l\u1EA7m, tr\xE1nh \u0111\u01B0a ra quy\u1EBFt \u0111\u1ECBnh l\xFAc gi\u1EADn d\u1EEF.",
    gia_dao: "C\xF3 bi\u1EBFn \u0111\u1ED9ng ho\u1EB7c tin t\u1EE9c \u0111\u1ED9t ng\u1ED9t t\u1EEB b\xEAn ngo\xE0i g\xE2y x\xE1o tr\u1ED9n sinh ho\u1EA1t gia \u0111\xECnh. C\u1EA7n ng\u01B0\u1EDDi tr\u1EE5 c\u1ED9t \u0111\u1EE9ng ra \u0111\u1ECBnh h\u01B0\u1EDBng.",
    cong_viec: "Th\u1ECB tr\u01B0\u1EDDng c\xF3 s\u1EF1 thay \u0111\u1ED5i l\u1EDBn ho\u1EB7c c\xF4ng ty c\xF3 cu\u1ED9c c\u1EA3i t\u1ED5 nh\xE2n s\u1EF1 b\u1EA5t ng\u1EDD. \u0110\xF2i h\u1ECFi kh\u1EA3 n\u0103ng \u1EE9ng bi\u1EBFn nhanh nh\u1EA1y. T\xE0i l\u1ED9c bi\u1EBFn \u0111\u1ED9ng m\u1EA1nh.",
    suc_khoe: "\u0110\u1EC1 ph\xF2ng c\xE1c ch\u1EE9ng b\u1EC7nh v\u1EC1 th\u1EA7n kinh, tim m\u1EA1ch do ho\u1EA3ng s\u1EE3 ho\u1EB7c c\xE1c tai n\u1EA1n do s\u1EA5m s\xE9t, \u0111i\u1EC7n gi\u1EADt."
  },
  "4-5": {
    id: 42,
    name: "L\xF4i Phong \xCDch",
    tong_quat: '\u0110\u1EA1i C\xE1t. \xDD ngh\u0129a l\xE0 "L\u1EE3i \xEDch, t\u0103ng tr\u01B0\u1EDFng, gi\xFAp \u0111\u1EE1" (S\u1EA5m v\xE0 Gi\xF3 tr\u1EE3 l\u1EF1c cho nhau). Th\u1EDDi c\u01A1 v\xF4 c\xF9ng thu\u1EADn l\u1EE3i \u0111\u1EC3 ti\u1EBFn l\xEAn, c\xF3 qu\xFD nh\xE2n ho\u1EB7c b\u1EC1 tr\xEAn gi\xFAp \u0111\u1EE1, l\xE0m vi\u1EC7c g\xEC c\u0169ng mang l\u1EA1i s\u1EF1 ph\xE1t tri\u1EC3n v\xE0 l\u1EE3i \xEDch l\xE2u d\xE0i.',
    tinh_cam: "R\u1EA5t t\u1ED1t \u0111\u1EB9p. M\u1ED1i quan h\u1EC7 mang l\u1EA1i n\u0103ng l\u01B0\u1EE3ng t\xEDch c\u1EF1c, \u0111\xF4i b\xEAn bi\u1EBFt c\u1ED5 v\u0169, gi\xFAp \u0111\u1EE1 nhau c\xF9ng ti\u1EBFn b\u1ED9 v\xE0 ho\xE0n thi\u1EC7n b\u1EA3n th\xE2n.",
    gia_dao: "Gia \u0111\xECnh h\xE2n hoan, h\xF2a thu\u1EADn, c\xF3 s\u1EF1 t\u0103ng tr\u01B0\u1EDFng r\xF5 r\u1EC7t v\u1EC1 t\xE0i s\u1EA3n ho\u1EB7c \u0111\xF3n nh\u1EADn tin vui v\u1EC1 th\xEAm ng\u01B0\u1EDDi th\xEAm c\u1EE7a.",
    cong_viec: "Thu\u1EADn l\u1EE3i \u0111\u1EC3 \u0111\u1EA7u t\u01B0 l\u1EDBn, m\u1EDF r\u1ED9ng quy m\xF4 kinh doanh ho\u1EB7c h\u1EE3p t\xE1c v\u1EDBi c\xE1c \u0111\u1ED1i t\xE1c l\u1EDBn. Nh\u1EADn \u0111\u01B0\u1EE3c s\u1EF1 t\xEDn nhi\u1EC7m cao. T\xE0i l\u1ED9c t\u0103ng ti\u1EBFn m\u1EA1nh m\u1EBD.",
    suc_khoe: "Ng\u01B0\u1EDDi c\xF3 b\u1EC7nh s\u1EBD ph\u1EE5c h\u1ED3i nhanh ch\xF3ng nh\u1EDD g\u1EB7p th\u1EA7y g\u1EB7p thu\u1ED1c. Tinh th\u1EA7n ph\u1EA5n ch\u1EA5n, d\u1ED3i d\xE0o sinh l\u1EF1c."
  },
  "4-6": {
    id: 40,
    name: "L\xF4i Th\u1EE7y Gi\u1EA3i",
    tong_quat: 'C\xE1t. \xDD ngh\u0129a l\xE0 "Gi\u1EA3i th\u1EC3, c\u1EDFi tr\xF3i, tha th\u1EE9" (S\u1EA5m n\u1ED5 mang l\u1EA1i m\u01B0a gi\u1EA3i h\u1EA1n). Th\u1EDDi k\u1EF3 kh\xF3 kh\u0103n, \xE1ch t\u1EAFc \u0111\xE3 ch\xEDnh th\u1EE9c qua \u0111i, nh\u1EEFng hi\u1EC3u l\u1EA7m, tai \xE1ch \u0111\u01B0\u1EE3c c\u1EDFi b\u1ECF. N\xEAn tranh th\u1EE7 gi\u1EA3i quy\u1EBFt nhanh c\xE1c vi\u1EC7c t\u1ED3n \u0111\u1ECDng \u0111\u1EC3 ti\u1EBFn v\u1EC1 ph\xEDa tr\u01B0\u1EDBc.',
    tinh_cam: "M\u1ECDi hi\u1EC3u l\u1EA7m, m\xE2u thu\u1EABn b\u1EA5y l\xE2u nay \u0111\u01B0\u1EE3c h\xF3a gi\u1EA3i ho\xE0n to\xE0n th\xF4ng qua s\u1EF1 bao dung v\xE0 chia s\u1EBB ch\xE2n th\xE0nh. \u0110\xF4i b\xEAn c\u1EA3m th\u1EA5y nh\u1EB9 nh\xF5m.",
    gia_dao: "S\xF3ng gi\xF3 tai qua n\u1EA1n kh\u1ECFi, gia \u0111\xECnh t\xECm l\u1EA1i \u0111\u01B0\u1EE3c s\u1EF1 b\xECnh y\xEAn v\xE0 ti\u1EBFng c\u01B0\u1EDDi sau chu\u1ED7i ng\xE0y c\u0103ng th\u1EB3ng.",
    cong_viec: "Tho\xE1t kh\u1ECFi giai \u0111o\u1EA1n kh\u1EE7ng ho\u1EA3ng, n\u1EE3 n\u1EA7n \u0111\u01B0\u1EE3c gi\u1EA3i quy\u1EBFt, c\xE1c d\u1EF1 \xE1n b\u1ECB \u0111\xF3ng b\u0103ng nay \u0111\u01B0\u1EE3c v\u1EADn h\xE0nh tr\u1EDF l\u1EA1i. T\xE0i l\u1ED9c b\u1EAFt \u0111\u1EA7u kh\u1EDFi s\u1EAFc.",
    suc_khoe: "B\u1EC7nh t\u1EADt thuy\xEAn gi\u1EA3m r\xF5 r\u1EC7t, c\u01A1 th\u1EC3 thanh l\u1ECDc v\xE0 ph\u1EE5c h\u1ED3i n\u0103ng l\u01B0\u1EE3ng t\u1ED1t."
  },
  "4-7": {
    id: 62,
    name: "L\xF4i S\u01A1n Ti\u1EC3u Qu\xE1",
    tong_quat: 'B\xECnh h\xF2a (Ch\u1EC9 n\xEAn l\xE0m vi\u1EC7c nh\u1ECF). \xDD ngh\u0129a l\xE0 "Sai l\u1EA7m nh\u1ECF ho\u1EB7c v\u01B0\u1EE3t qu\xE1 m\u1ED9t ch\xFAt" (H\xECnh t\u01B0\u1EE3ng con chim bay l\u01B0\u1EE3n, kh\xF4ng n\xEAn bay cao m\xE0 n\xEAn s\xE0 xu\u1ED1ng th\u1EA5p). Th\u1EDDi \u0111i\u1EC3m n\xE0y kh\xF4ng th\xEDch h\u1EE3p l\xE0m \u0111\u1EA1i s\u1EF1, ch\u1EC9 n\xEAn t\u1EADp trung l\xE0m t\u1ED1t c\xE1c vi\u1EC7c nh\u1ECF, gi\u1EEF th\xE1i \u0111\u1ED9 khi\xEAm nh\u01B0\u1EDDng, c\u1EA9n tr\u1ECDng t\u1ED1i \u0111a.',
    tinh_cam: "C\xF3 nh\u1EEFng h\u1EDDn gi\u1EADn, tr\xE1ch m\xF3c nh\u1ECF nh\u1EB7t do \u0111\xF4i b\xEAn qu\xE1 \u0111\u1EC3 \xFD ti\u1EC3u ti\u1EBFt. C\u1EA7n bao dung v\xE0 b\u1ECF qua nh\u1EEFng l\u1ED7i nh\u1ECF c\u1EE7a \u0111\u1ED1i ph\u01B0\u01A1ng.",
    gia_dao: "Chi ti\xEAu trong nh\xE0 c\xF3 ph\u1EA7n h\u01A1i qu\xE1 tay, c\u1EA7n th\u1EAFt ch\u1EB7t l\u1EA1i ng\xE2n s\xE1ch. Tr\xE1nh tranh c\xE3i v\xEC nh\u1EEFng chuy\u1EC7n kh\xF4ng \u0111\xE1ng.",
    cong_viec: "Tuy\u1EC7t \u0111\u1ED1i kh\xF4ng \u0111\u1EA7u t\u01B0 l\u1EDBn hay tri\u1EC3n khai d\u1EF1 \xE1n quy m\xF4 v\xE0o l\xFAc n\xE0y. H\xE3y r\xE0 so\xE1t l\u1EA1i c\xE1c l\u1ED7i nh\u1ECF trong h\u1EE3p \u0111\u1ED3ng, s\u1ED5 s\xE1ch gi\u1EA5y t\u1EDD. T\xE0i l\u1ED9c \u1EDF m\u1EE9c trung b\xECnh.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 x\u01B0\u01A1ng kh\u1EDBp nh\u1EB9 ho\u1EB7c c\xE1c ch\u1EE9ng d\u1ECB \u1EE9ng th\u1EDDi ti\u1EBFt."
  },
  "4-8": {
    id: 16,
    name: "L\xF4i \u0110\u1ECBa D\u1EF1",
    tong_quat: 'C\xE1t (Vui v\u1EBB, chu\u1EA9n b\u1ECB). \xDD ngh\u0129a l\xE0 "Do d\u1EF1 ho\u1EB7c Vui t\u01B0\u01A1i, d\u1EF1 ph\xF2ng". Th\u1EDDi th\u1EBF mang l\u1EA1i s\u1EF1 tho\u1EA3i m\xE1i, thu\u1EADn l\u1EE3i \u0111\u1EC3 h\u01B0\u1EDFng l\u1EA1c ho\u1EB7c l\u1EADp k\u1EBF ho\u1EA1ch. Tuy nhi\xEAn, qu\u1EBB nh\u1EAFc nh\u1EDF "vui th\xF4i \u0111\u1EEBng vui qu\xE1", ph\u1EA3i c\xF3 s\u1EF1 d\u1EF1 ph\xF2ng cho t\u01B0\u01A1ng lai, tr\xE1nh sa \u0111\xE0 v\xE0o h\u01B0\u1EDFng th\u1EE5 m\xE0 m\u1EA5t c\u1EA3nh gi\xE1c.',
    tinh_cam: "M\u1ED1i quan h\u1EC7 \u0111\u1EA7y \u1EAFp ni\u1EC1m vui, nh\u1EEFng bu\u1ED5i h\u1EB9n h\xF2 gi\u1EA3i tr\xED l\xE3ng m\u1EA1n. Ng\u01B0\u1EDDi \u0111\u1ED9c th\xE2n c\xF3 s\u1EE9c h\xFAt l\u1EDBn trong c\xE1c cu\u1ED9c vui ch\u01A1i.",
    gia_dao: "Gia \u0111\xECnh h\xF2a thu\u1EADn, c\xF3 kh\xF4ng kh\xED th\u01B0 gi\xE3n, h\u01B0\u1EDFng th\u1EE5 cu\u1ED9c s\u1ED1ng \u1ED5n \u0111\u1ECBnh sau th\u1EDDi gian v\u1EA5t v\u1EA3.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho vi\u1EC7c l\u1EADp k\u1EBF ho\u1EA1ch d\u1EF1 \xE1n, t\u1ED5 ch\u1EE9c s\u1EF1 ki\u1EC7n, truy\u1EC1n th\xF4ng ho\u1EB7c gi\u1EA3i tr\xED. G\u1EB7p nhi\u1EC1u may m\u1EAFn v\xE0 \u0111\u01B0\u1EE3c \u0111\u1ED3ng nghi\u1EC7p \u1EE7ng h\u1ED9. T\xE0i l\u1ED9c kh\xE1.",
    suc_khoe: "S\u1EE9c kh\u1ECFe \u1ED5n \u0111\u1ECBnh, tinh th\u1EA7n tho\u1EA3i m\xE1i. Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 gan ho\u1EB7c ti\xEAu h\xF3a do ch\u1EBF \u0111\u1ED9 \u0103n u\u1ED1ng thi\u1EBFu ki\u1EC3m so\xE1t."
  },
  // ─── Thượng Tốn (5) ─────────────────────────────────────────────────────────
  "5-1": {
    id: 9,
    name: "Phong Thi\xEAn Ti\u1EC3u S\xFAc",
    tong_quat: 'B\xECnh h\xF2a (T\xEDch l\u0169y nh\u1ECF). H\xECnh t\u01B0\u1EE3ng "M\xE2y m\xF9 d\xE0y \u0111\u1EB7c nh\u01B0ng ch\u01B0a m\u01B0a", l\u1EF1c l\u01B0\u1EE3ng c\xF2n m\u1ECFng, ch\u1EC9 c\xF3 th\u1EC3 t\xEDch l\u0169y quy m\xF4 nh\u1ECF ch\u1EE9 ch\u01B0a th\u1EC3 m\u01B0u c\u1EA7u \u0111\u1EA1i s\u1EF1. C\u1EA7n ki\xEAn nh\u1EABn b\u1ED3i d\u01B0\u1EE1ng th\xEAm n\u0103ng l\u1EF1c.',
    tinh_cam: "C\xF3 nh\u1EEFng b\u1EA5t \u0111\u1ED3ng ho\u1EB7c ng\u0103n c\xE1ch nh\u1ECF. \u0110\xF4i b\xEAn ch\u01B0a th\u1EF1c s\u1EF1 m\u1EDF l\xF2ng ho\xE0n to\xE0n, c\u1EA7n s\u1EF1 quan t\xE2m t\u1EEB nh\u1EEFng c\u1EED ch\u1EC9 nh\u1ECF nh\u1EB7t \u0111\u1EC3 g\u1EAFn k\u1EBFt.",
    gia_dao: "Cu\u1ED9c s\u1ED1ng \u1ED5n \u0111\u1ECBnh nh\u01B0ng c\xF3 \u0111\xF4i ch\xFAt ng\u1ED9t ng\u1EA1t. \u0110\u1EC1 ph\xF2ng tranh c\xE3i nh\u1ECF v\u1EC1 chuy\u1EC7n chi ti\xEAu hay sinh ho\u1EA1t h\u1EB1ng ng\xE0y.",
    cong_viec: "Th\xEDch h\u1EE3p cho vi\u1EC7c thu th\u1EADp th\xF4ng tin, chu\u1EA9n b\u1ECB k\u1EBF ho\u1EA1ch ho\u1EB7c g\xF3p v\u1ED1n quy m\xF4 nh\u1ECF. Ch\u01B0a n\xEAn tung s\u1EA3n ph\u1EA9m l\u1EDBn ra th\u1ECB tr\u01B0\u1EDDng. T\xE0i l\u1ED9c \u1EDF m\u1EE9c v\u1EEBa ph\u1EA3i.",
    suc_khoe: "L\u01B0u \xFD c\xE1c b\u1EC7nh nh\u1EB9 v\u1EC1 \u0111\u01B0\u1EDDng h\xF4 h\u1EA5p, c\u1EA3m m\u1EA1o th\u1EDDi ti\u1EBFt ho\u1EB7c kh\xED huy\u1EBFt l\u01B0u th\xF4ng k\xE9m."
  },
  "5-2": {
    id: 61,
    name: "Phong Tr\u1EA1ch Trung Ph\xF9",
    tong_quat: '\u0110\u1EA1i C\xE1t. \xDD ngh\u0129a l\xE0 "L\xF2ng tin ch\xE2n th\xE0nh, t\xEDn ngh\u0129a" (Gi\xF3 \u0111i tr\xEAn \u0111\u1EA7m n\u01B0\u1EDBc l\xE0m n\u01B0\u1EDBc lay \u0111\u1ED9ng). M\u1ECDi vi\u1EC7c \u1EDF \u0111\u1EDDi mu\u1ED1n th\xE0nh c\xF4ng l\u1EDBn \u0111\u1EC1u ph\u1EA3i b\u1EAFt ngu\u1ED3n t\u1EEB ch\u1EEF T\xEDn v\xE0 s\u1EF1 th\xE0nh th\u1EF1c t\u1EEB t\xE2m. G\u1EB7p qu\u1EBB n\xE0y s\u1EBD \u0111\u01B0\u1EE3c mu\xF4n ng\u01B0\u1EDDi tin ph\u1EE5c.',
    tinh_cam: "C\u1EF1c t\u1ED1t. T\xECnh c\u1EA3m s\xE2u s\u1EAFc, chung th\u1EE7y, \u0111\xF4i b\xEAn trao nhau s\u1EF1 tin t\u01B0\u1EDFng tuy\u1EC7t \u0111\u1ED1i. R\u1EA5t thu\u1EADn l\u1EE3i \u0111\u1EC3 b\xE0n t\xEDnh chuy\u1EC7n k\u1EBFt h\xF4n, tr\u0103m n\u0103m h\u1EA1nh ph\xFAc.",
    gia_dao: "Gia \u0111\xECnh \u1EA5m \xE1p, tr\xEAn k\xEDnh d\u01B0\u1EDBi nh\u01B0\u1EDDng, c\xE1c th\xE0nh vi\xEAn lu\xF4n bao dung, tin t\u01B0\u1EDFng v\xE0 l\xE0 ch\u1ED7 d\u1EF1a v\u1EEFng ch\u1EAFc cho nhau.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho vi\u1EC7c k\xFD k\u1EBFt h\u1EE3p t\xE1c d\xE0i h\u1EA1n, th\u01B0\u01A1ng l\u01B0\u1EE3ng \u0111\u1EA1i s\u1EF1 ho\u1EB7c t\u1EA1o d\u1EF1ng uy t\xEDn th\u01B0\u01A1ng hi\u1EC7u. L\u1EDDi n\xF3i c\xF3 tr\u1ECDng l\u01B0\u1EE3ng l\u1EDBn \u0111\u1ED1i v\u1EDBi \u0111\u1ED1i t\xE1c. T\xE0i l\u1ED9c hanh th\xF4ng.",
    suc_khoe: "S\u1EE9c kh\u1ECFe t\u1ED1t, tinh th\u1EA7n an nhi\xEAn, t\u1EF1 t\u1EA1i. Ng\u01B0\u1EDDi \u0111ang \u1ED1m g\u1EB7p th\u1EA7y g\u1EB7p thu\u1ED1c s\u1EBD nhanh kh\u1ECFi."
  },
  "5-3": {
    id: 37,
    name: "Phong H\u1ECFa Gia Nh\xE2n",
    tong_quat: 'C\xE1t. Qu\u1EBB ch\u1EE7 v\u1EC1 "Ng\u01B0\u1EDDi trong m\u1ED9t nh\xE0", ch\u1EC9nh \u0111\u1ED1n n\u1ED9i b\u1ED9, \u0111\u1EC1 cao vai tr\xF2 c\u1EE7a s\u1EF1 \u1ED5n \u0111\u1ECBnh b\xEAn trong v\xE0 n\u1EC1 n\u1EBFp gia phong. Vi\u1EC7c trong nh\xE0 c\xF3 \u1EA5m th\xEC vi\u1EC7c ngo\xE0i ng\xF5 m\u1EDBi \xEAm.',
    tinh_cam: "T\u1ED1t v\u1EEFng ch\u1EAFc. T\xECnh c\u1EA3m h\u01B0\u1EDBng t\u1EDBi s\u1EF1 g\u1EAFn k\u1EBFt gia \u0111\xECnh, \u0111\xF4i b\xEAn quan t\xE2m \u0111\u1EBFn cu\u1ED9c s\u1ED1ng th\u1EF1c t\u1EBF c\u1EE7a nhau, c\xF3 xu h\u01B0\u1EDBng t\xEDnh chuy\u1EC7n tr\u0103m n\u0103m.",
    gia_dao: "C\u1EF1c t\u1ED1t. Gia phong nghi\xEAm t\xFAc, tr\xEAn hi\u1EC1n d\u01B0\u1EDBi th\u1EA3o. \u0110\xE2y l\xE0 th\u1EDDi \u0111i\u1EC3m tuy\u1EC7t v\u1EDDi \u0111\u1EC3 vun \u0111\u1EAFp t\xECnh c\u1EA3m v\xE0 gi\u1EA3i quy\u1EBFt c\xE1c kh\xFAc m\u1EAFc v\u1EDBi ng\u01B0\u1EDDi th\xE2n.",
    cong_viec: "B\xECnh h\xF2a. Kh\xF4ng n\xEAn m\u1EDF r\u1ED9ng quy m\xF4 qu\xE1 l\u1EDBn ra b\xEAn ngo\xE0i, h\xE3y t\u1EADp trung c\u1EE7ng c\u1ED1 n\u1ED9i b\u1ED9, t\u1ED1i \u01B0u quy tr\xECnh hi\u1EC7n t\u1EA1i c\u1EE7a c\xF4ng ty. T\xE0i l\u1ED9c \u1ED5n \u0111\u1ECBnh.",
    suc_khoe: "S\u1EE9c kh\u1ECFe nh\xECn chung \u1ED5n \u0111\u1ECBnh, l\u01B0u \xFD m\u1ED9t ch\xFAt v\u1EC1 h\u1EC7 ti\xEAu h\xF3a ho\u1EB7c c\xE1c ch\u1EE9ng h\u1ECFa kh\xED (n\xF3ng trong ng\u01B0\u1EDDi)."
  },
  "5-4": {
    id: 42,
    name: "Phong L\xF4i \xCDch",
    tong_quat: '\u0110\u1EA1i C\xE1t. \xDD ngh\u0129a l\xE0 "T\u0103ng v\u01B0\u1EE3ng, l\u1EE3i \xEDch, ti\u1EBFn l\xEAn" (Gi\xF3 v\xE0 S\u1EA5m t\u01B0\u01A1ng tr\u1EE3 l\u1EABn nhau). Th\u1EDDi c\u01A1 v\xF4 c\xF9ng thu\u1EADn l\u1EE3i \u0111\u1EC3 tri\u1EC3n khai d\u1EF1 \xE1n l\u1EDBn, c\xF3 qu\xFD nh\xE2n ph\xF9 tr\u1EE3, l\xE0m vi\u1EC7c g\xEC c\u0169ng mang l\u1EA1i s\u1EF1 ph\xE1t tri\u1EC3n v\xE0 l\u1EE3i \xEDch l\xE2u d\xE0i.',
    tinh_cam: "R\u1EA5t t\u1ED1t \u0111\u1EB9p. M\u1ED1i quan h\u1EC7 mang l\u1EA1i n\u0103ng l\u01B0\u1EE3ng t\xEDch c\u1EF1c, \u0111\xF4i b\xEAn bi\u1EBFt c\u1ED5 v\u0169, gi\xFAp \u0111\u1EE1 nhau c\xF9ng ti\u1EBFn b\u1ED9 v\xE0 ho\xE0n thi\u1EC7n b\u1EA3n th\xE2n.",
    gia_dao: "Gia \u0111\xECnh h\xE2n hoan, h\xF2a thu\u1EADn, c\xF3 s\u1EF1 t\u0103ng tr\u01B0\u1EDFng r\xF5 r\u1EC7t v\u1EC1 t\xE0i s\u1EA3n ho\u1EB7c \u0111\xF3n nh\u1EADn tin vui v\u1EC1 th\xEAm ng\u01B0\u1EDDi th\xEAm c\u1EE7a.",
    cong_viec: "Thu\u1EADn l\u1EE3i \u0111\u1EC3 \u0111\u1EA7u t\u01B0 l\u1EDBn, m\u1EDF r\u1ED9ng quy m\xF4 kinh doanh ho\u1EB7c h\u1EE3p t\xE1c v\u1EDBi c\xE1c \u0111\u1ED1i t\xE1c l\u1EDBn. Nh\u1EADn \u0111\u01B0\u1EE3c s\u1EF1 t\xEDn nhi\u1EC7m cao. T\xE0i l\u1ED9c h\u01B0ng v\u01B0\u1EE3ng.",
    suc_khoe: "Ng\u01B0\u1EDDi c\xF3 b\u1EC7nh s\u1EBD ph\u1EE5c h\u1ED3i nhanh ch\xF3ng nh\u1EDD g\u1EB7p th\u1EA7y g\u1EB7p thu\u1ED1c. Tinh th\u1EA7n ph\u1EA5n ch\u1EA5n, d\u1ED3i d\xE0o sinh l\u1EF1c."
  },
  "5-5": {
    id: 57,
    name: "Thu\u1EA7n T\u1ED1n",
    tong_quat: 'B\xECnh h\xF2a (C\xE1t n\u1EBFu kh\xE9o l\xE9o). Bi\u1EC3u t\u01B0\u1EE3ng c\u1EE7a Gi\xF3 v\xE0 s\u1EF1 thu\u1EADn t\xF2ng, th\xE2m nh\u1EADp t\u1EEB t\u1EEB. Qu\u1EBB nh\u1EAFc nh\u1EDF h\xE0nh s\u1EF1 ph\u1EA3i nhu thu\u1EADn, t\u1EEB t\u1ED1n, "m\u01B0a d\u1EA7m th\u1EA5m l\xE2u" ch\u1EE9 kh\xF4ng \u0111\u01B0\u1EE3c d\xF9ng b\u1EA1o l\u1EF1c hay n\xF4n n\xF3ng ph\xE1 v\u1EE1 quy lu\u1EADt.',
    tinh_cam: "Ti\u1EBFn tri\u1EC3n ch\u1EADm r\xE3i nh\u01B0ng ch\u1EAFc ch\u1EAFn. C\u1EA7n s\u1EF1 m\u01B0a d\u1EA7m th\u1EA5m l\xE2u, d\xF9ng s\u1EF1 d\u1ECBu d\xE0ng v\xE0 ch\xE2n th\xE0nh \u0111\u1EC3 c\u1EA3m h\xF3a \u0111\u1ED1i ph\u01B0\u01A1ng ch\u1EE9 kh\xF4ng n\xEAn th\xFAc \xE9p.",
    gia_dao: "Gia \u0111\xECnh b\xECnh y\xEAn nh\u01B0ng \u0111\xF4i khi thi\u1EBFu \u0111i s\u1EF1 quy\u1EBFt \u0111o\xE1n. Tr\xE1nh vi\u1EC7c c\xE1c th\xE0nh vi\xEAn qu\xE1 c\u1EA3 n\u1EC3 nhau m\xE0 t\xEDch t\u1EE5 \u1EA5m \u1EE9c ng\u1EA7m.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho c\xE1c c\xF4ng vi\u1EC7c mang t\xEDnh ch\u1EA5t nghi\xEAn c\u1EE9u, t\u01B0 v\u1EA5n, ngo\u1EA1i giao ho\u1EB7c th\xE2m nh\u1EADp th\u1ECB tr\u01B0\u1EDDng ng\xE1ch. T\xE0i l\u1ED9c \u0111\u1EBFn \u0111\u1EC1u \u0111\u1EB7n, kh\xF4ng \u0111\u1ED9t bi\u1EBFn.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 phong th\u1EA5p, c\xE1c ch\u1EE9ng \u0111au nh\u1EE9c v\xF9ng \u0111\xF9i, b\u1EAFp ch\xE2n ho\u1EB7c c\u1EA3m gi\xF3."
  },
  "5-6": {
    id: 59,
    name: "Phong Th\u1EE7y Ho\xE1n",
    tong_quat: 'B\xECnh h\xF2a (C\xE1t n\u1EBFu bi\u1EBFt t\u1EE5). \xDD ngh\u0129a l\xE0 "Ly t\xE1n, gi\u1EA3i t\xE1n, gi\xF3 th\u1ED5i tan m\xE2y m\xF9". S\xF3ng gi\xF3 b\xE3o b\xF9ng \u0111\u01B0\u1EE3c gi\u1EA3i t\u1ECFa, nh\u01B0ng c\u0169ng \u0111\u1EC1 ph\xF2ng s\u1EF1 r\u1EA1n n\u1EE9t, tr\xF4i d\u1EA1t n\u1ED9i b\u1ED9. N\u1EBFu bi\u1EBFt d\xF9ng \u0111\u1EA1i ngh\u0129a \u0111\u1EC3 quy t\u1EE5 l\xF2ng ng\u01B0\u1EDDi th\xEC s\u1EBD l\u1EADp \u0111\u01B0\u1EE3c c\xF4ng l\u1EDBn.',
    tinh_cam: "C\xF3 d\u1EA5u hi\u1EC7u xa c\xE1ch ho\u1EB7c phai nh\u1EA1t d\u1EA7n do thi\u1EBFu giao ti\u1EBFp. C\u1EA7n ch\u1EE7 \u0111\u1ED9ng h\xE2m n\xF3ng t\xECnh c\u1EA3m, x\xF3a b\u1ECF c\xE1c kho\u1EA3ng c\xE1ch v\xF4 h\xECnh gi\u1EEFa hai ng\u01B0\u1EDDi.",
    gia_dao: "\u0110\u1EC1 ph\xF2ng c\xE1c th\xE0nh vi\xEAn trong nh\xE0 l\u1EA1nh nh\u1EA1t, xa c\xE1ch nhau ho\u1EB7c c\xF3 s\u1EF1 chia ly t\u1EA1m th\u1EDDi (\u0111i h\u1ECDc, \u0111i l\xE0m xa).",
    cong_viec: "Ph\xF9 h\u1EE3p \u0111\u1EC3 gi\u1EA3i quy\u1EBFt c\xE1c m\xE2u thu\u1EABn c\u0169, c\u01A1 c\u1EA5u l\u1EA1i b\u1ED9 m\xE1y ho\u1EB7c h\xF3a gi\u1EA3i kh\u1EE7ng ho\u1EA3ng truy\u1EC1n th\xF4ng. Tr\xE1nh \u0111\u1EA7u t\u01B0 d\xE0n tr\u1EA3i. T\xE0i l\u1ED9c \u1EDF m\u1EE9c trung b\xECnh.",
    suc_khoe: "Ch\xFA \xFD kh\xED huy\u1EBFt tu\u1EA7n ho\xE0n k\xE9m, t\xE2m tr\u1EA1ng d\u1EC5 u u\u1EA5t, m\u1EC7t m\u1ECFi m\xF4ng lung."
  },
  "5-7": {
    id: 53,
    name: "Phong S\u01A1n Ti\u1EC7m",
    tong_quat: '\u0110\u1EA1i C\xE1t. \xDD ngh\u0129a l\xE0 "Ti\u1EBFn tri\u1EC3n tu\u1EA7n t\u1EF1, t\u1EEBng b\u01B0\u1EDBc m\u1ED9t" (C\xE2y l\u1EDBn m\u1ECDc t\u1EEB t\u1EEB tr\xEAn n\xFAi). M\u1ECDi vi\u1EC7c ti\u1EBFn h\xE0nh theo \u0111\xFAng l\u1ED9 tr\xECnh, kh\xF4ng n\xF3ng v\u1ED9i th\xEC k\u1EBFt qu\u1EA3 s\u1EBD v\xF4 c\xF9ng b\u1EC1n v\u1EEFng v\xE0 vi\xEAn m\u0129.',
    tinh_cam: "R\u1EA5t t\u1ED1t. T\xECnh y\xEAu \u0111i t\u1EEB t\xECm hi\u1EC3u, g\u1EAFn k\u1EBFt \u0111\u1EBFn h\xF4n nh\xE2n m\u1ED9t c\xE1ch t\u1EF1 nhi\xEAn v\xE0 b\u1EC1n ch\u1EB7t. \u0110\xE2y l\xE0 qu\u1EBB r\u1EA5t l\xE0nh cho chuy\u1EC7n t\xECnh duy\xEAn \u0111\xF4i l\u1EE9a.",
    gia_dao: "Gia \u0111\xECnh \u1ED5n \u0111\u1ECBnh, h\u1EA1nh ph\xFAc t\u0103ng ti\u1EBFn theo th\u1EDDi gian, con c\xE1i ngoan ngo\xE3n, n\u1EC1 n\u1EBFp gia phong \u0111\u01B0\u1EE3c gi\u1EEF v\u1EEFng.",
    cong_viec: "S\u1EF1 nghi\u1EC7p th\u0103ng ti\u1EBFn v\u1EEFng ch\u1EAFc, c\xF4ng c\xF4ng th\xE0nh danh to\u1EA1i nh\u1EDD s\u1EF1 t\xEDch l\u0169y l\xE2u d\xE0i, kh\xF4ng s\u1EE3 b\u1ECB s\u1EE5p \u0111\u1ED5 b\u1EA5t ng\u1EDD. T\xE0i l\u1ED9c hanh th\xF4ng, t\u0103ng \u0111\u1EC1u.",
    suc_khoe: "S\u1EE9c kh\u1ECFe r\u1EA5t t\u1ED1t. Ng\u01B0\u1EDDi \u0111ang d\u01B0\u1EE1ng b\u1EC7nh s\u1EBD ph\u1EE5c h\u1ED3i tr\u1EA1ng th\xE1i m\u1ED9t c\xE1ch \u0111\u1EC1u \u0111\u1EB7n, an t\xE2m."
  },
  "5-8": {
    id: 20,
    name: "Phong \u0110\u1ECBa Quan",
    tong_quat: 'B\xECnh h\xF2a. \xDD ngh\u0129a l\xE0 "Quan s\xE1t, xem x\xE9t, chi\xEAm nghi\u1EC7m" (Gi\xF3 \u0111i tr\xEAn m\u1EB7t \u0111\u1EA5t). Th\u1EDDi \u0111i\u1EC3m n\xE0y n\xEAn l\xF9i l\u1EA1i \u0111\u1EC3 nh\xECn nh\u1EADn to\xE0n c\u1EE5c, \u0111\xE1nh gi\xE1 k\u1EF9 l\u01B0\u1EE1ng m\u1ECDi kh\xEDa c\u1EA1nh tr\u01B0\u1EDBc khi \u0111\u01B0a ra quy\u1EBFt \u0111\u1ECBnh l\u1EDBn, tr\xE1nh h\xE0nh \u0111\u1ED9ng theo c\u1EA3m t\xEDnh.',
    tinh_cam: "Giai \u0111o\u1EA1n \u0111\xF4i b\xEAn \u0111ang xem x\xE9t, \u0111\xE1nh gi\xE1 l\u1EA1i m\u1EE9c \u0111\u1ED9 ph\xF9 h\u1EE3p c\u1EE7a nhau \u0111\u1EC3 ti\u1EBFn xa h\u01A1n. H\xE3y gi\u1EEF th\xE1i \u0111\u1ED9 nghi\xEAm t\xFAc v\xE0 ch\xE2n th\xE0nh.",
    gia_dao: "Gia \u0111\xECnh c\u1EA7n ch\u1EA5n ch\u1EC9nh l\u1EA1i th\xF3i quen sinh ho\u1EA1t, cha m\u1EB9 n\xEAn l\xE0m g\u01B0\u01A1ng t\u1ED1t \u0111\u1EC3 con c\xE1i noi theo.",
    cong_viec: "Th\xEDch h\u1EE3p cho vi\u1EC7c l\u1EADp k\u1EBF ho\u1EA1ch, kh\u1EA3o s\xE1t th\u1ECB tr\u01B0\u1EDDng, ki\u1EC3m to\xE1n ho\u1EB7c r\xE0 so\xE1t h\u1EC7 th\u1ED1ng. Ch\u01B0a n\xEAn \u0111\u1EA7u t\u01B0 l\u1EDBn. T\xE0i l\u1ED9c b\xECnh th\u01B0\u1EDDng.",
    suc_khoe: "Ch\xFA \xFD s\u1EE9c kh\u1ECFe tinh th\u1EA7n, d\u1EC5 suy ngh\u0129 m\xF4ng lung, lo \xE2u xa x\xF4i g\xE2y m\u1EA5t ng\u1EE7."
  },
  // ─── Thượng Khảm (6) ────────────────────────────────────────────────────────
  "6-1": {
    id: 5,
    name: "Th\u1EE7y Thi\xEAn Nhu",
    tong_quat: 'C\xE1t (Ch\u1EDD th\u1EDDi). H\xECnh t\u01B0\u1EE3ng "M\xE2y tr\xEAn tr\u1EDDi ch\u1EDD m\u01B0a r\u01A1i". Kh\xF3 kh\u0103n tr\u01B0\u1EDBc m\u1EAFt l\xE0 c\xF3 nh\u01B0ng thi\xEAn th\u1EDDi s\u1EAFp t\u1EDBi, c\u1EA7n ki\xEAn nh\u1EABn t\xEDch l\u0169y n\u0103ng l\u01B0\u1EE3ng, \u0103n u\u1ED1ng vui v\u1EBB ch\u1EDD \u0111\u1EE3i th\u1EDDi c\u01A1 ch\xEDn mu\u1ED3i, n\xF3ng v\u1ED9i s\u1EBD h\u1ECFng vi\u1EC7c.',
    tinh_cam: "Ch\u1EE9a \u0111\u1EF1ng hy v\u1ECDng. T\xECnh duy\xEAn tuy ch\u01B0a t\u1EDBi ngay ho\u1EB7c \u0111ang c\xF3 ch\xFAt kho\u1EA3ng c\xE1ch, nh\u01B0ng c\u1EE9 ch\xE2n th\xE0nh ki\xEAn nh\u1EABn b\u1ED3i \u0111\u1EAFp th\xEC k\u1EBFt qu\u1EA3 s\u1EBD vi\xEAn m\xE3n.",
    gia_dao: "Y\xEAn vui, b\xECnh h\xF2a. M\u1ECDi ng\u01B0\u1EDDi bi\u1EBFt nh\u01B0\u1EDDng nh\u1ECBn, ch\u1EDD \u0111\u1EE3i v\xE0 th\u1EA5u hi\u1EC3u cho ho\xE0n c\u1EA3nh c\u1EE7a nhau.",
    cong_viec: "Ch\u01B0a ph\u1EA3i l\xFAc tung h\u1EBFt b\xE0i hay m\u1EDF r\u1ED9ng ho\xE0nh tr\xE1ng. H\xE3y t\u1ED1i \u01B0u k\u1EBF ho\u1EA1ch, chu\u1EA9n b\u1ECB ti\u1EC1m l\u1EF1c th\u1EADt t\u1ED1t, c\u01A1 h\u1ED9i l\u1EDBn \u0111ang \u1EDF ph\xEDa tr\u01B0\u1EDBc. T\xE0i l\u1ED9c hanh th\xF4ng v\xE0o cu\u1ED1i giai \u0111o\u1EA1n.",
    suc_khoe: "\u0102n u\u1ED1ng \u0111i\u1EC1u \u0111\u1ED9, ch\xFA \xFD gi\u1EEF g\xECn h\u1EC7 ti\xEAu h\xF3a, tr\xE1nh ti\u1EC7c t\xF9ng qu\xE1 \u0111\xE0 \u1EA3nh h\u01B0\u1EDFng \u0111\u1EBFn d\u1EA1 d\xE0y."
  },
  "6-2": {
    id: 60,
    name: "Th\u1EE7y Tr\u1EA1ch Ti\u1EBFt",
    tong_quat: 'B\xECnh h\xF2a. \xDD ngh\u0129a l\xE0 "Ti\u1EBFt ch\u1EBF, ch\u1EEBng m\u1EF1c, ki\u1EC3m so\xE1t" (N\u01B0\u1EDBc \u0111\u1EA7m c\xF3 h\u1EA1n, v\u01B0\u1EE3t m\u1EE9c s\u1EBD tr\xE0n). Qu\u1EBB nh\u1EAFc nh\u1EDF l\xE0m vi\u1EC7c g\xEC c\u0169ng ph\u1EA3i bi\u1EBFt \u0111i\u1EC3m d\u1EEBng, gi\u1EEF k\u1EF7 lu\u1EADt v\xE0 ki\u1EC3m so\xE1t ham mu\u1ED1n th\xEC m\u1EDBi b\u1EA3o to\xE0n \u0111\u01B0\u1EE3c th\xE0nh qu\u1EA3.',
    tinh_cam: "C\u1EA7n s\u1EF1 ch\u1EEBng m\u1EF1c. Kh\xF4ng n\xEAn ki\u1EC3m so\xE1t \u0111\u1ED1i ph\u01B0\u01A1ng qu\xE1 ch\u1EB7t nh\u01B0ng c\u0169ng \u0111\u1EEBng qu\xE1 l\u01A1 l\xE0. Gi\u1EEF kho\u1EA3ng c\xE1ch v\u1EEBa ph\u1EA3i \u0111\u1EC3 t\xECnh c\u1EA3m b\u1EC1n v\u1EEFng.",
    gia_dao: "Chi ti\xEAu trong nh\xE0 c\u1EA7n \u0111\u01B0\u1EE3c l\xEAn k\u1EBF ho\u1EA1ch r\xF5 r\xE0ng, th\u1EAFt l\u01B0ng bu\u1ED9c b\u1EE5ng \u0111\u1EC3 t\xEDch l\u0169y cho nh\u1EEFng k\u1EBF ho\u1EA1ch d\xE0i h\u1EA1n.",
    cong_viec: "Gi\u1EEF v\u1EEFng k\u1EF7 lu\u1EADt c\xF4ng vi\u1EC7c, l\xE0m theo quy tr\xECnh, kh\xF4ng n\xEAn m\u1EA1o hi\u1EC3m \u0111\u1EA7u t\u01B0 ngo\xE0i k\u1EBF ho\u1EA1ch. T\xE0i l\u1ED9c \u1EDF m\u1EE9c \u1ED5n \u0111\u1ECBnh n\u1EBFu bi\u1EBFt qu\u1EA3n l\xFD t\u1ED1t.",
    suc_khoe: "Ch\xFA \xFD ch\u1EBF \u0111\u1ED9 \u0103n u\u1ED1ng, ki\xEAng khem h\u1EE3p l\xFD \u0111\u1EC3 ph\xF2ng tr\xE1nh c\xE1c b\u1EC7nh v\u1EC1 th\u1EADn ho\u1EB7c h\u1EC7 b\xE0i ti\u1EBFt."
  },
  "6-3": {
    id: 63,
    name: "Th\u1EE7y H\u1ECFa K\xFD T\u1EBF",
    tong_quat: 'C\xE1t (N\u1EEDa \u0111\u1EA7u t\u1ED1t, n\u1EEDa sau c\u1EA9n tr\u1ECDng). \xDD ngh\u0129a l\xE0 "\u0110\xE3 xong, \u0111\xE3 ho\xE0n th\xE0nh" (N\u01B0\u1EDBc \u1EDF tr\xEAn k\xECm ch\u1EBF l\u1EEDa \u1EDF d\u01B0\u1EDBi \u0111un n\u1EA5u th\xE0nh th\u1EE9c \u0103n). M\u1ECDi vi\u1EC7c hi\u1EC7n t\u1EA1i \u0111\u1EC1u \u0111ang \u1EDF tr\u1EA1ng th\xE1i ho\xE0n h\u1EA3o nh\u1EA5t. Tuy nhi\xEAn, qu\u1EBB c\u1EA3nh b\xE1o "lo tr\u01B0\u1EDBc ngh\u0129 sau", n\u1EBFu ch\u1EE7 quan th\u1ECFa m\xE3n th\xEC s\u1EF1 suy tho\xE1i s\u1EBD b\u1EAFt \u0111\u1EA7u xu\u1EA5t hi\u1EC7n.',
    tinh_cam: "\u0110ang \u1EDF giai \u0111o\u1EA1n vi\xEAn m\xE3n, h\u1EA1nh ph\xFAc nh\u1EA5t. Tuy nhi\xEAn c\u1EA7n ch\xFA \xFD l\xE0m m\u1EDBi t\xECnh c\u1EA3m, tr\xE1nh s\u1EF1 nh\xE0m ch\xE1n, t\u1EBB nh\u1EA1t sau khi \u0111\xE3 \u0111\u1EA1t \u0111\u01B0\u1EE3c m\u1EE5c \u0111\xEDch.",
    gia_dao: "Gia \u0111\xECnh y\xEAn \u1ED5n, \u0111\u1EA7y \u0111\u1EE7 v\u1EADt ch\u1EA5t, nh\u01B0ng c\xE1c th\xE0nh vi\xEAn c\u1EA7n chia s\u1EBB v\u1EDBi nhau nhi\u1EC1u h\u01A1n \u0111\u1EC3 tr\xE1nh s\u1EF1 xa c\xE1ch v\xF4 h\xECnh.",
    cong_viec: "\u0110\xE3 g\u1EB7t h\xE1i \u0111\u01B0\u1EE3c th\xE0nh c\xF4ng t\u1EEB d\u1EF1 \xE1n c\u0169. \u0110\xE2y l\xE0 l\xFAc thu ho\u1EA1ch ch\u1EE9 ch\u01B0a n\xEAn m\u1EDF th\xEAm d\u1EF1 \xE1n m\u1EDBi l\u1EDBn h\u01A1n. T\xE0i l\u1ED9c d\u1ED3i d\xE0o \u1EDF m\u1EE9c \u0111\u1EC9nh \u0111i\u1EC3m.",
    suc_khoe: "S\u1EE9c kh\u1ECFe t\u1ED1t, tuy nhi\xEAn \u0111\u1EC1 ph\xF2ng c\xE1c b\u1EC7nh m\xE3n t\xEDnh b\u1EAFt \u0111\u1EA7u nhen nh\xF3m do ch\u1EE7 quan kh\xF4ng th\u0103m kh\xE1m."
  },
  "6-4": {
    id: 3,
    name: "Th\u1EE7y L\xF4i Tru\xE2n",
    tong_quat: 'Hung (Gian nan kh\u1EDFi \u0111\u1EA7u). H\xECnh t\u01B0\u1EE3ng "M\u1EA7m c\xE2y non chu\u1EA9n b\u1ECB \u0111\xE2m l\xEAn kh\u1ECFi m\u1EB7t \u0111\u1EA5t c\u1EE9ng trong c\u01A1n m\u01B0a gi\xF4ng". M\u1ECDi s\u1EF1 kh\u1EDFi \u0111\u1EA7u \u0111\u1EC1u v\xF4 c\xF9ng gian nan, tr\u1EAFc tr\u1EDF v\xE0 \u0111\u1EA7y \xE1p l\u1EF1c. Tuy\u1EC7t \u0111\u1ED1i kh\xF4ng \u0111\u01B0\u1EE3c n\u1EA3n ch\xED, h\xE3y t\xECm ki\u1EBFm s\u1EF1 gi\xFAp \u0111\u1EE1 t\u1EEB ng\u01B0\u1EDDi c\xF3 kinh nghi\u1EC7m.',
    tinh_cam: "Ban \u0111\u1EA7u g\u1EB7p nhi\u1EC1u th\u1EED th\xE1ch, ng\u0103n c\u1EA5m t\u1EEB gia \u0111\xECnh ho\u1EB7c tr\u1EAFc tr\u1EDF trong vi\u1EC7c th\u1EA5u hi\u1EC3u nhau. C\u1EA7n l\xF2ng ki\xEAn tr\xEC v\xE0 b\u1EA3n l\u0129nh l\u1EDBn \u0111\u1EC3 v\u01B0\u1EE3t qua.",
    gia_dao: "Cu\u1ED9c s\u1ED1ng gia \u0111\xECnh giai \u0111o\u1EA1n n\xE0y c\xF3 nhi\u1EC1u x\xE1o tr\u1ED9n, v\u1EA5t v\u1EA3 (nh\u01B0 m\u1EDBi chuy\u1EC3n nh\xE0, m\u1EDBi c\xF3 con), c\u1EA7n c\xE1c th\xE0nh vi\xEAn \u0111\u1ED3ng l\xF2ng g\xE1nh v\xE1c.",
    cong_viec: "V\u1EA1n s\u1EF1 kh\u1EDFi \u0111\u1EA7u nan. C\xF4ng vi\u1EC7c m\u1EDBi ho\u1EB7c d\u1EF1 \xE1n m\u1EDBi g\u1EB7p nhi\u1EC1u tr\u1EE5c tr\u1EB7c v\u1EC1 v\u1EADn h\xE0nh, thi\u1EBFu v\u1ED1n, thi\u1EBFu nh\xE2n s\u1EF1. C\u1EA7n ki\xEAn tr\xEC th\xE1o g\u1EE1 t\u1EEBng n\xFAt th\u1EAFt. T\xE0i l\u1ED9c eo h\u1EB9p.",
    suc_khoe: "C\u01A1 th\u1EC3 d\u1EC5 m\u1EC7t m\u1ECFi, suy nh\u01B0\u1EE3c do \xE1p l\u1EF1c l\u1EDBn. Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 x\u01B0\u01A1ng kh\u1EDBp ho\u1EB7c \u0111au nh\u1EE9c v\xF9ng ch\xE2n."
  },
  "6-5": {
    id: 48,
    name: "Th\u1EE7y Phong T\u1EC9nh",
    tong_quat: 'B\xECnh h\xF2a. H\xECnh t\u01B0\u1EE3ng "C\xE1i gi\u1EBFng n\u01B0\u1EDBc nu\xF4i s\u1ED1ng d\xE2n l\xE0ng". Ngu\u1ED3n l\u1EF1c, t\xE0i n\u0103ng l\xE0 c\xF3 s\u1EB5n b\xEAn trong nh\u01B0ng c\u1EA7n s\u1EF1 ki\xEAn nh\u1EABn, \u0111\xFAng ph\u01B0\u01A1ng ph\xE1p \u0111\u1EC3 kh\u01A1i th\xF4ng v\xE0 m\xFAc l\xEAn. N\u1EBFu n\xF3ng v\u1ED9i l\xE0m \u0111\u1EE9t d\xE2y g\u1EA7u, v\u1EE1 b\xECnh th\xEC kh\xF4ng \u0111\u01B0\u1EE3c n\u01B0\u1EDBc.',
    tinh_cam: "B\xECnh l\u1EB7ng, \xEDt bi\u1EBFn \u0111\u1ED9ng. T\xECnh c\u1EA3m \u0111\xF4i khi r\u01A1i v\xE0o l\u1ED1i m\xF2n, c\u1EA3m th\u1EA5y t\u1EBB nh\u1EA1t. C\u1EA7n ch\u1EE7 \u0111\u1ED9ng t\u1EA1o ra nh\u1EEFng b\u1EA5t ng\u1EDD nh\u1ECF \u0111\u1EC3 l\xE0m m\u1EDBi m\u1ED1i quan h\u1EC7.",
    gia_dao: "\u1ED4n \u0111\u1ECBnh, an v\u1ECB. Cu\u1ED9c s\u1ED1ng gia \u0111\xECnh di\u1EC5n ti\u1EBFn b\xECnh th\u01B0\u1EDDng, kh\xF4ng c\xF3 bi\u1EBFn \u0111\u1ED9ng l\u1EDBn n\xE0o x\u1EA3y ra.",
    cong_viec: "\u0110\xF2i h\u1ECFi s\u1EF1 ki\xEAn tr\xEC s\xE2u s\u1EAFc. Khai th\xE1c s\xE2u chuy\xEAn m\xF4n c\u0169 ho\u1EB7c kh\xE1ch h\xE0ng hi\u1EC7n t\u1EA1i s\u1EBD t\u1ED1t h\u01A1n l\xE0 \u0111\u1ED5i vi\u1EC7c hay nh\u1EA3y sang l\u0129nh v\u1EF1c m\u1EDBi ho\xE0n to\xE0n. T\xE0i l\u1ED9c \u0111\u1EBFn ch\u1EADm, v\u1EEFng ch\u1EAFc.",
    suc_khoe: "L\u01B0u \xFD c\xE1c b\u1EC7nh li\xEAn quan \u0111\u1EBFn h\u1EC7 b\xE0i ti\u1EBFt, ch\u1EE9c n\u0103ng th\u1EADn ho\u1EB7c kh\xED huy\u1EBFt tu\u1EA7n ho\xE0n k\xE9m."
  },
  "6-6": {
    id: 29,
    name: "Thu\u1EA7n Kh\u1EA3m",
    tong_quat: '\u0110\u1EA1i Hung. \xDD ngh\u0129a l\xE0 "H\u1ED1 s\xE2u l\u1EA1i ch\u1ED3ng th\xEAm h\u1ED1 s\xE2u", kh\xF3 kh\u0103n tr\xF9ng \u0111i\u1EC7p, nguy hi\u1EC3m b\u1EE7a v\xE2y t\u1EEB m\u1ECDi ph\xEDa. Th\u1EDDi th\u1EBF v\xF4 c\xF9ng b\u1EA5t l\u1EE3i, l\xF2ng ng\u01B0\u1EDDi nham hi\u1EC3m, c\u1EA7n gi\u1EEF v\u1EEFng ni\u1EC1m tin n\u1ED9i t\xE2m, t\u1EC9nh t\xE1o t\u1ED1i \u0111a \u0111\u1EC3 t\u1EF1 c\u1EE9u m\xECnh, kh\xF4ng \u0111\u01B0\u1EE3c li\u1EC1u l\u0129nh h\xE0nh \u0111\u1ED9ng.',
    tinh_cam: "Kh\u1EE7ng ho\u1EA3ng s\xE2u s\u1EAFc. \u0110\xF4i b\xEAn m\u1EA5t l\xF2ng tin v\xE0o nhau, th\u01B0\u1EDDng xuy\xEAn x\u1EA3y ra xung \u0111\u1ED9t l\u1EDBn, c\u1EA3m gi\xE1c m\u1EC7t m\u1ECFi v\xE0 b\u1EBF t\u1EAFc t\u1ED9t c\xF9ng.",
    gia_dao: "Gia \u0111\xECnh g\u1EB7p tai \u01B0\u01A1ng ho\u1EB7c v\u1EADn h\u1EA1n l\u1EDBn, kh\xF4ng kh\xED u \xE1m, c\xE1c th\xE0nh vi\xEAn d\u1EC5 b\u1EA5t h\xF2a v\xEC \xE1p l\u1EF1c chung qu\xE1 n\u1EB7ng n\u1EC1.",
    cong_viec: "D\u1EF1 \xE1n g\xE3y \u0111\u1ED5, r\u1EE7i ro t\xE0i ch\xEDnh c\u1EF1c l\u1EDBn, nguy c\u01A1 ph\xE1 s\u1EA3n ho\u1EB7c d\xEDnh l\xEDu \u0111\u1EBFn tranh ch\u1EA5p nghi\xEAm tr\u1ECDng. Tuy\u1EC7t \u0111\u1ED1i ng\u1ED3i y\xEAn ph\xF2ng th\u1EE7, kh\xF4ng \u0111\u1EA7u t\u01B0 hay vay m\u01B0\u1EE3n th\xEAm. T\xE0i l\u1ED9c c\u1EA1n ki\u1EC7t.",
    suc_khoe: "Nguy c\u01A1 m\u1EAFc b\u1EC7nh n\u1EB7ng li\xEAn quan \u0111\u1EBFn m\xE1u, th\u1EADn, h\u1EC7 b\xE0i ti\u1EBFt ho\u1EB7c suy nh\u01B0\u1EE3c th\u1EA7n kinh tr\u1EA7m tr\u1ECDng."
  },
  "6-7": {
    id: 39,
    name: "Th\u1EE7y S\u01A1n Ki\u1EC3n",
    tong_quat: '\u0110\u1EA1i Hung. \xDD ngh\u0129a l\xE0 "\u0110\u01B0\u1EDDng \u0111i gian nan, tr\u01B0\u1EDBc m\u1EB7t l\xE0 s\xF4ng s\xE2u, sau l\u01B0ng l\xE0 n\xFAi cao". M\u1ECDi l\u1ED1i \u0111i \u0111\u1EC1u b\u1ECB ch\u1EB7n \u0111\u1EE9ng, c\u1ED1 ti\u1EBFn l\xEAn ch\u1EC9 chu\u1ED1c l\u1EA5y th\u1EA5t b\u1EA1i v\xE0 hi\u1EC3m nguy. C\xE1ch duy nh\u1EA5t l\xE0 d\u1EEBng l\u1EA1i, quay v\u1EC1 t\xECm ki\u1EBFm \u0111\u1ED3ng minh ho\u1EB7c ng\u01B0\u1EDDi d\u1EABn \u0111\u01B0\u1EDDng (qu\xFD nh\xE2n).',
    tinh_cam: "G\u1EB7p tr\u1EDF l\u1EF1c c\u1EF1c k\u1EF3 l\u1EDBn (\u0111\u1ECBnh ki\u1EBFn gia \u0111\xECnh, kho\u1EA3ng c\xE1ch \u0111\u1ECBa l\xFD ho\u1EB7c t\xE0i ch\xEDnh). \u0110\xF4i b\xEAn t\u1EA1m th\u1EDDi kh\xF4ng t\xECm \u0111\u01B0\u1EE3c h\u01B0\u1EDBng gi\u1EA3i quy\u1EBFt, d\u1EC5 b\u1EBF t\u1EAFc.",
    gia_dao: "Gia \u0111\xECnh l\u1EE5c \u0111\u1EE5c, c\xE1c th\xE0nh vi\xEAn g\u1EB7p nhi\u1EC1u chuy\u1EC7n kh\xF4ng may m\u1EAFn b\xEAn ngo\xE0i khi\u1EBFn kh\xF4ng kh\xED trong nh\xE0 n\u1EB7ng n\u1EC1.",
    cong_viec: "C\xF4ng vi\u1EC7c b\u1EBF t\u1EAFc ho\xE0n to\xE0n, v\u1EA5p ph\u1EA3i s\u1EF1 c\u1EA3n tr\u1EDF l\u1EDBn t\u1EEB \u0111\u1ED1i th\u1EE7 ho\u1EB7c th\u1ECB tr\u01B0\u1EDDng \u0111\xF3ng b\u0103ng. Kh\xF4ng \u0111\u01B0\u1EE3c m\u1EDF r\u1ED9ng kinh doanh hay \u0111\u1EA7u t\u01B0. T\xE0i l\u1ED9c hao t\u1ED5n.",
    suc_khoe: "Ch\xFA \xFD \u0111i l\u1EA1i c\u1EA9n th\u1EADn ph\xF2ng tr\xE1nh ch\u1EA5n th\u01B0\u01A1ng v\xF9ng ch\xE2n, x\u01B0\u01A1ng kh\u1EDBp. C\u01A1 th\u1EC3 m\u1EC7t m\u1ECFi, \u1ED1m y\u1EBFu."
  },
  "6-8": {
    id: 8,
    name: "Th\u1EE7y \u0110\u1ECBa T\u1EF7",
    tong_quat: '\u0110\u1EA1i C\xE1t. \xDD ngh\u0129a l\xE0 "G\u1EAFn k\u1EBFt, th\xE2n thi\u1EBFt, ph\xF2 tr\u1EE3 l\u1EABn nhau" (N\u01B0\u1EDBc th\u1EA5m v\xE0o \u0111\u1EA5t l\xE0m \u0111\u1EA5t m\xE0u m\u1EE1). Th\u1EDDi th\u1EBF thu\u1EADn l\u1EE3i \u0111\u1EC3 t\xECm ki\u1EBFm \u0111\u1ED3ng minh, x\xE2y d\u1EF1ng m\u1ED1i quan h\u1EC7 t\u1ED1t \u0111\u1EB9p v\xE0 quy t\u1EE5 l\xF2ng ng\u01B0\u1EDDi. Ng\u01B0\u1EDDi \u0111\u1EBFn s\u1EDBm s\u1EBD \u0111\u1EA1i c\xE1t, ng\u01B0\u1EDDi \u0111\u1EBFn mu\u1ED9n s\u1EBD b\u1EA5t l\u1EE3i.',
    tinh_cam: "R\u1EA5t t\u1ED1t \u0111\u1EB9p. M\u1ED1i quan h\u1EC7 ti\u1EBFn tri\u1EC3n h\xE0i h\xF2a, g\u1EAFn kh\u0103ng kh\xEDt, \u0111\xF4i b\xEAn c\xF3 s\u1EF1 tin t\u01B0\u1EDFng v\xE0 l\xE0 ch\u1ED7 d\u1EF1a tinh tinh tuy\u1EC7t v\u1EDDi cho nhau.",
    gia_dao: "Gia \u0111\xECnh h\xF2a thu\u1EADn, \u0111o\xE0n k\u1EBFt, m\u1ECDi ng\u01B0\u1EDDi lu\xF4n s\u1EB5n s\xE0ng h\u1ED7 tr\u1EE3, gi\xFAp \u0111\u1EE1 nhau trong m\u1ECDi ho\xE0n c\u1EA3nh.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho vi\u1EC7c t\xECm \u0111\u1ED1i t\xE1c l\xE0m \u0103n, k\xFD k\u1EBFt li\xEAn minh chi\u1EBFn l\u01B0\u1EE3c ho\u1EB7c x\xE2y d\u1EF1ng \u0111\u1ED9i nh\xF3m l\xE0m vi\u1EC7c. \u0110\u01B0\u1EE3c \u0111\u1ED3ng nghi\u1EC7p v\xE0 c\u1EA5p tr\xEAn ph\xF2 tr\u1EE3 h\u1EBFt l\xF2ng. T\xE0i l\u1ED9c hanh th\xF4ng.",
    suc_khoe: "S\u1EE9c kh\u1ECFe t\u1ED1t, tinh th\u1EA7n tho\u1EA3i m\xE1i, vui t\u01B0\u01A1i."
  },
  // ─── Thượng Cấn (7) ─────────────────────────────────────────────────────────
  "7-1": {
    id: 26,
    name: "S\u01A1n Thi\xEAn \u0110\u1EA1i S\xFAc",
    tong_quat: '\u0110\u1EA1i C\xE1t. H\xECnh t\u01B0\u1EE3ng "B\xE1u v\u1EADt \u1EA9n trong l\xF2ng n\xFAi r\u1ED9ng l\u1EDBn". Qu\u1EBB ch\u1EE7 v\u1EC1 s\u1EF1 t\xEDch l\u0169y l\u1EDBn, ch\u1EE9a \u0111\u1EF1ng ti\u1EC1m l\u1EF1c th\xE2m s\xE2u, h\u1ECDc v\u1EA5n t\xE0i \u0111\u1EE9c v\u1EB9n to\xE0n. Th\u1EDDi c\u01A1 ch\xEDn mu\u1ED3i \u0111\u1EC3 g\xE1nh v\xE1c vi\u1EC7c l\u1EDBn ho\u1EB7c ti\u1EBFn h\xE0nh \u0111\u1EA1i s\u1EF1.',
    tinh_cam: "R\u1EA5t t\u1ED1t \u0111\u1EB9p. T\xECnh c\u1EA3m s\xE2u s\u1EAFc, c\xF3 s\u1EF1 ch\xEDn ch\u1EAFn v\xE0 nghi\xEAm t\xFAc. \u0110\xF4i b\xEAn tr\xE2n tr\u1ECDng, c\xF3 xu h\u01B0\u1EDBng b\u1ED3i \u0111\u1EAFp kinh t\u1EBF, n\u1EC1n t\u1EA3ng v\u1EEFng ch\u1EAFc tr\u01B0\u1EDBc khi v\u1EC1 chung m\u1ED9t nh\xE0.",
    gia_dao: "Gia \u0111\xECnh sung t\xFAc, gia phong n\u1EC1 n\u1EBFp, t\xEDch l\u0169y \u0111\u01B0\u1EE3c nhi\u1EC1u \u0111i\u1EC1n s\u1EA3n ho\u1EB7c c\u1EE7a c\u1EA3i th\u1EBF h\u1EC7 tr\u01B0\u1EDBc \u0111\u1EC3 l\u1EA1i cho con ch\xE1u.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho vi\u1EC7c \u0111\u1EA7u t\u01B0 d\xE0i h\u1EA1n, th\xE2u t\xF3m, m\u1EDF r\u1ED9ng quy m\xF4 l\u1EDBn ho\u1EB7c th\u0103ng ti\u1EBFn l\xEAn c\xE1c v\u1ECB tr\xED qu\u1EA3n l\xFD c\u1EA5p cao. C\xF3 l\u1ED9c l\u1EDBn v\u1EC1 t\xE0i ch\xEDnh.",
    suc_khoe: "S\u1EE9c kh\u1ECFe d\u1ED3i d\xE0o, c\u01A1 th\u1EC3 c\u01B0\u1EDDng tr\xE1ng. C\u1EA7n ch\xFA \xFD gi\u1EEF g\xECn h\u1EC7 h\xF4 h\u1EA5p v\xE0 tr\xE1nh \u0103n u\u1ED1ng qu\xE1 \u0111\u1ED9 g\xE2y t\u0103ng c\xE2n."
  },
  "7-2": {
    id: 41,
    name: "S\u01A1n Tr\u1EA1ch T\u1ED5n",
    tong_quat: 'B\xECnh h\xF2a (C\xE1t n\u1EBFu bi\u1EBFt hy sinh). \xDD ngh\u0129a l\xE0 "Hao t\u1ED5n, gi\u1EA3m b\u1EDBt, t\u1ED5n l\u1ED9c". Nh\u1EAFc nh\u1EDF h\xE0nh s\u1EF1 ph\u1EA3i bi\u1EBFt hy sinh l\u1EE3i \xEDch nh\u1ECF tr\u01B0\u1EDBc m\u1EAFt \u0111\u1EC3 \u0111\u1ED5i l\u1EA5y \u0111\u1EA1i cu\u1ED9c l\xE2u d\xE0i; b\u1EDBt \u0111i s\u1EF1 ham mu\u1ED1n, n\xF3ng n\u1EA3y b\xEAn trong \u0111\u1EC3 \u0111\u1EA1t \u0111\u01B0\u1EE3c s\u1EF1 an t\u0129nh.',
    tinh_cam: "Giai \u0111o\u1EA1n \u0111\xF2i h\u1ECFi s\u1EF1 nh\u01B0\u1EDDng nh\u1ECBn v\xE0 hy sinh c\xE1i t\xF4i. Tr\xE1nh so t\xEDnh thi\u1EC7t h\u01A1n v\u1EDBi \u0111\u1ED1i ph\u01B0\u01A1ng, s\u1EF1 ch\xE2n th\xE0nh ch\u1ECBu thi\u1EC7t th\xF2i m\u1ED9t ch\xFAt s\u1EBD mang l\u1EA1i qu\u1EA3 ng\u1ECDt.",
    gia_dao: "Chi ti\xEAu gia \u0111\xECnh c\xF3 ph\u1EA7n th\xE2m h\u1EE5t ho\u1EB7c ph\u1EA3i t\u1ED1n k\xE9m c\u1EE7a c\u1EA3i cho c\xF4ng vi\u1EC7c c\u1EE7a ng\u01B0\u1EDDi th\xE2n. C\u1EA7n th\u1EAFt ch\u1EB7t chi ti\xEAu.",
    cong_viec: "Ch\u01B0a thu \u0111\u01B0\u1EE3c l\u1EE3i nhu\u1EADn ngay, c\xF3 th\u1EC3 ph\u1EA3i ch\u1ECBu l\u1ED7 ban \u0111\u1EA7u ho\u1EB7c \u0111\u1EA7u t\u01B0 nhi\u1EC1u c\xF4ng s\u1EE9c m\xE0 ch\u01B0a c\xF3 qu\u1EA3 ng\u1ECDt. T\xE0i l\u1ED9c hao h\u1EE5t nh\u1EB9.",
    suc_khoe: "\u0110\u1EC1 ph\xF2ng suy nh\u01B0\u1EE3c c\u01A1 th\u1EC3, thi\u1EBFu m\xE1u ho\u1EB7c m\u1EC7t m\u1ECFi do lo ngh\u0129 qu\xE1 nhi\u1EC1u."
  },
  "7-3": {
    id: 22,
    name: "S\u01A1n H\u1ECFa B\xF4n",
    tong_quat: 'B\xECnh h\xF2a (\u0110\u1EB9p \u0111\u1EBD b\u1EC1 ngo\xE0i). \xDD ngh\u0129a l\xE0 "Trang s\u1EE9c, t\xF4 \u0111i\u1EC3m, h\xE0o nho\xE1ng b\u1EC1 ngo\xE0i" (\xC1nh l\u1EEDa s\u01B0\u1EDFi s\xE1ng ch\xE2n n\xFAi). Qu\u1EBB nh\u1EAFc nh\u1EDF ch\u1EC9 n\xEAn ch\xFA tr\u1ECDng h\xECnh th\u1EE9c cho c\xE1c vi\u1EC7c nh\u1ECF l\u1EC5 nghi, \u0111\u1ED1i v\u1EDBi \u0111\u1EA1i s\u1EF1 c\u1EA7n c\u1ED1t l\xF5i th\u1EF1c ch\u1EA5t b\xEAn trong ch\u1EE9 kh\xF4ng n\xEAn tin v\xE0o v\u1EBB ngo\xE0i l\u1ED9ng l\u1EABy.',
    tinh_cam: "\u0110\xF4i b\xEAn thu h\xFAt nhau m\u1EA1nh m\u1EBD b\u1EDFi ngo\u1EA1i h\xECnh ho\u1EB7c s\u1EF1 l\xE3ng m\u1EA1n ban \u0111\u1EA7u. C\u1EA7n th\u1EDDi gian \u0111\u1EC3 ki\u1EC3m ch\u1EE9ng s\u1EF1 ch\xE2n th\xE0nh s\xE2u s\u1EAFc b\xEAn trong t\xE2m h\u1ED3n.",
    gia_dao: "Kh\xF4ng kh\xED gia \u0111\xECnh vui v\u1EBB, ch\xFA tr\u1ECDng trang ho\xE0ng nh\xE0 c\u1EEDa ho\u1EB7c c\xF3 ti\u1EC7c t\xF9ng ti\u1EBFp kh\xE1ch qu\xFD.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho c\xE1c ng\xE0nh ngh\u1EC1 li\xEAn quan \u0111\u1EBFn thi\u1EBFt k\u1EBF, th\u1EDDi trang, th\u1EA9m m\u1EF9, ngh\u1EC7 thu\u1EADt ho\u1EB7c l\xE0m th\u01B0\u01A1ng hi\u1EC7u, bao b\xEC. T\xE0i l\u1ED9c \u1EDF m\u1EE9c kh\xE1.",
    suc_khoe: "Ch\xFA \xFD gi\u1EEF g\xECn s\u1EAFc m\u1EB7t, l\xE0n da. \u0110\u1EC1 ph\xF2ng c\xE1c ch\u1EE9ng d\u1ECB \u1EE9ng kh\xED huy\u1EBFt ho\u1EB7c c\xE1c b\u1EC7nh v\u1EC1 m\u1EAFt nh\u1EB9."
  },
  "7-4": {
    id: 27,
    name: "S\u01A1n L\xF4i Di",
    tong_quat: 'B\xECnh h\xF2a (C\u1EA7n c\u1EA9n tr\u1ECDng ng\xF4n h\xE0nh). \xDD ngh\u0129a l\xE0 "C\xE1i m\xE1 x\xFAc \u0103n, nu\xF4i d\u01B0\u1EE1ng". Qu\u1EBB nh\u1EAFc nh\u1EDF ph\u1EA3i ch\xFA \xFD \u0111\u1EBFn l\u1EDDi \u0103n ti\u1EBFng n\xF3i (h\u1ECDa t\u1EEB mi\u1EC7ng m\xE0 ra) v\xE0 c\xE1ch th\u1EE9c nu\xF4i d\u01B0\u1EE1ng b\u1EA3n th\xE2n, nu\xF4i d\u01B0\u1EE1ng nh\xE2n t\xE0i (b\u1EC7nh t\u1EEB mi\u1EC7ng m\xE0 v\xE0o). H\xE0nh s\u1EF1 \u0111\xFAng \u0111\u1EAFn s\u1EBD c\xE1t.',
    tinh_cam: "Tr\xE1nh vi\u1EC7c n\xF3i n\u0103ng thi\u1EBFu suy ngh\u0129 l\xE0m t\u1ED5n th\u01B0\u01A1ng nhau. C\u1EA7n quan t\xE2m, ch\u0103m s\xF3c l\u1EABn nhau t\u1EEB nh\u1EEFng b\u1EEFa \u0103n, l\u1ED1i s\u1ED1ng h\u1EB1ng ng\xE0y.",
    gia_dao: "Kh\xF4ng kh\xED gia \u0111\xECnh b\xECnh th\u01B0\u1EDDng, c\u1EA7n ch\xFA \xFD \u0111\u1EBFn n\u1EC1 n\u1EBFp sinh ho\u1EA1t v\xE0 s\u1EE9c kh\u1ECFe dinh d\u01B0\u1EE1ng c\u1EE7a c\xE1c th\xE0nh vi\xEAn.",
    cong_viec: "Th\xEDch h\u1EE3p cho c\xE1c ng\xE0nh ngh\u1EC1 kinh doanh \u1EA9m th\u1EF1c, th\u1EF1c ph\u1EA9m, y t\u1EBF, gi\xE1o d\u1EE5c ho\u1EB7c b\u1EA3o hi\u1EC3m. C\u1EA7n th\u1EADn tr\u1ECDng trong l\u1EDDi n\xF3i khi giao d\u1ECBch. T\xE0i l\u1ED9c \u1ED5n \u0111\u1ECBnh.",
    suc_khoe: "Ch\xFA \xFD gi\u1EEF g\xECn r\u0103ng mi\u1EC7ng, d\u1EA1 d\xE0y. Ph\xF2ng tr\xE1nh ng\u1ED9 \u0111\u1ED9c th\u1EF1c ph\u1EA9m ho\u1EB7c b\u1EC7nh v\u1EC1 \u0111\u01B0\u1EDDng ti\xEAu h\xF3a."
  },
  "7-5": {
    id: 18,
    name: "S\u01A1n Phong C\u1ED5",
    tong_quat: 'Hung (C\u1EA7n ch\u1EA5n ch\u1EC9nh). \xDD ngh\u0129a l\xE0 "M\u1EE5c n\xE1t, \u0111\u1ED5 v\u1EE1, nhi\u1EC1u s\xE2u b\u1ECD t\xEDch t\u1EE5". Qu\u1EBB b\xE1o hi\u1EC7u m\u1ECDi vi\u1EC7c \u0111\xE3 \u0111\u1EC3 tr\xEC tr\u1EC7 qu\xE1 l\xE2u d\u1EABn \u0111\u1EBFn h\u01B0 h\u1ECFng b\xEAn trong. B\u1EAFt bu\u1ED9c ph\u1EA3i ti\u1EBFn h\xE0nh c\u1EA3i t\u1ED5, s\u1EEDa ch\u1EEFa t\u1EADn g\u1ED1c c\xE1c sai l\u1EA7m c\u0169 th\xEC m\u1EDBi tho\xE1t kh\u1ECFi nguy hi\u1EC3m.',
    tinh_cam: "C\xF3 nh\u1EEFng r\u1EA1n n\u1EE9t ho\u1EB7c r\u1EAFc r\u1ED1i t\xEDch t\u1EE5 l\xE2u ng\xE0y kh\xF4ng ch\u1ECBu gi\u1EA3i quy\u1EBFt, nay c\xF3 nguy c\u01A1 \u0111\u1ED5 v\u1EE1. C\u1EA7n th\u1EB3ng th\u1EAFn \u0111\u1ED1i di\u1EC7n \u0111\u1EC3 s\u1EEDa \u0111\u1ED5i.",
    gia_dao: "Gia \u0111\u1EA1o b\u1EA5t an, n\u1EC1 n\u1EBFp b\u1ECB bu\xF4ng l\u1ECFng, c\xF3 nh\u1EEFng b\xED m\u1EADt ho\u1EB7c hi\u1EC3u l\u1EA7m ng\u1EA7m gi\u1EEFa c\xE1c th\xE0nh vi\xEAn ch\u01B0a \u0111\u01B0\u1EE3c l\xE0m r\xF5.",
    cong_viec: "B\u1ED9 m\xE1y l\xE0m vi\u1EC7c tr\xEC tr\u1EC7, n\u1EE3 x\u1EA5u t\xEDch t\u1EE5, d\u1EF1 \xE1n b\u1ED9c l\u1ED9 nhi\u1EC1u sai s\xF3t l\u1EDBn. B\u1EAFt bu\u1ED9c ph\u1EA3i t\xE1i c\u1EA5u tr\xFAc, s\u1EEDa \u0111\u1ED5i quy tr\xECnh. T\xE0i l\u1ED9c hao h\u1EE5t.",
    suc_khoe: "\u0110\u1EC1 ph\xF2ng c\xE1c b\u1EC7nh m\xE3n t\xEDnh \u1EE7 s\xE2u trong c\u01A1 th\u1EC3 b\u1ED9c ph\xE1t, \u0111\u1EB7c bi\u1EC7t l\xE0 h\u1EC7 ti\xEAu h\xF3a, \u0111\u01B0\u1EDDng ru\u1ED9t."
  },
  "7-6": {
    id: 4,
    name: "S\u01A1n Th\u1EE7y M\xF4ng",
    tong_quat: 'B\xECnh h\xF2a (Giai \u0111o\u1EA1n non n\u1EDBt). \xDD ngh\u0129a l\xE0 "M\u01A1 h\u1ED3, non n\u1EDBt, ch\u01B0a khai th\xF4ng" (Su\u1ED1i n\u01B0\u1EDBc ch\u1EA3y ra d\u01B0\u1EDBi ch\xE2n n\xFAi m\xF9 s\u01B0\u01A1ng). M\u1ECDi vi\u1EC7c c\xF2n r\u1EA5t m\u1EDBi m\u1EBB, b\u1EA3n th\xE2n ch\u01B0a \u0111\u1EE7 tri th\u1EE9c, kinh nghi\u1EC7m n\xEAn d\u1EC5 \u0111i sai h\u01B0\u1EDBng. C\u1EA7n t\xECm th\u1EA7y h\u1ECDc \u0111\u1EA1o, l\u1EAFng nghe l\u1EDDi khuy\xEAn.',
    tinh_cam: "T\xECnh c\u1EA3m \u1EDF thu\u1EDF ban \u0111\u1EA7u, c\xF2n nhi\u1EC1u ng\xE2y ng\xF4, m\u01A1 h\u1ED3 ho\u1EB7c hi\u1EC3u l\u1EA7m nh\u1ECF do ch\u01B0a hi\u1EC3u r\xF5 v\u1EC1 nhau. C\u1EA7n th\u1EDDi gian t\xECm hi\u1EC3u ch\xE2n th\xE0nh.",
    gia_dao: "C\u1EA7n ch\xFA \xFD gi\xE1o d\u1EE5c con c\xE1i tu\u1ED5i m\u1EDBi l\u1EDBn. Ng\u01B0\u1EDDi l\u1EDBn trong nh\xE0 c\u1EA7n nh\u1EABn n\u1EA1i h\u01B0\u1EDBng d\u1EABn th\u1EBF h\u1EC7 tr\u1EBB.",
    cong_viec: "Kh\xF4ng n\xEAn v\u1ED9i v\xE3 \u0111\u1EA7u t\u01B0 l\u1EDBn hay kh\u1EDFi nghi\u1EC7p khi ch\u01B0a n\u1EAFm r\xF5 th\u1ECB tr\u01B0\u1EDDng. H\xE3y t\u1EADp trung h\u1ECDc h\u1ECFi, l\xE0m thu\xEA t\xEDch l\u0169y kinh nghi\u1EC7m. T\xE0i l\u1ED9c \u1EDF m\u1EE9c trung b\xECnh.",
    suc_khoe: "Ch\xFA \xFD gi\u1EEF g\xECn h\u1EC7 ti\xEAu h\xF3a. Ng\u01B0\u1EDDi gi\xE0 \u0111\u1EC1 ph\xF2ng ch\u1EE9ng l\xFA l\u1EABn, tr\u1EBB em d\u1EC5 m\u1EAFc c\xE1c b\u1EC7nh v\u1EB7t."
  },
  "7-7": {
    id: 52,
    name: "Thu\u1EA7n C\u1EA5n",
    tong_quat: "B\xECnh h\xF2a (Bi\u1EBFt d\u1EEBng l\u1EA1i). Bi\u1EC3u t\u01B0\u1EE3ng c\u1EE7a N\xFAi v\xE0 S\u1EF1 d\u1EEBng l\u1EA1i. Qu\u1EBB nh\u1EAFc nh\u1EDF h\xE0nh s\u1EF1 ph\u1EA3i bi\u1EBFt d\u1EEBng \u0111\xFAng l\xFAc, \u0111\xFAng ch\u1ED7. Khi g\u1EB7p ch\u01B0\u1EDBng ng\u1EA1i v\u1EADt th\xEC \u0111\u1EE9ng y\xEAn b\u1EA5t \u0111\u1ED9ng \u0111\u1EC3 b\u1EA3o to\xE0n l\u1EF1c l\u01B0\u1EE3ng, c\u1ED1 ti\u1EBFn l\xEAn ch\u1EC9 chu\u1ED1c l\u1EA5y tai h\u1ECDa.",
    tinh_cam: "Tr\u1EA1ng th\xE1i d\u1EADm ch\xE2n t\u1EA1i ch\u1ED7 ho\u1EB7c chi\u1EBFn tranh l\u1EA1nh. \u0110\xF4i b\xEAn thi\u1EBFu s\u1EF1 t\u01B0\u01A1ng t\xE1c, giao ti\u1EBFp b\u1ECB \u0111\xECnh tr\u1EC7. C\u1EA7n s\u1EF1 t\u0129nh l\u1EB7ng \u0111\u1EC3 suy ng\u1EABm ch\u1EE9 kh\xF4ng n\xEAn \xE9p bu\u1ED9c.",
    gia_dao: "Gia \u0111\xECnh c\xF3 ph\u1EA7n nghi\xEAm ngh\u1ECB, thi\u1EBFu \u0111i s\u1EF1 s\xF4i n\u1ED5i, \u1EA5m \xE1p. C\xE1c th\xE0nh vi\xEAn c\xF3 c\xE1i t\xF4i c\u1EE9ng nh\u1EAFc, \xEDt chia s\u1EBB t\xE2m t\u01B0.",
    cong_viec: "Kh\xF4ng n\xEAn chuy\u1EC3n vi\u1EC7c, \u0111\u1EA7u t\u01B0 hay m\u1EDF r\u1ED9ng quy m\xF4 kinh doanh v\xE0o l\xFAc n\xE0y. H\xE3y b\u1EA3o to\xE0n ngu\u1ED3n v\u1ED1n, gi\u1EEF nguy\xEAn tr\u1EA1ng. T\xE0i l\u1ED9c c\u1ED1 \u0111\u1ECBnh, kh\xF4ng t\u0103ng.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 x\u01B0\u01A1ng kh\u1EDBp, \u0111au l\u01B0ng, c\u1ED9t s\u1ED1ng ho\u1EB7c ch\u1EE9ng t\xEA m\u1ECFi ch\xE2n tay."
  },
  "7-8": {
    id: 23,
    name: "S\u01A1n \u0110\u1ECBa B\xE1c",
    tong_quat: '\u0110\u1EA1i Hung. \xDD ngh\u0129a l\xE0 "B\xF3c l\u1ED9t, r\u01A1i r\u1EE5ng, s\u1EE5p \u0111\u1ED5" (N\xFAi cao b\u1ECB x\xF3i m\xF2n s\u1EA1t l\u1EDF xu\u1ED1ng \u0111\u1EA5t). Th\u1EDDi th\u1EBF v\xF4 c\xF9ng x\u1EA5u, ti\u1EC3u nh\xE2n c\u1EA5u k\u1EBFt \u0111\u1EA9y l\xF9i qu\xE2n t\u1EED, c\u1EE7a c\u1EA3i b\u1ECB b\xE0o m\xF2n. N\xEAn ng\u1ED3i y\xEAn th\u1EE7 th\u1EBF t\u1ED1i \u0111a, tr\xE1nh m\u1ECDi ho\u1EA1t \u0111\u1ED9ng l\u1EDBn.',
    tinh_cam: "R\u1EA1n n\u1EE9t nghi\xEAm tr\u1ECDng, nguy c\u01A1 \u0111\u1ED5 v\u1EE1 t\u1ED9t c\xF9ng do t\xE1c \u0111\u1ED9ng ti\xEAu c\u1EF1c b\xEAn ngo\xE0i ho\u1EB7c s\u1EF1 xu\u1EA5t hi\u1EC7n c\u1EE7a ng\u01B0\u1EDDi th\u1EE9 ba h\xE3m h\u1EA1i.",
    gia_dao: "Gia \u0111\u1EA1o x\xE1o tr\u1ED9n, xui x\u1EBBo b\u1EE7a v\xE2y, \u0111\u1EC1 ph\xF2ng tr\u1ED9m c\u1EAFp, m\u1EA5t m\xE1t c\u1EE7a c\u1EA3i ho\u1EB7c tai ti\u1EBFng th\u1ECB phi \u1EA3nh h\u01B0\u1EDFng l\u1EDBn \u0111\u1EBFn gia t\u1ED9c.",
    cong_viec: "Kinh doanh thua l\u1ED7 n\u1EB7ng, d\u1EF1 \xE1n \u0111\u1ED5 v\u1EE1, \u0111\u1ED1i t\xE1c quay l\u01B0ng l\u1EEBa g\u1EA1t t\xE0i s\u1EA3n. Tuy\u1EC7t \u0111\u1ED1i kh\xF4ng \u0111\u1EA7u t\u01B0 hay cho vay m\u01B0\u1EE3n ti\u1EC1n b\u1EA1c l\xFAc n\xE0y. T\xE0i l\u1ED9c c\u1EA1n ki\u1EC7t.",
    suc_khoe: "C\u01A1 th\u1EC3 suy nh\u01B0\u1EE3c n\u1EB7ng, d\u1EC5 m\u1EAFc b\u1EC7nh n\u1EB7ng ph\u1EA3i n\u1EB1m vi\u1EC7n \u0111i\u1EC1u tr\u1ECB d\xE0i ng\xE0y. C\u1EA7n c\u1EA9n tr\u1ECDng khi \u0111i l\u1EA1i."
  },
  // ─── Thượng Khôn (8) ────────────────────────────────────────────────────────
  "8-1": {
    id: 11,
    name: "\u0110\u1ECBa Thi\xEAn Th\xE1i",
    tong_quat: '\u0110\u1EA1i C\xE1t. \xDD ngh\u0129a l\xE0 "Th\xF4ng thu\u1EADn, th\xE1i b\xECnh, th\u1ECBnh v\u01B0\u1EE3ng" (Tr\u1EDDi \u1EDF d\u01B0\u1EDBi b\u1ED1c l\xEAn, \u0110\u1EA5t \u1EDF tr\xEAn th\u1EA5m xu\u1ED1ng -> \xE2m d\u01B0\u01A1ng giao h\xF2a). Th\u1EDDi c\u01A1 t\u1ED1t \u0111\u1EB9p nh\u1EA5t, m\u1ECDi vi\u1EC7c \u0111\u1EC1u hanh th\xF4ng, m\u01B0u s\u1EF1 t\u1EA5t th\xE0nh, c\xF3 qu\xFD nh\xE2n ph\xF2 tr\u1EE3.',
    tinh_cam: "Tuy\u1EC7t v\u1EDDi. T\xECnh c\u1EA3m th\u1EA5u hi\u1EC3u, \u0111\u1ED3ng \u0111i\u1EC7u s\xE2u s\u1EAFc. R\u1EA5t thu\u1EADn l\u1EE3i \u0111\u1EC3 t\u1ECF t\xECnh, b\xE0n t\xEDnh chuy\u1EC7n h\xF4n nh\xE2n, tr\u0103m n\u0103m vi\xEAn m\u1EF9 h\u1EA1nh ph\xFAc.",
    gia_dao: "Gia \u0111\xECnh \u1EA5m \xEAm, h\u1EA1nh ph\xFAc tr\xE0n ng\u1EADp, c\xE1c th\u1EBF h\u1EC7 h\xF2a thu\u1EADn, \u0111\xF3n nh\u1EADn nhi\u1EC1u tin vui l\u1EDBn v\u1EC1 c\xF4ng danh, t\xE0i l\u1ED9c.",
    cong_viec: "S\u1EF1 nghi\u1EC7p th\u0103ng ti\u1EBFn nh\u01B0 di\u1EC1u g\u1EB7p gi\xF3, \u0111\u1EA7u t\u01B0 sinh l\u1EDDi v\u01B0\u1EE3t b\u1EADc, kinh doanh hanh th\xF4ng g\u1EB7t h\xE1i l\u1ED9c l\u1EDBn. T\xE0i l\u1ED9c d\u1ED3i d\xE0o.",
    suc_khoe: "S\u1EE9c kh\u1ECFe d\u1EBBo dai, tinh th\u1EA7n s\u1EA3ng kho\xE1i v\xE0 tr\xE0n \u0111\u1EA7y n\u0103ng l\u01B0\u1EE3ng t\xEDch c\u1EF1c."
  },
  "8-2": {
    id: 19,
    name: "\u0110\u1ECBa Tr\u1EA1ch L\xE2m",
    tong_quat: 'C\xE1t (Th\u1EDDi c\u01A1 \u0111ang \u0111\u1EBFn). \xDD ngh\u0129a l\xE0 "\u0110\u1EBFn g\u1EA7n, gi\xE1m s\xE1t, thanh th\u1EBF l\u1EDBn" (\u0110\u1EA5t cao nh\xECn xu\u1ED1ng \u0111\u1EA7m n\u01B0\u1EDBc r\u1ED9ng). V\u1EADn th\u1EBF \u0111ang \u0111i l\xEAn m\u1EA1nh m\u1EBD, c\xF3 c\u01A1 h\u1ED9i l\u1EDBn xu\u1EA5t hi\u1EC7n tr\u01B0\u1EDBc m\u1EAFt. Tuy nhi\xEAn c\u1EA7n tranh th\u1EE7 h\xE0nh s\u1EF1 nhanh, \u0111\u1EC1 ph\xF2ng \u0111\u1EBFn th\xE1ng 8 qu\xE1i kh\xED suy s\u1EBD c\xF3 tr\u1EE5c tr\u1EB7c.',
    tinh_cam: "Ti\u1EBFn tri\u1EC3n r\u1EA5t thu\u1EADn l\u1EE3i. \u0110\xF4i b\xEAn c\xF3 s\u1EF1 quan t\xE2m chu \u0111\xE1o, g\u1EAFn k\u1EBFt ch\u1EB7t ch\u1EBD. Ng\u01B0\u1EDDi \u0111\u1ED9c th\xE2n d\u1EC5 g\u1EB7p \u0111\u01B0\u1EE3c \u0111\u1ED1i t\u01B0\u1EE3ng \u01B0ng \xFD.",
    gia_dao: "Gia \u0111\xECnh \xEAm \u1EA5m, c\xF3 s\u1EF1 ch\u0103m s\xF3c, b\u1EA3o ban n\u1EC1 n\u1EBFp t\u1ED1t gi\u1EEFa c\xE1c th\u1EBF h\u1EC7. \u0110\xF3n nh\u1EADn tin vui nh\u1ECF.",
    cong_viec: "C\xF3 c\u01A1 h\u1ED9i \u0111\u01B0\u1EE3c giao tr\u1ECDng tr\xE1ch l\u1EDBn, l\xE0m c\u1EA5p tr\xEAn qu\u1EA3n l\xFD ho\u1EB7c m\u1EDF r\u1ED9ng quy m\xF4 d\u1EF1 \xE1n. Kinh doanh \u0111\u1EAFt h\xE0ng. T\xE0i l\u1ED9c v\u01B0\u1EE3ng.",
    suc_khoe: "S\u1EE9c kh\u1ECFe t\u1ED1t. Ng\u01B0\u1EDDi \u0111ang \u1ED1m \u0111au s\u1EBD g\u1EB7p th\u1EA7y g\u1EB7p thu\u1ED1c ph\xF2 tr\u1EE3 mau kh\u1ECFi b\u1EC7nh."
  },
  "8-3": {
    id: 36,
    name: "\u0110\u1ECBa H\u1ECFa Minh Di",
    tong_quat: '\u0110\u1EA1i Hung. H\xECnh t\u01B0\u1EE3ng "\xC1nh s\xE1ng m\u1EB7t tr\u1EDDi l\u1EB7n s\xE2u v\xE0o l\xF2ng \u0111\u1EA5t", ch\u1EE7 v\u1EC1 s\u1EF1 t\u1ED1i t\u0103m, t\u1ED5n th\u01B0\u01A1ng, ho\u1EA1n n\u1EA1n. Th\u1EDDi th\u1EBF b\u1EA5t l\u1EE3i s\xE2u s\u1EAFc, ti\u1EC3u nh\xE2n l\u1EA5n \xE1t, qu\xE2n t\u1EED ph\u1EA3i bi\u1EBFt gi\u1EA5u \u0111i s\u1EF1 th\xF4ng minh, \u1EA9n m\xECnh ch\u1ECBu nh\u1EE5c \u0111\u1EC3 b\u1EA3o to\xE0n th\xE2n m\u1EA1ng.',
    tinh_cam: "\u0110au l\xF2ng, t\u1ED5n th\u01B0\u01A1ng. D\u1EC5 b\u1ECB l\u1EEBa d\u1ED1i, b\u1ED9i b\u1EA1c ho\u1EB7c g\u1EB7p s\u1EF1 ng\u0103n c\u1EA5m gay g\u1EAFt, kh\u1EAFc nghi\u1EC7t t\u1EEB ho\xE0n c\u1EA3nh b\xEAn ngo\xE0i. N\xEAn gi\u1EEF kho\u1EA3ng c\xE1ch.",
    gia_dao: "Gia \u0111\xECnh u \xE1m, c\xF3 chuy\u1EC7n bu\u1ED3n phi\u1EC1n ho\u1EB7c ho\u1EA1n n\u1EA1n x\u1EA3y \u0111\u1EBFn v\u1EDBi th\xE0nh vi\xEAn trong nh\xE0. Tr\xE1nh c\xE3i v\xE3 l\u1EDBn.",
    cong_viec: "B\u1ECB c\u1EA5p tr\xEAn ch\xE8n \xE9p, \u0111\u1ED3ng nghi\u1EC7p h\xE3m h\u1EA1i, \u0111\u1EA7u t\u01B0 thua l\u1ED7 n\u1EB7ng n\u1EC1, nguy c\u01A1 m\u1EA5t vi\u1EC7c cao. Tuy\u1EC7t \u0111\u1ED1i kh\xF4ng ph\u1EA3n kh\xE1ng l\xFAc n\xE0y, h\xE3y nh\u1EABn nh\u1ECBn \u1EA9n m\xECnh. T\xE0i l\u1ED9c c\u1EA1n.",
    suc_khoe: "Ch\xFA \xFD ph\xF2ng tr\xE1nh ch\u1EA5n th\u01B0\u01A1ng, tai n\u1EA1n g\xE2y ch\u1EA3y m\xE1u ho\u1EB7c c\xE1c b\u1EC7nh v\u1EC1 tim m\u1EA1ch, th\u1EA7n kinh suy s\u1EE5p."
  },
  "8-4": {
    id: 24,
    name: "\u0110\u1ECBa L\xF4i Ph\u1EE5c",
    tong_quat: 'C\xE1t (S\u1EF1 ph\u1EE5c h\u1ED3i). H\xECnh t\u01B0\u1EE3ng "M\u1ED9t tia d\u01B0\u01A1ng kh\xED quay tr\u1EDF l\u1EA1i sau m\xF9a \u0111\xF4ng l\u1EA1nh gi\xE1". Th\u1EDDi k\u1EF3 b\u1EBF t\u1EAFc \u0111\xE3 qua, c\u01A1 h\u1ED9i v\xE0 v\u1EADn may \u0111ang d\u1EA7n d\u1EA7n quay tr\u1EDF l\u1EA1i. M\u1ECDi vi\u1EC7c c\u1EA7n ti\u1EBFn h\xE0nh t\u1EEB t\u1EEB, ph\u1EE5c h\u1ED3i t\u1EEBng b\u01B0\u1EDBc ch\u1EE9 ch\u01B0a n\xEAn v\u1ED9i v\xE3 b\xF9ng n\u1ED5.',
    tinh_cam: "C\xF3 d\u1EA5u hi\u1EC7u g\u01B0\u01A1ng v\u1EE1 l\u1EA1i l\xE0nh. Ng\u01B0\u1EDDi y\xEAu c\u0169 c\xF3 th\u1EC3 quay l\u1EA1i ho\u1EB7c nh\u1EEFng m\xE2u thu\u1EABn c\u0169 \u0111\u01B0\u1EE3c h\xF3a gi\u1EA3i, \u0111\xF4i b\xEAn t\xECm l\u1EA1i c\u1EA3m x\xFAc ban \u0111\u1EA7u.",
    gia_dao: "H\xF2a kh\xED gia \u0111\xECnh d\u1EA7n \u0111\u01B0\u1EE3c kh\xF4i ph\u1EE5c, cu\u1ED9c s\u1ED1ng \u0111i v\xE0o \u1ED5n \u0111\u1ECBnh, n\u1EC1 n\u1EBFp sau m\u1ED9t giai \u0111o\u1EA1n x\xE1o tr\u1ED9n.",
    cong_viec: "C\xF4ng vi\u1EC7c b\u1EAFt \u0111\u1EA7u kh\u1EDFi s\u1EAFc tr\u1EDF l\u1EA1i, t\xECm \u0111\u01B0\u1EE3c h\u01B0\u1EDBng \u0111i m\u1EDBi ho\u1EB7c gi\u1EA3i quy\u1EBFt \u0111\u01B0\u1EE3c n\u1EE3 \u0111\u1ECDng c\u0169. T\xE0i l\u1ED9c c\xF3 d\u1EA5u hi\u1EC7u t\u0103ng tr\u01B0\u1EDFng ch\u1EADm nh\u01B0ng ch\u1EAFc.",
    suc_khoe: "Ng\u01B0\u1EDDi b\u1EC7nh l\xE2u ng\xE0y b\u1EAFt \u0111\u1EA7u c\xF3 d\u1EA5u hi\u1EC7u h\u1ED3i ph\u1EE5c th\u1EC3 tr\u1EA1ng t\u1ED1t. N\xEAn ch\xFA \xFD b\u1ED3i b\u1ED5 \u0111i\u1EC1u \u0111\u1ED9."
  },
  "8-5": {
    id: 46,
    name: "\u0110\u1ECBa Phong Th\u0103ng",
    tong_quat: '\u0110\u1EA1i C\xE1t. \xDD ngh\u0129a l\xE0 "Th\u0103ng ti\u1EBFn v\u01B0\u01A1n l\xEAn \u0111\u1EC1u \u0111\u1EB7n" (C\xE2y non m\u1ECDc l\xEAn t\u1EEB l\xF2ng \u0111\u1EA5t m\xE1t). V\u1EADn th\u1EBF c\u1EF1c t\u1ED1t, s\u1EF1 nghi\u1EC7p v\xE0 t\xE0i l\u1ED9c th\u0103ng ti\u1EBFn v\u1EEFng ch\u1EAFc, c\xF3 qu\xFD nh\xE2n ph\xF2 tr\u1EE3 n\xE2ng \u0111\u1EE1 l\xEAn v\u1ECB tr\xED cao h\u01A1n.',
    tinh_cam: "R\u1EA5t t\u1ED1t \u0111\u1EB9p. T\xECnh c\u1EA3m ph\xE1t tri\u1EC3n ch\xEDn mu\u1ED3i theo th\u1EDDi gian, \u0111\xF4i b\xEAn c\xF9ng h\u01B0\u1EDBng t\u1EDBi m\u1ED9t t\u01B0\u01A1ng lai g\u1EAFn k\u1EBFt b\u1EC1n l\xE2u v\xE0 h\u1EA1nh ph\xFAc.",
    gia_dao: "Gia \u0111\u1EA1o y\xEAn vui, h\u01B0ng v\u01B0\u1EE3ng, con c\xE1i ti\u1EBFn b\u1ED9 r\xF5 r\u1EC7t trong h\u1ECDc h\xE0nh, \u0111\u1ED7 \u0111\u1EA1t l\xE0m r\u1EA1ng danh gia \u0111\xECnh.",
    cong_viec: "C\u01A1 h\u1ED9i th\u0103ng ch\u1EE9c l\u1EDBn, t\u0103ng l\u01B0\u01A1ng ho\u1EB7c m\u1EDF r\u1ED9ng \u0111\u1EA7u t\u01B0 kinh doanh thu v\u1EC1 l\u1EE3i nhu\u1EADn cao. \u0110\u01B0\u1EE3c c\u1EA5p tr\xEAn tin t\u01B0\u1EDFng giao tr\u1ECDng tr\xE1ch. T\xE0i l\u1ED9c hanh th\xF4ng.",
    suc_khoe: "S\u1EE9c kh\u1ECFe d\u1EBBo dai, tinh th\u1EA7n tho\u1EA3i m\xE1i. Ch\xFA \xFD c\xE1c b\u1EC7nh nh\u1EB9 v\u1EC1 gan ho\u1EB7c g\xE2n c\u1ED1t do v\u1EADn \u0111\u1ED9ng."
  },
  "8-6": {
    id: 7,
    name: "\u0110\u1ECBa Th\u1EE7y S\u01B0",
    tong_quat: "B\xECnh h\xF2a (C\u1EA7n k\u1EF7 lu\u1EADt l\u1EDBn). Bi\u1EC3u t\u01B0\u1EE3ng c\u1EE7a Qu\xE2n \u0111\u1ED9i v\xE0 Tranh ch\u1EA5p. H\xE0nh s\u1EF1 giai \u0111o\u1EA1n n\xE0y s\u1EBD g\u1EB7p nhi\u1EC1u th\u1EED th\xE1ch l\u1EDBn, \u0111\xF2i h\u1ECFi ph\u1EA3i c\xF3 s\u1EF1 ch\xEDnh tr\u1EF1c, k\u1EF7 lu\u1EADt nghi\xEAm minh v\xE0 ng\u01B0\u1EDDi l\xE3nh \u0111\u1EA1o t\xE0i ba th\xEC m\u1EDBi c\xF3 th\u1EC3 d\u1EB9p lo\u1EA1n ch\u1EC9 huy \u0111\u1EA1i cu\u1ED9c.",
    tinh_cam: "M\u1ED1i quan h\u1EC7 g\u1EB7p ch\xFAt c\u0103ng th\u1EB3ng do \u0111\xF4i b\xEAn qu\xE1 c\u1EE9ng nh\u1EAFc ho\u1EB7c c\xF3 s\u1EF1 tranh ch\u1EA5p, qu\u1EA3n l\xFD l\u1EABn nhau. C\u1EA7n m\u1EC1m m\u1ECFng, l\u1EAFng nghe.",
    gia_dao: "Trong nh\xE0 c\u1EA7n gi\u1EEF v\u1EEFng t\xF4n ty tr\u1EADt t\u1EF1, cha m\u1EB9 ph\u1EA3i nghi\xEAm t\xFAc b\u1EA3o ban con c\xE1i, tr\xE1nh bu\xF4ng l\u1ECFng n\u1EC1 n\u1EBFp gia phong.",
    cong_viec: "\u0110\u1ED1i m\u1EB7t v\u1EDBi s\u1EF1 c\u1EA1nh tranh kh\u1ED1c li\u1EC7t t\u1EEB \u0111\u1ED1i th\u1EE7 th\u1ECB tr\u01B0\u1EDDng ho\u1EB7c n\u1ED9i b\u1ED9 c\xF4ng ty x\xE1o tr\u1ED9n. C\u1EA7n th\u1EC3 hi\u1EC7n n\u0103ng l\u1EF1c l\xE3nh \u0111\u1EA1o, t\u1ED5 ch\u1EE9c \u0111\u1ED9i nh\xF3m ch\u1EB7t ch\u1EBD. T\xE0i l\u1ED9c \u1EDF m\u1EE9c v\u1EEBa ph\u1EA3i.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh v\u1EC1 t\u1EF3 v\u1ECB, ti\xEAu h\xF3a ho\u1EB7c ch\u1EE9ng suy nh\u01B0\u1EE3c c\u01A1 th\u1EC3 do lo ngh\u0129, \xE1p l\u1EF1c c\xF4ng vi\u1EC7c qu\xE1 t\u1EA3i."
  },
  "8-7": {
    id: 15,
    name: "\u0110\u1ECBa S\u01A1n Khi\xEAm",
    tong_quat: '\u0110\u1EA1i C\xE1t (\u0110\u1EE9c khi\xEAm nh\u01B0\u1EDDng). H\xECnh t\u01B0\u1EE3ng "N\xFAi cao t\u1EF1 nguy\u1EC7n \u1EA9n m\xECnh d\u01B0\u1EDBi l\xF2ng \u0111\u1EA5t b\u1EB1ng ph\u1EB3ng". Qu\u1EBB mang \u0111i\u1EC1m l\xE0nh l\u1EDBn nh\u1EA5t v\u1EC1 nh\xE2n c\xE1ch. Ng\u01B0\u1EDDi gi\u1EEF \u0111\u01B0\u1EE3c s\u1EF1 khi\xEAm t\u1ED1n, bi\u1EBFt nh\u01B0\u1EDDng nh\u1ECBn th\xEC l\xE0m vi\u1EC7c g\xEC c\u0169ng \u0111\u01B0\u1EE3c ng\u01B0\u1EDDi \u0111\u1EDDi gi\xFAp \u0111\u1EE1, d\u1EEF h\xF3a l\xE0nh, h\u1EADu v\u1EADn v\xF4 c\xF9ng c\xE1t t\u01B0\u1EDDng.',
    tinh_cam: "H\xE0i h\xF2a, \xEAm \u0111\u1EC1m. \u0110\xF4i b\xEAn bi\u1EBFt bao dung, nh\u01B0\u1EDDng nh\u1ECBn v\xE0 t\xF4n tr\u1ECDng \u0111\u1ED1i ph\u01B0\u01A1ng h\u1EBFt l\xF2ng, t\xECnh c\u1EA3m ch\xE2n th\xE0nh kh\xF4ng m\xE0u m\xE8 h\xECnh th\u1EE9c.",
    gia_dao: "Gia \u0111\xECnh y\xEAn \u1EA5m, v\u1EE3 ch\u1ED3ng h\xF2a h\u1EE3p, t\xF4n tr\u1ECDng nhau, con c\xE1i hi\u1EBFu th\u1EA3o, k\xEDnh tr\xEAn nh\u01B0\u1EDDng d\u01B0\u1EDBi.",
    cong_viec: "S\u1EF1 nghi\u1EC7p ph\xE1t tri\u1EC3n thu\u1EADn l\u1EE3i v\u1EEFng ch\u1EAFc nh\u1EDD \u0111\u01B0\u1EE3c l\xF2ng \u0111\u1ED3ng nghi\u1EC7p v\xE0 \u0111\u1ED1i t\xE1c. Tr\xE1nh khoe khoang t\xE0i s\u1EA3n t\xE0i n\u0103ng \u0111\u1EC3 ph\xF2ng ti\u1EC3u nh\xE2n ghen gh\xE9t. T\xE0i l\u1ED9c hanh th\xF4ng.",
    suc_khoe: "S\u1EE9c kh\u1ECFe t\u1ED1t, t\xE2m tr\xED an b\xECnh, \xEDt lo \xE2u phi\u1EC1n mu\u1ED9n."
  },
  "8-8": {
    id: 2,
    name: "Thu\u1EA7n Kh\xF4n",
    tong_quat: "C\xE1t (Nhu thu\u1EADn, bao dung). \u0110\u1EA1i bi\u1EC3u cho s\u1EE9c m\u1EA1nh c\u1EE7a \u0110\u1EA5t, s\u1EF1 bao dung, nhu thu\u1EADn v\xE0 ch\u1EDF che cho v\u1EA1n v\u1EADt. Th\u1EDDi th\u1EBF th\xEDch h\u1EE3p \u0111\u1EC3 l\xE0m h\u1EADu ph\u01B0\u01A1ng, \u0111i theo ng\u01B0\u1EDDi m\u1EA1nh h\u01A1n ch\u1EE9 ch\u01B0a n\xEAn \u0111\u1EE9ng \u0111\u1EA7u l\xE0m ch\u1EE7 l\xE3nh \u0111\u1EA1o l\xE0m li\u1EC1u. C\xE0ng bao dung c\xE0ng \u0111\u1EA1i c\xE1t.",
    tinh_cam: "\xCAm \u0111\u1EC1m, chung th\u1EE7y. N\u1EEF gi\u1EDBi kh\xE9o l\xE9o vun v\xE9n, nam gi\u1EDBi bi\u1EBFt nh\u01B0\u1EDDng nh\u1ECBn. T\xECnh c\u1EA3m ti\u1EBFn tri\u1EC3n ch\u1EADm r\xE3i nh\u01B0ng c\xF3 s\u1EF1 g\u1EAFn k\u1EBFt th\u1EA5u hi\u1EC3u s\xE2u s\u1EAFc.",
    gia_dao: "Gia \u0111\xECnh h\xF2a thu\u1EADn, \u1EA5m \xE1p nh\u1EDD b\xE0n tay ng\u01B0\u1EDDi ph\u1EE5 n\u1EEF/ng\u01B0\u1EDDi m\u1EB9 vun v\xE9n chu \u0111\xE1o n\u1EC1 n\u1EBFp n\u1EBFp s\u1ED1ng.",
    cong_viec: "Thu\u1EADn l\u1EE3i cho c\xE1c c\xF4ng vi\u1EC7c mang t\xEDnh ch\u1EA5t h\u1ED7 tr\u1EE3, h\u1EADu c\u1EA7n, k\u1EBF to\xE1n, n\xF4ng nghi\u1EC7p ho\u1EB7c b\u1EA5t \u0111\u1ED9ng s\u1EA3n \u0111\u1EA5t \u0111ai. T\xE0i l\u1ED9c \u1ED5n \u0111\u1ECBnh, t\xEDch l\u0169y t\u1ED1t.",
    suc_khoe: "Ch\xFA \xFD c\xE1c b\u1EC7nh li\xEAn quan \u0111\u1EBFn h\u1EC7 ti\xEAu h\xF3a, d\u1EA1 d\xE0y, t\u1EF3 v\u1ECB ho\u1EB7c ch\u1EE9ng \u0111au b\u1EE5ng do nhi\u1EC5m l\u1EA1nh."
  }
};
function getHexagramDescription(thuongId, haId) {
  if (!thuongId || !haId) return null;
  return HEXAGRAM_DESCRIPTIONS[`${thuongId}-${haId}`] || null;
}
var HEXAGRAM_DESCRIPTIONS_TOTAL = Object.keys(HEXAGRAM_DESCRIPTIONS).length;

// ../IChingNow/iching/src/logic/buildHexagram.js
var BINARY_TO_QUAI_NUMBER = {
  "111": 1,
  // Càn
  "110": 2,
  // Đoài
  "101": 3,
  // Ly
  "100": 4,
  // Chấn
  "011": 5,
  // Tốn
  "010": 6,
  // Khảm
  "001": 7,
  // Cấn
  "000": 8
  // Khôn
};
function getDescriptionForHex(hex) {
  if (!hex) return null;
  const upperId = BINARY_TO_QUAI_NUMBER[hex.upper];
  const lowerId = BINARY_TO_QUAI_NUMBER[hex.lower];
  return getHexagramDescription(upperId, lowerId);
}
function findPalaceInfo(lines) {
  if (!lines || lines.length < 6) return null;
  const sorted = [...lines].sort((a, b) => a.index - b.index);
  const binary = sorted.map((l) => l.yinYang === "yang" ? "1" : "0").join("");
  const info = DEFINITIVE_PALACE_TABLE[binary];
  if (!info) {
    const innerBits = binary.slice(0, 3);
    const triName = TRIGRAMS[innerBits]?.nameVi || "C\xE0n";
    return {
      palaceName: triName,
      palaceElement: PALACES[triName]?.element || "Kim",
      palaceBinary: PALACES[triName]?.binary || binary,
      queType: "unknown",
      theHao: 6,
      ungHao: 3
    };
  }
  const { palace, queType, theHao } = info;
  const palaceData = PALACES[palace] || {};
  return {
    palaceName: palace,
    palaceElement: palaceData.element || "?",
    palaceBinary: palaceData.binary || "",
    queType,
    theHao,
    ungHao: getUngHao(theHao)
  };
}
function linesToBinary(lines) {
  return [...lines].sort((a, b) => a.index - b.index).map((l) => l.yinYang === "yang" ? "1" : "0").join("");
}
function getChangedBinary(lines) {
  const changed = lines.map((l) => ({
    ...l,
    yinYang: l.moving ? l.yinYang === "yang" ? "yin" : "yang" : l.yinYang
  }));
  return linesToBinary(changed);
}
function buildQueHoFromLines(lines) {
  if (!lines || lines.length < 6) return null;
  const sorted = [...lines].sort((a, b) => a.index - b.index);
  const hoBits = [
    sorted[1].yinYang,
    sorted[2].yinYang,
    sorted[3].yinYang,
    sorted[2].yinYang,
    sorted[3].yinYang,
    sorted[4].yinYang
  ];
  const hoLines = hoBits.map((yinYang, i) => ({
    index: i + 1,
    yinYang,
    moving: false
  }));
  const hoBinary = linesToBinary(hoLines);
  const hoHexResult = findHexagram(hoLines);
  const hoHexagram = hoHexResult ? { ...hoHexResult, description: getDescriptionForHex(hoHexResult) } : null;
  const hoPalaceInfo = findPalaceInfo(hoLines);
  const hoNapGiap = computeNapGiap(hoBinary);
  const hoTrait = getHexagramTrait(
    hoNapGiap.map((l) => l.chi),
    hoPalaceInfo?.queType
  );
  return {
    binary: hoBinary,
    lines: hoLines,
    hexagram: hoHexagram,
    palaceName: hoPalaceInfo?.palaceName || "C\xE0n",
    palaceElement: hoPalaceInfo?.palaceElement || "Kim",
    queType: hoPalaceInfo?.queType || "unknown",
    theHao: hoPalaceInfo?.theHao || 6,
    ungHao: hoPalaceInfo?.ungHao || 3,
    trait: hoTrait
  };
}
function annotateLines({
  binary,
  palaceName: _palaceName,
  palaceElement,
  theHao,
  ungHao,
  ngayCan,
  ngayChi,
  thangChi,
  khongVong,
  locChi,
  maChi,
  daoHoaChi,
  originalLines
}) {
  const napGiapLines = computeNapGiap(binary);
  const withLucThan = computeLucThan(napGiapLines, palaceElement);
  const withLucThu = attachLucThu(withLucThan, ngayCan);
  const theOrigLine = originalLines?.find((l) => l.index === theHao);
  const theYinYang = theOrigLine ? theOrigLine.yinYang : binary[theHao - 1] === "1" ? "yang" : "yin";
  const quaiThanChi = getQuaiThanChi(theHao, theYinYang);
  return withLucThu.map((line) => {
    const isThe = line.index === theHao;
    const isUng = line.index === ungHao;
    const isKV = khongVong.includes(line.chi);
    const origLine = originalLines?.find((l) => l.index === line.index);
    const isQuaiThan = Boolean(quaiThanChi && line.chi === quaiThanChi);
    const tsNgayObj = ngayChi ? getTruongSinhStage(line.nguHanhHao, ngayChi) : null;
    const tsThangObj = thangChi ? getTruongSinhStage(line.nguHanhHao, thangChi) : null;
    const isLoc = Boolean(locChi && line.chi === locChi);
    const isMa = Boolean(maChi && line.chi === maChi);
    const isDaoHoa = Boolean(daoHoaChi && line.chi === daoHoaChi);
    return {
      ...line,
      isThe,
      isUng,
      theUng: isThe ? "Th\u1EBF" : isUng ? "\u1EE8ng" : "",
      isKhongVong: isKV,
      moving: origLine?.moving ?? false,
      yinYang: origLine ? origLine.yinYang : binary[line.index - 1] === "1" ? "yang" : "yin",
      coins: origLine?.coins,
      lineType: origLine?.type,
      // Bảng phụ (Quái Thân, Trường Sinh Ngày/Tháng, Lộc/Mã/Đào)
      quaiThanChi,
      isQuaiThan,
      quaiThanLabel: isQuaiThan ? "QT" : "-",
      tsNgay: tsNgayObj?.shortVi || "-",
      tsNgayEn: tsNgayObj?.shortEn || "-",
      tsNgayFull: tsNgayObj?.name || "-",
      tsThang: tsThangObj?.shortVi || "-",
      tsThangEn: tsThangObj?.shortEn || "-",
      tsThangFull: tsThangObj?.name || "-",
      isLoc,
      locLabel: isLoc ? "L" : "-",
      isMa,
      maLabel: isMa ? "M" : "-",
      isDaoHoa,
      daoHoaLabel: isDaoHoa ? "\u0110" : "-"
    };
  });
}
var lastCreatedAt = "";
var collisionSeq = 0;
function formatUniqueCreatedAt(castDate, castTime) {
  const now = /* @__PURE__ */ new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const dStr = castDate || `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const tStr = castTime || `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const parts = tStr.split(":");
  const hh = pad(parts[0] || "00");
  const mm = pad(parts[1] || "00");
  const ss = parts[2] ? pad(parts[2]) : pad(now.getSeconds());
  let candidate = `${dStr} ${hh}:${mm}:${ss}`;
  if (candidate === lastCreatedAt) {
    collisionSeq++;
    candidate = `${candidate}.${String(collisionSeq).padStart(3, "0")}`;
  } else {
    lastCreatedAt = candidate;
    collisionSeq = 0;
  }
  return candidate;
}
function buildLucHaoResult({ formData, lines, mode }) {
  if (!lines || lines.length < 6) return null;
  const canChi = getCanChiFromDate(formData.castDate, formData.castTime);
  const ngayCan = canChi?.ngayCan || "Gi\xE1p";
  const ngayChi = canChi?.ngayChi || "T\xFD";
  const thangChi = canChi?.thangChi || "";
  const khongVong = canChi?.khongVong || [];
  const shenSha = getDayShenSha(ngayCan, ngayChi);
  const locChi = canChi?.locChi || shenSha.locChi;
  const maChi = canChi?.maChi || shenSha.maChi;
  const daoHoaChi = canChi?.daoHoaChi || shenSha.daoHoaChi;
  const primaryBinary = linesToBinary(lines);
  const palaceInfo = findPalaceInfo(lines);
  const { palaceName, palaceElement, queType, theHao, ungHao } = palaceInfo || {
    palaceName: "C\xE0n",
    palaceElement: "Kim",
    queType: "unknown",
    theHao: 6,
    ungHao: 3
  };
  const movingLines = lines.filter((l) => l.moving).map((l) => l.index);
  const changedBinary = getChangedBinary(lines);
  const changedLines = lines.map((l) => ({
    ...l,
    yinYang: l.moving ? l.yinYang === "yang" ? "yin" : "yang" : l.yinYang
  }));
  const queHo = buildQueHoFromLines(lines);
  const changedPalaceInfo = findPalaceInfo(changedLines);
  const changedPalaceName = changedPalaceInfo?.palaceName || palaceName;
  const changedPalaceElement = changedPalaceInfo?.palaceElement || palaceElement;
  const changedQueType = changedPalaceInfo?.queType || "unknown";
  const changedTheHao = changedPalaceInfo?.theHao || 6;
  const changedUngHao = changedPalaceInfo?.ungHao || 3;
  const primaryAnnotated = annotateLines({
    binary: primaryBinary,
    palaceName,
    palaceElement,
    theHao,
    ungHao,
    ngayCan,
    ngayChi,
    thangChi,
    khongVong,
    locChi,
    maChi,
    daoHoaChi,
    originalLines: lines
  });
  const phucThanMap = computePhucThan(primaryAnnotated, palaceName, palaceElement);
  const primaryFinal = primaryAnnotated.map((line) => ({
    ...line,
    phucThan: phucThanMap[line.index] || null
  }));
  const primaryTrait = getHexagramTrait(
    primaryFinal.map((l) => l.chi),
    queType
  );
  const quaiThanChi = primaryFinal[0]?.quaiThanChi || null;
  let changedAnnotated = null;
  let changedTrait = null;
  let changedQuaiThanChi = null;
  if (movingLines.length > 0) {
    changedAnnotated = annotateLines({
      binary: changedBinary,
      palaceName: changedPalaceName,
      palaceElement,
      // Lục Thân quẻ biến bắt buộc tính theo Cung quẻ chủ
      theHao: changedTheHao,
      ungHao: changedUngHao,
      ngayCan,
      ngayChi,
      thangChi,
      khongVong,
      locChi,
      maChi,
      daoHoaChi,
      originalLines: changedLines
    });
    changedTrait = getHexagramTrait(
      changedAnnotated.map((l) => l.chi),
      changedQueType
    );
    changedQuaiThanChi = changedAnnotated[0]?.quaiThanChi || null;
  }
  const primaryHexResult = findHexagram(lines);
  const primaryHexagram = primaryHexResult ? { ...primaryHexResult, description: getDescriptionForHex(primaryHexResult) } : null;
  const changedHexResult = movingLines.length > 0 ? findChangedHexagram(lines) : null;
  const changedHexagram = changedHexResult ? { ...changedHexResult, description: getDescriptionForHex(changedHexResult) } : null;
  const createdAt = formData.createdAt || (formData.castDate && formData.castTime ? formatUniqueCreatedAt(formData.castDate, formData.castTime) : (/* @__PURE__ */ new Date()).toISOString());
  return {
    // Metadata
    question: formData.question || "",
    caster: formData.caster || "",
    castDate: formData.castDate || "",
    castTime: formData.castTime || "",
    createdAt,
    mode,
    useSolarTerm: formData.useSolarTerm || false,
    solarTerm: formData.solarTerm || canChi?.solarTermObj || null,
    movingMindDate: formData.movingMindDate || "",
    movingMindTime: formData.movingMindTime || { enabled: false, hourBranch: "" },
    // Can Chi & Thần Sát
    canChi,
    ngayCan,
    ngayChi,
    thangChi,
    khongVong,
    locChi,
    maChi,
    daoHoaChi,
    // Cung & Thế/Ứng (Quẻ Chủ)
    palaceName,
    palaceElement,
    queType,
    theHao,
    ungHao,
    primaryTrait,
    quaiThanChi,
    // Cung & Thế/Ứng (Quẻ Biến)
    changedPalaceName: movingLines.length > 0 ? changedPalaceName : null,
    changedPalaceElement: movingLines.length > 0 ? changedPalaceElement : null,
    changedQueType: movingLines.length > 0 ? changedQueType : null,
    changedTheHao: movingLines.length > 0 ? changedTheHao : null,
    changedUngHao: movingLines.length > 0 ? changedUngHao : null,
    changedTrait,
    changedQuaiThanChi,
    // Quẻ
    primaryBinary,
    changedBinary,
    movingLines,
    primaryHexagram,
    changedHexagram,
    queHo,
    // Annotated lines
    lines: primaryFinal,
    changedLines: changedAnnotated,
    // Phục Thần map
    phucThanMap,
    // Legacy compat
    primaryAnnotated: primaryFinal,
    changedAnnotated
  };
}
function buildResult({ formData, lines, mode }) {
  return buildLucHaoResult({ formData, lines, mode });
}
function lineValueToLine(val, index) {
  const num = Number(val);
  switch (num) {
    case 6:
      return {
        index,
        sum: 6,
        coins: [false, false, false],
        type: "old_yin",
        yinYang: "yin",
        moving: true,
        label: "L\xE3o \xC2m (\u2501 \u2501 \u2715)"
      };
    case 7:
      return {
        index,
        sum: 7,
        coins: [false, false, true],
        type: "young_yang",
        yinYang: "yang",
        moving: false,
        label: "Thi\u1EBFu D\u01B0\u01A1ng (\u2501\u2501\u2501)"
      };
    case 8:
      return {
        index,
        sum: 8,
        coins: [false, true, true],
        type: "young_yin",
        yinYang: "yin",
        moving: false,
        label: "Thi\u1EBFu \xC2m (\u2501 \u2501)"
      };
    case 9:
      return {
        index,
        sum: 9,
        coins: [true, true, true],
        type: "old_yang",
        yinYang: "yang",
        moving: true,
        label: "L\xE3o D\u01B0\u01A1ng (\u2501\u2501\u2501 \u25CB)"
      };
    default:
      throw new Error(`Invalid line value at index ${index}: expected 6, 7, 8, or 9, got ${val}`);
  }
}
function getDefaultVietnamDateTime() {
  const now = /* @__PURE__ */ new Date();
  const vnTime = new Date(now.getTime() + now.getTimezoneOffset() * 6e4 + 7 * 36e5);
  const y = vnTime.getFullYear();
  const m = String(vnTime.getMonth() + 1).padStart(2, "0");
  const d = String(vnTime.getDate()).padStart(2, "0");
  const hh = String(vnTime.getHours()).padStart(2, "0");
  const mm = String(vnTime.getMinutes()).padStart(2, "0");
  return { castDate: `${y}-${m}-${d}`, castTime: `${hh}:${mm}` };
}
function buildHexagram(lineValues, customDateOrFormData = {}, mode = "manual-input") {
  if (!Array.isArray(lineValues) || lineValues.length < 6) return null;
  const lines = lineValues.slice(0, 6).map((item, idx) => {
    if (typeof item === "number" || typeof item === "string") {
      return lineValueToLine(Number(item), idx + 1);
    }
    return {
      ...item,
      index: item.index || idx + 1,
      yinYang: item.yinYang === "yin" ? "yin" : "yang",
      moving: Boolean(item.moving)
    };
  });
  const defaults = getDefaultVietnamDateTime();
  let formData = { ...defaults, question: "", caster: "" };
  if (customDateOrFormData instanceof Date && !Number.isNaN(customDateOrFormData.getTime())) {
    const y = customDateOrFormData.getFullYear();
    const m = String(customDateOrFormData.getMonth() + 1).padStart(2, "0");
    const d = String(customDateOrFormData.getDate()).padStart(2, "0");
    const hh = String(customDateOrFormData.getHours()).padStart(2, "0");
    const mm = String(customDateOrFormData.getMinutes()).padStart(2, "0");
    formData = { ...formData, castDate: `${y}-${m}-${d}`, castTime: `${hh}:${mm}` };
  } else if (typeof customDateOrFormData === "string" && customDateOrFormData.trim()) {
    const str = customDateOrFormData.trim();
    const [datePart, timePart] = str.split(/[T\s]+/);
    formData = {
      ...formData,
      castDate: datePart || defaults.castDate,
      castTime: timePart ? timePart.slice(0, 5) : "12:00"
    };
  } else if (customDateOrFormData && typeof customDateOrFormData === "object") {
    formData = {
      ...formData,
      ...customDateOrFormData,
      castDate: customDateOrFormData.castDate || defaults.castDate,
      castTime: customDateOrFormData.castTime || defaults.castTime
    };
  }
  return buildLucHaoResult({ formData, lines, mode });
}

// ../IChingNow/iching/src/logic/maiHoa.js
var import_lunar_javascript3 = require("lunar-javascript");
var BAT_QUAI = {
  1: { nameVi: "C\xE0n", nameZh: "\u4E7E", symbol: "Thi\xEAn", element: "Kim", binary: [1, 1, 1] },
  2: { nameVi: "\u0110o\xE0i", nameZh: "\u514C", symbol: "Tr\u1EA1ch", element: "Kim", binary: [1, 1, 0] },
  3: { nameVi: "Ly", nameZh: "\u96E2", symbol: "H\u1ECFa", element: "H\u1ECFa", binary: [1, 0, 1] },
  4: { nameVi: "Ch\u1EA5n", nameZh: "\u9707", symbol: "L\xF4i", element: "M\u1ED9c", binary: [1, 0, 0] },
  5: { nameVi: "T\u1ED1n", nameZh: "\u5DFD", symbol: "Phong", element: "M\u1ED9c", binary: [0, 1, 1] },
  6: { nameVi: "Kh\u1EA3m", nameZh: "\u574E", symbol: "Th\u1EE7y", element: "Th\u1EE7y", binary: [0, 1, 0] },
  7: { nameVi: "C\u1EA5n", nameZh: "\u826E", symbol: "S\u01A1n", element: "Th\u1ED5", binary: [0, 0, 1] },
  8: { nameVi: "Kh\xF4n", nameZh: "\u5764", symbol: "\u0110\u1ECBa", element: "Th\u1ED5", binary: [0, 0, 0] }
};
var BINARY_TO_QUAI_NUMBER2 = Object.fromEntries(
  Object.entries(BAT_QUAI).map(([num, q]) => [q.binary.join(""), Number(num)])
);
var DICTIONARY_64_QUE = {
  // Thượng = Càn (1)
  "1-1": { id: 1, nameVi: "Thu\u1EA7n C\xE0n" },
  "1-2": { id: 10, nameVi: "Thi\xEAn Tr\u1EA1ch L\xFD" },
  "1-3": { id: 13, nameVi: "Thi\xEAn H\u1ECFa \u0110\u1ED3ng Nh\xE2n" },
  "1-4": { id: 25, nameVi: "Thi\xEAn L\xF4i V\xF4 V\u1ECDng" },
  "1-5": { id: 44, nameVi: "Thi\xEAn Phong C\u1EA5u" },
  "1-6": { id: 6, nameVi: "Thi\xEAn Th\u1EE7y T\u1EE5ng" },
  "1-7": { id: 33, nameVi: "Thi\xEAn S\u01A1n \u0110\u1ED9n" },
  "1-8": { id: 12, nameVi: "Thi\xEAn \u0110\u1ECBa B\u0129" },
  // Thượng = Đoài (2)
  "2-1": { id: 43, nameVi: "Tr\u1EA1ch Thi\xEAn Qu\u1EA3i" },
  "2-2": { id: 58, nameVi: "Thu\u1EA7n \u0110o\xE0i" },
  "2-3": { id: 49, nameVi: "Tr\u1EA1ch H\u1ECFa C\xE1ch" },
  "2-4": { id: 17, nameVi: "Tr\u1EA1ch L\xF4i T\xF9y" },
  "2-5": { id: 28, nameVi: "Tr\u1EA1ch Phong \u0110\u1EA1i Qu\xE1" },
  "2-6": { id: 47, nameVi: "Tr\u1EA1ch Th\u1EE7y Kh\u1ED1n" },
  "2-7": { id: 31, nameVi: "Tr\u1EA1ch S\u01A1n H\xE0m" },
  "2-8": { id: 45, nameVi: "Tr\u1EA1ch \u0110\u1ECBa T\u1EE5y" },
  // Thượng = Ly (3)
  "3-1": { id: 14, nameVi: "H\u1ECFa Thi\xEAn \u0110\u1EA1i H\u1EEFu" },
  "3-2": { id: 38, nameVi: "H\u1ECFa Tr\u1EA1ch Khu\xEA" },
  "3-3": { id: 30, nameVi: "Thu\u1EA7n Ly" },
  "3-4": { id: 21, nameVi: "H\u1ECFa L\xF4i Ph\u1EC7 H\u1EA1p" },
  "3-5": { id: 50, nameVi: "H\u1ECFa Phong \u0110\u1EC9nh" },
  "3-6": { id: 64, nameVi: "H\u1ECFa Th\u1EE7y V\u1ECB T\u1EBF" },
  "3-7": { id: 56, nameVi: "H\u1ECFa S\u01A1n L\u1EEF" },
  "3-8": { id: 35, nameVi: "H\u1ECFa \u0110\u1ECBa T\u1EA5n" },
  // Thượng = Chấn (4)
  "4-1": { id: 34, nameVi: "L\xF4i Thi\xEAn \u0110\u1EA1i Tr\xE1ng" },
  "4-2": { id: 54, nameVi: "L\xF4i Tr\u1EA1ch Quy Mu\u1ED9i" },
  "4-3": { id: 55, nameVi: "L\xF4i H\u1ECFa Phong" },
  "4-4": { id: 51, nameVi: "Thu\u1EA7n Ch\u1EA5n" },
  "4-5": { id: 32, nameVi: "L\xF4i Phong H\u1EB1ng" },
  "4-6": { id: 40, nameVi: "L\xF4i Th\u1EE7y Gi\u1EA3i" },
  "4-7": { id: 62, nameVi: "L\xF4i S\u01A1n Ti\u1EC3u Qu\xE1" },
  "4-8": { id: 16, nameVi: "L\xF4i \u0110\u1ECBa D\u1EF1" },
  // Thượng = Tốn (5)
  "5-1": { id: 9, nameVi: "Phong Thi\xEAn Ti\u1EC3u S\xFAc" },
  "5-2": { id: 61, nameVi: "Phong Tr\u1EA1ch Trung Phu" },
  "5-3": { id: 37, nameVi: "Phong H\u1ECFa Gia Nh\xE2n" },
  "5-4": { id: 42, nameVi: "Phong L\xF4i \xCDch" },
  "5-5": { id: 57, nameVi: "Thu\u1EA7n T\u1ED1n" },
  "5-6": { id: 59, nameVi: "Phong Th\u1EE7y Ho\xE1n" },
  "5-7": { id: 53, nameVi: "Phong S\u01A1n Ti\u1EC7m" },
  "5-8": { id: 20, nameVi: "Phong \u0110\u1ECBa Quan" },
  // Thượng = Khảm (6)
  "6-1": { id: 5, nameVi: "Th\u1EE7y Thi\xEAn Nhu" },
  "6-2": { id: 60, nameVi: "Th\u1EE7y Tr\u1EA1ch Ti\u1EBFt" },
  "6-3": { id: 63, nameVi: "Th\u1EE7y H\u1ECFa K\xFD T\u1EBF" },
  "6-4": { id: 3, nameVi: "Th\u1EE7y L\xF4i Tru\xE2n" },
  "6-5": { id: 48, nameVi: "Th\u1EE7y Phong T\u1EC9nh" },
  "6-6": { id: 29, nameVi: "Thu\u1EA7n Kh\u1EA3m" },
  "6-7": { id: 39, nameVi: "Th\u1EE7y S\u01A1n Ki\u1EC3n" },
  "6-8": { id: 8, nameVi: "Th\u1EE7y \u0110\u1ECBa T\u1EF7" },
  // Thượng = Cấn (7)
  "7-1": { id: 26, nameVi: "S\u01A1n Thi\xEAn \u0110\u1EA1i S\xFAc" },
  "7-2": { id: 41, nameVi: "S\u01A1n Tr\u1EA1ch T\u1ED5n" },
  "7-3": { id: 22, nameVi: "S\u01A1n H\u1ECFa B\xED" },
  "7-4": { id: 27, nameVi: "S\u01A1n L\xF4i Di" },
  "7-5": { id: 18, nameVi: "S\u01A1n Phong C\u1ED5" },
  "7-6": { id: 4, nameVi: "S\u01A1n Th\u1EE7y M\xF4ng" },
  "7-7": { id: 52, nameVi: "Thu\u1EA7n C\u1EA5n" },
  "7-8": { id: 23, nameVi: "S\u01A1n \u0110\u1ECBa B\xE1c" },
  // Thượng = Khôn (8)
  "8-1": { id: 11, nameVi: "\u0110\u1ECBa Thi\xEAn Th\xE1i" },
  "8-2": { id: 19, nameVi: "\u0110\u1ECBa Tr\u1EA1ch L\xE2m" },
  "8-3": { id: 36, nameVi: "\u0110\u1ECBa H\u1ECFa Minh Di" },
  "8-4": { id: 24, nameVi: "\u0110\u1ECBa L\xF4i Ph\u1EE5c" },
  "8-5": { id: 46, nameVi: "\u0110\u1ECBa Phong Th\u0103ng" },
  "8-6": { id: 7, nameVi: "\u0110\u1ECBa Th\u1EE7y S\u01B0" },
  "8-7": { id: 15, nameVi: "\u0110\u1ECBa S\u01A1n Khi\xEAm" },
  "8-8": { id: 2, nameVi: "Thu\u1EA7n Kh\xF4n" }
};
function lookupQueByNumbers(thuongId, haId) {
  const entry = DICTIONARY_64_QUE[`${thuongId}-${haId}`];
  if (!entry) return null;
  const full = HEXAGRAMS.find((h) => h.id === entry.id);
  const description = getHexagramDescription(thuongId, haId) || null;
  return full ? { ...full, nameVi: entry.nameVi, description } : { id: entry.id, nameVi: entry.nameVi, description };
}
function bitsToQuaiNumber(bits) {
  return BINARY_TO_QUAI_NUMBER2[bits.join("")] ?? 8;
}
function mod8(n) {
  const r = (n % 8 + 8) % 8;
  return r === 0 ? 8 : r;
}
function mod6(n) {
  const r = (n % 6 + 6) % 6;
  return r === 0 ? 6 : r;
}
function digitSum(str) {
  return str.split("").reduce((acc, ch) => acc + (parseInt(ch, 10) || 0), 0);
}
function buildSixLines(lowerBits, upperBits) {
  return [...lowerBits, ...upperBits].map((bit, i) => ({
    index: i + 1,
    yinYang: bit === 1 ? "yang" : "yin",
    moving: false
  }));
}
function markMoving(lines, movingLine) {
  return lines.map((l) => ({ ...l, moving: l.index === movingLine }));
}
function flipMovingLine(lines, movingLine) {
  return lines.map((l) => {
    if (l.index !== movingLine) return { ...l, moving: false };
    return { ...l, yinYang: l.yinYang === "yang" ? "yin" : "yang", moving: false };
  });
}
function buildQueHo(primaryLines) {
  const hoLowerBits = [primaryLines[1], primaryLines[2], primaryLines[3]].map((l) => l.yinYang === "yang" ? 1 : 0);
  const hoUpperBits = [primaryLines[2], primaryLines[3], primaryLines[4]].map((l) => l.yinYang === "yang" ? 1 : 0);
  const hoThuongId = bitsToQuaiNumber(hoUpperBits);
  const hoHaId = bitsToQuaiNumber(hoLowerBits);
  const hexagram = lookupQueByNumbers(hoThuongId, hoHaId);
  const lines = buildSixLines(hoLowerBits, hoUpperBits);
  return {
    hexagram,
    lines,
    upperTrigram: BAT_QUAI[hoThuongId],
    lowerTrigram: BAT_QUAI[hoHaId],
    upperTrigramNumber: hoThuongId,
    lowerTrigramNumber: hoHaId
  };
}
function computeTheDung(movingLine) {
  return movingLine <= 3 ? { the: "upper", dung: "lower" } : { the: "lower", dung: "upper" };
}
var ZH_BRANCH_CHI_NUMBER = {
  "\u5B50": 1,
  "\u4E11": 2,
  "\u5BC5": 3,
  "\u536F": 4,
  "\u8FB0": 5,
  "\u5DF3": 6,
  "\u5348": 7,
  "\u672A": 8,
  "\u7533": 9,
  "\u9149": 10,
  "\u620C": 11,
  "\u4EA5": 12
};
var ZH_BRANCH_TO_VI2 = {
  "\u5B50": "T\xFD",
  "\u4E11": "S\u1EEDu",
  "\u5BC5": "D\u1EA7n",
  "\u536F": "M\xE3o",
  "\u8FB0": "Th\xECn",
  "\u5DF3": "T\u1EF5",
  "\u5348": "Ng\u1ECD",
  "\u672A": "M\xF9i",
  "\u7533": "Th\xE2n",
  "\u9149": "D\u1EADu",
  "\u620C": "Tu\u1EA5t",
  "\u4EA5": "H\u1EE3i"
};
var ZH_STEM_TO_VI2 = {
  "\u7532": "Gi\xE1p",
  "\u4E59": "\u1EA4t",
  "\u4E19": "B\xEDnh",
  "\u4E01": "\u0110inh",
  "\u620A": "M\u1EADu",
  "\u5DF1": "K\u1EF7",
  "\u5E9A": "Canh",
  "\u8F9B": "T\xE2n",
  "\u58EC": "Nh\xE2m",
  "\u7678": "Qu\xFD"
};
var HOUR_BRANCHES_INFO = [
  { chiNumber: 1, nameVi: "T\xFD", range: "23:00\u201300:59" },
  { chiNumber: 2, nameVi: "S\u1EEDu", range: "01:00\u201302:59" },
  { chiNumber: 3, nameVi: "D\u1EA7n", range: "03:00\u201304:59" },
  { chiNumber: 4, nameVi: "M\xE3o", range: "05:00\u201306:59" },
  { chiNumber: 5, nameVi: "Th\xECn", range: "07:00\u201308:59" },
  { chiNumber: 6, nameVi: "T\u1ECB", range: "09:00\u201310:59" },
  { chiNumber: 7, nameVi: "Ng\u1ECD", range: "11:00\u201312:59" },
  { chiNumber: 8, nameVi: "M\xF9i", range: "13:00\u201314:59" },
  { chiNumber: 9, nameVi: "Th\xE2n", range: "15:00\u201316:59" },
  { chiNumber: 10, nameVi: "D\u1EADu", range: "17:00\u201318:59" },
  { chiNumber: 11, nameVi: "Tu\u1EA5t", range: "19:00\u201320:59" },
  { chiNumber: 12, nameVi: "H\u1EE3i", range: "21:00\u201322:59" }
];
function getHourBranchInfo(hour) {
  if (hour === 23) return HOUR_BRANCHES_INFO[0];
  const idx = Math.floor((hour + 1) / 2) % 12;
  return HOUR_BRANCHES_INFO[idx];
}
function getLunarInfo(dateStr, hour = 0) {
  if (!dateStr) return null;
  try {
    const [year, month, day] = dateStr.split("-").map(Number);
    const solar = import_lunar_javascript3.Solar.fromYmd(year, month, day);
    const lunar = solar.getLunar();
    const yearZhBranch = lunar.getYearZhi();
    const yearChiNumber = ZH_BRANCH_CHI_NUMBER[yearZhBranch] || 1;
    const yearChiName = ZH_BRANCH_TO_VI2[yearZhBranch] || yearZhBranch;
    const yearStemVi = ZH_STEM_TO_VI2[lunar.getYearGan()] || "";
    const monthNum = Math.abs(lunar.getMonth());
    const dayNum = lunar.getDay();
    const hourBranchInfo = getHourBranchInfo(hour);
    return {
      yearChiNumber,
      yearChiName,
      yearStemVi,
      monthNumber: monthNum,
      dayNumber: dayNum,
      lunarYear: lunar.getYear(),
      isLeapMonth: lunar.getMonth() < 0,
      lunarLabel: `${yearStemVi} ${yearChiName} / Th\xE1ng ${monthNum} / Ng\xE0y ${dayNum}`,
      hourBranchInfo
    };
  } catch (e) {
    console.error("getLunarInfo error:", e);
    return null;
  }
}
function getMaiHoaByTime(yearChiNumber, monthNumber, dayNumber, hourChiNumber) {
  const soThuong = yearChiNumber + monthNumber + dayNumber;
  const soHa = soThuong + hourChiNumber;
  const soHao = soHa;
  return {
    soThuong,
    soHa,
    soHao,
    upperTrigramNumber: mod8(soThuong),
    lowerTrigramNumber: mod8(soHa),
    movingLine: mod6(soHao)
  };
}
function getMaiHoaBySerial(serialStr) {
  const digits = serialStr.replace(/\D/g, "").slice(0, 8);
  const len = digits.length;
  const mid = Math.ceil(len / 2);
  const first = digits.slice(0, mid);
  const last = digits.slice(mid);
  const soThuong = digitSum(first);
  const soHa = last.length > 0 ? digitSum(last) : soThuong;
  const soHao = soThuong + soHa;
  return {
    digits,
    first4: first,
    last4: last,
    soThuong,
    soHa,
    soHao,
    upperTrigramNumber: mod8(soThuong),
    lowerTrigramNumber: mod8(soHa),
    movingLine: mod6(soHao)
  };
}
function buildMaiHoaResult({ subMode, dateStr, timeStr, serial, question = "" }) {
  let calc;
  let lunarInfo = null;
  if (subMode === "time") {
    const getVNHour = () => {
      const d = /* @__PURE__ */ new Date();
      return new Date(d.getTime() + d.getTimezoneOffset() * 6e4 + 36e5 * 7).getHours();
    };
    const hour = timeStr ? parseInt(timeStr.split(":")[0], 10) : getVNHour();
    lunarInfo = getLunarInfo(dateStr, hour);
    if (!lunarInfo) return null;
    calc = getMaiHoaByTime(
      lunarInfo.yearChiNumber,
      lunarInfo.monthNumber,
      lunarInfo.dayNumber,
      lunarInfo.hourBranchInfo.chiNumber
    );
  } else {
    const cleaned = (serial || "").replace(/\D/g, "");
    if (cleaned.length < 2 || cleaned.length > 8) return null;
    calc = getMaiHoaBySerial(cleaned);
  }
  const { upperTrigramNumber, lowerTrigramNumber, movingLine } = calc;
  const upperTrigram = BAT_QUAI[upperTrigramNumber];
  const lowerTrigram = BAT_QUAI[lowerTrigramNumber];
  if (!upperTrigram || !lowerTrigram) return null;
  const rawLines = buildSixLines(lowerTrigram.binary, upperTrigram.binary);
  const primaryLines = markMoving(rawLines, movingLine);
  const primaryHexagram = lookupQueByNumbers(upperTrigramNumber, lowerTrigramNumber);
  const queHo = buildQueHo(rawLines);
  const changedLines = flipMovingLine(rawLines, movingLine);
  const changedLowerBits = changedLines.slice(0, 3).map((l) => l.yinYang === "yang" ? 1 : 0);
  const changedUpperBits = changedLines.slice(3, 6).map((l) => l.yinYang === "yang" ? 1 : 0);
  const changedThuongId = bitsToQuaiNumber(changedUpperBits);
  const changedHaId = bitsToQuaiNumber(changedLowerBits);
  const changedHexagram = lookupQueByNumbers(changedThuongId, changedHaId);
  const theDung = computeTheDung(movingLine);
  let actualDateStr = dateStr;
  let actualTimeStr = timeStr;
  if (!actualDateStr || !actualTimeStr) {
    const _now = /* @__PURE__ */ new Date();
    const vnNow = new Date(_now.getTime() + _now.getTimezoneOffset() * 6e4 + 36e5 * 7);
    const pad = (n) => String(n).padStart(2, "0");
    actualDateStr = `${vnNow.getFullYear()}-${pad(vnNow.getMonth() + 1)}-${pad(vnNow.getDate())}`;
    actualTimeStr = `${pad(vnNow.getHours())}:${pad(vnNow.getMinutes())}`;
  }
  const lucHaoResult = buildResult({
    formData: {
      castDate: actualDateStr,
      castTime: actualTimeStr,
      question
    },
    lines: primaryLines,
    mode: "mai-hoa-luc-hao"
  });
  return {
    method: "mai-hoa",
    subMode,
    question,
    createdAt: formatUniqueCreatedAt(actualDateStr, actualTimeStr),
    // Inputs (dùng cho export / bảng tóm tắt)
    inputs: {
      dateStr,
      timeStr,
      lunarInfo,
      serial: calc.digits,
      calc
    },
    // Số quái & hào động
    upperTrigramNumber,
    lowerTrigramNumber,
    movingLine,
    upperTrigram,
    lowerTrigram,
    // 3 quẻ
    primaryLines,
    primaryHexagram,
    queHo,
    changedLines,
    changedHexagram,
    // Thể / Dụng
    theDung,
    // Bảng Lục Hào đi kèm
    lucHaoResult
  };
}

// ../IChingNow/iching/src/data/lucHaoRules.js
var TOPICS = {
  career: { label: "S\u1EF1 nghi\u1EC7p, c\xF4ng danh", dungThan: "Quan Qu\u1EF7", interpersonal: true },
  wealth: { label: "T\xE0i l\u1ED9c, kinh doanh", dungThan: "Th\xEA T\xE0i", interpersonal: true },
  love: { label: "T\xECnh duy\xEAn (nam h\u1ECFi)", dungThan: "Th\xEA T\xE0i", interpersonal: true },
  love_f: { label: "T\xECnh duy\xEAn (n\u1EEF h\u1ECFi)", dungThan: "Quan Qu\u1EF7", interpersonal: true },
  study: { label: "H\u1ECDc h\xE0nh, thi c\u1EED, gi\u1EA5y t\u1EDD", dungThan: "Ph\u1EE5 M\u1EABu", interpersonal: true },
  children: { label: "Con c\xE1i", dungThan: "T\u1EED T\xF4n", interpersonal: false },
  siblings: { label: "Anh em, b\u1EA1n b\xE8, h\u1EE3p t\xE1c", dungThan: "Huynh \u0110\u1EC7", interpersonal: true },
  health: { label: "S\u1EE9c kh\u1ECFe (b\u1EA3n th\xE2n)", dungThan: "Th\u1EBF", interpersonal: false },
  lawsuit: { label: "Ki\u1EC7n t\u1EE5ng, tranh ch\u1EA5p", dungThan: "Quan Qu\u1EF7", interpersonal: true },
  general: { label: "Vi\u1EC7c chung", dungThan: "Th\u1EBF", interpersonal: false }
};
var TOPIC_ALIASES = {
  "tinh-cam": "love",
  "tinh-duyen": "love",
  "hon-nhan": "love",
  "tinh-cam-nu": "love_f",
  "cong-viec": "career",
  "su-nghiep": "career",
  "cong-danh": "career",
  "tai-loc": "wealth",
  "kinh-doanh": "wealth",
  "tien-bac": "wealth",
  "thi-cu": "study",
  "hoc-hanh": "study",
  "giay-to": "study",
  "hop-dong": "study",
  "con-cai": "children",
  "anh-em": "siblings",
  "ban-be": "siblings",
  "suc-khoe": "health",
  "benh-tat": "health",
  "kien-tung": "lawsuit",
  "tranh-chap": "lawsuit",
  "viec-chung": "general"
};
function resolveTopicKey(topicKey = "general") {
  if (!topicKey) return "general";
  const normalized = String(topicKey).trim();
  if (TOPICS[normalized]) return normalized;
  const lower = normalized.toLowerCase();
  if (TOPICS[lower]) return lower;
  if (TOPIC_ALIASES[lower]) return TOPIC_ALIASES[lower];
  return "general";
}
function inferTopicFromQuestion(question = "") {
  const q = String(question || "").toLowerCase();
  if (!q) return "general";
  if (/(kiện|tranh chấp|tòa|pháp lý|lawsuit|dispute|court)/.test(q)) return "lawsuit";
  if (/(bệnh|sức khỏe|khám|phẫu thuật|đau|health|illness|medical)/.test(q)) return "health";
  if (/(thi cử|điểm thi|học|bằng cấp|giấy tờ|hợp đồng|visa|nhà đất|study|exam|contract)/.test(q)) return "study";
  if (/(con cái|mang thai|sinh con|children|pregnancy)/.test(q)) return "children";
  if (/(chồng|bạn trai|boyfriend|husband)/.test(q)) return "love_f";
  if (/(tình cảm|tình duyên|người yêu|hôn nhân|cưới|chia tay|quay lại|vợ|bạn gái|love|relationship|marriage)/.test(q)) return "love";
  if (/(tiền|tài lộc|kinh doanh|buôn bán|đầu tư|lãi|lỗ|bán hàng|nợ|wealth|money|profit|invest)/.test(q)) return "wealth";
  if (/(công việc|sự nghiệp|thăng chức|xin việc|phỏng vấn|nhảy việc|sếp|dự án|career|job|promotion)/.test(q)) return "career";
  if (/(anh em|bạn bè|đồng nghiệp|đối tác|sibling|friend)/.test(q)) return "siblings";
  return "general";
}
var LUC_XUNG = {
  T\u00FD: "Ng\u1ECD",
  Ng\u1ECD: "T\xFD",
  S\u1EEDu: "M\xF9i",
  M\u00F9i: "S\u1EEDu",
  D\u1EA7n: "Th\xE2n",
  Th\u00E2n: "D\u1EA7n",
  M\u00E3o: "D\u1EADu",
  D\u1EADu: "M\xE3o",
  Th\u00ECn: "Tu\u1EA5t",
  Tu\u1EA5t: "Th\xECn",
  T\u1EF5: "H\u1EE3i",
  H\u1EE3i: "T\u1EF5"
};
var LUC_HOP = {
  T\u00FD: "S\u1EEDu",
  S\u1EEDu: "T\xFD",
  D\u1EA7n: "H\u1EE3i",
  H\u1EE3i: "D\u1EA7n",
  M\u00E3o: "Tu\u1EA5t",
  Tu\u1EA5t: "M\xE3o",
  Th\u00ECn: "D\u1EADu",
  D\u1EADu: "Th\xECn",
  T\u1EF5: "Th\xE2n",
  Th\u00E2n: "T\u1EF5",
  Ng\u1ECD: "M\xF9i",
  M\u00F9i: "Ng\u1ECD"
};
var TAM_HOP_CUCS = [
  {
    id: "thuy",
    branches: ["Th\xE2n", "T\xFD", "Th\xECn"],
    middle: "T\xFD",
    element: "Th\u1EE7y",
    labelVi: "Tam H\u1EE3p Th\u1EE7y C\u1EE5c (Th\xE2n \u2013 T\xFD \u2013 Th\xECn)",
    labelEn: "Water Three-Harmony Bureau (Shen\u2013Zi\u2013Chen)"
  },
  {
    id: "hoa",
    branches: ["D\u1EA7n", "Ng\u1ECD", "Tu\u1EA5t"],
    middle: "Ng\u1ECD",
    element: "H\u1ECFa",
    labelVi: "Tam H\u1EE3p H\u1ECFa C\u1EE5c (D\u1EA7n \u2013 Ng\u1ECD \u2013 Tu\u1EA5t)",
    labelEn: "Fire Three-Harmony Bureau (Yin\u2013Wu\u2013Xu)"
  },
  {
    id: "moc",
    branches: ["H\u1EE3i", "M\xE3o", "M\xF9i"],
    middle: "M\xE3o",
    element: "M\u1ED9c",
    labelVi: "Tam H\u1EE3p M\u1ED9c C\u1EE5c (H\u1EE3i \u2013 M\xE3o \u2013 M\xF9i)",
    labelEn: "Wood Three-Harmony Bureau (Hai\u2013Mao\u2013Wei)"
  },
  {
    id: "kim",
    branches: ["T\u1EF5", "D\u1EADu", "S\u1EEDu"],
    middle: "D\u1EADu",
    element: "Kim",
    labelVi: "Tam H\u1EE3p Kim C\u1EE5c (T\u1EF5 \u2013 D\u1EADu \u2013 S\u1EEDu)",
    labelEn: "Metal Three-Harmony Bureau (Si\u2013You\u2013Chou)"
  }
];
var TIEN_THAN = {
  H\u1EE3i: "T\xFD",
  D\u1EA7n: "M\xE3o",
  T\u1EF5: "Ng\u1ECD",
  Th\u00E2n: "D\u1EADu",
  S\u1EEDu: "Th\xECn",
  Th\u00ECn: "M\xF9i",
  M\u00F9i: "Tu\u1EA5t",
  Tu\u1EA5t: "S\u1EEDu"
};
var TOMB_BY_ELEMENT = {
  Kim: "S\u1EEDu",
  M\u1ED9c: "M\xF9i",
  Th\u1EE7y: "Th\xECn",
  Th\u1ED5: "Th\xECn",
  H\u1ECFa: "Tu\u1EA5t"
};
var TUYET_BY_ELEMENT = {
  Kim: "D\u1EA7n",
  M\u1ED9c: "Th\xE2n",
  Th\u1EE7y: "T\u1EF5",
  Th\u1ED5: "T\u1EF5",
  H\u1ECFa: "H\u1EE3i"
};
var SCORE = {
  month: { same: 3, sinhHao: 3, haoSinh: -1, haoKhac: -1, khacHao: -3 },
  day: { same: 2, sinhHao: 2, haoSinh: -1, haoKhac: -1, khacHao: -2 },
  nguyetPha: -3,
  nhatXung: -2,
  amDong: 1.5,
  nhatPha: -2.5,
  xungTan: -2.5,
  xungKhoi: -0.5,
  khongVong: -2,
  khongVongMovingOrAmDong: -0.5,
  hoiDauSinh: 2,
  hoiDauKhac: -3,
  hoaTien: 1,
  hoaThoai: -1.5,
  thamSinhVongKhac: 2.5,
  cuuThanChain: -1.5,
  tamHopSinh: 2.5,
  tamHopSame: 2,
  tamHopKhac: -2.5,
  hopTruDT: -0.5,
  hopKhoiDT: 1,
  nhapNhatMoWeak: -1.5,
  nhapNhatMoStrong: -0.5,
  hoaMo: -2,
  nhapDongMo: -1.5,
  hoaTuyet: -2,
  phiSinhPhuc: 1,
  phiKhacPhuc: -2,
  phiKhacPhucRescued: 0.5,
  phucSinhPhi: -1,
  phucKhacPhi: -0.5
};
var VERDICT = { cat: 3, hung: -3, daiCat: 5.5, daiHung: -5.5 };

// ../IChingNow/iching/src/logic/ungKy.js
var WEEKDAYS_VI = [
  "Ch\u1EE7 Nh\u1EADt",
  "Th\u1EE9 Hai",
  "Th\u1EE9 Ba",
  "Th\u1EE9 T\u01B0",
  "Th\u1EE9 N\u0103m",
  "Th\u1EE9 S\xE1u",
  "Th\u1EE9 B\u1EA3y"
];
var WEEKDAYS_EN = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];
function uniq(arr) {
  return [...new Set((arr || []).filter(Boolean))];
}
function parseStartUtcDate(startDateInput, hexData) {
  let raw = startDateInput;
  if (!raw) {
    if (hexData?.castDate && /^\d{4}-\d{2}-\d{2}$/.test(hexData.castDate)) {
      raw = hexData.castDate;
    } else if (typeof hexData?.createdAt === "string" && /^\d{4}-\d{2}-\d{2}/.test(hexData.createdAt)) {
      raw = hexData.createdAt.slice(0, 10);
    }
  }
  if (raw instanceof Date && !Number.isNaN(raw.getTime())) {
    return new Date(Date.UTC(raw.getFullYear(), raw.getMonth(), raw.getDate()));
  }
  if (typeof raw === "string") {
    const m = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) {
      return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    }
  }
  const now = /* @__PURE__ */ new Date();
  const vnNow = new Date(now.getTime() + now.getTimezoneOffset() * 6e4 + 7 * 36e5);
  return new Date(Date.UTC(vnNow.getFullYear(), vnNow.getMonth(), vnNow.getDate()));
}
function formatUtcDateParts(utcDate) {
  const y = utcDate.getUTCFullYear();
  const m = String(utcDate.getUTCMonth() + 1).padStart(2, "0");
  const d = String(utcDate.getUTCDate()).padStart(2, "0");
  const dow = utcDate.getUTCDay();
  return {
    isoDate: `${y}-${m}-${d}`,
    displayDate: `${d}/${m}/${y}`,
    weekdayVi: WEEKDAYS_VI[dow],
    weekdayEn: WEEKDAYS_EN[dow]
  };
}
function findStageBranch(element, stageName) {
  if (!element) return null;
  const found = EARTHLY_BRANCHES.find(
    (b) => getTruongSinhStage(element, b.name)?.name === stageName
  );
  return found?.name || null;
}
function computeUngKy(hexData, analysis, options = {}) {
  const { startDate, scanDays = 60, maxCandidates = 6 } = options;
  const safeScanDays = Math.max(1, Math.min(366, Number(scanDays) || 60));
  const dt = analysis?.primaryDT || null;
  const adv = analysis?.advancedDiagnostics || {};
  const score = Number(analysis?.score ?? 0);
  const verdict = analysis?.verdict || "binh";
  const isUnfavorableWarning = verdict === "hung" || score <= VERDICT.hung;
  const cautionVi = isUnfavorableWarning ? "\u26A0\uFE0F L\u01B0u \xFD c\xE1t hung: Qu\u1EBB \u0111ang nghi\xEAng v\u1EC1 th\u1EBF Hung / b\u1EA5t l\u1EE3i \u2014 c\xE1c m\u1ED1c \u1EE8ng K\u1EF3 d\u01B0\u1EDBi \u0111\xE2y b\xE1o hi\u1EC7u th\u1EDDi \u0111i\u1EC3m d\u1EC5 ph\xE1t sinh tr\u1EDF ng\u1EA1i, hao t\u1ED5n ho\u1EB7c bi\u1EBFn c\u1ED1 c\u1EA7n \u0111\u1EB7c bi\u1EC7t ph\xF2ng b\u1ECB, KH\xD4NG ph\u1EA3i ng\xE0y th\xE0nh t\u1EF1u!" : "";
  const cautionEn = isUnfavorableWarning ? "\u26A0\uFE0F Caution: Because this reading carries an unfavorable verdict, these \u1EE8ng K\u1EF3 dates mark windows of heightened risk or setback to guard against rather than dates of success." : "";
  if (!dt || !dt.chi) {
    return {
      ruleCode: "missing-dt",
      primaryRuleVi: "D\u1EE5ng Th\u1EA7n khuy\u1EBFt v\u1EAFng \u2014 Ch\u1EDD ng\xE0y/th\xE1ng l\xE2m h\xE0nh D\u1EE5ng Th\u1EA7n",
      primaryRuleEn: "Useful God Absent \u2014 Await Branch Matching Useful God Element",
      reasoningVi: "Qu\u1EBB thi\u1EBFu D\u1EE5ng Th\u1EA7n r\xF5 r\u1EC7t n\xEAn s\u1EF1 vi\u1EC7c ch\u01B0a th\xE0nh h\xECnh; c\u1EA7n \u0111\u1EE3i ti\u1EBFt kh\xED ho\u1EB7c ng\xE0y mang Ng\u0169 H\xE0nh c\u1EE7a D\u1EE5ng Th\u1EA7n \u0111\u1EC3 nhen nh\xF3m c\u01A1 h\u1ED9i.",
      reasoningEn: "Useful God is absent; await a day or solar term carrying its Five-Element energy.",
      targetBranches: [],
      candidateDates: [],
      isUnfavorableWarning,
      cautionVi,
      cautionEn
    };
  }
  const dtChi = dt.chi;
  const dtElement = dt.element;
  const xungDtChi = LUC_XUNG[dtChi];
  const hopDtChi = LUC_HOP[dtChi];
  const tombChi = dt.tombChi || TOMB_BY_ELEMENT[dtElement];
  const xungTombChi = tombChi ? LUC_XUNG[tombChi] : null;
  let ruleCode = "vuong-tinh";
  let primaryRuleVi = "";
  let primaryRuleEn = "";
  let reasoningVi = "";
  let reasoningEn = "";
  let targetBranches = [];
  let matchEvaluator = null;
  if (dt.isTuanKhong) {
    ruleCode = "tuan-khong";
    primaryRuleVi = "Tu\u1EA7n Kh\xF4ng \u0111\xE3i Xu\u1EA5t / Xung Kh\xF4ng";
    primaryRuleEn = "Void Useful God \u2014 Resolves on Exiting Void or Clash";
    reasoningVi = `D\u1EE5ng Th\u1EA7n ${dt.lucThan} (${dtChi}) \u0111ang l\xE2m Tu\u1EA7n Kh\xF4ng. Theo T\u0103ng San B\u1ED1c D\u1ECBch, h\xE0o Kh\xF4ng ph\u1EA3i \u0111\u1EE3i ng\xE0y Xu\u1EA5t Kh\xF4ng \u0110i\u1EC1n Th\u1EF1c (ng\xE0y ${dtChi} sau khi sang tu\u1EA7n Gi\xE1p m\u1EDBi) ho\u1EB7c ng\xE0y Xung Kh\xF4ng (${xungDtChi} xung ${dtChi}) m\u1EDBi th\u1EF1c l\u1EF1c \u1EE9ng nghi\u1EC7m.`;
    reasoningEn = `Useful God (${dtChi}) sits in Void (Tu\u1EA7n Kh\xF4ng); manifestation occurs upon leaving the current 10-day cycle on ${dtChi} (Fill Void) or ${xungDtChi} (Clash Void).`;
    targetBranches = uniq([dtChi, xungDtChi]);
    matchEvaluator = (cc) => {
      const stillVoid = (cc.khongVong || []).includes(dtChi);
      if (cc.ngayChi === dtChi) {
        return {
          priority: stillVoid ? 2 : 1,
          matchReasonVi: stillVoid ? `\u0110i\u1EC1n Th\u1EF1c (${dtChi} tr\xF9ng chi D\u1EE5ng Th\u1EA7n)` : `Xu\u1EA5t Kh\xF4ng \u0110i\u1EC1n Th\u1EF1c (\u0111\xE3 ra kh\u1ECFi Tu\u1EA7n Kh\xF4ng, l\xE2m chi ${dtChi})`,
          matchReasonEn: stillVoid ? `Direct branch ${dtChi}` : `Exited Void & filled on ${dtChi}`
        };
      }
      if (cc.ngayChi === xungDtChi) {
        return {
          priority: stillVoid ? dt.isMoving || dt.isAmDong ? 1 : 2 : 1,
          matchReasonVi: stillVoid ? `Xung Kh\xF4ng t\u1EAFc th\u1EF1c (ng\xE0y ${xungDtChi} xung k\xEDch ${dtChi} ngay trong tu\u1EA7n)` : `Xu\u1EA5t Kh\xF4ng ph\xF9ng Xung (\u0111\xE3 ra kh\u1ECFi Tu\u1EA7n Kh\xF4ng, ${xungDtChi} xung ${dtChi})`,
          matchReasonEn: `Clash Void (${xungDtChi} clashes ${dtChi})`
        };
      }
      return null;
    };
  } else if (dt.isHopTru || dt.isBoundByHop) {
    const partnerChi = dt.hopPartnerChi || hopDtChi;
    const xungPartner = partnerChi ? LUC_XUNG[partnerChi] : null;
    ruleCode = "hop-tru";
    primaryRuleVi = "H\u1EE3p Tr\u1EE5 \u0111\xE3i Xung (Xung m\u1EDF m\u1ED1i h\u1EE3p)";
    primaryRuleEn = "Bound by Six-Harmony \u2014 Resolves on Clash Breaking Bond";
    reasoningVi = `D\u1EE5ng Th\u1EA7n ${dt.lucThan} (${dtChi}) \u0111ang b\u1ECB ${dt.hopSource || "Nh\u1EADt/Nguy\u1EC7t"} (${partnerChi}) L\u1EE5c H\u1EE3p tr\xF3i bu\u1ED9c ("\u0110\u1ED9ng nhi ph\xF9ng H\u1EE3p t\u1EAFc tr\u1EE5"). Ph\u1EA3i ch\u1EDD ng\xE0y Xung ph\xE1 m\u1ED1i h\u1EE3p (${xungDtChi}${xungPartner && xungPartner !== xungDtChi ? ` ho\u1EB7c ${xungPartner}` : ""}) th\xEC s\u1EF1 vi\u1EC7c m\u1EDBi c\u1EDFi tr\xF3i m\xE0 th\xE0nh.`;
    reasoningEn = `Useful God (${dtChi}) is bound by Six-Harmony with ${partnerChi}; resolves when clashed open on ${xungDtChi}${xungPartner ? ` or ${xungPartner}` : ""}.`;
    targetBranches = uniq([xungDtChi, xungPartner]);
    matchEvaluator = (cc) => {
      if (cc.ngayChi === xungDtChi) {
        return {
          priority: 1,
          matchReasonVi: `Xung H\u1EE3p gi\u1EA3i tr\xF3i (${xungDtChi} xung D\u1EE5ng Th\u1EA7n ${dtChi})`,
          matchReasonEn: `Clash ${dtChi} to release bond`
        };
      }
      if (xungPartner && cc.ngayChi === xungPartner) {
        return {
          priority: 1,
          matchReasonVi: `Xung t\xE1c nh\xE2n H\u1EE3p Tr\u1EE5 (${xungPartner} xung ${partnerChi}, m\u1EDF tr\xF3i cho ${dtChi})`,
          matchReasonEn: `Clash binding branch ${partnerChi}`
        };
      }
      return null;
    };
  } else if (dt.isNhapNhatMo || dt.isHoaMo || dt.isNhapDongMo) {
    ruleCode = "nhap-mo";
    primaryRuleVi = "Nh\u1EADp M\u1ED9 \u0111\xE3i Xung (Xung khai M\u1ED9 kh\u1ED1)";
    primaryRuleEn = "Entered Tomb \u2014 Resolves on Clashing Open the Tomb";
    reasoningVi = `D\u1EE5ng Th\u1EA7n ${dt.lucThan} (${dtChi}-${dtElement}) \u0111ang r\u01A1i v\xE0o M\u1ED9 kh\u1ED1 t\u1EA1i ${tombChi}. Ph\xE1p quy\u1EBFt T\u0103ng San B\u1ED1c D\u1ECBch d\u1EA1y: "Nh\u1EADp M\u1ED9 t\u1EA5t \u0111\xE3i Xung khai" \u2014 g\u1EB7p ng\xE0y ${xungTombChi} xung v\u1EE1 kho ${tombChi} (ho\u1EB7c ng\xE0y ${xungDtChi} xung D\u1EE5ng Th\u1EA7n) th\xEC kh\xED l\u1EF1c m\u1EDBi tho\xE1t ra.`;
    reasoningEn = `Useful God (${dtChi}-${dtElement}) is enclosed in its ${tombChi} Tomb; resolves on ${xungTombChi} clashing open the Tomb (or ${xungDtChi}).`;
    targetBranches = uniq([xungTombChi, xungDtChi, dtChi]);
    matchEvaluator = (cc) => {
      if (xungTombChi && cc.ngayChi === xungTombChi) {
        return {
          priority: 1,
          matchReasonVi: `Xung khai M\u1ED9 kh\u1ED1 (${xungTombChi} xung m\u1EDF m\u1ED9 ${tombChi})`,
          matchReasonEn: `Clash open ${tombChi} Tomb`
        };
      }
      if (cc.ngayChi === xungDtChi) {
        return {
          priority: 2,
          matchReasonVi: `Xung k\xEDch D\u1EE5ng Th\u1EA7n (${xungDtChi} xung ${dtChi} tho\xE1t M\u1ED9)`,
          matchReasonEn: `Clash Useful God ${dtChi}`
        };
      }
      if (cc.ngayChi === dtChi) {
        return {
          priority: 2,
          matchReasonVi: `Tr\u1ECB Nh\u1EADt xu\u1EA5t hi\u1EC7n (ng\xE0y ${dtChi} tr\xF9ng chi D\u1EE5ng Th\u1EA7n)`,
          matchReasonEn: `Direct branch day ${dtChi}`
        };
      }
      return null;
    };
  } else if (dt.isPhucThan || dt.isHidden) {
    const phiChi = dt.phiChi || dt.flyChi || adv?.phucPhiDetail?.phiChi || null;
    const xungPhiChi = phiChi ? LUC_XUNG[phiChi] : null;
    ruleCode = "phuc-tang";
    primaryRuleVi = "Ph\u1EE5c T\xE0ng \u0111\xE3i Xu\u1EA5t (Tr\u1ECB Nh\u1EADt ho\u1EB7c Xung Phi Th\u1EA7n)";
    primaryRuleEn = "Hidden Spirit \u2014 Resolves on Direct Branch or Clashing Flying Spirit";
    reasoningVi = `D\u1EE5ng Th\u1EA7n ${dt.lucThan} (${dtChi}) kh\xF4ng hi\u1EC7n tr\xEAn qu\u1EBB m\xE0 \u1EA9n ph\u1EE5c d\u01B0\u1EDBi Phi Th\u1EA7n${phiChi ? ` ${phiChi}` : ""}. \u0110\u1EE3i ng\xE0y Tr\u1ECB Nh\u1EADt (${dtChi} \u2014 Ph\u1EE5c Th\u1EA7n l\u1ED9 di\u1EC7n)${xungPhiChi ? ` ho\u1EB7c ng\xE0y ${xungPhiChi} xung bay Phi Th\u1EA7n ${phiChi}` : ""} th\xEC vi\u1EC7c m\u1EDBi hi\u1EC3n l\u1ED9.`;
    reasoningEn = `Hidden Useful God (${dtChi}) emerges on its own branch day (${dtChi})${xungPhiChi ? ` or when ${xungPhiChi} clashes away Flying Spirit ${phiChi}` : ""}.`;
    targetBranches = uniq([dtChi, xungPhiChi, xungDtChi]);
    matchEvaluator = (cc) => {
      if (cc.ngayChi === dtChi) {
        return {
          priority: 1,
          matchReasonVi: `Tr\u1ECB Nh\u1EADt l\u1ED9 Ph\u1EE5c (ng\xE0y ${dtChi} d\u1EABn Ph\u1EE5c Th\u1EA7n xu\u1EA5t hi\u1EC7n)`,
          matchReasonEn: `Hidden Spirit emerges on ${dtChi}`
        };
      }
      if (xungPhiChi && cc.ngayChi === xungPhiChi) {
        return {
          priority: 1,
          matchReasonVi: `Xung Phi l\u1ED9 Ph\u1EE5c (${xungPhiChi} xung d\u1EB9p Phi Th\u1EA7n ${phiChi})`,
          matchReasonEn: `Clash Flying Spirit ${phiChi}`
        };
      }
      if (cc.ngayChi === xungDtChi) {
        return {
          priority: 2,
          matchReasonVi: `\u0110\u1EC1 b\u1EA1t / Xung Ph\u1EE5c (${xungDtChi} k\xEDch ho\u1EA1t Ph\u1EE5c Th\u1EA7n ${dtChi})`,
          matchReasonEn: `Activate Hidden Spirit ${dtChi}`
        };
      }
      return null;
    };
  } else if (dt.isWeak || dt.isNhatPha || dt.isNguyetPha) {
    const nguyenThanEl = WU_XING[dtElement]?.generatedBy || null;
    const nguyenThanBranches = EARTHLY_BRANCHES.filter((b) => b.element === nguyenThanEl).map((b) => b.name);
    const deVuongChi = findStageBranch(dtElement, "\u0110\u1EBF V\u01B0\u1EE3ng");
    const truongSinhChi = findStageBranch(dtElement, "Tr\u01B0\u1EDDng Sinh");
    ruleCode = "suy-nhuoc";
    primaryRuleVi = "D\u1EE5ng Th\u1EA7n Suy Nh\u01B0\u1EE3c \u2014 \u0110\u1EE3i ng\xE0y Sinh Ph\xF9 / L\xE2m V\u01B0\u1EE3ng";
    primaryRuleEn = "Weak Useful God \u2014 Resolves on Generating or Prosperous Branch";
    reasoningVi = `D\u1EE5ng Th\u1EA7n ${dt.lucThan} (${dtChi}-${dtElement}) hi\u1EC7n \u0111ang suy y\u1EBFu (${dt.isNguyetPha ? "Nguy\u1EC7t Ph\xE1" : dt.isNhatPha ? "Nh\u1EADt Ph\xE1" : `m\xF9a ${dt.vuongSuy || "H\u01B0u T\xF9"}`}). Ph\u1EA3i ch\u1EDD ng\xE0y \u0111\u01B0\u1EE3c Nguy\xEAn Th\u1EA7n (${nguyenThanEl}: ${nguyenThanBranches.join(", ")}) sinh ph\xF9 ho\u1EB7c ng\xE0y l\xE2m \u0110\u1EBF V\u01B0\u1EE3ng / Tr\u1ECB Nh\u1EADt (${uniq([dtChi, deVuongChi, truongSinhChi]).join(", ")}) ti\u1EBFp s\u1EE9c.`;
    reasoningEn = `Useful God (${dtChi}-${dtElement}) is seasonally weak; awaits support on Generating (${nguyenThanBranches.join(", ")}) or Peak/Birth (${uniq([dtChi, deVuongChi, truongSinhChi]).join(", ")}) days.`;
    targetBranches = uniq([
      ...dt.isNguyetPha || dt.isNhatPha ? [dtChi, hopDtChi] : [dtChi],
      deVuongChi,
      truongSinhChi,
      ...nguyenThanBranches
    ]);
    matchEvaluator = (cc) => {
      if ((dt.isNguyetPha || dt.isNhatPha) && cc.ngayChi === hopDtChi) {
        return {
          priority: 1,
          matchReasonVi: `H\u1EE3p Ph\xE1 c\u1EE9u h\xE0o (${hopDtChi} l\u1EE5c h\u1EE3p h\xE0n g\u1EAFn ${dtChi} b\u1ECB ph\xE1)`,
          matchReasonEn: `Six-Harmony heals broken ${dtChi}`
        };
      }
      if (cc.ngayChi === dtChi) {
        return {
          priority: 1,
          matchReasonVi: `\u0110i\u1EC1n Th\u1EF1c / Tr\u1ECB Nh\u1EADt (${dtChi} tr\u1EE3 l\u1EF1c tr\u1EF1c ti\u1EBFp cho D\u1EE5ng Th\u1EA7n)`,
          matchReasonEn: `Direct branch support on ${dtChi}`
        };
      }
      if (deVuongChi && cc.ngayChi === deVuongChi) {
        return {
          priority: 1,
          matchReasonVi: `\u0110\u1EAFc \u0110\u1EBF V\u01B0\u1EE3ng (ng\xE0y ${deVuongChi} \u0111\u01B0a h\xE0nh ${dtElement} l\xEAn c\u1EF1c v\u01B0\u1EE3ng)`,
          matchReasonEn: `Peak prosperity on ${deVuongChi}`
        };
      }
      if (truongSinhChi && cc.ngayChi === truongSinhChi) {
        return {
          priority: 2,
          matchReasonVi: `\u0110\u1EAFc Tr\u01B0\u1EDDng Sinh (ng\xE0y ${truongSinhChi} ti\u1EBFp ngu\u1ED3n sinh kh\xED cho ${dtElement})`,
          matchReasonEn: `Birth stage support on ${truongSinhChi}`
        };
      }
      if (nguyenThanBranches.includes(cc.ngayChi)) {
        return {
          priority: 2,
          matchReasonVi: `Nguy\xEAn Th\u1EA7n sinh ph\xF9 (${cc.ngayChi}-${nguyenThanEl} sinh tr\u1EE3 ${dtElement})`,
          matchReasonEn: `Generating element support (${cc.ngayChi})`
        };
      }
      return null;
    };
  } else if (dt.isMoving || dt.isAmDong) {
    ruleCode = "hao-dong";
    primaryRuleVi = dt.isAmDong ? "D\u1EE5ng Th\u1EA7n \xC1m \u0110\u1ED9ng \u2014 \u1EE8ng r\u1EA5t nhanh v\xE0o Tr\u1ECB Nh\u1EADt ho\u1EB7c H\u1EE3p Nh\u1EADt" : "D\u1EE5ng Th\u1EA7n \u0110\u1ED9ng \u2014 \u0110\u1EE3i H\u1EE3p Nh\u1EADt, Tr\u1ECB Nh\u1EADt ho\u1EB7c L\xE2m Chi bi\u1EBFn";
    primaryRuleEn = "Moving Useful God \u2014 Resolves on Six-Harmony, Direct Branch, or Changed Branch";
    reasoningVi = dt.isAmDong ? `D\u1EE5ng Th\u1EA7n ${dt.lucThan} (${dtChi}) \u0111ang \xC1m \u0110\u1ED9ng (kh\xED v\u01B0\u1EE3ng \u0111\u01B0\u1EE3c Nh\u1EADt xung k\xEDch ph\xE1t), s\u1EF1 vi\u1EC7c chuy\u1EC3n bi\u1EBFn r\u1EA5t g\u1EA5p: th\u01B0\u1EDDng \u1EE9ng ngay v\xE0o ng\xE0y Tr\u1ECB Nh\u1EADt (${dtChi}) ho\u1EB7c H\u1EE3p Nh\u1EADt (${hopDtChi}).` : `D\u1EE5ng Th\u1EA7n ${dt.lucThan} (${dtChi}) \u0111ang ph\xE1t \u0111\u1ED9ng h\u1EEFu l\u1EF1c. Theo kh\u1EA9u quy\u1EBFt "\u0110\u1ED9ng nhi ph\xF9ng H\u1EE3p, ph\xF9ng Tr\u1ECB": \u1EE9ng nghi\u1EC7m v\xE0o ng\xE0y H\u1EE3p (${hopDtChi}), ng\xE0y Tr\u1ECB Nh\u1EADt (${dtChi})${dt.changedChi ? `, ho\u1EB7c ng\xE0y l\xE2m Chi bi\u1EBFn (${dt.changedChi})` : ""}.`;
    reasoningEn = `Useful God (${dtChi}) is actively moving; resolves on Six-Harmony (${hopDtChi}), Direct Branch (${dtChi})${dt.changedChi ? `, or Changed Branch (${dt.changedChi})` : ""}.`;
    targetBranches = uniq([hopDtChi, dtChi, dt.changedChi]);
    matchEvaluator = (cc) => {
      if (hopDtChi && cc.ngayChi === hopDtChi) {
        return {
          priority: 1,
          matchReasonVi: `\u0110\u1ED9ng ph\xF9ng H\u1EE3p (${hopDtChi} l\u1EE5c h\u1EE3p k\u1EBFt t\u1EE5 v\u1EDBi h\xE0o \u0111\u1ED9ng ${dtChi})`,
          matchReasonEn: `Six-Harmony completion (${hopDtChi})`
        };
      }
      if (cc.ngayChi === dtChi) {
        return {
          priority: 1,
          matchReasonVi: `Tr\u1ECB Nh\u1EADt (${dtChi} l\xE2m ng\xE0y D\u1EE5ng Th\u1EA7n ph\xE1t \u0111\u1ED9ng)`,
          matchReasonEn: `Direct branch day (${dtChi})`
        };
      }
      if (dt.changedChi && cc.ngayChi === dt.changedChi) {
        return {
          priority: 2,
          matchReasonVi: `L\xE2m Chi bi\u1EBFn (\u1EE9ng v\xE0o h\xE0o bi\u1EBFn ${dt.changedChi})`,
          matchReasonEn: `Changed branch day (${dt.changedChi})`
        };
      }
      return null;
    };
  } else {
    ruleCode = "vuong-tinh";
    primaryRuleVi = "D\u1EE5ng Th\u1EA7n V\u01B0\u1EE3ng T\u0129nh \u2014 \u0110\u1EE3i ng\xE0y Xung \u0110\u1ED9ng ho\u1EB7c Tr\u1ECB Nh\u1EADt";
    primaryRuleEn = "Strong & Quiet Useful God \u2014 Resolves on Clash Activation or Direct Branch";
    reasoningVi = `D\u1EE5ng Th\u1EA7n ${dt.lucThan} (${dtChi}-${dtElement}) c\xF3 kh\xED l\u1EF1c \u1ED5n \u0111\u1ECBnh nh\u01B0ng \u0111ang t\u0129nh. Theo kh\u1EA9u quy\u1EBFt "T\u0129nh nhi ph\xF9ng Xung": g\u1EB7p ng\xE0y ${xungDtChi} xung \u0111\u1ED9ng ho\u1EB7c ng\xE0y ${dtChi} Tr\u1ECB Nh\u1EADt s\u1EBD k\xEDch ho\u1EA1t \u1EE9ng nghi\u1EC7m.`;
    reasoningEn = `Useful God (${dtChi}) is strong and quiet; resolves when clashed into motion on ${xungDtChi} or on its own branch day ${dtChi}.`;
    targetBranches = uniq([xungDtChi, dtChi]);
    matchEvaluator = (cc) => {
      if (cc.ngayChi === xungDtChi) {
        return {
          priority: 1,
          matchReasonVi: `T\u0129nh ph\xF9ng Xung (${xungDtChi} xung \u0111\u1ED9ng h\xE0o t\u0129nh ${dtChi})`,
          matchReasonEn: `Clash activates quiet ${dtChi}`
        };
      }
      if (cc.ngayChi === dtChi) {
        return {
          priority: 1,
          matchReasonVi: `Tr\u1ECB Nh\u1EADt (ng\xE0y ${dtChi} l\xE2m chi D\u1EE5ng Th\u1EA7n)`,
          matchReasonEn: `Direct branch day ${dtChi}`
        };
      }
      return null;
    };
  }
  const baseUtc = parseStartUtcDate(startDate, hexData);
  const rawMatches = [];
  for (let offset = 1; offset <= safeScanDays; offset += 1) {
    const d = new Date(baseUtc.getTime() + offset * 864e5);
    const { isoDate, displayDate, weekdayVi, weekdayEn } = formatUtcDateParts(d);
    const cc = getCanChiFromDate(isoDate, "12:00");
    if (!cc?.ngayChi) continue;
    const evalRes = matchEvaluator ? matchEvaluator(cc, offset) : null;
    if (!evalRes) continue;
    rawMatches.push({
      isoDate,
      displayDate,
      weekdayVi,
      weekdayEn,
      canChiDay: `${cc.ngayCan} ${cc.ngayChi}`,
      monthChi: cc.thangChi || "",
      branch: cc.ngayChi,
      daysAhead: offset,
      priority: evalRes.priority,
      matchReasonVi: evalRes.matchReasonVi,
      matchReasonEn: evalRes.matchReasonEn
    });
  }
  const selected = [...rawMatches].sort((a, b) => a.priority - b.priority || a.daysAhead - b.daysAhead).slice(0, maxCandidates).sort((a, b) => a.daysAhead - b.daysAhead);
  return {
    ruleCode,
    primaryRuleVi,
    primaryRuleEn,
    reasoningVi,
    reasoningEn,
    targetBranches,
    candidateDates: selected,
    isUnfavorableWarning,
    cautionVi,
    cautionEn
  };
}

// ../IChingNow/iching/src/logic/lucHaoAnalysis.js
var elementOf = (chi) => BRANCH_BY_NAME[chi]?.element || null;
function getLucThan2(palaceEl, lineEl) {
  if (!palaceEl || !lineEl) return null;
  if (palaceEl === lineEl) return "Huynh \u0110\u1EC7";
  if (WU_XING[lineEl]?.generates === palaceEl) return "Ph\u1EE5 M\u1EABu";
  if (WU_XING[palaceEl]?.generates === lineEl) return "T\u1EED T\xF4n";
  if (WU_XING[palaceEl]?.overcomes === lineEl) return "Th\xEA T\xE0i";
  if (WU_XING[lineEl]?.overcomes === palaceEl) return "Quan Qu\u1EF7";
  return null;
}
var roundScore = (n) => Math.round(Number(n || 0) * 10) / 10;
var sanitizeRefs = (arr) => [...new Set((arr || []).filter((r) => Number.isInteger(r) && r >= 1 && r <= 6))];
function relation(hao, other) {
  if (!hao || !other) return null;
  if (hao === other) return "same";
  if (WU_XING[other]?.generates === hao) return "sinhHao";
  if (WU_XING[hao]?.generates === other) return "haoSinh";
  if (WU_XING[hao]?.overcomes === other) return "haoKhac";
  if (WU_XING[other]?.overcomes === hao) return "khacHao";
  return null;
}
var REL_TEXT = {
  same: "c\xF9ng h\xE0nh (tr\u1EE3 gi\xFAp)",
  sinhHao: "sinh cho h\xE0o",
  haoSinh: "b\u1ECB h\xE0o sinh \u0111i (h\xE0o b\u1ECB ti\u1EBFt)",
  haoKhac: "b\u1ECB h\xE0o kh\u1EAFc (h\xE0o hao s\u1EE9c)",
  khacHao: "kh\u1EAFc h\xE0o"
};
function getSeasonalVuongSuy(element, monthChi) {
  const mEl = elementOf(monthChi);
  if (!element || !mEl) return "B\xECnh";
  const rel = relation(element, mEl);
  if (rel === "same") return "V\u01B0\u1EE3ng";
  if (rel === "sinhHao") return "T\u01B0\u1EDBng";
  if (rel === "haoSinh") return "H\u01B0u";
  if (rel === "haoKhac") return "T\xF9";
  if (rel === "khacHao") return "T\u1EED";
  return "B\xECnh";
}
function enrichLine(rawLine, result, monthChi, dayChi, hasMovingGeneratorFn) {
  const chi = rawLine.chi;
  const el = rawLine.element || elementOf(chi);
  const isMoving = Boolean(rawLine.moving || rawLine.isMoving);
  const changedLineObj = isMoving && result.changedLines ? result.changedLines.find((c) => c.index === rawLine.index) : null;
  const changedChi = rawLine.changedChi || changedLineObj?.chi || null;
  const changedElement = changedChi ? elementOf(changedChi) : null;
  const vuongSuy = getSeasonalVuongSuy(el, monthChi);
  const tsDay = rawLine.tsDay || getTruongSinhStage(el, dayChi)?.name || "";
  const tsMonth = rawLine.tsMonth || getTruongSinhStage(el, monthChi)?.name || "";
  const tombChi = TOMB_BY_ELEMENT[el] || null;
  const tuyetChi = TUYET_BY_ELEMENT[el] || null;
  const rawKV = Boolean(rawLine.isKhongVong || (result.khongVong || []).includes(chi));
  const isMonthSame = Boolean(monthChi && chi === monthChi);
  const isTuanKhong = rawKV;
  const isEffectiveVoid = rawKV && !isMonthSame;
  const isNguyetPha = Boolean(monthChi && LUC_XUNG[chi] === monthChi);
  const isDayClashed = Boolean(dayChi && LUC_XUNG[chi] === dayChi);
  const hasMovingSupport = hasMovingGeneratorFn ? hasMovingGeneratorFn(el, rawLine.index) : false;
  const isSeasonallyStrong = (vuongSuy === "V\u01B0\u1EE3ng" || vuongSuy === "T\u01B0\u1EDBng" || isMonthSame || hasMovingSupport) && !isNguyetPha;
  let isAmDong = false;
  let isNhatPha = false;
  let isXungTan = false;
  let isXungKhoi = false;
  let isXungKhong = false;
  if (isDayClashed && !rawLine.isHidden) {
    if (!isMoving) {
      if (isSeasonallyStrong && !isEffectiveVoid) {
        isAmDong = true;
      } else if (isSeasonallyStrong && isEffectiveVoid) {
        isXungKhong = true;
      } else {
        isNhatPha = true;
      }
    } else {
      if (isSeasonallyStrong) {
        isXungKhoi = true;
      } else {
        isXungTan = true;
        isNhatPha = true;
      }
    }
  }
  let isHopTru = false;
  let isHopKhoi = false;
  let hopPartnerChi = null;
  let hopSource = null;
  if (!rawLine.isHidden) {
    if (isMoving) {
      if (dayChi && LUC_HOP[chi] === dayChi) {
        isHopTru = true;
        hopPartnerChi = dayChi;
        hopSource = "Nh\u1EADt th\u1EA7n";
      } else if (monthChi && LUC_HOP[chi] === monthChi) {
        isHopTru = true;
        hopPartnerChi = monthChi;
        hopSource = "Nguy\u1EC7t ki\u1EBFn";
      }
    } else if (dayChi && LUC_HOP[chi] === dayChi) {
      isHopKhoi = true;
      hopPartnerChi = dayChi;
      hopSource = "Nh\u1EADt th\u1EA7n";
    }
  }
  const changeRel = isMoving && changedElement ? relation(el, changedElement) : null;
  const isHoiDauSinh = changeRel === "sinhHao";
  const isHoiDauKhac = changeRel === "khacHao";
  const isHoaTien = Boolean(isMoving && changedChi && TIEN_THAN[chi] === changedChi);
  const isHoaThoai = Boolean(isMoving && changedChi && TIEN_THAN[changedChi] === chi);
  const isHoaMo = Boolean(isMoving && changedChi && tombChi && changedChi === tombChi);
  const isHoaTuyet = Boolean(
    isMoving && changedChi && tuyetChi && changedChi === tuyetChi && changeRel !== "sinhHao"
  );
  const isNhapNhatMo = Boolean(dayChi && tombChi && dayChi === tombChi && tsDay === "M\u1ED9");
  const hasRescue = Boolean(
    dayChi && (chi === dayChi || LUC_HOP[chi] === dayChi) || monthChi && LUC_HOP[chi] === monthChi || isHoiDauSinh
  );
  const isStrong = Boolean(
    isSeasonallyStrong || dayChi && (chi === dayChi || relation(el, elementOf(dayChi)) === "sinhHao") || isHoiDauSinh || isHoaTien
  ) && !isNhatPha && !isXungTan;
  const isWeak = !isStrong && (vuongSuy === "H\u01B0u" || vuongSuy === "T\xF9" || vuongSuy === "T\u1EED" || isNguyetPha || isNhatPha);
  return {
    ...rawLine,
    element: el,
    moving: isMoving,
    isMoving,
    changedChi,
    changedElement,
    vuongSuy,
    tsDay,
    tsMonth,
    tombChi,
    isTuanKhong,
    isEffectiveVoid,
    isNguyetPha,
    isDayClashed,
    isAmDong,
    isNhatPha,
    isXungTan,
    isXungKhoi,
    isXungKhong,
    isHopTru,
    isHopKhoi,
    isBoundByHop: isHopTru,
    hopPartnerChi,
    hopSource,
    isHoiDauSinh,
    isHoiDauKhac,
    isHoaTien,
    isHoaThoai,
    isHoaMo,
    isHoaTuyet,
    isNhapNhatMo,
    isNhapDongMo: false,
    isSeasonallyStrong,
    hasRescue,
    isStrong,
    isWeak
  };
}
function scoreBaseStrength(line, monthChi, dayChi) {
  const el = line.element;
  let score = 0;
  const notes = [];
  const factors = [];
  const mRel = relation(el, elementOf(monthChi));
  if (monthChi && line.chi === monthChi) {
    score += SCORE.month.same;
    notes.push(`Nguy\u1EC7t ki\u1EBFn ${monthChi} tr\xF9ng chi h\xE0o (${line.vuongSuy}: +${SCORE.month.same})`);
    factors.push({
      code: "month-same",
      label: `L\xE2m Nguy\u1EC7t ki\u1EBFn (${monthChi})`,
      delta: SCORE.month.same,
      category: "season",
      lineIndex: line.index
    });
  } else if (mRel) {
    const delta = SCORE.month[mRel];
    score += delta;
    notes.push(`Th\xE1ng ${monthChi} (${line.vuongSuy}) ${REL_TEXT[mRel]} (${delta > 0 ? `+${delta}` : delta})`);
    factors.push({
      code: `month-${mRel}`,
      label: `Nguy\u1EC7t ki\u1EBFn ${monthChi} (${line.vuongSuy})`,
      delta,
      category: "season",
      lineIndex: line.index
    });
  }
  if (line.isNguyetPha) {
    score += SCORE.nguyetPha;
    notes.push(`Nguy\u1EC7t Ph\xE1 (th\xE1ng ${monthChi} xung ${line.chi}: ${SCORE.nguyetPha})`);
    factors.push({
      code: "nguyet-pha",
      label: `Nguy\u1EC7t Ph\xE1 (${monthChi} xung ${line.chi})`,
      delta: SCORE.nguyetPha,
      category: "season",
      lineIndex: line.index
    });
  }
  if (line.isDayClashed && !line.isHidden) {
    if (line.isAmDong) {
      score += SCORE.amDong;
      notes.push(`\xC1m \u0110\u1ED9ng: h\xE0o t\u0129nh \u0111ang ${line.vuongSuy} \u0111\u01B0\u1EE3c ng\xE0y ${dayChi} xung k\xEDch ph\xE1t (+${SCORE.amDong}, \u1EE9ng nhanh)`);
      factors.push({
        code: "am-dong",
        label: `\xC1m \u0110\u1ED9ng (ng\xE0y ${dayChi} xung h\xE0o v\u01B0\u1EE3ng ${line.chi})`,
        delta: SCORE.amDong,
        category: "day",
        lineIndex: line.index
      });
    } else if (line.isXungKhong) {
      score += 0.5;
      notes.push(`Xung Kh\xF4ng t\u1EAFc th\u1EF1c: ng\xE0y ${dayChi} xung \u0111\xE1nh th\u1EE9c h\xE0o Kh\xF4ng ${line.chi} (+0.5)`);
      factors.push({
        code: "xung-khong",
        label: `Xung Kh\xF4ng t\u1EAFc th\u1EF1c (${dayChi} xung ${line.chi})`,
        delta: 0.5,
        category: "day",
        lineIndex: line.index
      });
    } else if (line.isXungTan) {
      score += SCORE.xungTan;
      notes.push(`Xung T\xE1n (Nh\u1EADt Ph\xE1): h\xE0o \u0111\u1ED9ng suy y\u1EBFu b\u1ECB ng\xE0y ${dayChi} xung tan r\xE3 (${SCORE.xungTan})`);
      factors.push({
        code: "xung-tan",
        label: `Xung T\xE1n / Nh\u1EADt Ph\xE1 (${dayChi} xung h\xE0o \u0111\u1ED9ng suy ${line.chi})`,
        delta: SCORE.xungTan,
        category: "day",
        lineIndex: line.index
      });
    } else if (line.isXungKhoi) {
      score += SCORE.xungKhoi;
      notes.push(`Xung Kh\u1EDFi / K\xEDch \u0110\u1ED9ng: h\xE0o \u0111\u1ED9ng v\u01B0\u1EE3ng g\u1EB7p ng\xE0y ${dayChi} xung g\xE2y x\xE1o \u0111\u1ED9ng nhanh (${SCORE.xungKhoi})`);
      factors.push({
        code: "xung-khoi",
        label: `Xung Kh\u1EDFi / K\xEDch \u0110\u1ED9ng (${dayChi} xung h\xE0o \u0111\u1ED9ng v\u01B0\u1EE3ng ${line.chi})`,
        delta: SCORE.xungKhoi,
        category: "day",
        lineIndex: line.index
      });
    } else {
      score += SCORE.nhatPha;
      notes.push(`Nh\u1EADt Ph\xE1: h\xE0o t\u0129nh suy (${line.vuongSuy}) b\u1ECB ng\xE0y ${dayChi} xung v\u1EE1 (${SCORE.nhatPha})`);
      factors.push({
        code: "nhat-pha",
        label: `Nh\u1EADt Ph\xE1 (${dayChi} xung h\xE0o suy ${line.chi})`,
        delta: SCORE.nhatPha,
        category: "day",
        lineIndex: line.index
      });
    }
  } else if (dayChi) {
    const dRel = relation(el, elementOf(dayChi));
    if (line.chi === dayChi) {
      score += SCORE.day.same;
      notes.push(`Nh\u1EADt th\u1EA7n ${dayChi} tr\xF9ng chi h\xE0o (+${SCORE.day.same})`);
      factors.push({
        code: "day-same",
        label: `Tr\u1ECB Nh\u1EADt (${dayChi} l\xE2m chi h\xE0o)`,
        delta: SCORE.day.same,
        category: "day",
        lineIndex: line.index
      });
    } else if (dRel) {
      const delta = SCORE.day[dRel];
      score += delta;
      notes.push(`Ng\xE0y ${dayChi} ${REL_TEXT[dRel]} (${delta > 0 ? `+${delta}` : delta})`);
      factors.push({
        code: `day-${dRel}`,
        label: `Nh\u1EADt th\u1EA7n ${dayChi} (${REL_TEXT[dRel]})`,
        delta,
        category: "day",
        lineIndex: line.index
      });
    }
  }
  return { score: roundScore(score), notes, factors };
}
function pickDungThan(enrichedLines, result, dungThan, monthChi, dayChi) {
  if (dungThan === "Th\u1EBF") {
    const l = enrichedLines.find((x) => x.isThe);
    return { kind: "the", candidates: l ? [l] : [] };
  }
  const candidates = enrichedLines.filter((l) => l.lucThan === dungThan);
  if (candidates.length) return { kind: "present", candidates };
  const hidden = Object.entries(result.phucThanMap || {}).find(([, p]) => p.lucThan === dungThan);
  if (hidden) {
    const idx = Number(hidden[0]);
    const fly = enrichedLines.find((l) => l.index === idx);
    const p = hidden[1];
    const hiddenEnriched = enrichLine(
      {
        ...p,
        index: idx,
        chi: p.chi,
        element: p.element || elementOf(p.chi),
        lucThan: p.lucThan,
        moving: false,
        isMoving: false,
        isHidden: true,
        isPhucThan: true,
        flyChi: fly?.chi || null,
        phiChi: fly?.chi || null,
        phiElement: fly?.element || null,
        phiLucThan: fly?.lucThan || null,
        phiVuongSuy: fly?.vuongSuy || null
      },
      result,
      monthChi,
      dayChi,
      null
    );
    return { kind: "hidden", candidates: [hiddenEnriched], phiLine: fly || null };
  }
  return { kind: "missing", candidates: [], phiLine: null };
}
function chooseBest(candidates, monthChi, dayChi) {
  return candidates.map((l) => ({ line: l, ...scoreBaseStrength(l, monthChi, dayChi) })).sort(
    (a, b) => (b.line.isMoving || b.line.isAmDong ? 1 : 0) - (a.line.isMoving || a.line.isAmDong ? 1 : 0) || b.score - a.score
  )[0];
}
function isUsableActiveLine(line) {
  if (!line || !line.isMoving && !line.isAmDong) return false;
  if (line.isNguyetPha && !line.hasRescue) return false;
  if (line.isNhatPha || line.isXungTan) return false;
  if (line.isHoaTuyet || line.isHoiDauKhac || line.isHoaThoai) return false;
  if (line.isEffectiveVoid && !line.isSeasonallyStrong && !line.isMoving) return false;
  return true;
}
function isEligibleForTamHop(line) {
  if (!line || !line.isMoving) return false;
  if (line.isHoaThoai) return false;
  if ((line.isNhatPha || line.isXungTan || line.isNguyetPha) && !line.hasRescue) return false;
  if (line.isHoaTuyet) return false;
  return true;
}
function detectTamHopCucs(enrichedLines, monthChi, dayChi, targetElement, targetLabel) {
  const eligibleMoving = enrichedLines.filter(isEligibleForTamHop);
  const results = [];
  for (const cuc of TAM_HOP_CUCS) {
    const [b1, b2, b3] = cuc.branches;
    let matched = null;
    const l1 = eligibleMoving.find((l) => l.chi === b1);
    const l2 = eligibleMoving.find((l) => l.chi === b2 && l.index !== l1?.index);
    const l3 = eligibleMoving.find(
      (l) => l.chi === b3 && l.index !== l1?.index && l.index !== l2?.index
    );
    if (l1 && l2 && l3) {
      matched = {
        formationType: "three-moving",
        formationLabelVi: "Tam h\xE0o \u0111\u1ED3ng \u0111\u1ED9ng k\u1EBFt c\u1EE5c",
        participatingLines: [l1.index, l2.index, l3.index].sort((a, b) => a - b)
      };
    }
    if (!matched) {
      const pairs = [
        [b1, b2, b3],
        [b1, b3, b2],
        [b2, b3, b1]
      ];
      for (const [mA, mB, missing] of pairs) {
        const lineA = eligibleMoving.find((l) => l.chi === mA);
        const lineB = eligibleMoving.find((l) => l.chi === mB && l.index !== lineA?.index);
        if (lineA && lineB && (dayChi === missing || monthChi === missing)) {
          const fillSource = dayChi === missing ? `Nh\u1EADt th\u1EA7n ${dayChi}` : `Nguy\u1EC7t ki\u1EBFn ${monthChi}`;
          matched = {
            formationType: "two-moving-plus-stem-branch",
            formationLabelVi: `Nh\u1ECB \u0111\u1ED9ng h\u1EE3p ${fillSource} th\xE0nh c\u1EE5c`,
            participatingLines: [lineA.index, lineB.index].sort((a, b) => a - b)
          };
          break;
        }
      }
    }
    if (!matched) {
      for (const [idxA, idxB, scopeLabel] of [
        [1, 3, "N\u1ED9i qu\xE1i (h\xE0o 1 & 3)"],
        [4, 6, "Ngo\u1EA1i qu\xE1i (h\xE0o 4 & 6)"]
      ]) {
        const lineA = eligibleMoving.find((l) => l.index === idxA);
        const lineB = eligibleMoving.find((l) => l.index === idxB);
        if (!lineA || !lineB) continue;
        const aBranches = [lineA.chi, lineA.changedChi].filter(Boolean);
        const bBranches = [lineB.chi, lineB.changedChi].filter(Boolean);
        const aTouches = aBranches.some((x) => cuc.branches.includes(x));
        const bTouches = bBranches.some((x) => cuc.branches.includes(x));
        const hasChangedContribution = cuc.branches.includes(lineA.changedChi) || cuc.branches.includes(lineB.changedChi);
        const pool = new Set([...aBranches, ...bBranches, dayChi, monthChi].filter(Boolean));
        if (aTouches && bTouches && hasChangedContribution && cuc.branches.every((br) => pool.has(br))) {
          matched = {
            formationType: "inner-outer-change",
            formationLabelVi: `${scopeLabel} \u0111\u1ED9ng bi\u1EBFn h\xF3a h\u1EE3p c\u1EE5c`,
            participatingLines: [idxA, idxB]
          };
          break;
        }
      }
    }
    if (matched) {
      const rel = targetElement ? relation(targetElement, cuc.element) : null;
      let delta = 0;
      let effectVi = "";
      if (rel === "sinhHao") {
        delta = SCORE.tamHopSinh;
        effectVi = `sinh tr\u1EE3 m\u1EA1nh m\u1EBD cho ${targetLabel} (+${delta})`;
      } else if (rel === "same") {
        delta = SCORE.tamHopSame;
        effectVi = `t\u1EF7 h\xF2a ti\u1EBFp s\u1EE9c b\u1EC1n v\u1EEFng cho ${targetLabel} (+${delta})`;
      } else if (rel === "khacHao") {
        delta = SCORE.tamHopKhac;
        effectVi = `h\u1EE3p l\u1EF1c kh\u1EAFc ch\u1EBF ${targetLabel} (${delta})`;
      } else if (rel === "haoSinh") {
        delta = -1;
        effectVi = `l\xE0m ti\u1EBFt kh\xED ${targetLabel} (-1)`;
      } else if (rel === "haoKhac") {
        delta = 0.5;
        effectVi = `\u0111\u1EC3 ${targetLabel} ch\u1EBF ph\u1EE5c thu ho\u1EA1ch (+0.5)`;
      }
      results.push({
        id: cuc.id,
        element: cuc.element,
        branches: cuc.branches,
        labelVi: cuc.labelVi,
        labelEn: cuc.labelEn,
        formationType: matched.formationType,
        formationLabelVi: matched.formationLabelVi,
        participatingLines: matched.participatingLines,
        relationToDT: rel,
        delta,
        summaryVi: `${cuc.labelVi} (${matched.formationLabelVi}, h\xE0o ${matched.participatingLines.join(" & ")}) \u2192 ${effectVi}.`
      });
    }
  }
  return results;
}
function analyzeTheUng(enrichedLines, topicKey, topicObj, dungThan) {
  const theLine = enrichedLines.find((l) => l.isThe) || null;
  const ungLine = enrichedLines.find((l) => l.isUng) || null;
  if (!theLine || !ungLine) return null;
  const elRel = relation(theLine.element, ungLine.element);
  const isLucHop = LUC_HOP[theLine.chi] === ungLine.chi;
  const isLucXung = LUC_XUNG[theLine.chi] === ungLine.chi;
  const isSameBranch = theLine.chi === ungLine.chi;
  let delta = 0;
  const parts = [
    `Th\u1EBF h\xE0o ${theLine.index} (${theLine.lucThan} ${theLine.chi}-${theLine.element}) vs \u1EE8ng h\xE0o ${ungLine.index} (${ungLine.lucThan} ${ungLine.chi}-${ungLine.element})`
  ];
  if (isLucHop) parts.push("Th\u1EBF \u2013 \u1EE8ng L\u1EE5c H\u1EE3p (d\u1EC5 g\u1EAFn k\u1EBFt, \u0111\u1ED3ng thu\u1EADn)");
  else if (isLucXung) parts.push("Th\u1EBF \u2013 \u1EE8ng L\u1EE5c Xung (d\u1EC5 b\u1EA5t \u0111\u1ED3ng, va ch\u1EA1m ho\u1EB7c xa c\xE1ch)");
  if (elRel === "sinhHao") parts.push("\u1EE8ng sinh Th\u1EBF (\u0111\u1ED1i ph\u01B0\u01A1ng/ho\xE0n c\u1EA3nh h\u01B0\u1EDBng v\u1EC1 tr\u1EE3 l\u1EF1c cho ta)");
  else if (elRel === "haoSinh") parts.push("Th\u1EBF sinh \u1EE8ng (ta ch\u1EE7 \u0111\u1ED9ng nh\u01B0\u1EDDng nh\u1ECBn, b\u1ECF t\xE2m s\u1EE9c v\xEC \u0111\u1ED1i ph\u01B0\u01A1ng)");
  else if (elRel === "same") parts.push("Th\u1EBF \u2013 \u1EE8ng t\u1EF7 h\xF2a (\u0111\xF4i b\xEAn ngang s\u1EE9c)");
  else if (elRel === "haoKhac") parts.push("Th\u1EBF kh\u1EAFc \u1EE8ng (ta n\u1EAFm th\u1EBF ch\u1EE7 \u0111\u1ED9ng ki\u1EC3m so\xE1t)");
  else if (elRel === "khacHao") parts.push("\u1EE8ng kh\u1EAFc Th\u1EBF (\u0111\u1ED1i ph\u01B0\u01A1ng/ngo\u1EA1i c\u1EA3nh g\xE2y \xE1p l\u1EF1c l\xEAn ta)");
  if (topicObj.interpersonal) {
    if (topicKey === "love" || topicKey === "love_f" || topicKey === "siblings") {
      if (isLucHop) delta += 1;
      if (isLucXung) delta -= 1;
      if (elRel === "sinhHao") delta += 1;
      else if (elRel === "same") delta += 0.5;
      else if (elRel === "khacHao") delta -= 1;
      else if (elRel === "haoKhac") delta -= 0.5;
    } else if (topicKey === "lawsuit") {
      if (elRel === "haoKhac") delta += 1;
      else if (elRel === "khacHao") delta -= 1.5;
      else if (elRel === "sinhHao") delta += 0.5;
      if (isLucHop) delta += 0.5;
    } else {
      if (isLucHop) delta += 0.5;
      if (isLucXung) delta -= 0.5;
      if (elRel === "sinhHao") delta += 0.5;
      else if (elRel === "khacHao") delta -= 0.5;
      else if (topicKey === "wealth" && elRel === "haoKhac") delta += 0.5;
    }
  }
  let theBrokenPenalty = 0;
  if (dungThan !== "Th\u1EBF" && (theLine.isNguyetPha || theLine.isNhatPha) && !theLine.hasRescue) {
    theBrokenPenalty = -1;
    delta += theBrokenPenalty;
    parts.push("L\u01B0u \xFD: H\xE0o Th\u1EBF b\u1ECB Ph\xE1, b\u1EA3n th\xE2n c\u1EA7n c\u1EE7ng c\u1ED1 n\u1ED9i l\u1EF1c m\u1EDBi \u0111\xF3n nh\u1EADn \u0111\u01B0\u1EE3c k\u1EBFt qu\u1EA3");
  }
  return {
    theIndex: theLine.index,
    theChi: theLine.chi,
    theElement: theLine.element,
    theLucThan: theLine.lucThan,
    ungIndex: ungLine.index,
    ungChi: ungLine.chi,
    ungElement: ungLine.element,
    ungLucThan: ungLine.lucThan,
    elementRelation: elRel,
    isLucHop,
    isLucXung,
    isSameBranch,
    interpersonalTopic: Boolean(topicObj.interpersonal),
    theBrokenPenalty,
    delta: roundScore(delta),
    summaryVi: `${parts.join("; ")}.`
  };
}
function analyzeLucHao(result, topicKey = "general") {
  if (!result?.lines || result.lines.length < 6) return null;
  const resolvedKey = resolveTopicKey(topicKey);
  const canonicalTopic = TOPICS[topicKey] ? topicKey : resolvedKey;
  const topic = TOPICS[resolvedKey] || TOPICS.general;
  const monthChi = result.canChi?.thangChi || null;
  const dayChi = result.ngayChi || result.canChi?.ngayChi || null;
  const palaceElement = result.palaceElement || null;
  const rawMovingElements = (result.lines || []).filter((l) => l.moving || l.isMoving).map((l) => ({ index: l.index, element: l.element || elementOf(l.chi) }));
  const hasMovingGenerator = (targetEl, selfIndex) => rawMovingElements.some(
    (m) => m.index !== selfIndex && relation(targetEl, m.element) === "sinhHao"
  );
  const enrichedLines = result.lines.map(
    (l) => enrichLine(l, result, monthChi, dayChi, hasMovingGenerator)
  );
  const steps = [];
  const factors = [];
  const movingInteractions = [];
  const pick = pickDungThan(enrichedLines, result, topic.dungThan, monthChi, dayChi);
  const picked = pick.candidates.length ? chooseBest(pick.candidates, monthChi, dayChi) : null;
  const dungLine = picked?.line || null;
  const dungThanName = topic.dungThan === "Th\u1EBF" ? `H\xE0o Th\u1EBF${dungLine?.lucThan ? ` (${dungLine.lucThan})` : ""}` : topic.dungThan;
  let f1;
  if (pick.kind === "the") {
    f1 = `H\u1ECFi vi\u1EC7c chung/b\u1EA3n th\xE2n n\xEAn l\u1EA5y h\xE0o Th\u1EBF (h\xE0o ${dungLine?.index}, ${dungLine?.chi}-${dungLine?.element}) l\xE0m D\u1EE5ng Th\u1EA7n.`;
  } else if (pick.kind === "present") {
    f1 = `D\u1EE5ng Th\u1EA7n l\xE0 ${topic.dungThan}. Qu\u1EBB c\xF3 ${pick.candidates.length} h\xE0o ${topic.dungThan}` + (pick.candidates.length > 1 ? `; ch\u1ECDn h\xE0o ${dungLine.index} (${dungLine.chi}-${dungLine.element}) v\xEC ${dungLine.isMoving ? "\u0111ang \u0111\u1ED9ng" : dungLine.isAmDong ? "\u0111ang \xC1m \u0110\u1ED9ng" : "v\u01B0\u1EE3ng kh\xED nh\u1EA5t"}.` : `: h\xE0o ${dungLine.index} (${dungLine.chi}-${dungLine.element}).`);
  } else if (pick.kind === "hidden") {
    f1 = `D\u1EE5ng Th\u1EA7n ${topic.dungThan} kh\xF4ng l\u1ED9 tr\xEAn qu\u1EBB, \u1EA9n ph\u1EE5c d\u01B0\u1EDBi h\xE0o ${dungLine.index} \u2014 Phi Th\u1EA7n ${pick.phiLine?.lucThan || ""} (${pick.phiLine?.chi || "?"}) \u0111\xE8 tr\xEAn Ph\u1EE5c Th\u1EA7n ${dungLine.chi}-${dungLine.element}.`;
  } else {
    f1 = `Qu\u1EBB kh\xF4ng c\xF3 ${topic.dungThan} c\u1EA3 l\u1ED9 l\u1EABn ph\u1EE5c: vi\u1EC7c kh\xF3 c\xF3 k\u1EBFt qu\u1EA3 r\xF5 r\xE0ng.`;
  }
  steps.push({
    id: "dung-than",
    title: "Ch\u1ECDn D\u1EE5ng Th\u1EA7n",
    finding: f1,
    why: `Ch\u1EE7 \u0111\u1EC1 "${topic.label}" d\xF9ng ${topic.dungThan} l\xE0m t\xE2m \u0111i\u1EC3m. M\u1ECDi sinh kh\u1EAFc c\u1EE7a Nh\u1EADt, Nguy\u1EC7t v\xE0 h\xE0o \u0111\u1ED9ng \u0111\u1EC1u quy v\u1EC1 h\xE0o n\xE0y.`,
    refs: sanitizeRefs(dungLine ? [dungLine.index] : []),
    glossary: [
      topic.dungThan === "Th\u1EBF" ? "the" : topic.dungThan,
      ...pick.kind === "hidden" ? ["phucThan"] : []
    ]
  });
  const amDongLines = enrichedLines.filter((l) => l.isAmDong);
  const nhatPhaLines = enrichedLines.filter((l) => l.isNhatPha);
  const xungKhoiLines = enrichedLines.filter((l) => l.isXungKhoi);
  const hopTruLines = [];
  const timeExtra = [];
  if (amDongLines.length) {
    timeExtra.push(
      `\xC1m \u0110\u1ED9ng: ${amDongLines.map((l) => `h\xE0o ${l.index} (${l.lucThan} ${l.chi})`).join(", ")}`
    );
  }
  if (nhatPhaLines.length) {
    timeExtra.push(
      `Nh\u1EADt Ph\xE1/Xung T\xE1n: ${nhatPhaLines.map((l) => `h\xE0o ${l.index} (${l.lucThan} ${l.chi})`).join(", ")}`
    );
  }
  const gl2 = ["nguyetKien", "nhatThan"];
  if (amDongLines.length) gl2.push("amDong");
  if (nhatPhaLines.length) gl2.push("nhatPha");
  steps.push({
    id: "thoi-gian",
    title: "Xem Nguy\u1EC7t ki\u1EBFn v\xE0 Nh\u1EADt th\u1EA7n",
    finding: `Th\xE1ng ${monthChi || "?"}, ng\xE0y ${result.ngayCan || ""} ${dayChi || "?"} (Tu\u1EA7n Kh\xF4ng: ${(result.khongVong || []).join(", ") || "kh\xF4ng c\xF3"}).` + (timeExtra.length ? ` ${timeExtra.join(" \xB7 ")}.` : ""),
    why: "Nguy\u1EC7t ki\u1EBFn c\u1EA7m quy\u1EC1n v\u01B0\u1EE3ng suy trong th\xE1ng; Nh\u1EADt th\u1EA7n k\xEDch ho\u1EA1t \xC1m \u0110\u1ED9ng n\u1EBFu h\xE0o v\u01B0\u1EE3ng, ho\u1EB7c \u0111\xE1nh Nh\u1EADt Ph\xE1 n\u1EBFu h\xE0o suy.",
    refs: sanitizeRefs([...amDongLines.map((l) => l.index), ...nhatPhaLines.map((l) => l.index)]),
    glossary: gl2
  });
  let total = 0;
  let phucPhiDetail = null;
  let chainSummary = null;
  let tamHopCucs = [];
  let moDiagnostics = {
    tombChi: null,
    isNhapNhatMo: false,
    isHoaMo: false,
    isNhapDongMo: false,
    isHoaTuyet: false,
    summaryVi: "",
    items: []
  };
  if (!dungLine) {
    total -= 3;
    factors.push({
      code: "missing-dt",
      label: "Khuy\u1EBFt D\u1EE5ng Th\u1EA7n (c\u1EA3 l\u1ED9 l\u1EABn ph\u1EE5c)",
      delta: -3,
      category: "dung-than",
      lineIndex: null
    });
    steps.push({
      id: "vuong-suy",
      title: "V\u01B0\u1EE3ng / Suy c\u1EE7a D\u1EE5ng Th\u1EA7n",
      finding: "Kh\xF4ng c\xF3 D\u1EE5ng Th\u1EA7n \u0111\u1EC3 ch\u1EA5m \u0111i\u1EC3m kh\xED l\u1EF1c.",
      why: "",
      refs: [],
      glossary: []
    });
    steps.push({
      id: "dong-tinh",
      title: "H\xE0o \u0111\u1ED9ng v\xE0 bi\u1EBFn h\xF3a",
      finding: "D\u1EE5ng Th\u1EA7n khuy\u1EBFt v\u1EAFng n\xEAn ch\u01B0a x\xE9t bi\u1EBFn h\xF3a.",
      why: "",
      refs: [],
      glossary: ["moving"]
    });
    steps.push({
      id: "tuan-khong",
      title: "Tu\u1EA7n Kh\xF4ng & M\u1ED9 Kh\u1ED1",
      finding: "Kh\xF4ng c\xF3 D\u1EE5ng Th\u1EA7n.",
      why: "",
      refs: [],
      glossary: ["khongVong"]
    });
  } else {
    total += picked.score;
    factors.push(...picked.factors);
    const notes3 = [...picked.notes];
    const gl3 = ["nguyetKien", "nhatThan"];
    if (dungLine.isAmDong) gl3.push("amDong");
    if (dungLine.isNhatPha) gl3.push("nhatPha");
    if (dungLine.isHopKhoi && !dungLine.isHidden) {
      total += SCORE.hopKhoiDT;
      notes3.push(`Nh\u1EADt th\u1EA7n ${dayChi} L\u1EE5c H\u1EE3p v\u1EDBi ${dungLine.chi} \u2192 H\u1EE3p Kh\u1EDFi tr\u1EE3 v\u01B0\u1EE3ng (+${SCORE.hopKhoiDT})`);
      factors.push({
        code: "hop-khoi-dt",
        label: `Nh\u1EADt H\u1EE3p Kh\u1EDFi (${dayChi} h\u1EE3p ${dungLine.chi})`,
        delta: SCORE.hopKhoiDT,
        category: "day",
        lineIndex: dungLine.index
      });
    }
    if (pick.kind === "hidden" && pick.phiLine) {
      gl3.push("phucThan");
      const phi = pick.phiLine;
      const ppRel = relation(dungLine.element, phi.element);
      const dayClashesOrOvercomesPhi = Boolean(
        dayChi && (LUC_XUNG[phi.chi] === dayChi || relation(phi.element, elementOf(dayChi)) === "khacHao")
      );
      const monthClashesOrOvercomesPhi = Boolean(
        monthChi && (LUC_XUNG[phi.chi] === monthChi || relation(phi.element, elementOf(monthChi)) === "khacHao")
      );
      const isRescued = dayClashesOrOvercomesPhi || monthClashesOrOvercomesPhi;
      let ppDelta = 0;
      let ppSummary = "";
      let relationType = ppRel || "other";
      let rescueDetailVi = "";
      if (ppRel === "sinhHao") {
        ppDelta = SCORE.phiSinhPhuc;
        ppSummary = `Phi sinh Ph\u1EE5c: Phi Th\u1EA7n ${phi.lucThan} (${phi.chi}-${phi.element}) sinh d\u01B0\u1EE1ng Ph\u1EE5c Th\u1EA7n ${dungLine.lucThan} (${dungLine.chi}) \u2014 \u1EA9n nh\u01B0ng c\xF3 ngu\u1ED3n nu\xF4i, ch\u1EDD ng\xE0y xu\u1EA5t l\u1ED9 (+${ppDelta})`;
      } else if (ppRel === "khacHao") {
        if (isRescued) {
          ppDelta = SCORE.phiKhacPhucRescued;
          const rescuer = dayClashesOrOvercomesPhi ? `Nh\u1EADt th\u1EA7n ${dayChi}` : `Nguy\u1EC7t ki\u1EBFn ${monthChi}`;
          rescueDetailVi = `${rescuer} xung kh\u1EAFc Phi Th\u1EA7n ${phi.chi}`;
          ppSummary = `Nh\u1EADt/Nguy\u1EC7t xung kh\u1EAFc Phi Th\u1EA7n (${phi.chi}), gi\u1EA3i c\u1EE9u Ph\u1EE5c Th\u1EA7n (${dungLine.chi}) l\u1ED9 di\u1EC7n (+${ppDelta})`;
        } else {
          ppDelta = SCORE.phiKhacPhuc;
          ppSummary = `Phi kh\u1EAFc Ph\u1EE5c: Phi Th\u1EA7n ${phi.lucThan} (${phi.chi}-${phi.element}) \u0111\xE8 kh\u1EAFc Ph\u1EE5c Th\u1EA7n ${dungLine.chi} v\xE0 ch\u01B0a c\xF3 Nh\u1EADt/Nguy\u1EC7t xung ph\xE1 Phi (${ppDelta})`;
        }
      } else if (ppRel === "haoSinh") {
        ppDelta = SCORE.phucSinhPhi;
        ppSummary = `Ph\u1EE5c sinh Phi: Ph\u1EE5c Th\u1EA7n ${dungLine.chi} b\u1ECB Phi Th\u1EA7n ${phi.chi} r\xFAt kh\xED (ti\u1EBFt kh\xED: ${ppDelta})`;
      } else if (ppRel === "haoKhac") {
        ppDelta = SCORE.phucKhacPhi;
        ppSummary = `Ph\u1EE5c kh\u1EAFc Phi: Ph\u1EE5c Th\u1EA7n ${dungLine.chi} ph\u1EA3i t\u1EF1 hao s\u1EE9c kh\u1EAFc Phi Th\u1EA7n ${phi.chi} \u0111\u1EC3 v\u01B0\u01A1n ra (${ppDelta})`;
      } else if (ppRel === "same") {
        ppDelta = 0.5;
        ppSummary = `Phi \u2013 Ph\u1EE5c t\u1EF7 h\xF2a (${phi.chi} & ${dungLine.chi} \u0111\u1ED3ng h\xE0nh t\u01B0\u01A1ng tr\u1EE3: +0.5)`;
      }
      total += ppDelta;
      notes3.push(ppSummary);
      factors.push({
        code: `phuc-phi-${relationType}`,
        label: isRescued && ppRel === "khacHao" ? "Xung Phi c\u1EE9u Ph\u1EE5c" : "Quan h\u1EC7 Phi \u2013 Ph\u1EE5c",
        delta: ppDelta,
        category: "phuc-than",
        lineIndex: dungLine.index
      });
      phucPhiDetail = {
        hiddenIndex: dungLine.index,
        phucChi: dungLine.chi,
        phucElement: dungLine.element,
        phucLucThan: dungLine.lucThan,
        phiChi: phi.chi,
        phiElement: phi.element,
        phiLucThan: phi.lucThan,
        phiVuongSuy: phi.vuongSuy,
        relationType,
        isRescuedByDayMonth: isRescued,
        rescueDetailVi,
        delta: ppDelta,
        summaryVi: `${ppSummary}.`
      };
    }
    steps.push({
      id: "vuong-suy",
      title: "V\u01B0\u1EE3ng / Suy c\u1EE7a D\u1EE5ng Th\u1EA7n",
      finding: notes3.length ? `${notes3.join("; ")}. \u0110i\u1EC3m n\u1EC1n: ${roundScore(total)}.` : "Kh\xF4ng c\xF3 t\xE1c \u0111\u1ED9ng \u0111\u1EB7c bi\u1EC7t t\u1EEB th\xE1ng v\xE0 ng\xE0y.",
      why: "D\u1EE5ng Th\u1EA7n \u0111\u1EAFc l\u1EC7nh th\xE1ng (V\u01B0\u1EE3ng/T\u01B0\u1EDBng), \u0111\u01B0\u1EE3c Nh\u1EADt sinh ho\u1EB7c \xC1m \u0110\u1ED9ng l\xE0 h\u1EEFu l\u1EF1c; g\u1EB7p Nguy\u1EC7t Ph\xE1, Nh\u1EADt Ph\xE1 ho\u1EB7c b\u1ECB Phi Th\u1EA7n \u0111\xE8 kh\u1EAFc l\xE0 suy t\u1ED5n.",
      refs: sanitizeRefs([dungLine.index]),
      glossary: [...new Set(gl3)]
    });
    const notes4 = [];
    const gl4 = ["moving"];
    const dEl = dungLine.element;
    if (dungLine.isMoving && dungLine.changedChi) {
      if (dungLine.isHoiDauSinh) {
        total += SCORE.hoiDauSinh;
        notes4.push(`H\u1ED3i \u0110\u1EA7u Sinh: ${dungLine.chi} bi\u1EBFn ${dungLine.changedChi} (+${SCORE.hoiDauSinh}).`);
        gl4.push("hoiDauSinh");
        factors.push({
          code: "hoi-dau-sinh",
          label: `D\u1EE5ng Th\u1EA7n H\u1ED3i \u0110\u1EA7u Sinh (${dungLine.chi} \u2192 ${dungLine.changedChi})`,
          delta: SCORE.hoiDauSinh,
          category: "change",
          lineIndex: dungLine.index
        });
      } else if (dungLine.isHoiDauKhac) {
        total += SCORE.hoiDauKhac;
        notes4.push(`H\u1ED3i \u0110\u1EA7u Kh\u1EAFc: ${dungLine.chi} bi\u1EBFn ${dungLine.changedChi} (${SCORE.hoiDauKhac}).`);
        gl4.push("hoiDauKhac");
        factors.push({
          code: "hoi-dau-khac",
          label: `D\u1EE5ng Th\u1EA7n H\u1ED3i \u0110\u1EA7u Kh\u1EAFc (${dungLine.chi} \u2192 ${dungLine.changedChi})`,
          delta: SCORE.hoiDauKhac,
          category: "change",
          lineIndex: dungLine.index
        });
      }
      if (dungLine.isHoaTien) {
        total += SCORE.hoaTien;
        notes4.push(`H\xF3a Ti\u1EBFn Th\u1EA7n (${dungLine.chi} \u2192 ${dungLine.changedChi}: +${SCORE.hoaTien}).`);
        gl4.push("hoaTien");
        factors.push({
          code: "hoa-tien",
          label: `D\u1EE5ng Th\u1EA7n H\xF3a Ti\u1EBFn Th\u1EA7n (${dungLine.chi} \u2192 ${dungLine.changedChi})`,
          delta: SCORE.hoaTien,
          category: "change",
          lineIndex: dungLine.index
        });
      } else if (dungLine.isHoaThoai) {
        total += SCORE.hoaThoai;
        notes4.push(`H\xF3a Tho\xE1i Th\u1EA7n (${dungLine.chi} \u2192 ${dungLine.changedChi}: ${SCORE.hoaThoai}).`);
        gl4.push("hoaThoai");
        factors.push({
          code: "hoa-thoai",
          label: `D\u1EE5ng Th\u1EA7n H\xF3a Tho\xE1i Th\u1EA7n (${dungLine.chi} \u2192 ${dungLine.changedChi})`,
          delta: SCORE.hoaThoai,
          category: "change",
          lineIndex: dungLine.index
        });
      }
      if (dungLine.isHopTru) {
        total += SCORE.hopTruDT;
        notes4.push(
          `H\u1EE3p Tr\u1EE5: D\u1EE5ng Th\u1EA7n \u0111\u1ED9ng b\u1ECB ${dungLine.hopSource} ${dungLine.hopPartnerChi} L\u1EE5c H\u1EE3p n\xEDu gi\u1EEF (${SCORE.hopTruDT}, \u0111\u1EE3i ng\xE0y Xung H\u1EE3p m\u1EDBi \u1EE9ng).`
        );
        gl4.push("hopTru");
        factors.push({
          code: "hop-tru-dt",
          label: `D\u1EE5ng Th\u1EA7n H\u1EE3p Tr\u1EE5 (${dungLine.chi} h\u1EE3p ${dungLine.hopPartnerChi})`,
          delta: SCORE.hopTruDT,
          category: "hop-tru",
          lineIndex: dungLine.index
        });
        hopTruLines.push({
          index: dungLine.index,
          lucThan: dungLine.lucThan,
          chi: dungLine.chi,
          partnerChi: dungLine.hopPartnerChi,
          source: dungLine.hopSource,
          roleToDT: "D\u1EE5ng Th\u1EA7n",
          isKyThanBound: false,
          summaryVi: `H\xE0o ${dungLine.index} (${dungLine.lucThan} ${dungLine.chi}) \u0111\u1ED9ng g\u1EB7p ${dungLine.hopSource} ${dungLine.hopPartnerChi} H\u1EE3p Tr\u1EE5 \u2192 s\u1EF1 vi\u1EC7c tr\xEC ho\xE3n \u0111\u1EBFn ng\xE0y Xung H\u1EE3p.`
        });
      }
      movingInteractions.push({
        index: dungLine.index,
        lucThan: dungLine.lucThan,
        chi: dungLine.chi,
        changedChi: dungLine.changedChi,
        role: "D\u1EE5ng Th\u1EA7n",
        isAmDong: false,
        isHopTru: dungLine.isHopTru,
        summaryVi: `H\xE0o ${dungLine.index} (${dungLine.lucThan} ${dungLine.chi} \u2192 ${dungLine.changedChi}): D\u1EE5ng Th\u1EA7n ph\xE1t \u0111\u1ED9ng.`
      });
    } else if (dungLine.isAmDong) {
      notes4.push(`D\u1EE5ng Th\u1EA7n ${dungLine.chi} \xC1m \u0110\u1ED9ng (chuy\u1EC3n bi\u1EBFn r\u1EA5t nhanh).`);
      movingInteractions.push({
        index: dungLine.index,
        lucThan: dungLine.lucThan,
        chi: dungLine.chi,
        changedChi: null,
        role: "D\u1EE5ng Th\u1EA7n",
        isAmDong: true,
        isHopTru: false,
        summaryVi: `H\xE0o ${dungLine.index} (${dungLine.lucThan} ${dungLine.chi}): D\u1EE5ng Th\u1EA7n \xC1m \u0110\u1ED9ng.`
      });
    }
    const nguyenThanEl = WU_XING[dEl]?.generatedBy || null;
    const kyThanEl = WU_XING[dEl]?.overcomeBy || null;
    const cuuThanEl = WU_XING[dEl]?.overcomes || null;
    const tietThanEl = WU_XING[dEl]?.generates || null;
    const roleNameOf = (el) => {
      if (!el) return "Kh\xE1c";
      if (el === nguyenThanEl) return "Nguy\xEAn Th\u1EA7n";
      if (el === kyThanEl) return "K\u1EF5 Th\u1EA7n";
      if (el === cuuThanEl) return "C\u1EEBu Th\u1EA7n";
      if (el === tietThanEl) return "Ti\u1EBFt Th\u1EA7n";
      return "T\u1EF7 Tr\u1EE3";
    };
    const otherActive = enrichedLines.filter(
      (l) => (l.isMoving || l.isAmDong) && (dungLine.isHidden || l.index !== dungLine.index)
    );
    for (const l of otherActive) {
      const role = roleNameOf(l.element);
      if (l.isHopTru) {
        gl4.push("hopTru");
        const isKy = role === "K\u1EF5 Th\u1EA7n";
        hopTruLines.push({
          index: l.index,
          lucThan: l.lucThan,
          chi: l.chi,
          partnerChi: l.hopPartnerChi,
          source: l.hopSource,
          roleToDT: role,
          isKyThanBound: isKy,
          summaryVi: isKy ? `H\xE0o ${l.index} (K\u1EF5 Th\u1EA7n ${l.lucThan} ${l.chi}) \u0111\u1ED9ng nh\u01B0ng b\u1ECB ${l.hopSource} ${l.hopPartnerChi} H\u1EE3p Tr\u1EE5 n\xEAn t\u1EA1m th\u1EDDi b\u1ECB tr\xF3i, gi\u1EA3m s\u1EE9c kh\u1EAFc D\u1EE5ng Th\u1EA7n.` : `H\xE0o ${l.index} (${role} ${l.lucThan} ${l.chi}) b\u1ECB ${l.hopSource} ${l.hopPartnerChi} H\u1EE3p Tr\u1EE5.`
        });
      }
      movingInteractions.push({
        index: l.index,
        lucThan: l.lucThan,
        chi: l.chi,
        changedChi: l.changedChi,
        role,
        isAmDong: l.isAmDong,
        isHopTru: l.isHopTru,
        usable: isUsableActiveLine(l),
        summaryVi: `H\xE0o ${l.index} (${l.lucThan} ${l.chi}${l.changedChi ? ` \u2192 ${l.changedChi}` : ""}, ${l.isAmDong ? "\xC1m \u0110\u1ED9ng" : "\u0111\u1ED9ng"}): \u0111\xF3ng vai ${role}.`
      });
    }
    const usableNguyen = otherActive.filter(
      (l) => l.element === nguyenThanEl && isUsableActiveLine(l) && !l.isHopTru
    );
    const usableKyUnbound = otherActive.filter(
      (l) => l.element === kyThanEl && isUsableActiveLine(l) && !l.isHopTru
    );
    const boundKy = otherActive.filter(
      (l) => l.element === kyThanEl && isUsableActiveLine(l) && l.isHopTru
    );
    const usableCuu = otherActive.filter(
      (l) => l.element === cuuThanEl && isUsableActiveLine(l) && !l.isHopTru
    );
    const usableSame = otherActive.filter(
      (l) => l.element === dEl && isUsableActiveLine(l) && !l.isHopTru
    );
    const isThamSinhVongKhac = usableNguyen.length > 0 && usableKyUnbound.length > 0;
    const isCuuThanChain = usableNguyen.length === 0 && usableCuu.length > 0 && usableKyUnbound.length > 0;
    let chainText = "";
    if (isThamSinhVongKhac) {
      total += SCORE.thamSinhVongKhac;
      gl4.push("thamSinhVongKhac");
      chainText = "Tham sinh vong kh\u1EAFc: K\u1EF5 Th\u1EA7n \u0111\u1ED9ng sinh Nguy\xEAn Th\u1EA7n, Nguy\xEAn Th\u1EA7n ti\u1EBFp t\u1EE5c sinh D\u1EE5ng Th\u1EA7n \u2014 chuy\u1EC3n hung th\xE0nh c\xE1t!";
      notes4.push(
        `${chainText} (K\u1EF5 h\xE0o ${usableKyUnbound.map((x) => x.index).join(",")} \u2192 Nguy\xEAn h\xE0o ${usableNguyen.map((x) => x.index).join(",")} \u2192 D\u1EE5ng: +${SCORE.thamSinhVongKhac}).`
      );
      factors.push({
        code: "tham-sinh-vong-khac",
        label: "Tham sinh vong kh\u1EAFc (K\u1EF5 \u2192 Nguy\xEAn \u2192 D\u1EE5ng)",
        delta: SCORE.thamSinhVongKhac,
        category: "chain",
        lineIndex: usableNguyen[0].index
      });
    } else {
      for (const nt of usableNguyen) {
        const bonus = 1.5;
        total += bonus;
        notes4.push(
          `Nguy\xEAn Th\u1EA7n h\xE0o ${nt.index} (${nt.lucThan} ${nt.chi}) ${nt.isAmDong ? "\xC1m \u0110\u1ED9ng" : "\u0111\u1ED9ng"} sinh D\u1EE5ng Th\u1EA7n (+${bonus}).`
        );
        factors.push({
          code: "nguyen-than-sinh",
          label: `Nguy\xEAn Th\u1EA7n h\xE0o ${nt.index} (${nt.chi}) sinh D\u1EE5ng Th\u1EA7n`,
          delta: bonus,
          category: "chain",
          lineIndex: nt.index
        });
      }
      for (const ky of usableKyUnbound) {
        const pen = -2;
        total += pen;
        notes4.push(
          `K\u1EF5 Th\u1EA7n h\xE0o ${ky.index} (${ky.lucThan} ${ky.chi}) ${ky.isAmDong ? "\xC1m \u0110\u1ED9ng" : "\u0111\u1ED9ng"} kh\u1EAFc D\u1EE5ng Th\u1EA7n (${pen}).`
        );
        factors.push({
          code: "ky-than-khac",
          label: `K\u1EF5 Th\u1EA7n h\xE0o ${ky.index} (${ky.chi}) kh\u1EAFc D\u1EE5ng Th\u1EA7n`,
          delta: pen,
          category: "chain",
          lineIndex: ky.index
        });
      }
      for (const bKy of boundKy) {
        const pen = -0.5;
        total += pen;
        notes4.push(
          `K\u1EF5 Th\u1EA7n h\xE0o ${bKy.index} (${bKy.chi}) \u0111\u1ED9ng nh\u01B0ng b\u1ECB ${bKy.hopSource} ${bKy.hopPartnerChi} H\u1EE3p Tr\u1EE5 tr\xF3i ch\xE2n n\xEAn t\u1EA1m gi\u1EA3m s\u1EE9c h\u1EA1i (${pen}).`
        );
        factors.push({
          code: "ky-than-hop-tru",
          label: `K\u1EF5 Th\u1EA7n h\xE0o ${bKy.index} (${bKy.chi}) b\u1ECB H\u1EE3p Tr\u1EE5 k\xECm h\xE3m`,
          delta: pen,
          category: "hop-tru",
          lineIndex: bKy.index
        });
      }
      if (isCuuThanChain) {
        total += SCORE.cuuThanChain;
        chainText = `C\u1EEBu Th\u1EA7n (h\xE0o ${usableCuu.map((x) => x.index).join(",")}) \u0111\u1ED9ng kh\u1EAFc ch\u1EBF Nguy\xEAn Th\u1EA7n v\xE0 ti\u1EBFp s\u1EE9c cho K\u1EF5 Th\u1EA7n (h\xE0o ${usableKyUnbound.map((x) => x.index).join(",")}) kh\u1EAFc D\u1EE5ng Th\u1EA7n!`;
        notes4.push(`${chainText} (${SCORE.cuuThanChain}).`);
        factors.push({
          code: "cuu-than-chain",
          label: "C\u1EEBu Th\u1EA7n \u0111\u1ED9ng kh\u1EAFc Nguy\xEAn Th\u1EA7n sinh K\u1EF5 Th\u1EA7n",
          delta: SCORE.cuuThanChain,
          category: "chain",
          lineIndex: usableCuu[0].index
        });
      }
    }
    for (const sm of usableSame) {
      total += 1;
      notes4.push(`H\xE0o ${sm.index} (${sm.chi}) \u0111\u1ED3ng h\xE0nh tr\u1EE3 l\u1EF1c cho D\u1EE5ng Th\u1EA7n (+1).`);
      factors.push({
        code: "ty-hoa-dong",
        label: `H\xE0o ${sm.index} (${sm.chi}) t\u1EF7 h\xF2a tr\u1EE3 D\u1EE5ng Th\u1EA7n`,
        delta: 1,
        category: "chain",
        lineIndex: sm.index
      });
    }
    const defeatedKy = otherActive.filter(
      (l) => l.element === kyThanEl && !isUsableActiveLine(l)
    );
    for (const dKy of defeatedKy) {
      notes4.push(
        `K\u1EF5 Th\u1EA7n h\xE0o ${dKy.index} (${dKy.chi}) tuy \u0111\u1ED9ng nh\u01B0ng b\u1ECB ${dKy.isHoiDauKhac ? "H\u1ED3i \u0110\u1EA7u Kh\u1EAFc" : dKy.isNhatPha ? "Nh\u1EADt Ph\xE1/Xung T\xE1n" : dKy.isHoaThoai ? "H\xF3a Tho\xE1i" : "suy b\u1EA1i"} n\xEAn m\u1EA5t s\u1EE9c h\u1EA1i D\u1EE5ng Th\u1EA7n.`
      );
    }
    chainSummary = {
      roles: {
        nguyenThan: {
          element: nguyenThanEl,
          lucThan: palaceElement && nguyenThanEl ? getLucThan2(palaceElement, nguyenThanEl) : null
        },
        dungThan: {
          element: dEl,
          lucThan: dungLine.lucThan
        },
        kyThan: {
          element: kyThanEl,
          lucThan: palaceElement && kyThanEl ? getLucThan2(palaceElement, kyThanEl) : null
        },
        cuuThan: {
          element: cuuThanEl,
          lucThan: palaceElement && cuuThanEl ? getLucThan2(palaceElement, cuuThanEl) : null
        },
        tietThan: {
          element: tietThanEl,
          lucThan: palaceElement && tietThanEl ? getLucThan2(palaceElement, tietThanEl) : null
        }
      },
      isThamSinhVongKhac,
      isCuuThanChain,
      activeNguyenThanLines: usableNguyen.map((l) => l.index),
      activeKyThanLines: usableKyUnbound.map((l) => l.index),
      activeCuuThanLines: usableCuu.map((l) => l.index),
      summaryVi: chainText || (usableNguyen.length ? `Nguy\xEAn Th\u1EA7n (${nguyenThanEl}) \u0111ang ph\xE1t \u0111\u1ED9ng tr\u1EE3 sinh D\u1EE5ng Th\u1EA7n (${dEl}).` : usableKyUnbound.length ? `K\u1EF5 Th\u1EA7n (${kyThanEl}) ph\xE1t \u0111\u1ED9ng kh\u1EAFc D\u1EE5ng Th\u1EA7n (${dEl}) m\xE0 thi\u1EBFu Nguy\xEAn Th\u1EA7n th\xF4ng quan.` : `Chu\u1ED7i sinh kh\u1EAFc \u1ED5n \u0111\u1ECBnh: Nguy\xEAn Th\u1EA7n (${nguyenThanEl || "?"}) \u2192 D\u1EE5ng Th\u1EA7n (${dEl}) \u2190 K\u1EF5 Th\u1EA7n (${kyThanEl || "?"}).`)
    };
    tamHopCucs = detectTamHopCucs(enrichedLines, monthChi, dayChi, dEl, dungThanName);
    for (const cuc of tamHopCucs) {
      total += cuc.delta;
      gl4.push("tamHopCuc");
      notes4.push(cuc.summaryVi);
      factors.push({
        code: `tam-hop-${cuc.id}`,
        label: cuc.labelVi,
        delta: cuc.delta,
        category: "tam-hop",
        lineIndex: cuc.participatingLines[0] || dungLine.index
      });
    }
    if (!notes4.length) {
      notes4.push(
        result.movingLines?.length ? "H\xE0o \u0111\u1ED9ng kh\xF4ng t\xE1c \u0111\u1ED9ng sinh kh\u1EAFc tr\u1EF1c ti\u1EBFp l\xEAn D\u1EE5ng Th\u1EA7n." : "Qu\u1EBB t\u0129nh (kh\xF4ng c\xF3 h\xE0o \u0111\u1ED9ng): c\xE1t hung \u0111\u1ECBnh \u0111o\u1EA1t ch\u1EE7 y\u1EBFu b\u1EDFi Nguy\u1EC7t ki\u1EBFn v\xE0 Nh\u1EADt th\u1EA7n."
      );
    }
    steps.push({
      id: "dong-tinh",
      title: "H\xE0o \u0111\u1ED9ng v\xE0 bi\u1EBFn h\xF3a",
      finding: notes4.join(" "),
      why: "X\xE9t H\u1ED3i \u0110\u1EA7u Sinh/Kh\u1EAFc, H\xF3a Ti\u1EBFn/Tho\xE1i, chu\u1ED7i Tham Sinh Vong Kh\u1EAFc, Tam H\u1EE3p C\u1EE5c v\xE0 H\u1EE3p Tr\u1EE5 theo T\u0103ng San B\u1ED1c D\u1ECBch.",
      refs: sanitizeRefs([
        dungLine.index,
        ...result.movingLines || [],
        ...amDongLines.map((l) => l.index)
      ]),
      glossary: [...new Set(gl4)]
    });
    const notes5 = [];
    const gl5 = ["khongVong"];
    if (dungLine.isTuanKhong) {
      if (!dungLine.isEffectiveVoid) {
        notes5.push(
          `D\u1EE5ng Th\u1EA7n ${dungLine.chi} g\u1EB7p Tu\u1EA7n Kh\xF4ng nh\u01B0ng l\xE2m Nguy\u1EC7t ki\u1EBFn ${monthChi} n\xEAn "L\xE2m Nguy\u1EC7t b\u1EA5t Kh\xF4ng" (kh\xF4ng m\u1EA5t l\u1EF1c).`
        );
      } else if (dungLine.isMoving || dungLine.isAmDong) {
        total += SCORE.khongVongMovingOrAmDong;
        notes5.push(
          `D\u1EE5ng Th\u1EA7n ${dungLine.chi} l\xE2m Tu\u1EA7n Kh\xF4ng nh\u01B0ng \u0111ang ${dungLine.isAmDong ? "\xC1m \u0110\u1ED9ng" : "ph\xE1t \u0111\u1ED9ng"} ("\u0110\u1ED9ng b\u1EA5t vi Kh\xF4ng", ch\u1EDD ng\xE0y Xu\u1EA5t Kh\xF4ng l\xE0 \u1EE9ng: ${SCORE.khongVongMovingOrAmDong}).`
        );
        factors.push({
          code: "tuan-khong-moving",
          label: `D\u1EE5ng Th\u1EA7n Tu\u1EA7n Kh\xF4ng nh\u01B0ng \u0111ang \u0111\u1ED9ng (${dungLine.chi})`,
          delta: SCORE.khongVongMovingOrAmDong,
          category: "void-tomb",
          lineIndex: dungLine.index
        });
      } else {
        total += SCORE.khongVong;
        notes5.push(
          `D\u1EE5ng Th\u1EA7n ${dungLine.chi} r\u01A1i v\xE0o Tu\u1EA7n Kh\xF4ng t\u0129nh (${SCORE.khongVong}) \u2014 l\u1EF1c \u0111ang r\u1ED7ng, ph\u1EA3i \u0111\u1EE3i Xu\u1EA5t Kh\xF4ng / Xung Kh\xF4ng.`
        );
        factors.push({
          code: "tuan-khong-quiet",
          label: `D\u1EE5ng Th\u1EA7n t\u0129nh l\xE2m Tu\u1EA7n Kh\xF4ng (${dungLine.chi})`,
          delta: SCORE.khongVong,
          category: "void-tomb",
          lineIndex: dungLine.index
        });
      }
    } else {
      notes5.push("D\u1EE5ng Th\u1EA7n kh\xF4ng r\u01A1i v\xE0o Tu\u1EA7n Kh\xF4ng.");
    }
    const tombChi = dungLine.tombChi;
    const movingTombLine = !dungLine.isMoving && tombChi ? enrichedLines.find(
      (l) => l.index !== dungLine.index && l.isMoving && !l.isNhatPha && !l.isXungTan && l.chi === tombChi
    ) : null;
    if (movingTombLine) {
      dungLine.isNhapDongMo = true;
    }
    const moItems = [];
    if (dungLine.isNhapNhatMo) {
      const moDelta = dungLine.isSeasonallyStrong ? SCORE.nhapNhatMoStrong : SCORE.nhapNhatMoWeak;
      total += moDelta;
      gl5.push("nhapMo");
      const msg = dungLine.isSeasonallyStrong ? `Nh\u1EADp Nh\u1EADt M\u1ED9 t\u1EA1i ${dayChi} (h\xE0o c\xF3 kh\xED nh\u01B0ng t\u1EA1m b\u1ECB kho kh\xF3a: ${moDelta}, \u0111\u1EE3i Xung M\u1ED9)` : `Suy nh\u01B0\u1EE3c Nh\u1EADp Nh\u1EADt M\u1ED9 t\u1EA1i ${dayChi} (kh\xED l\u1EF1c b\u1EBF t\u1EAFc trong M\u1ED9: ${moDelta})`;
      moItems.push(msg);
      notes5.push(`${msg}.`);
      factors.push({
        code: "nhap-nhat-mo",
        label: `D\u1EE5ng Th\u1EA7n Nh\u1EADp Nh\u1EADt M\u1ED9 (${dayChi})`,
        delta: moDelta,
        category: "void-tomb",
        lineIndex: dungLine.index
      });
    }
    if (dungLine.isHoaMo) {
      total += SCORE.hoaMo;
      gl5.push("nhapMo");
      const msg = `\u0110\u1ED9ng H\xF3a M\u1ED9: ${dungLine.chi} bi\u1EBFn nh\u1EADp M\u1ED9 t\u1EA1i ${dungLine.changedChi} (${SCORE.hoaMo})`;
      moItems.push(msg);
      notes5.push(`${msg}.`);
      factors.push({
        code: "hoa-mo",
        label: `D\u1EE5ng Th\u1EA7n \u0110\u1ED9ng H\xF3a M\u1ED9 (${dungLine.chi} \u2192 ${dungLine.changedChi})`,
        delta: SCORE.hoaMo,
        category: "void-tomb",
        lineIndex: dungLine.index
      });
    }
    if (dungLine.isNhapDongMo && movingTombLine) {
      total += SCORE.nhapDongMo;
      gl5.push("nhapMo");
      const msg = `Nh\u1EADp \u0110\u1ED9ng M\u1ED9: h\xE0o ${movingTombLine.index} (${movingTombLine.chi}) \u0111\u1ED9ng thu D\u1EE5ng Th\u1EA7n v\xE0o M\u1ED9 (${SCORE.nhapDongMo})`;
      moItems.push(msg);
      notes5.push(`${msg}.`);
      factors.push({
        code: "nhap-dong-mo",
        label: `Nh\u1EADp \u0110\u1ED9ng M\u1ED9 (h\xE0o ${movingTombLine.index} ${movingTombLine.chi})`,
        delta: SCORE.nhapDongMo,
        category: "void-tomb",
        lineIndex: movingTombLine.index
      });
    }
    if (dungLine.isHoaTuyet) {
      const tuyetDelta = dungLine.isHoiDauKhac ? -1 : SCORE.hoaTuyet;
      total += tuyetDelta;
      const msg = `\u0110\u1ED9ng H\xF3a Tuy\u1EC7t: ${dungLine.chi} (${dungLine.element}) bi\u1EBFn sang \u0111\u1EA5t Tuy\u1EC7t t\u1EA1i ${dungLine.changedChi} (${tuyetDelta})`;
      moItems.push(msg);
      notes5.push(`${msg}.`);
      factors.push({
        code: "hoa-tuyet",
        label: `D\u1EE5ng Th\u1EA7n H\xF3a Tuy\u1EC7t (${dungLine.chi} \u2192 ${dungLine.changedChi})`,
        delta: tuyetDelta,
        category: "void-tomb",
        lineIndex: dungLine.index
      });
    }
    moDiagnostics = {
      tombChi,
      isNhapNhatMo: dungLine.isNhapNhatMo,
      isHoaMo: dungLine.isHoaMo,
      isNhapDongMo: dungLine.isNhapDongMo,
      isHoaTuyet: dungLine.isHoaTuyet,
      items: moItems,
      summaryVi: moItems.length ? moItems.join("; ") : `D\u1EE5ng Th\u1EA7n kh\xF4ng b\u1ECB Nh\u1EADp M\u1ED9 (kho ${tombChi || "?"}) hay H\xF3a Tuy\u1EC7t.`
    };
    steps.push({
      id: "tuan-khong",
      title: "Tu\u1EA7n Kh\xF4ng & M\u1ED9 Kh\u1ED1",
      finding: notes5.join(" "),
      why: "Tu\u1EA7n Kh\xF4ng l\xE0m vi\u1EC7c ch\u01B0a th\u1EF1c; Nh\u1EADp M\u1ED9 l\xE0m kh\xED l\u1EF1c b\u1ECB kh\xF3a k\xEDn \u2014 c\u1EA3 hai \u0111\u1EC1u c\u1EA7n ng\xE0y Xung / Xu\u1EA5t \u0111\u1EC3 m\u1EDF kh\xF3a.",
      refs: sanitizeRefs([
        dungLine.index,
        ...movingTombLine ? [movingTombLine.index] : []
      ]),
      glossary: [...new Set(gl5)]
    });
  }
  const theUngRelation = analyzeTheUng(enrichedLines, resolvedKey, topic, topic.dungThan);
  if (theUngRelation && theUngRelation.delta !== 0) {
    total += theUngRelation.delta;
    factors.push({
      code: "the-ung-context",
      label: `T\u01B0\u01A1ng quan Th\u1EBF \u2013 \u1EE8ng (${theUngRelation.theChi} vs ${theUngRelation.ungChi})`,
      delta: theUngRelation.delta,
      category: "the-ung",
      lineIndex: theUngRelation.theIndex
    });
  }
  total = roundScore(total);
  const verdict = total >= VERDICT.cat ? "cat" : total <= VERDICT.hung ? "hung" : "binh";
  const verdictLabel = total >= VERDICT.daiCat ? "\u0110\u1EA1i C\xE1t (r\u1EA5t thu\u1EADn l\u1EE3i, \u0111\u1EAFc th\u1EDDi \u0111\u1EAFc l\u1EF1c)" : verdict === "cat" ? "C\xE1t (thu\u1EADn l\u1EE3i)" : total <= VERDICT.daiHung ? "\u0110\u1EA1i Hung (nhi\u1EC1u l\u1EF1c c\u1EA3n l\u1EDBn, c\u1EA7n ph\xF2ng b\u1ECB)" : verdict === "hung" ? "Hung (nhi\u1EC1u tr\u1EDF ng\u1EA1i)" : "B\xECnh (t\xF9y di\u1EC5n bi\u1EBFn & nh\xE2n s\u1EF1)";
  const verdictColor = verdict === "cat" ? "#16a34a" : verdict === "hung" ? "#dc2626" : "#d97706";
  const partialDiagnostics = {
    amDongLines,
    nhatPhaLines,
    xungKhoiLines,
    chainSummary,
    tamHopCucs,
    hopTruLines,
    moDiagnostics,
    phucPhiDetail,
    theUngRelation
  };
  const ungKy = computeUngKy(result, {
    primaryDT: dungLine,
    advancedDiagnostics: partialDiagnostics,
    score: total,
    verdict
  });
  const advancedDiagnostics = {
    ...partialDiagnostics,
    ungKy
  };
  const topUngKyText = ungKy.candidateDates?.length ? ` \u1EE8ng k\u1EF3 g\u1EA7n nh\u1EA5t: ${ungKy.candidateDates.slice(0, 2).map((d) => `${d.displayDate} (${d.canChiDay})`).join(", ")}.` : "";
  const advice = !dungLine ? "D\u1EE5ng Th\u1EA7n khuy\u1EBFt v\u1EAFng: n\xEAn t\u1EA1m ho\xE3n quy\u1EBFt \u0111\u1ECBnh l\u1EDBn, ch\u1EDD th\u1EDDi \u0111i\u1EC3m ho\u1EB7c d\u1EEF ki\u1EC7n r\xF5 r\xE0ng h\u01A1n." : verdict === "cat" ? `D\u1EE5ng Th\u1EA7n ${dungThanName} \u0111\u1EAFc l\u1EF1c (${verdictLabel}): c\xF3 th\u1EC3 ch\u1EE7 \u0111\u1ED9ng tri\u1EC3n khai theo k\u1EBF ho\u1EA1ch.${dungLine.isTuanKhong || dungLine.isHopTru || dungLine.isNhapNhatMo || dungLine.isHoaMo ? ` L\u01B0u \xFD th\xE1o n\xFAt th\u1EAFt "${ungKy.primaryRuleVi}" \u0111\xFAng m\u1ED1c \u1EE8ng K\u1EF3 \u0111\u1EC3 \u0111\u1EA1t tr\u1ECDn k\u1EBFt qu\u1EA3.` : topUngKyText}` : verdict === "hung" ? `D\u1EE5ng Th\u1EA7n ${dungThanName} \u0111ang ch\u1ECBu t\u1ED5n th\u01B0\u01A1ng (${verdictLabel}): n\xEAn th\u1EADn tr\u1ECDng gi\u1EEF m\xECnh, tr\xE1nh m\u1EA1o hi\u1EC3m v\u1ED9i v\xE0ng; l\u01B0u t\xE2m c\xE1c m\u1ED1c \u1EE8ng K\u1EF3 \u0111\u1EC3 ph\xF2ng ng\u1EEBa r\u1EE7i ro.` : `Th\u1EBF qu\u1EBB \u0111ang gi\u1EB1ng co (${verdictLabel}): k\u1EBFt qu\u1EA3 ph\u1EE5 thu\u1ED9c nhi\u1EC1u v\xE0o n\u1ED7 l\u1EF1c \u0111i\u1EC1u ch\u1EC9nh nh\xE2n s\u1EF1 v\xE0 n\u1EAFm b\u1EAFt \u0111\xFAng th\u1EDDi c\u01A1 \u1EE8ng K\u1EF3.${topUngKyText}`;
  const ketLuanGl = ["ungKy"];
  if (theUngRelation) ketLuanGl.push("the", "ung");
  steps.push({
    id: "ket-luan",
    title: "K\u1EBFt lu\u1EADn & \u1EE8ng K\u1EF3",
    finding: `T\u1ED5ng \u0111i\u1EC3m ${total}: ${verdictLabel}.` + (theUngRelation ? ` ${theUngRelation.summaryVi}` : "") + (ungKy.primaryRuleVi ? ` Ph\xE1p \u1EE8ng K\u1EF3: ${ungKy.primaryRuleVi}.${topUngKyText}` : ""),
    why: advice,
    refs: sanitizeRefs([
      ...dungLine ? [dungLine.index] : [],
      ...theUngRelation ? [theUngRelation.theIndex, theUngRelation.ungIndex] : []
    ]),
    glossary: ketLuanGl
  });
  return {
    topic: canonicalTopic,
    resolvedTopic: resolvedKey,
    topicLabel: topic.label,
    dungThan: topic.dungThan,
    dungThanName,
    dungLineIndex: dungLine?.index ?? null,
    dungThanLines: pick.candidates,
    primaryDT: dungLine,
    enrichedLines,
    steps,
    score: total,
    verdict,
    verdictLabel,
    verdictColor,
    factors,
    movingInteractions,
    advice,
    advancedDiagnostics,
    ungKy
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  HEXAGRAMS,
  TOPICS,
  analyzeLucHao,
  buildHexagram,
  buildLucHaoResult,
  buildMaiHoaResult,
  findChangedHexagram,
  findHexagram,
  findPalaceInfo,
  inferTopicFromQuestion,
  lineValueToLine,
  resolveTopicKey
});
