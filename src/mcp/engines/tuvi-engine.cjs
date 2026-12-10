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
var __toCommonJS = (mod2) => __copyProps(__defProp({}, "__esModule", { value: true }), mod2);

// ../../../../private/var/folders/xc/zz1y1wrs61dbnd2zdrys5hdr0000gn/T/huyenhoc-engines-TcA4e0/tuvi-entry.mjs
var tuvi_entry_exports = {};
__export(tuvi_entry_exports, {
  GIO_SINH_OPTIONS: () => GIO_SINH_OPTIONS,
  anLaSoTuVi: () => anLaSoTuVi3,
  buildAnnual12MonthForecast: () => buildAnnual12MonthForecast,
  dedupeTuviHistoryRows: () => dedupeTuviHistoryRows,
  normalizeBirthInputForAnnual: () => normalizeBirthInputForAnnual,
  solarToLunar: () => solarToLunar
});
module.exports = __toCommonJS(tuvi_entry_exports);

// ../IChingNow/tuvinow/src/utils/tuViEngine.js
var import_lunar_javascript3 = require("lunar-javascript");

// ../IChingNow/shared/src/utils/tuViEngineV11.js
var THIEN_CAN = ["Gi\xE1p", "\u1EA4t", "B\xEDnh", "\u0110inh", "M\u1EADu", "K\u1EF7", "Canh", "T\xE2n", "Nh\xE2m", "Qu\xFD"];
var DIA_CHI = ["T\xFD", "S\u1EEDu", "D\u1EA7n", "M\xE3o", "Th\xECn", "T\u1EF5", "Ng\u1ECD", "M\xF9i", "Th\xE2n", "D\u1EADu", "Tu\u1EA5t", "H\u1EE3i"];
var TEN_CUNG_CHUC_NANG = [
  "M\u1EC7nh",
  "Ph\u1EE5 M\u1EABu",
  "Ph\xFAc \u0110\u1EE9c",
  "\u0110i\u1EC1n Tr\u1EA1ch",
  "Quan L\u1ED9c",
  "N\xF4 B\u1ED9c",
  "Thi\xEAn Di",
  "T\u1EADt \xC1ch",
  "T\xE0i B\u1EA1ch",
  "T\u1EED T\u1EE9c",
  "Phu Th\xEA",
  "Huynh \u0110\u1EC7"
];
var TEN_LN_CHUC_NANG = [
  "LN.M\u1EC7nh",
  "LN.Ph\u1EE5",
  "LN.Ph\xFAc",
  "LN.\u0110i\u1EC1n",
  "LN.Quan",
  "LN.N\xF4",
  "LN.Di",
  "LN.T\u1EADt",
  "LN.T\xE0i",
  "LN.T\u1EED",
  "LN.Ph\u1ED1i",
  "LN.Huynh"
];
var NGU_HANH_CUC_NAME = {
  2: "Th\u1EE7y Nh\u1ECB C\u1EE5c",
  3: "M\u1ED9c Tam C\u1EE5c",
  4: "Kim T\u1EE9 C\u1EE5c",
  5: "Th\u1ED5 Ng\u0169 C\u1EE5c",
  6: "H\u1ECFa L\u1EE5c C\u1EE5c"
};
var NAP_AM_MAP = {
  "Gi\xE1p T\xFD": "H\u1EA3i Trung Kim",
  "\u1EA4t S\u1EEDu": "H\u1EA3i Trung Kim",
  "B\xEDnh D\u1EA7n": "L\u01B0 Trung H\u1ECFa",
  "\u0110inh M\xE3o": "L\u01B0 Trung H\u1ECFa",
  "M\u1EADu Th\xECn": "\u0110\u1EA1i L\xE2m M\u1ED9c",
  "K\u1EF7 T\u1EF5": "\u0110\u1EA1i L\xE2m M\u1ED9c",
  "Canh Ng\u1ECD": "L\u1ED9 Trung Th\u1ED5",
  "T\xE2n M\xF9i": "L\u1ED9 Trung Th\u1ED5",
  "Nh\xE2m Th\xE2n": "Ki\u1EBFm Phong Kim",
  "Qu\xFD D\u1EADu": "Ki\u1EBFm Phong Kim",
  "Gi\xE1p Tu\u1EA5t": "S\u01A1n \u0110\u1EA7u H\u1ECFa",
  "\u1EA4t H\u1EE3i": "S\u01A1n \u0110\u1EA7u H\u1ECFa",
  "B\xEDnh T\xFD": "Gi\u1EA3n H\u1EA1 Th\u1EE7y",
  "\u0110inh S\u1EEDu": "Gi\u1EA3n H\u1EA1 Th\u1EE7y",
  "M\u1EADu D\u1EA7n": "Th\xE0nh \u0110\u1EA7u Th\u1ED5",
  "K\u1EF7 M\xE3o": "Th\xE0nh \u0110\u1EA7u Th\u1ED5",
  "Canh Th\xECn": "B\u1EA1ch L\u1EA1p Kim",
  "T\xE2n T\u1EF5": "B\u1EA1ch L\u1EA1p Kim",
  "Nh\xE2m Ng\u1ECD": "D\u01B0\u01A1ng Li\u1EC5u M\u1ED9c",
  "Qu\xFD M\xF9i": "D\u01B0\u01A1ng Li\u1EC5u M\u1ED9c",
  "Gi\xE1p Th\xE2n": "Tuy\u1EC1n Trung Th\u1EE7y",
  "\u1EA4t D\u1EADu": "Tuy\u1EC1n Trung Th\u1EE7y",
  "B\xEDnh Tu\u1EA5t": "\u1ED0c Th\u01B0\u1EE3ng Th\u1ED5",
  "\u0110inh H\u1EE3i": "\u1ED0c Th\u01B0\u1EE3ng Th\u1ED5",
  "M\u1EADu T\xFD": "T\xEDch L\u1ECBch H\u1ECFa",
  "K\u1EF7 S\u1EEDu": "T\xEDch L\u1ECBch H\u1ECFa",
  "Canh D\u1EA7n": "T\xF9ng B\xE1ch M\u1ED9c",
  "T\xE2n M\xE3o": "T\xF9ng B\xE1ch M\u1ED9c",
  "Nh\xE2m Th\xECn": "Tr\u01B0\u1EDDng L\u01B0u Th\u1EE7y",
  "Qu\xFD T\u1EF5": "Tr\u01B0\u1EDDng L\u01B0u Th\u1EE7y",
  "Gi\xE1p Ng\u1ECD": "Sa Trung Kim",
  "\u1EA4t M\xF9i": "Sa Trung Kim",
  "B\xEDnh Th\xE2n": "S\u01A1n H\u1EA1 H\u1ECFa",
  "\u0110inh D\u1EADu": "S\u01A1n H\u1EA1 H\u1ECFa",
  "M\u1EADu Tu\u1EA5t": "B\xECnh \u0110\u1ECBa M\u1ED9c",
  "K\u1EF7 H\u1EE3i": "B\xECnh \u0110\u1ECBa M\u1ED9c",
  "Canh T\xFD": "B\xEDch Th\u01B0\u1EE3ng Th\u1ED5",
  "T\xE2n S\u1EEDu": "B\xEDch Th\u01B0\u1EE3ng Th\u1ED5",
  "Nh\xE2m D\u1EA7n": "Kim B\u1EA1c Kim",
  "Qu\xFD M\xE3o": "Kim B\u1EA1c Kim",
  "Gi\xE1p Th\xECn": "Ph\xFAc \u0110\u0103ng H\u1ECFa",
  "\u1EA4t T\u1EF5": "Ph\xFAc \u0110\u0103ng H\u1ECFa",
  "B\xEDnh Ng\u1ECD": "Thi\xEAn H\xE0 Th\u1EE7y",
  "\u0110inh M\xF9i": "Thi\xEAn H\xE0 Th\u1EE7y",
  "M\u1EADu Th\xE2n": "\u0110\u1EA1i D\u1ECBch Th\u1ED5",
  "K\u1EF7 D\u1EADu": "\u0110\u1EA1i D\u1ECBch Th\u1ED5",
  "Canh Tu\u1EA5t": "Thoa Xuy\u1EBFn Kim",
  "T\xE2n H\u1EE3i": "Thoa Xuy\u1EBFn Kim",
  "Nh\xE2m T\xFD": "Tang \u0110\u1ED1 M\u1ED9c",
  "Qu\xFD S\u1EEDu": "Tang \u0110\u1ED1 M\u1ED9c",
  "Gi\xE1p D\u1EA7n": "\u0110\u1EA1i Kh\xEA Th\u1EE7y",
  "\u1EA4t M\xE3o": "\u0110\u1EA1i Kh\xEA Th\u1EE7y",
  "B\xEDnh Th\xECn": "Sa Trung Th\u1ED5",
  "\u0110inh T\u1EF5": "Sa Trung Th\u1ED5",
  "M\u1EADu Ng\u1ECD": "Thi\xEAn Th\u01B0\u1EE3ng H\u1ECFa",
  "K\u1EF7 M\xF9i": "Thi\xEAn Th\u01B0\u1EE3ng H\u1ECFa",
  "Canh Th\xE2n": "Th\u1EA1ch L\u1EF1u M\u1ED9c",
  "T\xE2n D\u1EADu": "Th\u1EA1ch L\u1EF1u M\u1ED9c",
  "Nh\xE2m Tu\u1EA5t": "\u0110\u1EA1i H\u1EA3i Th\u1EE7y",
  "Qu\xFD H\u1EE3i": "\u0110\u1EA1i H\u1EA3i Th\u1EE7y"
};
var CAN_LUONG_YEAR_MAP = {
  "Gi\xE1p T\xFD": 1.2,
  "\u1EA4t S\u1EEDu": 0.9,
  "B\xEDnh D\u1EA7n": 0.6,
  "\u0110inh M\xE3o": 0.7,
  "M\u1EADu Th\xECn": 1.2,
  "K\u1EF7 T\u1EF5": 0.5,
  "Canh Ng\u1ECD": 0.9,
  "T\xE2n M\xF9i": 0.8,
  "Nh\xE2m Th\xE2n": 0.7,
  "Qu\xFD D\u1EADu": 0.8,
  "Gi\xE1p Tu\u1EA5t": 1.5,
  "\u1EA4t H\u1EE3i": 0.9,
  "B\xEDnh T\xFD": 1.6,
  "\u0110inh S\u1EEDu": 0.8,
  "M\u1EADu D\u1EA7n": 0.8,
  "K\u1EF7 M\xE3o": 1.9,
  "Canh Th\xECn": 1.2,
  "T\xE2n T\u1EF5": 0.6,
  "Nh\xE2m Ng\u1ECD": 0.8,
  "Qu\xFD M\xF9i": 0.7,
  "Gi\xE1p Th\xE2n": 0.5,
  "\u1EA4t D\u1EADu": 1.5,
  "B\xEDnh Tu\u1EA5t": 0.6,
  "\u0110inh H\u1EE3i": 1.6,
  "M\u1EADu T\xFD": 1.5,
  "K\u1EF7 S\u1EEDu": 0.7,
  "Canh D\u1EA7n": 0.9,
  "T\xE2n M\xE3o": 1.2,
  "Nh\xE2m Th\xECn": 1,
  "Qu\xFD T\u1EF5": 0.7,
  "Gi\xE1p Ng\u1ECD": 1.5,
  "\u1EA4t M\xF9i": 0.6,
  "B\xEDnh Th\xE2n": 0.5,
  "\u0110inh D\u1EADu": 1.4,
  "M\u1EADu Tu\u1EA5t": 1.4,
  "K\u1EF7 H\u1EE3i": 0.9,
  "Canh T\xFD": 0.7,
  "T\xE2n S\u1EEDu": 0.7,
  "Nh\xE2m D\u1EA7n": 0.9,
  "Qu\xFD M\xE3o": 1.2,
  "Gi\xE1p Th\xECn": 0.8,
  "\u1EA4t T\u1EF5": 0.7,
  "B\xEDnh Ng\u1ECD": 1.3,
  "\u0110inh M\xF9i": 0.5,
  "M\u1EADu Th\xE2n": 1.4,
  "K\u1EF7 D\u1EADu": 0.5,
  "Canh Tu\u1EA5t": 0.9,
  "T\xE2n H\u1EE3i": 1.7,
  "Nh\xE2m T\xFD": 0.5,
  "Qu\xFD S\u1EEDu": 0.7,
  "Gi\xE1p D\u1EA7n": 1.2,
  "\u1EA4t M\xE3o": 0.8,
  "B\xEDnh Th\xECn": 0.8,
  "\u0110inh T\u1EF5": 0.6,
  "M\u1EADu Ng\u1ECD": 1.9,
  "K\u1EF7 M\xF9i": 0.6,
  "Canh Th\xE2n": 0.8,
  "T\xE2n D\u1EADu": 1.6,
  "Nh\xE2m Tu\u1EA5t": 1,
  "Qu\xFD H\u1EE3i": 0.7
};
var CAN_LUONG_MONTH_MAP = {
  1: 0.6,
  2: 0.7,
  3: 1.8,
  4: 0.9,
  5: 0.5,
  6: 1.6,
  7: 0.9,
  8: 1.5,
  9: 1.8,
  10: 0.8,
  11: 0.9,
  12: 0.5
};
var CAN_LUONG_DAY_MAP = {
  1: 0.5,
  2: 1,
  3: 0.8,
  4: 1.5,
  5: 1.6,
  6: 1.5,
  7: 0.8,
  8: 1.6,
  9: 0.8,
  10: 1.6,
  11: 0.9,
  12: 1.7,
  13: 0.8,
  14: 1.7,
  15: 1,
  16: 0.8,
  17: 0.9,
  18: 1.8,
  19: 0.5,
  20: 1.5,
  21: 1,
  22: 0.9,
  23: 0.8,
  24: 0.9,
  25: 1.5,
  26: 1.8,
  27: 0.7,
  28: 0.8,
  29: 1.6,
  30: 0.6
};
var CAN_LUONG_HOUR_MAP = {
  0: 1.6,
  1: 0.6,
  2: 0.7,
  3: 1,
  4: 0.9,
  5: 1.6,
  6: 1,
  7: 0.8,
  8: 0.8,
  9: 0.9,
  10: 0.6,
  11: 0.6
};
function tinhCanLuongChi({ yearCanChiStr, lunarMonth, lunarDay, lunarHourIndex }) {
  const wYear = CAN_LUONG_YEAR_MAP[yearCanChiStr] || 1;
  const wMonth = CAN_LUONG_MONTH_MAP[lunarMonth] || 0.7;
  const wDay = CAN_LUONG_DAY_MAP[lunarDay] || 1;
  const wHour = CAN_LUONG_HOUR_MAP[lunarHourIndex] || 1;
  const toChi = (val) => {
    const luong2 = Math.floor(val);
    const chi2 = Math.round((val - luong2) * 10);
    return luong2 * 10 + chi2;
  };
  const totalChi = toChi(wYear) + toChi(wMonth) + toChi(wDay) + toChi(wHour);
  const luong = Math.floor(totalChi / 10);
  const chi = totalChi % 10;
  return `${luong} l\u01B0\u1EE3ng ${chi} ch\u1EC9`;
}
function getTieuHanIndex({ yearChiIndex, gender, tuoiAm }) {
  let startPos = 10;
  if ([2, 6, 10].includes(yearChiIndex)) startPos = 4;
  else if ([8, 0, 4].includes(yearChiIndex)) startPos = 10;
  else if ([5, 9, 1].includes(yearChiIndex)) startPos = 7;
  else if ([11, 3, 7].includes(yearChiIndex)) startPos = 1;
  const isNam = gender === 1;
  let tieuHanIndex;
  if (isNam) {
    tieuHanIndex = (startPos + (tuoiAm - 1)) % 12;
  } else {
    tieuHanIndex = (startPos - (tuoiAm - 1) % 12 + 120) % 12;
  }
  return tieuHanIndex;
}
var CHU_MENH = {
  0: "Tham Lang",
  1: "C\u1EF1 M\xF4n",
  2: "L\u1ED9c T\u1ED3n",
  3: "V\u0103n Kh\xFAc",
  4: "Li\xEAm Trinh",
  5: "V\u0169 Kh\xFAc",
  6: "Ph\xE1 Qu\xE2n",
  7: "V\u0169 Kh\xFAc",
  8: "Li\xEAm Trinh",
  9: "V\u0103n Kh\xFAc",
  10: "L\u1ED9c T\u1ED3n",
  11: "C\u1EF1 M\xF4n"
};
var CHU_THAN = {
  0: "Linh Tinh",
  1: "Thi\xEAn T\u01B0\u1EDBng",
  2: "Thi\xEAn L\u01B0\u01A1ng",
  3: "Thi\xEAn \u0110\u1ED3ng",
  4: "V\u0103n Kh\xFAc",
  5: "Thi\xEAn Vi\u1EC7t",
  6: "H\u1ECFa Tinh",
  7: "Thi\xEAn T\u01B0\u1EDBng",
  8: "Thi\xEAn L\u01B0\u01A1ng",
  9: "Thi\xEAn \u0110\u1ED3ng",
  10: "V\u0103n Kh\xFAc",
  11: "Thi\xEAn Vi\u1EC7t"
};
var MIEU_HAM_MAP = {
  //              Tý   Sửu  Dần  Mão  Thìn Tỵ   Ngọ  Mùi  Thân Dậu  Tuất Hợi
  "T\u1EED Vi": ["B", "\u0110", "M", "B", "\u0110", "M", "M", "\u0110", "M", "B", "\u0110", "B"],
  "Thi\xEAn C\u01A1": ["M", "\u0110", "V", "M", "M", "H", "M", "\u0110", "V", "M", "M", "H"],
  "Th\xE1i D\u01B0\u01A1ng": ["H", "\u0110", "V", "M", "V", "M", "M", "\u0110", "B", "H", "H", "H"],
  "V\u0169 Kh\xFAc": ["V", "M", "V", "\u0110", "M", "H", "V", "M", "V", "\u0110", "M", "H"],
  "Thi\xEAn \u0110\u1ED3ng": ["V", "H", "M", "\u0110", "H", "\u0110", "H", "H", "M", "H", "H", "\u0110"],
  "Li\xEAm Trinh": ["V", "\u0110", "V", "H", "M", "H", "V", "\u0110", "V", "H", "M", "H"],
  "Thi\xEAn Ph\u1EE7": ["M", "\u0110", "M", "B", "V", "\u0110", "M", "\u0110", "M", "B", "V", "\u0110"],
  "Th\xE1i \xC2m": ["V", "\u0110", "H", "H", "H", "H", "H", "\u0110", "V", "M", "M", "M"],
  "Tham Lang": ["H", "M", "\u0110", "H", "V", "H", "H", "M", "\u0110", "H", "V", "H"],
  "C\u1EF1 M\xF4n": ["V", "H", "V", "M", "H", "H", "V", "H", "\u0110", "M", "H", "\u0110"],
  "Thi\xEAn T\u01B0\u1EDBng": ["V", "\u0110", "M", "H", "V", "\u0110", "V", "\u0110", "M", "H", "V", "\u0110"],
  "Thi\xEAn L\u01B0\u01A1ng": ["V", "\u0110", "V", "V", "M", "H", "M", "\u0110", "V", "H", "M", "H"],
  "Th\u1EA5t S\xE1t": ["M", "\u0110", "M", "H", "H", "V", "M", "\u0110", "M", "H", "H", "V"],
  "Ph\xE1 Qu\xE2n": ["M", "V", "H", "H", "\u0110", "H", "M", "V", "H", "H", "\u0110", "H"]
};
function getTrangThaiStar(starName, chiIndex) {
  if (MIEU_HAM_MAP[starName]) {
    const code = MIEU_HAM_MAP[starName][chiIndex];
    return `${starName} (${code})`;
  }
  return starName;
}
function getMenhThanIndex(lunarMonth, lunarHourIndex) {
  const thangPos = (2 + lunarMonth - 1) % 12;
  const menhIndex = (thangPos - lunarHourIndex + 120) % 12;
  const thanIndex = (thangPos + lunarHourIndex) % 12;
  return { menhIndex, thanIndex };
}
function getCanCungDan(yearCanIndex) {
  const map = { 0: 2, 5: 2, 1: 4, 6: 4, 2: 6, 7: 6, 3: 8, 8: 8, 4: 0, 9: 0 };
  return map[yearCanIndex];
}
function getCuc(menhIndex, yearCanIndex) {
  const canDan = getCanCungDan(yearCanIndex);
  const distFromDan = (menhIndex - 2 + 12) % 12;
  const menhCanIndex = (canDan + distFromDan) % 10;
  const canVal = Math.floor(menhCanIndex / 2) + 1;
  const chiVal = [0, 0, 1, 1, 2, 2, 0, 0, 1, 1, 2, 2][menhIndex];
  let s = canVal + chiVal;
  if (s > 5) s -= 5;
  const cucMap = { 1: 4, 2: 2, 3: 6, 4: 5, 5: 3 };
  const cucNumber = cucMap[s];
  const canChiMenhStr = THIEN_CAN[menhCanIndex] + " " + DIA_CHI[menhIndex];
  return {
    number: cucNumber,
    name: NGU_HANH_CUC_NAME[cucNumber],
    canChiMenh: canChiMenhStr,
    napAm: NAP_AM_MAP[canChiMenhStr] || "Ch\u01B0a x\xE1c \u0111\u1ECBnh"
  };
}
function getTuViIndex(cucNumber, day) {
  const remainder = day % cucNumber;
  if (remainder === 0) {
    const k = day / cucNumber;
    return (2 + k - 1) % 12;
  } else {
    const x = cucNumber - remainder;
    const k = Math.floor((day + x) / cucNumber);
    const startPos = (2 + k - 1) % 12;
    return x % 2 === 1 ? (startPos - x + 120) % 12 : (startPos + x) % 12;
  }
}
function anLaSoTuVi({
  yearCanIndex,
  yearChiIndex,
  lunarMonth,
  lunarDay,
  lunarHourIndex,
  gender,
  namSinh,
  namXem,
  viewYearCanIndex,
  viewYearChiIndex
}) {
  if (namSinh !== void 0) {
    if (yearCanIndex === void 0) yearCanIndex = ((namSinh - 4) % 10 + 10) % 10;
    if (yearChiIndex === void 0) yearChiIndex = ((namSinh - 4) % 12 + 12) % 12;
  }
  if (namXem !== void 0) {
    if (viewYearCanIndex === void 0) viewYearCanIndex = ((namXem - 4) % 10 + 10) % 10;
    if (viewYearChiIndex === void 0) viewYearChiIndex = ((namXem - 4) % 12 + 12) % 12;
  }
  const isDuongCan = yearCanIndex % 2 === 0;
  const isNam = gender === 1;
  const isThuan = isDuongCan && isNam || !isDuongCan && !isNam;
  const { menhIndex, thanIndex } = getMenhThanIndex(lunarMonth, lunarHourIndex);
  const cuc = getCuc(menhIndex, yearCanIndex);
  const yearCanChiStr = THIEN_CAN[yearCanIndex] + " " + DIA_CHI[yearChiIndex];
  const banMenhNapAm = NAP_AM_MAP[yearCanChiStr] || "Ch\u01B0a x\xE1c \u0111\u1ECBnh";
  const canLuongStr = tinhCanLuongChi({ yearCanChiStr, lunarMonth, lunarDay, lunarHourIndex });
  let tuoiAm = null;
  if (namSinh !== void 0 && namXem !== void 0) {
    tuoiAm = namXem - namSinh + 1;
  } else if (namSinh !== void 0 && viewYearChiIndex !== void 0) {
    const curYear = (/* @__PURE__ */ new Date()).getFullYear();
    let bestYear = curYear;
    let minDiff = Infinity;
    for (let y = namSinh; y <= curYear + 60; y++) {
      const chiY = ((y - 4) % 12 + 12) % 12;
      const canY = ((y - 4) % 10 + 10) % 10;
      const matchChi = chiY === viewYearChiIndex;
      const matchCan = viewYearCanIndex === void 0 || canY === viewYearCanIndex;
      if (matchChi && matchCan) {
        const diff = Math.abs(y - curYear);
        if (diff < minDiff) {
          minDiff = diff;
          bestYear = y;
        }
      }
    }
    tuoiAm = bestYear - namSinh + 1;
    if (viewYearCanIndex === void 0) {
      viewYearCanIndex = ((bestYear - 4) % 10 + 10) % 10;
    }
  }
  let palates = Array.from({ length: 12 }, (_, i) => ({
    chiIndex: i,
    chiName: DIA_CHI[i],
    canName: THIEN_CAN[(getCanCungDan(yearCanIndex) + (i - 2 + 12) % 12) % 10],
    chucNang: "",
    daiHan: 0,
    trangSinh: "",
    isTuan: false,
    isTriet: false,
    isTieuHan: false,
    isLuuDaiHan: false,
    luuNienChucNang: "",
    chinhTinh: [],
    phuTinh: []
  }));
  for (let i = 0; i < 12; i++) {
    palates[(menhIndex + i) % 12].chucNang = TEN_CUNG_CHUC_NANG[i];
    let posDaiHan = isThuan ? (menhIndex + i) % 12 : (menhIndex - i + 120) % 12;
    palates[posDaiHan].daiHan = cuc.number + i * 10;
  }
  palates[thanIndex].chucNang += " <TH\xC2N>";
  let tieuHanCung = null;
  let luuDaiHanCung = null;
  if (viewYearChiIndex !== void 0) {
    for (let i = 0; i < 12; i++) {
      palates[(viewYearChiIndex + i) % 12].luuNienChucNang = TEN_LN_CHUC_NANG[i];
    }
  }
  if (tuoiAm !== null && tuoiAm >= 1) {
    const tieuHanIndex = getTieuHanIndex({ yearChiIndex, gender, tuoiAm });
    palates[tieuHanIndex].isTieuHan = true;
    tieuHanCung = DIA_CHI[tieuHanIndex];
    const daiHanPalate = palates.find((p) => p.daiHan <= tuoiAm && tuoiAm < p.daiHan + 10);
    if (daiHanPalate) {
      const offset = tuoiAm - daiHanPalate.daiHan;
      const dhIdx = daiHanPalate.chiIndex;
      const stepDir = isThuan ? 1 : -1;
      let luuDaiHanIndex;
      if (offset === 0 || offset === 9) {
        luuDaiHanIndex = dhIdx;
      } else if (offset === 1) {
        luuDaiHanIndex = (dhIdx + 6) % 12;
      } else {
        const year3Pos = (dhIdx + 6 - stepDir + 120) % 12;
        luuDaiHanIndex = (year3Pos + (offset - 2) * stepDir + 120) % 12;
      }
      palates[luuDaiHanIndex].isLuuDaiHan = true;
      luuDaiHanCung = DIA_CHI[luuDaiHanIndex];
      if (viewYearChiIndex === void 0) {
        for (let i = 0; i < 12; i++) {
          palates[(luuDaiHanIndex + i) % 12].luuNienChucNang = TEN_LN_CHUC_NANG[i];
        }
      }
    }
  }
  const giapHead = (yearChiIndex - yearCanIndex + 12) % 12;
  const tuanMap = {
    0: [10, 11],
    // Giáp Tý -> Tuất Hợi
    10: [8, 9],
    // Giáp Tuất -> Thân Dậu
    8: [6, 7],
    // Giáp Thân -> Ngọ Mùi
    6: [4, 5],
    // Giáp Ngọ -> Thìn Tỵ
    4: [2, 3],
    // Giáp Thìn -> Dần Mão
    2: [0, 1]
    // Giáp Dần -> Tý Sửu
  };
  const tuanPair = tuanMap[giapHead] || [(giapHead - 2 + 12) % 12, (giapHead - 1 + 12) % 12];
  palates[tuanPair[0]].isTuan = true;
  palates[tuanPair[1]].isTuan = true;
  const trietMap = { 0: [8, 9], 5: [8, 9], 1: [6, 7], 6: [6, 7], 2: [4, 5], 7: [4, 5], 3: [2, 3], 8: [2, 3], 4: [0, 1], 9: [0, 1] };
  const trietPair = trietMap[yearCanIndex];
  palates[trietPair[0]].isTriet = true;
  palates[trietPair[1]].isTriet = true;
  const trangSinhStartMap = { 2: 8, 5: 8, 3: 11, 6: 2, 4: 5 };
  const tsStart = trangSinhStartMap[cuc.number];
  const trangSinhNames = ["Tr\xE0ng Sinh", "M\u1ED9c D\u1EE5c", "Quan \u0110\u1EDBi", "L\xE2m Quan", "\u0110\u1EBF V\u01B0\u1EE3ng", "Suy", "B\u1EC7nh", "T\u1EED", "M\u1ED9", "Tuy\u1EC7t", "Thai", "D\u01B0\u1EE1ng"];
  for (let i = 0; i < 12; i++) {
    let pos = isThuan ? (tsStart + i) % 12 : (tsStart - i + 120) % 12;
    palates[pos].trangSinh = trangSinhNames[i];
  }
  const tuViIndex = getTuViIndex(cuc.number, lunarDay);
  palates[tuViIndex].chinhTinh.push(getTrangThaiStar("T\u1EED Vi", tuViIndex));
  palates[(tuViIndex - 1 + 12) % 12].chinhTinh.push(getTrangThaiStar("Thi\xEAn C\u01A1", (tuViIndex - 1 + 12) % 12));
  palates[(tuViIndex - 3 + 12) % 12].chinhTinh.push(getTrangThaiStar("Th\xE1i D\u01B0\u01A1ng", (tuViIndex - 3 + 12) % 12));
  palates[(tuViIndex - 4 + 12) % 12].chinhTinh.push(getTrangThaiStar("V\u0169 Kh\xFAc", (tuViIndex - 4 + 12) % 12));
  palates[(tuViIndex - 5 + 12) % 12].chinhTinh.push(getTrangThaiStar("Thi\xEAn \u0110\u1ED3ng", (tuViIndex - 5 + 12) % 12));
  palates[(tuViIndex + 4) % 12].chinhTinh.push(getTrangThaiStar("Li\xEAm Trinh", (tuViIndex + 4) % 12));
  const thienPhuIndex = (4 - tuViIndex + 12) % 12;
  palates[thienPhuIndex].chinhTinh.push(getTrangThaiStar("Thi\xEAn Ph\u1EE7", thienPhuIndex));
  palates[(thienPhuIndex + 1) % 12].chinhTinh.push(getTrangThaiStar("Th\xE1i \xC2m", (thienPhuIndex + 1) % 12));
  palates[(thienPhuIndex + 2) % 12].chinhTinh.push(getTrangThaiStar("Tham Lang", (thienPhuIndex + 2) % 12));
  palates[(thienPhuIndex + 3) % 12].chinhTinh.push(getTrangThaiStar("C\u1EF1 M\xF4n", (thienPhuIndex + 3) % 12));
  palates[(thienPhuIndex + 4) % 12].chinhTinh.push(getTrangThaiStar("Thi\xEAn T\u01B0\u1EDBng", (thienPhuIndex + 4) % 12));
  palates[(thienPhuIndex + 5) % 12].chinhTinh.push(getTrangThaiStar("Thi\xEAn L\u01B0\u01A1ng", (thienPhuIndex + 5) % 12));
  palates[(thienPhuIndex + 6) % 12].chinhTinh.push(getTrangThaiStar("Th\u1EA5t S\xE1t", (thienPhuIndex + 6) % 12));
  palates[(thienPhuIndex + 10) % 12].chinhTinh.push(getTrangThaiStar("Ph\xE1 Qu\xE2n", (thienPhuIndex + 10) % 12));
  const locTonMap = { 0: 2, 1: 3, 2: 5, 3: 6, 4: 5, 5: 6, 6: 8, 7: 9, 8: 11, 9: 0 };
  const locTonIndex = locTonMap[yearCanIndex];
  palates[locTonIndex].phuTinh.push("L\u1ED9c T\u1ED3n");
  palates[(locTonIndex + 1) % 12].phuTinh.push("K\xECnh D\u01B0\u01A1ng");
  palates[(locTonIndex - 1 + 12) % 12].phuTinh.push("\u0110\xE0 La");
  const vongLocTonNames = [
    "B\xE1c S\u1EF9",
    "L\u1EF1c S\u0129",
    "Thanh Long",
    "Ti\u1EC3u Hao",
    "T\u01B0\u1EDBng Qu\xE2n",
    "T\u1EA5u Th\u01B0",
    "Phi Li\xEAm",
    "H\u1EF7 Th\u1EA7n",
    "B\u1EC7nh Ph\xF9",
    "\u0110\u1EA1i Hao",
    "Ph\u1EE5c Binh",
    "Quan Ph\u1EE7"
  ];
  for (let i = 0; i < 12; i++) {
    let pos = isThuan ? (locTonIndex + i) % 12 : (locTonIndex - i + 120) % 12;
    palates[pos].phuTinh.push(vongLocTonNames[i]);
  }
  const vongThaiTueNames = [
    "Th\xE1i Tu\u1EBF",
    "Thi\u1EBFu D\u01B0\u01A1ng",
    "Tang M\xF4n",
    "Thi\u1EBFu \xC2m",
    "Quan Ph\xF9",
    "T\u1EED Ph\xF9",
    "Tu\u1EBF Ph\xE1",
    "Long \u0110\u1EE9c",
    "B\u1EA1ch H\u1ED5",
    "Ph\xFAc \u0110\u1EE9c",
    "\u0110i\u1EBFu Kh\xE1ch",
    "Tr\u1EF1c Ph\xF9"
  ];
  for (let i = 0; i < 12; i++) {
    let pos = (yearChiIndex + i) % 12;
    palates[pos].phuTinh.push(vongThaiTueNames[i]);
  }
  const taPhuIndex = (4 + lunarMonth - 1) % 12;
  const huuBatIndex = (10 - lunarMonth + 1 + 120) % 12;
  palates[taPhuIndex].phuTinh.push("T\u1EA3 Ph\u1EE5");
  palates[huuBatIndex].phuTinh.push("H\u1EEFu B\u1EADt");
  const xuangIndex = (10 - lunarHourIndex + 120) % 12;
  const khucIndex = (4 + lunarHourIndex) % 12;
  palates[xuangIndex].phuTinh.push("V\u0103n X\u01B0\u01A1ng");
  palates[khucIndex].phuTinh.push("V\u0103n Kh\xFAc");
  palates[(11 + lunarHourIndex) % 12].phuTinh.push("\u0110\u1ECBa Ki\u1EBFp");
  palates[(11 - lunarHourIndex + 120) % 12].phuTinh.push("\u0110\u1ECBa Kh\xF4ng");
  let hoaStart = 2, linhStart = 10;
  if ([2, 6, 10].includes(yearChiIndex)) {
    hoaStart = 1;
    linhStart = 3;
  } else if ([5, 9, 1].includes(yearChiIndex)) {
    hoaStart = 3;
    linhStart = 10;
  } else if ([11, 3, 7].includes(yearChiIndex)) {
    hoaStart = 9;
    linhStart = 10;
  }
  const hoaIndex = isThuan ? (hoaStart + lunarHourIndex) % 12 : (hoaStart - lunarHourIndex + 120) % 12;
  const linhIndex = isThuan ? (linhStart - lunarHourIndex + 120) % 12 : (linhStart + lunarHourIndex) % 12;
  palates[hoaIndex].phuTinh.push("H\u1ECFa Tinh");
  palates[linhIndex].phuTinh.push("Linh Tinh");
  const khoiMap = { 0: 1, 1: 0, 2: 11, 3: 11, 4: 1, 5: 0, 6: 1, 7: 6, 8: 3, 9: 3 };
  const vietMap = { 0: 7, 1: 8, 2: 9, 3: 9, 4: 7, 5: 8, 6: 7, 7: 2, 8: 5, 9: 5 };
  palates[khoiMap[yearCanIndex]].phuTinh.push("Thi\xEAn Kh\xF4i");
  palates[vietMap[yearCanIndex]].phuTinh.push("Thi\xEAn Vi\u1EC7t");
  const maMap = { 0: 2, 4: 2, 8: 2, 6: 8, 10: 8, 2: 8, 3: 5, 7: 5, 11: 5, 9: 11, 1: 11, 5: 11 };
  palates[maMap[yearChiIndex]].phuTinh.push("Thi\xEAn M\xE3");
  const daoMap = { 0: 9, 4: 9, 8: 9, 6: 3, 10: 3, 2: 3, 3: 0, 7: 0, 11: 0, 9: 6, 1: 6, 5: 6 };
  palates[daoMap[yearChiIndex]].phuTinh.push("\u0110\xE0o Hoa");
  const hlIndex = (3 - yearChiIndex + 120) % 12;
  palates[hlIndex].phuTinh.push("H\u1ED3ng Loan");
  palates[(hlIndex + 6) % 12].phuTinh.push("Thi\xEAn H\u1EF7");
  palates[(6 + yearChiIndex) % 12].phuTinh.push("Thi\xEAn H\u01B0");
  palates[(6 - yearChiIndex + 120) % 12].phuTinh.push("Thi\xEAn Kh\u1ED1c");
  const anQuangPos = (xuangIndex + lunarDay - 2 + 120) % 12;
  const thienQuyPos = (khucIndex - lunarDay + 2 + 120) % 12;
  palates[anQuangPos].phuTinh.push("\xC2n Quang");
  palates[thienQuyPos].phuTinh.push("Thi\xEAn Qu\xFD");
  const tamThaiPos = (taPhuIndex + lunarDay - 1) % 12;
  const batToaPos = (huuBatIndex - lunarDay + 1 + 120) % 12;
  palates[tamThaiPos].phuTinh.push("Tam Thai");
  palates[batToaPos].phuTinh.push("B\xE1t T\u1ECDa");
  const longTriPos = (4 + yearChiIndex) % 12;
  const phuongCatPos = (10 - yearChiIndex + 120) % 12;
  palates[longTriPos].phuTinh.push("Long Tr\xEC");
  palates[phuongCatPos].phuTinh.push("Ph\u01B0\u1EE3ng C\xE1t");
  palates[(8 + lunarMonth - 1) % 12].phuTinh.push("Thi\xEAn Gi\u1EA3i");
  palates[(7 + lunarMonth - 1) % 12].phuTinh.push("\u0110\u1ECBa Gi\u1EA3i");
  palates[phuongCatPos].phuTinh.push("Gi\u1EA3i Th\u1EA7n");
  palates[(9 + lunarMonth - 1) % 12].phuTinh.push("Thi\xEAn H\xECnh");
  palates[(1 + lunarMonth - 1) % 12].phuTinh.push("Thi\xEAn Di\xEAu");
  palates[(1 + lunarMonth - 1) % 12].phuTinh.push("Thi\xEAn Y");
  palates[(6 + lunarHourIndex) % 12].phuTinh.push("Thai Ph\u1EE5");
  palates[(2 + lunarHourIndex) % 12].phuTinh.push("Phong C\xE1o");
  palates[(locTonIndex + 8) % 12].phuTinh.push("Qu\u1ED1c \u1EA4n");
  palates[(locTonIndex + 5) % 12].phuTinh.push("\u0110\u01B0\u1EDDng Ph\xF9");
  const thienPhucMap = { 0: 9, 1: 8, 2: 0, 3: 11, 4: 3, 5: 2, 6: 6, 7: 5, 8: 6, 9: 5 };
  const thienQuanMap = { 0: 7, 1: 4, 2: 5, 3: 2, 4: 3, 5: 9, 6: 11, 7: 9, 8: 10, 9: 6 };
  palates[thienPhucMap[yearCanIndex]].phuTinh.push("Thi\xEAn Ph\xFAc");
  palates[thienQuanMap[yearCanIndex]].phuTinh.push("Thi\xEAn Quan");
  const thienTruMap = { 0: 5, 1: 6, 2: 0, 3: 5, 4: 6, 5: 8, 6: 2, 7: 6, 8: 9, 9: 10 };
  palates[thienTruMap[yearCanIndex]].phuTinh.push("Thi\xEAn Tr\xF9");
  const luuHaMap = { 0: 9, 1: 10, 2: 7, 3: 4, 4: 5, 5: 6, 6: 8, 7: 3, 8: 11, 9: 2 };
  palates[luuHaMap[yearCanIndex]].phuTinh.push("L\u01B0u H\xE0");
  const coThanMap = { 0: 2, 1: 2, 2: 5, 3: 5, 4: 5, 5: 8, 6: 8, 7: 8, 8: 11, 9: 11, 10: 11, 11: 2 };
  const quaTuMap = { 0: 10, 1: 10, 2: 1, 3: 1, 4: 1, 5: 4, 6: 4, 7: 4, 8: 7, 9: 7, 10: 7, 11: 10 };
  palates[coThanMap[yearChiIndex]].phuTinh.push("C\xF4 Th\u1EA7n");
  palates[quaTuMap[yearChiIndex]].phuTinh.push("Qu\u1EA3 T\xFA");
  const kiepSatMap = { 0: 5, 4: 5, 8: 5, 2: 11, 6: 11, 10: 11, 3: 8, 7: 8, 11: 8, 1: 2, 5: 2, 9: 2 };
  palates[kiepSatMap[yearChiIndex]].phuTinh.push("Ki\u1EBFp S\xE1t");
  const phaToaiMap = { 0: 5, 3: 5, 6: 5, 9: 5, 2: 9, 5: 9, 8: 9, 11: 9, 1: 1, 4: 1, 7: 1, 10: 1 };
  palates[phaToaiMap[yearChiIndex]].phuTinh.push("Ph\xE1 To\xE1i");
  const hoaCaiMap = { 0: 4, 4: 4, 8: 4, 2: 10, 6: 10, 10: 10, 3: 7, 7: 7, 11: 7, 1: 1, 5: 1, 9: 1 };
  palates[hoaCaiMap[yearChiIndex]].phuTinh.push("Hoa C\xE1i");
  palates[(yearChiIndex + 1) % 12].phuTinh.push("Thi\xEAn Kh\xF4ng");
  palates[4].phuTinh.push("Thi\xEAn La");
  palates[10].phuTinh.push("\u0110\u1ECBa V\xF5ng");
  const tatAchPalate = palates.find((p) => p.chucNang.includes("T\u1EADt \xC1ch"));
  const noBocPalate = palates.find((p) => p.chucNang.includes("N\xF4 B\u1ED9c"));
  if (tatAchPalate) tatAchPalate.phuTinh.push("Thi\xEAn S\u1EE9");
  if (noBocPalate) noBocPalate.phuTinh.push("Thi\xEAn Th\u01B0\u01A1ng");
  const thienTaiPos = (menhIndex + yearChiIndex) % 12;
  const thienThoPos = (thanIndex + yearChiIndex) % 12;
  palates[thienTaiPos].phuTinh.push("Thi\xEAn T\xE0i");
  palates[thienThoPos].phuTinh.push("Thi\xEAn Th\u1ECD");
  palates[(9 + yearChiIndex) % 12].phuTinh.push("Thi\xEAn \u0110\u1EE9c");
  palates[(5 + yearChiIndex) % 12].phuTinh.push("Nguy\u1EC7t \u0110\u1EE9c");
  const dauQuanPos = (yearChiIndex - lunarMonth + 1 + lunarHourIndex + 120) % 12;
  palates[dauQuanPos].phuTinh.push("\u0110\u1EA7u Qu\xE2n");
  const tuHoaMap = {
    0: { Loc: "Li\xEAm Trinh", Quyen: "Ph\xE1 Qu\xE2n", Khoa: "V\u0169 Kh\xFAc", Ky: "Th\xE1i D\u01B0\u01A1ng" },
    1: { Loc: "Thi\xEAn C\u01A1", Quyen: "Thi\xEAn L\u01B0\u01A1ng", Khoa: "T\u1EED Vi", Ky: "Th\xE1i \xC2m" },
    2: { Loc: "Thi\xEAn \u0110\u1ED3ng", Quyen: "Thi\xEAn C\u01A1", Khoa: "V\u0103n X\u01B0\u01A1ng", Ky: "Li\xEAm Trinh" },
    3: { Loc: "Th\xE1i \xC2m", Quyen: "Thi\xEAn \u0110\u1ED3ng", Khoa: "Thi\xEAn C\u01A1", Ky: "C\u1EF1 M\xF4n" },
    4: { Loc: "Tham Lang", Quyen: "Th\xE1i \xC2m", Khoa: "H\u1EEFu B\u1EADt", Ky: "Thi\xEAn C\u01A1" },
    5: { Loc: "V\u0169 Kh\xFAc", Quyen: "Tham Lang", Khoa: "Thi\xEAn L\u01B0\u01A1ng", Ky: "V\u0103n Kh\xFAc" },
    6: { Loc: "Th\xE1i D\u01B0\u01A1ng", Quyen: "V\u0169 Kh\xFAc", Khoa: "Thi\xEAn \u0110\u1ED3ng", Ky: "Th\xE1i \xC2m" },
    7: { Loc: "C\u1EF1 M\xF4n", Quyen: "Thi\xEAn L\u01B0\u01A1ng", Khoa: "V\u0103n Kh\xFAc", Ky: "V\u0103n X\u01B0\u01A1ng" },
    8: { Loc: "Thi\xEAn L\u01B0\u01A1ng", Quyen: "T\u1EED Vi", Khoa: "T\u1EA3 Ph\u1EE5", Ky: "V\u0169 Kh\xFAc" },
    9: { Loc: "Ph\xE1 Qu\xE2n", Quyen: "C\u1EF1 M\xF4n", Khoa: "Th\xE1i \xC2m", Ky: "Tham Lang" }
  };
  const tuHoa = tuHoaMap[yearCanIndex];
  for (let p of palates) {
    let starsInPalate = [...p.chinhTinh.map((s) => s.split("(")[0].trim()), ...p.phuTinh];
    if (starsInPalate.includes(tuHoa.Loc)) p.phuTinh.push("H\xF3a L\u1ED9c");
    if (starsInPalate.includes(tuHoa.Quyen)) p.phuTinh.push("H\xF3a Quy\u1EC1n");
    if (starsInPalate.includes(tuHoa.Khoa)) p.phuTinh.push("H\xF3a Khoa");
    if (starsInPalate.includes(tuHoa.Ky)) p.phuTinh.push("H\xF3a K\u1EF5");
  }
  if (viewYearCanIndex !== void 0 && viewYearChiIndex !== void 0) {
    palates[viewYearChiIndex].phuTinh.push("L.Th\xE1i Tu\u1EBF");
    const lLocTon = locTonMap[viewYearCanIndex];
    palates[lLocTon].phuTinh.push("L.L\u1ED9c T\u1ED3n");
    palates[(lLocTon + 1) % 12].phuTinh.push("L.K\xECnh D\u01B0\u01A1ng");
    palates[(lLocTon - 1 + 12) % 12].phuTinh.push("L.\u0110\xE0 La");
    palates[khoiMap[viewYearCanIndex]].phuTinh.push("L.Thi\xEAn Kh\xF4i");
    palates[vietMap[viewYearCanIndex]].phuTinh.push("L.Thi\xEAn Vi\u1EC7t");
    palates[maMap[viewYearChiIndex]].phuTinh.push("L.Thi\xEAn M\xE3");
    palates[(viewYearChiIndex + 2) % 12].phuTinh.push("L.Tang M\xF4n");
    palates[(viewYearChiIndex + 8) % 12].phuTinh.push("L.B\u1EA1ch H\u1ED5");
    palates[(6 - viewYearChiIndex + 120) % 12].phuTinh.push("L.Thi\xEAn Kh\u1ED1c");
    palates[(6 + viewYearChiIndex) % 12].phuTinh.push("L.Thi\xEAn H\u01B0");
    const lTuHoa = tuHoaMap[viewYearCanIndex];
    for (let p of palates) {
      let starsInPalate = [...p.chinhTinh.map((s) => s.split("(")[0].trim()), ...p.phuTinh];
      if (starsInPalate.includes(lTuHoa.Loc)) p.phuTinh.push("L.H\xF3a L\u1ED9c");
      if (starsInPalate.includes(lTuHoa.Quyen)) p.phuTinh.push("L.H\xF3a Quy\u1EC1n");
      if (starsInPalate.includes(lTuHoa.Khoa)) p.phuTinh.push("L.H\xF3a Khoa");
      if (starsInPalate.includes(lTuHoa.Ky)) p.phuTinh.push("L.H\xF3a K\u1EF5");
    }
  }
  return {
    amDuongNamNu: (isDuongCan ? "D\u01B0\u01A1ng " : "\xC2m ") + (isNam ? "Nam" : "N\u1EEF"),
    canChiNam: yearCanChiStr,
    banMenhNapAm,
    cucName: cuc.name,
    cucNumber: cuc.number,
    chuMenh: CHU_MENH[menhIndex],
    chuThan: CHU_THAN[yearChiIndex],
    menhCung: DIA_CHI[menhIndex],
    thanCung: DIA_CHI[thanIndex],
    canLuongStr,
    tuoiAm,
    tieuHanCung,
    luuDaiHanCung,
    viewYearStr: viewYearCanIndex !== void 0 && viewYearChiIndex !== void 0 ? THIEN_CAN[viewYearCanIndex] + " " + DIA_CHI[viewYearChiIndex] : null,
    palates
  };
}

// ../IChingNow/shared/src/utils/ziwei/solarTime.js
var import_lunar_javascript = require("lunar-javascript");
var STEMS_ZH = ["\u7532", "\u4E59", "\u4E19", "\u4E01", "\u620A", "\u5DF1", "\u5E9A", "\u8F9B", "\u58EC", "\u7678"];
var BRANCHES_ZH = ["\u5B50", "\u4E11", "\u5BC5", "\u536F", "\u8FB0", "\u5DF3", "\u5348", "\u672A", "\u7533", "\u9149", "\u620C", "\u4EA5"];
var THIEN_CAN2 = ["Gi\xE1p", "\u1EA4t", "B\xEDnh", "\u0110inh", "M\u1EADu", "K\u1EF7", "Canh", "T\xE2n", "Nh\xE2m", "Qu\xFD"];
var DIA_CHI2 = ["T\xFD", "S\u1EEDu", "D\u1EA7n", "M\xE3o", "Th\xECn", "T\u1EF5", "Ng\u1ECD", "M\xF9i", "Th\xE2n", "D\u1EADu", "Tu\u1EA5t", "H\u1EE3i"];
var SECONDS_PER_DAY = 86400;
var mod = (value, base) => (value % base + base) % base;
function isValidGregorianDate(year, month, day) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}
function isLeapYear(year) {
  return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
}
function dayOfYear(year, month, day) {
  return Math.floor((Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 0)) / 864e5);
}
function equationOfTimeMinutes(year, month, day, clockHour = 12, clockMinute = 0) {
  if (!isValidGregorianDate(year, month, day)) return 0;
  const daysInYear = isLeapYear(year) ? 366 : 365;
  const fractionalHour = clockHour + clockMinute / 60;
  const gamma = 2 * Math.PI / daysInYear * (dayOfYear(year, month, day) - 1 + (fractionalHour - 12) / 24);
  return 229.18 * (75e-6 + 1868e-6 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
}
function branchFromSolarMinutes(normalizedMinutes) {
  if (normalizedMinutes >= 1380 || normalizedMinutes < 60) return 0;
  return Math.floor((normalizedMinutes - 60) / 120) + 1;
}
function calculateTrueSolarTime(input) {
  const dateValid = isValidGregorianDate(input.year, input.month, input.day);
  const corrected = input.longitude !== void 0 && input.longitude !== null && Number.isFinite(Number(input.longitude));
  const utcOffset = input.utcOffsetMinutes !== void 0 && Number.isFinite(Number(input.utcOffsetMinutes)) ? Number(input.utcOffsetMinutes) : 420;
  const meridian = utcOffset / 4;
  const longitudeCorrectionMinutes = corrected ? (Number(input.longitude) - meridian) * 4 : 0;
  const eot = corrected && dateValid ? equationOfTimeMinutes(input.year, input.month, input.day, input.clockHour, input.clockMinute) : 0;
  const totalCorrectionMinutes = longitudeCorrectionMinutes + eot;
  const rawMinutes = input.clockHour * 60 + input.clockMinute + totalCorrectionMinutes;
  const roundedTotalSeconds = Math.round(rawMinutes * 60);
  const dayOffset = Math.floor(roundedTotalSeconds / SECONDS_PER_DAY);
  const secondOfDay = mod(roundedTotalSeconds, SECONDS_PER_DAY);
  const hour = Math.floor(secondOfDay / 3600);
  const minute = Math.floor(secondOfDay % 3600 / 60);
  const second = secondOfDay % 60;
  const normalizedMinutes = secondOfDay / 60;
  const branch = branchFromSolarMinutes(normalizedMinutes);
  return {
    dateValid,
    corrected,
    meridianDeg: meridian,
    utcOffsetMinutes: utcOffset,
    longitudeCorrectionMinutes,
    equationOfTimeMinutes: eot,
    totalCorrectionMinutes,
    rawMinutes,
    normalizedMinutes,
    dayOffset,
    hour,
    minute,
    second,
    branch,
    branchName: DIA_CHI2[branch]
  };
}
function translateGanZhiToVi(gz) {
  if (!gz || typeof gz !== "string") return "";
  const ganChar = gz[0];
  const zhiChar = gz[1];
  const ganIdx = STEMS_ZH.indexOf(ganChar);
  const zhiIdx = BRANCHES_ZH.indexOf(zhiChar);
  if (ganIdx >= 0 && zhiIdx >= 0) {
    return `${THIEN_CAN2[ganIdx]} ${DIA_CHI2[zhiIdx]}`;
  }
  return gz;
}
function resolveEffectiveLunarDate(year, month, day, policy = "split") {
  if (policy !== "split" && policy !== "next-month" && policy !== "prev-month" && policy !== "origin-month") {
    throw new RangeError(
      `Ch\xEDnh s\xE1ch th\xE1ng nhu\u1EADn ph\u1EA3i l\xE0 'split' | 'next-month' | 'prev-month' | 'origin-month'; nh\u1EADn \u0111\u01B0\u1EE3c ${String(policy)}`
    );
  }
  const lunar = import_lunar_javascript.Solar.fromYmd(year, month, day).getLunar();
  const rawLunarMonth = Number(lunar.getMonth());
  const rawLunarDay = Number(lunar.getDay());
  const isRawLeapMonth = rawLunarMonth < 0;
  const absoluteMonth = Math.abs(rawLunarMonth);
  if (!isRawLeapMonth) {
    return {
      lunarYear: Number(lunar.getYear()),
      lunarMonth: absoluteMonth,
      lunarDay: rawLunarDay,
      isLeapMonth: false,
      rawLunarMonth,
      rawLunarDay
    };
  }
  let lunarYear = Number(lunar.getYear());
  let lunarMonth = absoluteMonth;
  let isLeapMonth = false;
  if (policy === "split") {
    if (rawLunarDay > 15) lunarMonth = absoluteMonth + 1;
  } else if (policy === "next-month") {
    lunarMonth = absoluteMonth + 1;
  } else if (policy === "origin-month") {
    isLeapMonth = true;
  }
  if (lunarMonth > 12) {
    lunarMonth = 1;
    lunarYear += 1;
  }
  let lunarDay = rawLunarDay;
  try {
    const monthKey = isLeapMonth ? -lunarMonth : lunarMonth;
    const dayCount = import_lunar_javascript.LunarMonth.fromYm(lunarYear, monthKey)?.getDayCount?.();
    if (typeof dayCount === "number" && dayCount > 0 && lunarDay > dayCount) lunarDay = dayCount;
  } catch {
  }
  return {
    lunarYear,
    lunarMonth,
    lunarDay,
    isLeapMonth,
    rawLunarMonth,
    rawLunarDay
  };
}
function getFourPillarsFromSolar(year, month, day, hourIndex = 0, policy = "split") {
  const solar = import_lunar_javascript.Solar.fromYmd(year, month, day);
  const lunar = solar.getLunar();
  const effective = resolveEffectiveLunarDate(year, month, day, policy);
  const yearStem = STEMS_ZH.indexOf(lunar.getYearGan());
  const yearBranch = BRANCHES_ZH.indexOf(lunar.getYearZhi());
  let fourPillars = [];
  let fourPillarsLunar = [];
  let details = null;
  try {
    const branchIdx = hourIndex !== void 0 && hourIndex >= 0 && hourIndex <= 11 ? hourIndex : 0;
    const effHour = branchIdx * 2;
    const ec = import_lunar_javascript.Solar.fromYmdHms(year, month, day, effHour, 0, 0).getLunar().getEightChar();
    const yearGZ = translateGanZhiToVi(ec.getYear());
    const monthGZ = translateGanZhiToVi(ec.getMonth());
    const dayStemIdx = STEMS_ZH.indexOf(lunar.getDayGan());
    const dayBranchIdx = BRANCHES_ZH.indexOf(lunar.getDayZhi());
    const dayGZ = `${THIEN_CAN2[dayStemIdx]} ${DIA_CHI2[dayBranchIdx]}`;
    const timeStemBase = dayStemIdx % 5 * 2;
    const timeStemIdx = (timeStemBase + branchIdx) % 10;
    const timeGZ = `${THIEN_CAN2[timeStemIdx]} ${DIA_CHI2[branchIdx]}`;
    fourPillars = [yearGZ, monthGZ, dayGZ, timeGZ];
    const absM = effective.lunarMonth;
    const safeYearStem = yearStem >= 0 ? yearStem : 0;
    const safeYearBranch = yearBranch >= 0 ? yearBranch : 0;
    const yearGZLunar = `${THIEN_CAN2[safeYearStem]} ${DIA_CHI2[safeYearBranch]}`;
    const monthBranchIdx = (absM + 1) % 12;
    const monthStemBase = (safeYearStem % 5 * 2 + 2) % 10;
    const monthStemIdx = (monthStemBase + (absM - 1)) % 10;
    const monthGZLunar = `${THIEN_CAN2[monthStemIdx]} ${DIA_CHI2[monthBranchIdx]}`;
    fourPillarsLunar = [yearGZLunar, monthGZLunar, dayGZ, timeGZ];
    details = {
      solarTermPillars: {
        year: yearGZ,
        month: monthGZ,
        day: dayGZ,
        hour: timeGZ
      },
      lunarPillars: {
        year: yearGZLunar,
        month: monthGZLunar,
        day: dayGZ,
        hour: timeGZ
      },
      dayStemIndex: dayStemIdx,
      dayBranchIndex: dayBranchIdx,
      hourStemIndex: timeStemIdx,
      hourBranchIndex: branchIdx
    };
  } catch {
  }
  return {
    lunarYear: effective.lunarYear,
    lunarMonth: effective.lunarMonth,
    lunarDay: effective.lunarDay,
    isLeapMonth: effective.isLeapMonth,
    rawLunarMonth: effective.rawLunarMonth,
    rawLunarDay: effective.rawLunarDay,
    yearStem: yearStem >= 0 ? yearStem : 0,
    yearBranch: yearBranch >= 0 ? yearBranch : 0,
    fourPillars,
    fourPillarsLunar,
    details
  };
}

// ../IChingNow/shared/src/utils/ziwei/schoolConfig.js
var DEFAULT_LEAP_MONTH = "split";
var DEFAULT_SCHOOL_CONFIG = {
  brightnessSchool: "v11",
  // Mặc định Nam Phái Việt Nam (v11), hỗ trợ 'default' (Toàn Thư), 'XD1', 'ZZ' (Trung Châu), 'XD2'
  gengYearSihua: "v11",
  // Mặc định Nam Phái: Nhật - Vũ - Đồng - Âm ('GYWTY'), hỗ trợ 'GYWYT', 'GYWFT', 'GYWFX', 'GYWTX'
  tianmaSchool: "year-branch",
  // Khởi Thiên Mã theo Chi năm sinh
  tiankongSchool: "normal",
  // Khởi Thiên Không trước Thái Tuế 1 cung
  jiekongSchool: "double",
  // Tuần Không & Triệt Không chính - phụ
  kuiyueSchool: "v11",
  // Khôi Việt chuẩn Nam Phái / Toàn Thư
  tianshiTianshang: "normal",
  // Thiên Thương cư Nô Bộc, Thiên Sứ cư Tật Ách
  changshengSchool: "yin-yang-shun-ni",
  // Thủy Thổ đồng cung tại Thân, Dương Nam Âm Nữ thuận, Âm Nam Dương Nữ nghịch
  lateZishi: "next-day",
  // Giờ Tý muộn (23:00–00:00) sang ngày hôm sau
  leapMonth: DEFAULT_LEAP_MONTH
  // Tháng nhuận phân đôi (1–15 tháng trước, 16–30 tháng sau)
};
var SCHOOL_STAR_ID_TO_NAME = {
  // 14 Chính Tinh
  1: "T\u1EED Vi",
  2: "Thi\xEAn C\u01A1",
  3: "Th\xE1i D\u01B0\u01A1ng",
  4: "V\u0169 Kh\xFAc",
  5: "Thi\xEAn \u0110\u1ED3ng",
  6: "Li\xEAm Trinh",
  7: "Thi\xEAn Ph\u1EE7",
  8: "Th\xE1i \xC2m",
  9: "Tham Lang",
  10: "C\u1EF1 M\xF4n",
  11: "Thi\xEAn T\u01B0\u1EDBng",
  12: "Thi\xEAn L\u01B0\u01A1ng",
  13: "Th\u1EA5t S\xE1t",
  14: "Ph\xE1 Qu\xE2n",
  // Lục Cát
  15: "V\u0103n X\u01B0\u01A1ng",
  16: "V\u0103n Kh\xFAc",
  17: "T\u1EA3 Ph\u1EE5",
  18: "H\u1EEFu B\u1EADt",
  19: "Thi\xEAn Kh\xF4i",
  20: "Thi\xEAn Vi\u1EC7t",
  // Lộc Mã + Lục Sát
  21: "L\u1ED9c T\u1ED3n",
  22: "Thi\xEAn M\xE3",
  23: "H\u1ECFa Tinh",
  24: "Linh Tinh",
  25: "K\xECnh D\u01B0\u01A1ng",
  26: "\u0110\xE0 La",
  27: "\u0110\u1ECBa Kh\xF4ng",
  28: "\u0110\u1ECBa Ki\u1EBFp",
  // Tạp Diệu
  29: "Thi\xEAn Ph\xFAc",
  30: "Thi\xEAn Quan",
  31: "Thi\xEAn H\xECnh",
  32: "B\xE1t T\u1ECDa",
  33: "Tam Thai",
  34: "Thi\xEAn T\xE0i",
  37: "Thi\xEAn Kh\xF4ng",
  38: "Thi\xEAn Di\xEAu",
  39: "Thi\xEAn Kh\u1ED1c",
  40: "Thi\xEAn H\u1EF7",
  41: "Thi\xEAn H\u01B0",
  42: "Thi\xEAn Qu\xFD",
  43: "Thi\xEAn Th\u1ECD",
  45: "Thi\xEAn \u0110\u1EE9c",
  48: "C\xF4 Th\u1EA7n",
  51: "H\u1ED3ng Loan",
  52: "\xC2n Quang",
  53: "Ph\xE1 To\xE1i",
  55: "Hoa C\xE1i",
  56: "Gi\u1EA3i Th\u1EA7n",
  57: "Qu\u1EA3 T\xFA",
  58: "Ph\u01B0\u1EE3ng C\xE1t",
  59: "Phi Li\xEAm",
  60: "Long Tr\xEC",
  62: "\u0110\u1EA1i Hao",
  64: "Thi\xEAn S\u1EE9",
  65: "Thi\xEAn Th\u01B0\u01A1ng",
  77: "Tri\u1EC7t Kh\xF4ng",
  78: "Tu\u1EA7n Kh\xF4ng",
  79: "Thi\xEAn Gi\u1EA3i",
  80: "\xC2m S\xE1t",
  81: "Long \u0110\u1EE9c",
  82: "\u0110\xE0o Hoa"
};
var SCHOOL_AX = {
  SB_QS: [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 1, 2, 2, 3, 2, 1, 1, 2, 2, 3, 2], [0, 1, 7, 3, 2, 4, 5, 1, 7, 3, 2, 4, 5], [0, 7, 6, 2, 1, 2, 2, 2, 3, 3, 5, 6, 7], [0, 2, 1, 3, 4, 1, 5, 2, 1, 3, 4, 1, 5], [0, 2, 6, 4, 5, 5, 1, 7, 6, 2, 5, 5, 1], [0, 5, 4, 1, 5, 4, 7, 5, 4, 1, 5, 4, 7], [0, 1, 1, 1, 3, 1, 3, 2, 1, 3, 2, 1, 3], [0, 1, 1, 2, 7, 7, 7, 6, 6, 4, 2, 2, 1], [0, 2, 1, 5, 4, 1, 7, 2, 1, 5, 4, 1, 7], [0, 2, 6, 1, 1, 7, 2, 2, 6, 1, 1, 7, 2], [0, 1, 1, 1, 7, 3, 3, 1, 3, 1, 7, 3, 3], [0, 1, 2, 1, 1, 1, 3, 1, 2, 7, 3, 1, 7], [0, 2, 1, 1, 2, 1, 5, 2, 1, 1, 2, 1, 5], [0, 1, 2, 3, 7, 2, 5, 1, 2, 3, 7, 2, 5], [0, 3, 1, 7, 4, 3, 1, 7, 4, 3, 1, 7, 4], [0, 3, 1, 5, 2, 3, 1, 7, 2, 3, 1, 7, 2], [0, 2, 1, 1, 7, 1, 5, 2, 1, 5, 7, 1, 6], [0, 1, 1, 2, 7, 1, 5, 2, 1, 6, 7, 1, 5], [0, 2, 2, 0, 1, 0, 0, 1, 0, 0, 0, 0, 2], [0, 0, 0, 2, 0, 0, 2, 0, 2, 1, 1, 0, 0], [0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1], [0, 0, 0, 2, 0, 0, 5, 0, 0, 2, 0, 0, 5], [0, 7, 3, 1, 4, 7, 3, 1, 4, 7, 3, 1, 4], [0, 7, 3, 1, 4, 7, 3, 1, 4, 7, 3, 1, 4], [0, 7, 1, 0, 7, 1, 0, 7, 1, 0, 7, 1, 0], [0, 0, 1, 7, 0, 1, 7, 0, 1, 7, 0, 1, 7], [0, 5, 7, 7, 5, 7, 1, 1, 5, 1, 1, 7, 7], [0, 7, 7, 5, 5, 7, 6, 1, 5, 1, 5, 5, 7], [0, 5, 0, 2, 5, 0, 2, 5, 0, 1, 1, 0, 1], [0, 0, 0, 5, 2, 2, 2, 1, 1, 0, 5, 5, 2], [0, 5, 7, 1, 1, 5, 7, 5, 7, 7, 1, 1, 7], [0, 7, 1, 1, 5, 2, 1, 2, 5, 1, 1, 5, 1], [0, 5, 1, 5, 7, 1, 5, 2, 1, 2, 1, 2, 5], [0, 2, 5, 1, 2, 7, 1, 2, 5, 1, 2, 7, 1], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 7, 5, 7, 5, 1, 1, 1, 7, 2, 2, 7, 5], [0, 7, 5, 2, 1, 7, 5, 5, 2, 7, 1, 1, 7], [0, 5, 1, 5, 1, 5, 6, 7, 5, 1, 6, 5, 5], [0, 2, 7, 1, 2, 7, 1, 1, 7, 2, 1, 7, 2], [0, 7, 1, 2, 1, 7, 2, 5, 7, 1, 2, 7, 5], [0, 1, 2, 5, 2, 2, 5, 1, 2, 7, 1, 2, 5], [0, 5, 1, 2, 7, 1, 5, 5, 2, 2, 5, 1, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 1, 5, 5, 1, 2, 2, 1, 5, 6, 1, 5], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 5, 0, 0, 7, 0, 0, 5, 0, 0, 7], [0, 7, 0, 0, 5, 0, 0, 7, 0, 0, 5, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 7, 2, 1, 1, 2, 2, 7, 1, 2, 7, 1], [0, 5, 1, 5, 1, 1, 5, 1, 2, 5, 7, 1, 6], [0, 0, 7, 0, 0, 0, 7, 0, 0, 0, 5, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 7, 0, 0, 1, 0, 0, 7, 0, 0, 5, 0], [0, 1, 5, 1, 1, 1, 2, 1, 5, 6, 2, 1, 5], [0, 0, 5, 0, 0, 7, 0, 0, 6, 0, 0, 7, 0], [0, 1, 5, 1, 2, 7, 1, 5, 7, 6, 1, 1, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 5, 5, 1, 1, 7, 6, 1, 5, 1, 7, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 5, 7, 6, 5, 7, 2, 5, 7, 6, 5, 7], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 7, 7, 5, 5, 7, 5, 5, 5, 5, 7, 7, 2], [0, 7, 5, 5, 7, 5, 5, 7, 7, 5, 5, 5, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 7, 6, 7, 5, 7, 1, 1, 1, 1, 1, 0, 0], [0, 7, 5, 7, 5, 7, 1, 1, 7, 1, 1, 7, 5], [0, 1, 3, 1, 1, 1, 2, 1, 3, 4, 2, 1, 3], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 7, 0, 0, 5, 0, 0, 7, 0, 0, 5, 0, 0]],
  SB_XD1: [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 1, 1, 2, 3, 2, 1, 1, 2, 2, 3, 2], [0, 1, 7, 3, 2, 4, 5, 1, 7, 3, 2, 4, 5], [0, 7, 6, 2, 1, 2, 2, 1, 3, 4, 5, 7, 7], [0, 2, 1, 3, 4, 1, 5, 2, 1, 3, 4, 1, 5], [0, 2, 6, 4, 1, 5, 1, 7, 6, 2, 5, 5, 1], [0, 5, 4, 1, 5, 4, 7, 5, 4, 1, 5, 4, 7], [0, 1, 1, 1, 3, 2, 3, 2, 1, 3, 2, 2, 3], [0, 1, 1, 6, 7, 7, 7, 7, 5, 4, 2, 2, 1], [0, 2, 1, 5, 3, 1, 7, 2, 1, 5, 4, 1, 7], [0, 2, 6, 1, 1, 5, 5, 2, 5, 1, 1, 5, 2], [0, 1, 1, 1, 7, 5, 3, 3, 3, 1, 7, 3, 3], [0, 1, 2, 1, 2, 1, 7, 1, 2, 7, 3, 1, 7], [0, 2, 1, 1, 2, 3, 5, 2, 1, 1, 2, 1, 5], [0, 1, 2, 3, 7, 2, 5, 1, 2, 3, 7, 2, 5], [0, 3, 1, 7, 2, 3, 1, 7, 4, 3, 1, 7, 4], [0, 3, 1, 5, 2, 3, 1, 7, 2, 3, 1, 7, 2], [0, 2, 1, 1, 7, 1, 5, 2, 1, 5, 7, 1, 6], [0, 1, 1, 2, 7, 1, 5, 2, 1, 6, 7, 1, 5], [0, 2, 2, 0, 1, 0, 0, 1, 0, 0, 0, 0, 2], [0, 0, 0, 2, 0, 0, 2, 0, 2, 1, 1, 0, 0], [0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1], [0, 0, 0, 2, 0, 0, 5, 0, 0, 2, 0, 0, 5], [0, 7, 3, 1, 4, 7, 3, 1, 4, 7, 3, 1, 4], [0, 7, 3, 1, 4, 7, 3, 1, 4, 7, 3, 1, 4], [0, 2, 1, 4, 7, 1, 4, 7, 1, 4, 2, 1, 4], [0, 4, 1, 7, 4, 1, 7, 4, 1, 7, 4, 1, 7], [0, 5, 7, 7, 5, 7, 1, 1, 5, 1, 1, 7, 7], [0, 7, 7, 5, 5, 7, 6, 1, 5, 1, 5, 5, 7], [0, 5, 0, 2, 5, 0, 2, 5, 0, 1, 1, 0, 1], [0, 0, 0, 5, 2, 2, 2, 1, 1, 0, 5, 5, 2], [0, 5, 7, 1, 1, 5, 7, 5, 7, 7, 1, 1, 7], [0, 7, 1, 1, 5, 2, 1, 2, 5, 1, 1, 5, 1], [0, 5, 1, 5, 7, 1, 5, 2, 1, 2, 1, 2, 5], [0, 2, 5, 1, 2, 7, 1, 2, 5, 1, 2, 7, 1], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 7, 5, 7, 5, 1, 1, 1, 7, 2, 2, 7, 5], [0, 7, 5, 2, 1, 7, 5, 5, 2, 7, 1, 1, 7], [0, 5, 1, 5, 1, 5, 6, 7, 5, 1, 6, 5, 5], [0, 2, 7, 1, 2, 7, 1, 1, 7, 2, 1, 7, 2], [0, 7, 1, 2, 1, 7, 2, 5, 7, 1, 2, 7, 5], [0, 1, 2, 5, 2, 2, 5, 1, 2, 7, 1, 2, 5], [0, 5, 1, 2, 7, 1, 5, 5, 2, 2, 5, 1, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 1, 5, 5, 1, 2, 2, 1, 5, 6, 1, 5], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 5, 0, 0, 7, 0, 0, 5, 0, 0, 7], [0, 7, 0, 0, 5, 0, 0, 7, 0, 0, 5, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 7, 2, 1, 1, 2, 2, 7, 1, 2, 7, 1], [0, 5, 1, 5, 1, 1, 5, 1, 2, 5, 7, 1, 6], [0, 0, 7, 0, 0, 0, 7, 0, 0, 0, 5, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 7, 0, 0, 1, 0, 0, 7, 0, 0, 5, 0], [0, 1, 5, 1, 1, 1, 2, 1, 5, 6, 2, 1, 5], [0, 0, 5, 0, 0, 7, 0, 0, 6, 0, 0, 7, 0], [0, 1, 5, 1, 2, 7, 1, 5, 7, 6, 1, 1, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 5, 5, 1, 1, 7, 6, 1, 5, 1, 7, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 5, 7, 6, 5, 7, 2, 5, 7, 6, 5, 7], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 7, 7, 5, 5, 7, 5, 5, 5, 5, 7, 7, 2], [0, 7, 5, 5, 7, 5, 5, 7, 7, 5, 5, 5, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 7, 6, 7, 5, 7, 1, 1, 1, 1, 1, 0, 0], [0, 7, 5, 7, 5, 7, 1, 1, 7, 1, 1, 7, 5], [0, 1, 3, 1, 1, 1, 2, 1, 3, 4, 2, 1, 3], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 7, 0, 0, 5, 0, 0, 7, 0, 0, 5, 0, 0]],
  SB_ZZ: [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 3, 1, 1, 2, 5, 2, 1, 1, 2, 3, 4, 2], [0, 1, 5, 2, 2, 1, 3, 1, 5, 3, 2, 1, 3], [0, 5, 5, 2, 1, 2, 2, 1, 3, 4, 4, 5, 5], [0, 2, 1, 4, 5, 1, 3, 2, 1, 3, 2, 1, 3], [0, 2, 5, 4, 1, 3, 1, 5, 5, 2, 3, 3, 1], [0, 3, 2, 1, 4, 2, 5, 3, 1, 1, 3, 2, 5], [0, 1, 1, 1, 3, 1, 3, 2, 1, 3, 5, 1, 2], [0, 1, 1, 4, 5, 4, 5, 5, 3, 3, 2, 2, 1], [0, 2, 1, 3, 4, 1, 5, 2, 1, 3, 3, 1, 5], [0, 2, 2, 1, 1, 3, 3, 2, 5, 1, 1, 2, 2], [0, 1, 1, 1, 5, 2, 3, 2, 4, 1, 5, 4, 3], [0, 1, 2, 1, 1, 2, 5, 1, 2, 5, 4, 2, 5], [0, 2, 1, 1, 5, 2, 3, 2, 2, 1, 4, 1, 3], [0, 1, 2, 5, 2, 2, 4, 1, 1, 5, 5, 2, 3], [0, 2, 1, 5, 3, 2, 1, 5, 3, 2, 1, 5, 2], [0, 1, 1, 3, 2, 1, 1, 5, 2, 3, 1, 5, 2], [0, 2, 1, 1, 5, 1, 3, 2, 1, 3, 5, 1, 4], [0, 1, 1, 2, 5, 1, 3, 2, 1, 4, 5, 1, 3], [0, 2, 2, 0, 1, 0, 0, 1, 0, 0, 0, 0, 2], [0, 0, 0, 2, 0, 0, 2, 0, 2, 1, 1, 0, 0], [0, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1], [0, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0, 3], [0, 3, 2, 1, 3, 4, 2, 1, 4, 5, 5, 1, 3], [0, 5, 5, 1, 1, 2, 2, 1, 2, 2, 5, 1, 1], [0, 5, 1, 0, 5, 1, 0, 3, 1, 0, 5, 1, 0], [0, 0, 1, 5, 0, 1, 5, 0, 1, 5, 0, 1, 5], [0, 3, 5, 5, 3, 5, 1, 1, 3, 1, 1, 5, 5], [0, 5, 5, 3, 3, 5, 4, 1, 3, 1, 3, 3, 2], [0, 3, 0, 2, 3, 0, 2, 3, 0, 1, 1, 0, 1], [0, 0, 0, 3, 2, 2, 2, 1, 1, 0, 3, 3, 2], [0, 3, 5, 1, 1, 3, 5, 3, 5, 5, 1, 1, 5], [0, 5, 1, 1, 3, 2, 1, 2, 3, 1, 1, 3, 1], [0, 3, 1, 3, 5, 1, 3, 2, 1, 2, 1, 2, 3], [0, 2, 3, 1, 2, 5, 1, 2, 3, 1, 2, 5, 1], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 3, 5, 3, 1, 1, 1, 5, 2, 2, 5, 3], [0, 5, 3, 2, 1, 5, 3, 3, 2, 5, 1, 1, 5], [0, 3, 1, 3, 1, 3, 4, 5, 3, 1, 4, 3, 3], [0, 2, 5, 1, 2, 5, 1, 1, 5, 2, 1, 5, 2], [0, 5, 1, 2, 1, 5, 2, 3, 5, 1, 2, 5, 3], [0, 1, 2, 3, 2, 2, 3, 1, 2, 5, 1, 2, 3], [0, 3, 1, 2, 5, 1, 3, 3, 2, 2, 3, 1, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 1, 3, 3, 1, 2, 2, 1, 3, 4, 1, 3], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 3, 0, 0, 5, 0, 0, 3, 0, 0, 5], [0, 5, 0, 0, 3, 0, 0, 5, 0, 0, 3, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 5, 2, 1, 1, 2, 2, 5, 1, 2, 5, 1], [0, 3, 1, 3, 1, 1, 3, 1, 2, 3, 5, 1, 4], [0, 0, 5, 0, 0, 0, 5, 0, 0, 0, 3, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 5, 0, 0, 1, 0, 0, 5, 0, 0, 3, 0], [0, 1, 3, 1, 1, 1, 2, 1, 3, 4, 2, 1, 3], [0, 0, 3, 0, 0, 5, 0, 0, 4, 0, 0, 5, 0], [0, 1, 3, 1, 2, 5, 1, 3, 5, 4, 1, 1, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 3, 3, 1, 1, 5, 4, 1, 3, 1, 5, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 3, 5, 4, 3, 5, 2, 3, 5, 4, 3, 5], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 5, 3, 3, 5, 3, 3, 3, 3, 5, 5, 2], [0, 5, 3, 3, 5, 3, 3, 5, 5, 3, 3, 3, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 4, 5, 3, 5, 1, 1, 1, 1, 1, 0, 0], [0, 5, 3, 5, 3, 5, 1, 1, 5, 1, 1, 5, 3], [0, 1, 3, 1, 1, 1, 2, 1, 3, 4, 2, 1, 3], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 0, 0, 3, 0, 0, 5, 0, 0, 3, 0, 0]],
  SB_XD2: [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 4, 1, 1, 2, 4, 2, 1, 1, 2, 3, 5, 2], [0, 1, 5, 2, 2, 2, 3, 1, 5, 2, 2, 2, 3], [0, 5, 5, 2, 1, 2, 2, 1, 2, 3, 3, 5, 5], [0, 2, 1, 3, 5, 1, 3, 2, 1, 3, 2, 1, 3], [0, 2, 5, 3, 1, 2, 1, 5, 5, 2, 3, 3, 1], [0, 3, 2, 1, 4, 2, 5, 3, 1, 1, 3, 2, 5], [0, 2, 1, 1, 3, 1, 2, 2, 1, 2, 3, 1, 2], [0, 1, 1, 5, 5, 5, 5, 5, 5, 2, 2, 1, 1], [0, 2, 1, 3, 2, 1, 5, 2, 1, 3, 2, 1, 5], [0, 2, 5, 1, 2, 5, 1, 2, 5, 1, 2, 5, 1], [0, 1, 1, 1, 5, 2, 3, 2, 3, 1, 5, 5, 3], [0, 1, 2, 1, 1, 2, 5, 1, 2, 5, 3, 2, 5], [0, 2, 2, 1, 5, 1, 3, 2, 2, 1, 3, 1, 3], [0, 1, 1, 5, 2, 2, 3, 1, 1, 5, 5, 2, 3], [0, 2, 1, 5, 3, 2, 1, 4, 3, 2, 1, 5, 3], [0, 1, 2, 5, 3, 2, 1, 3, 2, 2, 1, 5, 3], [0, 2, 1, 2, 1, 1, 2, 2, 1, 2, 2, 1, 2], [0, 2, 1, 2, 1, 1, 2, 2, 1, 2, 2, 1, 2], [0, 1, 2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1], [0, 1, 2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1], [0, 2, 0, 1, 2, 0, 1, 2, 0, 1, 2, 0, 1], [0, 0, 0, 2, 0, 0, 3, 0, 0, 2, 0, 0, 3], [0, 5, 3, 1, 2, 5, 3, 1, 2, 5, 3, 1, 2], [0, 5, 3, 1, 2, 5, 3, 1, 2, 5, 3, 1, 2], [0, 5, 1, 0, 5, 1, 0, 5, 1, 0, 5, 1, 0], [0, 0, 1, 5, 0, 1, 5, 0, 1, 5, 0, 1, 5], [0, 3, 5, 5, 3, 5, 1, 1, 3, 1, 1, 5, 5], [0, 5, 5, 3, 3, 5, 4, 1, 3, 1, 3, 3, 2], [0, 3, 0, 2, 3, 0, 2, 3, 0, 1, 1, 0, 1], [0, 0, 0, 3, 2, 2, 2, 1, 1, 0, 3, 3, 2], [0, 3, 5, 1, 1, 3, 5, 3, 5, 5, 1, 1, 5], [0, 5, 1, 1, 3, 2, 1, 2, 3, 1, 1, 3, 1], [0, 3, 1, 3, 5, 1, 3, 2, 1, 2, 1, 2, 3], [0, 2, 3, 1, 2, 5, 1, 2, 3, 1, 2, 5, 1], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 3, 5, 3, 1, 1, 1, 5, 2, 2, 5, 3], [0, 5, 3, 2, 1, 5, 3, 3, 2, 5, 1, 1, 5], [0, 3, 1, 3, 1, 3, 4, 5, 3, 1, 4, 3, 3], [0, 2, 5, 1, 2, 5, 1, 1, 5, 2, 1, 5, 2], [0, 5, 1, 2, 1, 5, 2, 3, 5, 1, 2, 5, 3], [0, 1, 2, 3, 2, 2, 3, 1, 2, 5, 1, 2, 3], [0, 3, 1, 2, 5, 1, 3, 3, 2, 2, 3, 1, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 1, 3, 3, 1, 2, 2, 1, 3, 4, 1, 3], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 3, 0, 0, 5, 0, 0, 3, 0, 0, 5], [0, 5, 0, 0, 3, 0, 0, 5, 0, 0, 3, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 5, 2, 1, 1, 2, 2, 5, 1, 2, 5, 1], [0, 3, 1, 3, 1, 1, 3, 1, 2, 3, 5, 1, 4], [0, 0, 5, 0, 0, 0, 5, 0, 0, 0, 3, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 5, 0, 0, 1, 0, 0, 5, 0, 0, 3, 0], [0, 1, 3, 1, 1, 1, 2, 1, 3, 4, 2, 1, 3], [0, 0, 3, 0, 0, 5, 0, 0, 4, 0, 0, 5, 0], [0, 1, 3, 1, 2, 5, 1, 3, 5, 4, 1, 1, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 3, 3, 1, 1, 5, 4, 1, 3, 1, 5, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 2, 3, 5, 4, 3, 5, 2, 3, 5, 4, 3, 5], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 5, 3, 3, 5, 3, 3, 3, 3, 5, 5, 2], [0, 5, 3, 3, 5, 3, 3, 5, 5, 3, 3, 3, 2], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 4, 5, 3, 5, 1, 1, 1, 1, 1, 0, 0], [0, 5, 3, 5, 3, 5, 1, 1, 5, 1, 1, 5, 3], [0, 1, 3, 1, 1, 1, 2, 1, 3, 4, 2, 1, 3], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 5, 0, 0, 3, 0, 0, 5, 0, 0, 3, 0, 0]]
};
var BRIGHTNESS_NUM_TO_VI_7 = {
  1: { code: "M", label: "Mi\u1EBFu" },
  2: { code: "V", label: "V\u01B0\u1EE3ng" },
  3: { code: "\u0110", label: "\u0110\u1EAFc" },
  4: { code: "L", label: "L\u1EE3i" },
  5: { code: "B", label: "B\xECnh" },
  6: { code: "Bt", label: "B\u1EA5t" },
  7: { code: "H", label: "H\xE3m" }
};
var BRIGHTNESS_NUM_TO_VI_5 = {
  1: { code: "M", label: "Mi\u1EBFu" },
  2: { code: "V", label: "V\u01B0\u1EE3ng" },
  3: { code: "B", label: "B\xECnh" },
  4: { code: "N", label: "Nh\xE0n" },
  5: { code: "H", label: "H\xE3m" }
};
var V11_CODE_TO_LABEL = {
  M: "Mi\u1EBFu",
  V: "V\u01B0\u1EE3ng",
  \u0110: "\u0110\u1EAFc",
  B: "B\xECnh",
  H: "H\xE3m"
};
var SCHOOL_NAME_TO_ID = {};
for (const [idStr, nameVi] of Object.entries(SCHOOL_STAR_ID_TO_NAME)) {
  SCHOOL_NAME_TO_ID[nameVi] = Number(idStr);
}
var EXTRA_STAR_ALIASES = {
  "H\xE0m Tr\xEC": 82,
  "Ph\u01B0\u1EE3ng C\xE1c": 58,
  "B\xE1c S\u0129": 0,
  "\u7D2B\u5FAE": 1,
  "\u5929\u673A": 2,
  "\u592A\u9633": 3,
  "\u6B66\u66F2": 4,
  "\u5929\u540C": 5,
  "\u5EC9\u8D1E": 6,
  "\u5929\u5E9C": 7,
  "\u592A\u9634": 8,
  "\u8D2A\u72FC": 9,
  "\u5DE8\u95E8": 10,
  "\u5929\u76F8": 11,
  "\u5929\u6881": 12,
  "\u4E03\u6740": 13,
  "\u7834\u519B": 14,
  "\u6587\u660C": 15,
  "\u6587\u66F2": 16,
  "\u5DE6\u8F85": 17,
  "\u53F3\u5F3C": 18,
  "\u5929\u9B41": 19,
  "\u5929\u94BA": 20,
  "\u7984\u5B58": 21,
  "\u5929\u9A6C": 22,
  "\u706B\u661F": 23,
  "\u94C3\u661F": 24,
  "\u64CE\u7F8A": 25,
  "\u9640\u7F57": 26,
  "\u5730\u7A7A": 27,
  "\u5730\u52AB": 28
};
for (const [alias, id] of Object.entries(EXTRA_STAR_ALIASES)) {
  if (id > 0) SCHOOL_NAME_TO_ID[alias] = id;
}
var SB_BY_SCHOOL = {
  default: SCHOOL_AX.SB_QS,
  QS: SCHOOL_AX.SB_QS,
  XD1: SCHOOL_AX.SB_XD1,
  ZZ: SCHOOL_AX.SB_ZZ,
  XD2: SCHOOL_AX.SB_XD2
};
function getSchoolStarBrightness(starName, branchIdx, school = "v11") {
  if (!starName || typeof starName !== "string") return null;
  const cleanName = starName.replace(/^L\./, "").split("(")[0].trim();
  const bIdx = (Math.trunc(branchIdx) % 12 + 12) % 12;
  if (school === "v11") {
    const v11Row = MIEU_HAM_MAP[cleanName];
    if (v11Row && v11Row[bIdx]) {
      const code = v11Row[bIdx];
      const label = V11_CODE_TO_LABEL[code] || code;
      const tier2 = code === "M" || code === "V" ? "bright" : code === "H" ? "dim" : "normal";
      return { code, label, tier: tier2 };
    }
  }
  const effectiveSchool = school === "v11" || school === "default" ? "QS" : school;
  const id = SCHOOL_NAME_TO_ID[cleanName];
  if (!id) return null;
  const table = SB_BY_SCHOOL[effectiveSchool] || SCHOOL_AX.SB_QS;
  const v = table?.[id]?.[bIdx + 1];
  if (!v || v === 0) return null;
  const isFiveTier = effectiveSchool === "ZZ" || effectiveSchool === "XD2";
  const entry = isFiveTier ? BRIGHTNESS_NUM_TO_VI_5[v] : BRIGHTNESS_NUM_TO_VI_7[v];
  if (!entry) return null;
  const tier = entry.code === "M" || entry.code === "V" ? "bright" : entry.code === "H" || entry.code === "Bt" || entry.code === "N" ? "dim" : "normal";
  return {
    code: entry.code,
    label: entry.label,
    tier
  };
}

// ../IChingNow/shared/src/utils/ziwei/sihua.js
var import_lunar_javascript2 = require("lunar-javascript");
var SIHUA_TYPES = ["H\xF3a L\u1ED9c", "H\xF3a Quy\u1EC1n", "H\xF3a Khoa", "H\xF3a K\u1EF5"];
var SI_HUA_TABLE_V11 = {
  0: ["Li\xEAm Trinh", "Ph\xE1 Qu\xE2n", "V\u0169 Kh\xFAc", "Th\xE1i D\u01B0\u01A1ng"],
  // Giáp
  1: ["Thi\xEAn C\u01A1", "Thi\xEAn L\u01B0\u01A1ng", "T\u1EED Vi", "Th\xE1i \xC2m"],
  // Ất
  2: ["Thi\xEAn \u0110\u1ED3ng", "Thi\xEAn C\u01A1", "V\u0103n X\u01B0\u01A1ng", "Li\xEAm Trinh"],
  // Bính
  3: ["Th\xE1i \xC2m", "Thi\xEAn \u0110\u1ED3ng", "Thi\xEAn C\u01A1", "C\u1EF1 M\xF4n"],
  // Đinh
  4: ["Tham Lang", "Th\xE1i \xC2m", "H\u1EEFu B\u1EADt", "Thi\xEAn C\u01A1"],
  // Mậu
  5: ["V\u0169 Kh\xFAc", "Tham Lang", "Thi\xEAn L\u01B0\u01A1ng", "V\u0103n Kh\xFAc"],
  // Kỷ
  6: ["Th\xE1i D\u01B0\u01A1ng", "V\u0169 Kh\xFAc", "Thi\xEAn \u0110\u1ED3ng", "Th\xE1i \xC2m"],
  // Canh (Nam Phái: Nhật Vũ Đồng Âm)
  7: ["C\u1EF1 M\xF4n", "Thi\xEAn L\u01B0\u01A1ng", "V\u0103n Kh\xFAc", "V\u0103n X\u01B0\u01A1ng"],
  // Tân (Nam Phái v12: Cự Lương Khúc Xương)
  8: ["Thi\xEAn L\u01B0\u01A1ng", "T\u1EED Vi", "T\u1EA3 Ph\u1EE5", "V\u0169 Kh\xFAc"],
  // Nhâm
  9: ["Ph\xE1 Qu\xE2n", "C\u1EF1 M\xF4n", "Th\xE1i \xC2m", "Tham Lang"]
  // Quý
};
var GENG_SIHUA_VARIANTS = {
  v11: ["Th\xE1i D\u01B0\u01A1ng", "V\u0169 Kh\xFAc", "Thi\xEAn \u0110\u1ED3ng", "Th\xE1i \xC2m"],
  // Nhật Vũ Đồng Âm (Nam Phái Việt Nam)
  GYWTY: ["Th\xE1i D\u01B0\u01A1ng", "V\u0169 Kh\xFAc", "Thi\xEAn \u0110\u1ED3ng", "Th\xE1i \xC2m"],
  // Nhật Vũ Đồng Âm (Khoa Kỵ hoán đổi)
  GYWYT: ["Th\xE1i D\u01B0\u01A1ng", "V\u0169 Kh\xFAc", "Th\xE1i \xC2m", "Thi\xEAn \u0110\u1ED3ng"],
  // Nhật Vũ Âm Đồng (Đẩu Số Toàn Thư / iztro)
  GYWFT: ["Th\xE1i D\u01B0\u01A1ng", "V\u0169 Kh\xFAc", "Thi\xEAn Ph\u1EE7", "Thi\xEAn \u0110\u1ED3ng"],
  // Nhật Vũ Phủ Đồng (Trung Châu Phái)
  GYWFX: ["Th\xE1i D\u01B0\u01A1ng", "V\u0169 Kh\xFAc", "Thi\xEAn Ph\u1EE7", "Thi\xEAn T\u01B0\u1EDBng"],
  // Nhật Vũ Phủ Tướng
  GYWTX: ["Th\xE1i D\u01B0\u01A1ng", "V\u0169 Kh\xFAc", "Thi\xEAn \u0110\u1ED3ng", "Thi\xEAn T\u01B0\u1EDBng"]
  // Nhật Vũ Đồng Tướng
};
function resolveStemIndex(stemIndexOrName) {
  if (typeof stemIndexOrName === "number" && Number.isFinite(stemIndexOrName)) {
    return (Math.trunc(stemIndexOrName) % 10 + 10) % 10;
  }
  if (typeof stemIndexOrName === "string") {
    const clean = stemIndexOrName.trim().split(/\s+/)[0];
    const viIdx = THIEN_CAN2.indexOf(clean);
    if (viIdx >= 0) return viIdx;
    const zhIdx = STEMS_ZH.indexOf(clean);
    if (zhIdx >= 0) return zhIdx;
  }
  return 0;
}
function getPalaceStarNames(palace) {
  if (!palace) return [];
  if (Array.isArray(palace.chinhTinh) || Array.isArray(palace.phuTinh)) {
    const major = (palace.chinhTinh || []).map((s) => String(s).split("(")[0].trim());
    const minor = (palace.phuTinh || []).map((s) => String(s).split("(")[0].trim());
    return [...major, ...minor];
  }
  if (Array.isArray(palace.stars)) {
    return palace.stars.map((s) => typeof s === "string" ? s.split("(")[0].trim() : s.name);
  }
  return [];
}
function cleanPalaceFuncName(chucNang) {
  return String(chucNang || "").replace(/\s*<THÂN>/g, "").trim();
}
function getSiHuaByStem(stemIndexOrName, schoolConfig = {}) {
  const stemIdx = resolveStemIndex(stemIndexOrName);
  let row = [...SI_HUA_TABLE_V11[stemIdx] || SI_HUA_TABLE_V11[0]];
  if (stemIdx === 6 && schoolConfig?.gengYearSihua && GENG_SIHUA_VARIANTS[schoolConfig.gengYearSihua]) {
    row = [...GENG_SIHUA_VARIANTS[schoolConfig.gengYearSihua]];
  }
  if (stemIdx === 7 && schoolConfig?.gengYearSihua && schoolConfig.gengYearSihua !== "v11") {
    row = ["C\u1EF1 M\xF4n", "Th\xE1i D\u01B0\u01A1ng", "V\u0103n Kh\xFAc", "V\u0103n X\u01B0\u01A1ng"];
  } else if (stemIdx === 7 && (!schoolConfig?.gengYearSihua || schoolConfig.gengYearSihua === "v11")) {
    row = ["C\u1EF1 M\xF4n", "Thi\xEAn L\u01B0\u01A1ng", "V\u0103n Kh\xFAc", "V\u0103n X\u01B0\u01A1ng"];
  }
  const [loc, quyen, khoa, ky] = row;
  return {
    Loc: loc,
    Quyen: quyen,
    Khoa: khoa,
    Ky: ky,
    "H\xF3a L\u1ED9c": loc,
    "H\xF3a Quy\u1EC1n": quyen,
    "H\xF3a Khoa": khoa,
    "H\xF3a K\u1EF5": ky,
    \u7984: loc,
    \u6743: quyen,
    \u79D1: khoa,
    \u5FCC: ky
  };
}
function getYearStemIndex(year) {
  return ((year - 4) % 10 + 10) % 10;
}
function getYearBranchIndex(year) {
  return ((year - 4) % 12 + 12) % 12;
}
function getDaXianSiHua(chart, daXianSelector, schoolConfig = {}) {
  const palates = chart?.palates || chart?.palaces || [];
  if (!palates.length) return null;
  let dxPalace = null;
  if (typeof daXianSelector === "object" && daXianSelector !== null) {
    if (daXianSelector.chiIndex !== void 0) {
      dxPalace = palates.find((p) => p.chiIndex === daXianSelector.chiIndex) || null;
    } else if (daXianSelector.age !== void 0) {
      dxPalace = palates.find((p) => p.daiHan <= daXianSelector.age && daXianSelector.age < p.daiHan + 10) || null;
    }
  } else if (typeof daXianSelector === "number") {
    dxPalace = palates.find((p) => p.chiIndex === daXianSelector) || palates.find((p) => p.daiHan <= daXianSelector && daXianSelector < p.daiHan + 10) || null;
  }
  if (!dxPalace) return null;
  const stemIndex = resolveStemIndex(dxPalace.canName ?? dxPalace.stem);
  return {
    stemIndex,
    stemName: THIEN_CAN2[stemIndex],
    palaceChiIndex: dxPalace.chiIndex ?? dxPalace.branch,
    palaceChiName: dxPalace.chiName || DIA_CHI2[dxPalace.chiIndex ?? dxPalace.branch],
    palaceChucNang: cleanPalaceFuncName(dxPalace.chucNang || dxPalace.name),
    daiHanRange: dxPalace.daiHan ? `${dxPalace.daiHan}\u2013${dxPalace.daiHan + 9}` : null,
    transforms: getSiHuaByStem(stemIndex, schoolConfig)
  };
}
function getLiuNianSiHua(yearOrStemIndex, schoolConfig = {}) {
  const isFullYear = typeof yearOrStemIndex === "number" && yearOrStemIndex > 30;
  const stemIndex = isFullYear ? getYearStemIndex(yearOrStemIndex) : resolveStemIndex(yearOrStemIndex);
  const branchIndex = isFullYear ? getYearBranchIndex(yearOrStemIndex) : null;
  return {
    year: isFullYear ? yearOrStemIndex : null,
    stemIndex,
    stemName: THIEN_CAN2[stemIndex],
    branchIndex,
    branchName: branchIndex !== null ? DIA_CHI2[branchIndex] : null,
    transforms: getSiHuaByStem(stemIndex, schoolConfig)
  };
}
function getLiuYueStemIndex(yearStem, month) {
  const startStemOfYin = {
    0: 2,
    5: 2,
    1: 4,
    6: 4,
    2: 6,
    7: 6,
    3: 8,
    8: 8,
    4: 0,
    9: 0
  };
  const yStem = resolveStemIndex(yearStem);
  const yinStem = startStemOfYin[yStem] ?? 0;
  return (yinStem + (month - 1) % 12 + 10) % 10;
}
function getEffectiveLiuYueMonth(month, options = {}) {
  const normalizedMonth = Math.max(1, Math.min(12, Math.trunc(month || 1)));
  if (!options.isLeapMonth || (options.liuriDay ?? 1) <= 15) return normalizedMonth;
  return normalizedMonth >= 12 ? 1 : normalizedMonth + 1;
}
function getLuuNienDauQuanChi({
  yearBranchIndex,
  tieuHanChiIndex = null,
  birthLunarMonth = 1,
  birthHourIndex = 0,
  anchor = "luu-thai-tue"
} = {}) {
  const rawAnchor = anchor === "tieu-han" && Number.isInteger(tieuHanChiIndex) ? tieuHanChiIndex : yearBranchIndex;
  const anchorChi = (Math.trunc(Number(rawAnchor) || 0) % 12 + 12) % 12;
  const monthNum = Math.max(1, Math.min(12, Math.trunc(Number(birthLunarMonth) || 1)));
  const hourIdx = (Math.trunc(Number(birthHourIndex) || 0) % 12 + 12) % 12;
  return ((anchorChi - (monthNum - 1) + hourIdx) % 12 + 12) % 12;
}
function getLiuYueExtraStars(monthStemIndex, monthNguyetKienBranchIndex) {
  const locTonMap = { 0: 2, 1: 3, 2: 5, 3: 6, 4: 5, 5: 6, 6: 8, 7: 9, 8: 11, 9: 0 };
  const maMap = {
    0: 2,
    4: 2,
    8: 2,
    2: 8,
    6: 8,
    10: 8,
    3: 5,
    7: 5,
    11: 5,
    1: 11,
    5: 11,
    9: 11
  };
  const stemIdx = resolveStemIndex(monthStemIndex);
  const nkBranch = (Math.trunc(Number(monthNguyetKienBranchIndex) || 0) % 12 + 12) % 12;
  const locTonChi = locTonMap[stemIdx] ?? 2;
  return {
    locTonChi,
    kinhDuongChi: (locTonChi + 1) % 12,
    daLaChi: (locTonChi + 11) % 12,
    thienMaChi: maMap[nkBranch] ?? 2
  };
}
function getLiuYueSiHua(yearStem, month, options = {}, schoolConfig = {}) {
  const effectiveMonth = getEffectiveLiuYueMonth(month, options);
  const yStem = resolveStemIndex(yearStem);
  const sourceYearStem = options.isLeapMonth && effectiveMonth === 1 && (options.liuriDay ?? 1) > 15 ? resolveStemIndex(options.nextYearStem ?? (yStem + 1) % 10) : yStem;
  const stemIndex = getLiuYueStemIndex(sourceYearStem, effectiveMonth);
  const nguyetKienBranchIndex = (effectiveMonth + 1) % 12;
  const hasBirthMonth = Number.isInteger(Number(options?.birthLunarMonth)) && Number(options?.birthLunarMonth) >= 1;
  const hasBirthHour = options?.birthHourIndex !== void 0 && options?.birthHourIndex !== null && Number.isFinite(Number(options.birthHourIndex));
  const hasAnchor = Number.isInteger(options?.yearBranchIndex) || Number.isInteger(options?.anchorChiIndex);
  let branchIndex = nguyetKienBranchIndex;
  let douJunChi = null;
  let branchMode = "nguyet-kien";
  if (hasBirthMonth && hasBirthHour && hasAnchor) {
    const anchorMode = schoolConfig?.liuYueAnchor || options?.liuYueAnchor || "luu-thai-tue";
    const yearBranch = Number.isInteger(options?.anchorChiIndex) ? options.anchorChiIndex : options.yearBranchIndex;
    douJunChi = getLuuNienDauQuanChi({
      yearBranchIndex: yearBranch,
      tieuHanChiIndex: options?.tieuHanChiIndex ?? null,
      birthLunarMonth: Number(options.birthLunarMonth),
      birthHourIndex: Number(options.birthHourIndex),
      anchor: anchorMode
    });
    branchIndex = (douJunChi + effectiveMonth - 1) % 12;
    branchMode = "dau-quan";
  }
  return {
    stemIndex,
    stemName: THIEN_CAN2[stemIndex],
    branchIndex,
    branchName: DIA_CHI2[branchIndex],
    nguyetKienBranchIndex,
    douJunChi,
    branchMode,
    month: effectiveMonth,
    transforms: getSiHuaByStem(stemIndex, schoolConfig)
  };
}
function getLiuRiSiHua(lunarYear, lunarMonth, lunarDay, isLeapMonth = false, schoolConfig = {}) {
  try {
    const monthKey = isLeapMonth ? -Math.abs(lunarMonth) : Math.abs(lunarMonth);
    const lunar = import_lunar_javascript2.Lunar.fromYmd(lunarYear, monthKey, lunarDay);
    const stemIndex = STEMS_ZH.indexOf(lunar.getDayGan());
    if (stemIndex < 0) return null;
    return {
      stemIndex,
      stemName: THIEN_CAN2[stemIndex],
      transforms: getSiHuaByStem(stemIndex, schoolConfig)
    };
  } catch {
    return null;
  }
}
function getLiuShiSiHua(dayStemIndex, hourBranch, schoolConfig = {}) {
  const ziStemByDayStem = {
    0: 0,
    5: 0,
    1: 2,
    6: 2,
    2: 4,
    7: 4,
    3: 6,
    8: 6,
    4: 8,
    9: 8
  };
  const dStem = resolveStemIndex(dayStemIndex);
  const branch = (Math.trunc(hourBranch) % 12 + 12) % 12;
  const stemIndex = ((ziStemByDayStem[dStem] ?? 0) + branch) % 10;
  return {
    stemIndex,
    stemName: THIEN_CAN2[stemIndex],
    branchIndex: branch,
    branchName: DIA_CHI2[branch],
    transforms: getSiHuaByStem(stemIndex, schoolConfig)
  };
}
function detectPalaceSelfSihua(palace, allPalaces = [], schoolConfig = {}) {
  if (!palace) return { selfOut: [], oppositeIn: [], flyingToOpposite: [] };
  const chiIdx = palace.chiIndex ?? palace.branch ?? 0;
  const oppIdx = (chiIdx + 6) % 12;
  const oppPalace = allPalaces.find((p) => (p.chiIndex ?? p.branch) === oppIdx) || null;
  const transforms = getSiHuaByStem(palace.canName ?? palace.stem, schoolConfig);
  const ownStars = new Set(getPalaceStarNames(palace));
  const oppStars = new Set(getPalaceStarNames(oppPalace));
  const selfOut = [];
  const flyingToOpposite = [];
  for (const shType of SIHUA_TYPES) {
    const starName = transforms[shType];
    if (!starName) continue;
    if (ownStars.has(starName)) {
      selfOut.push({
        siHua: shType,
        shortCode: shType.replace("H\xF3a ", ""),
        starName,
        type: "tu-hoa-xuat",
        label: `T\u1EF1 ${shType}`
      });
    }
    if (oppStars.has(starName)) {
      flyingToOpposite.push({
        siHua: shType,
        shortCode: shType.replace("H\xF3a ", ""),
        starName,
        targetChiIndex: oppIdx,
        targetChiName: oppPalace?.chiName || DIA_CHI2[oppIdx],
        targetChucNang: cleanPalaceFuncName(oppPalace?.chucNang || oppPalace?.name),
        type: "hoa-xung-doi-cung",
        label: `Phi ${shType} sang \u0110\u1ED1i Cung`
      });
    }
  }
  const oppositeIn = [];
  if (oppPalace) {
    const oppTransforms = getSiHuaByStem(oppPalace.canName ?? oppPalace.stem, schoolConfig);
    for (const shType of SIHUA_TYPES) {
      const starName = oppTransforms[shType];
      if (starName && ownStars.has(starName)) {
        oppositeIn.push({
          siHua: shType,
          shortCode: shType.replace("H\xF3a ", ""),
          starName,
          fromChiIndex: oppIdx,
          fromChiName: oppPalace.chiName || DIA_CHI2[oppIdx],
          fromChucNang: cleanPalaceFuncName(oppPalace.chucNang || oppPalace.name),
          type: "huong-tam-tu-hoa",
          label: `H\u01B0\u1EDBng T\xE2m ${shType} (t\u1EEB ${cleanPalaceFuncName(oppPalace.chucNang || oppPalace.name)})`
        });
      }
    }
  }
  return {
    selfOut,
    oppositeIn,
    flyingToOpposite
  };
}
function buildChartFlyingSihua(chart, schoolConfig = {}) {
  const palates = chart?.palates || chart?.palaces || [];
  if (!palates.length) {
    return { laiNhanCung: null, palaces: [], incomingByPalace: {} };
  }
  const birthCanName = chart?.canChiNam ? String(chart.canChiNam).trim().split(/\s+/)[0] : null;
  const starToPalace = {};
  for (const p of palates) {
    const cIdx = p.chiIndex ?? p.branch;
    for (const sName of getPalaceStarNames(p)) {
      starToPalace[sName] = {
        chiIndex: cIdx,
        chiName: p.chiName || DIA_CHI2[cIdx],
        chucNang: cleanPalaceFuncName(p.chucNang || p.name)
      };
    }
  }
  const matchingLaiNhan = palates.filter((p) => p.canName === birthCanName);
  const primaryLaiNhan = matchingLaiNhan.find((p) => p.chiIndex >= 2) || matchingLaiNhan[0] || null;
  const laiNhanCung = primaryLaiNhan ? {
    chiIndex: primaryLaiNhan.chiIndex,
    chiName: primaryLaiNhan.chiName,
    canName: primaryLaiNhan.canName,
    chucNang: cleanPalaceFuncName(primaryLaiNhan.chucNang),
    allMatches: matchingLaiNhan.map((p) => ({
      chiIndex: p.chiIndex,
      chiName: p.chiName,
      canName: p.canName,
      chucNang: cleanPalaceFuncName(p.chucNang)
    }))
  } : null;
  const incomingByPalace = {};
  for (let i = 0; i < 12; i++) incomingByPalace[i] = [];
  const palaceResults = palates.map((p) => {
    const fromChiIndex = p.chiIndex ?? p.branch;
    const oppChiIndex = (fromChiIndex + 6) % 12;
    const fromChucNang = cleanPalaceFuncName(p.chucNang || p.name);
    const transforms = getSiHuaByStem(p.canName ?? p.stem, schoolConfig);
    const selfInfo = detectPalaceSelfSihua(p, palates, schoolConfig);
    const flights = SIHUA_TYPES.map((shType) => {
      const starName = transforms[shType];
      const target = starToPalace[starName] || null;
      const isSelfSihua = target ? target.chiIndex === fromChiIndex : false;
      const isOppositeSihua = target ? target.chiIndex === oppChiIndex : false;
      const flight = {
        siHua: shType,
        shortCode: shType.replace("H\xF3a ", ""),
        starName,
        fromChiIndex,
        fromChiName: p.chiName || DIA_CHI2[fromChiIndex],
        fromCanName: p.canName,
        fromChucNang,
        targetChiIndex: target ? target.chiIndex : null,
        targetChiName: target ? target.chiName : null,
        targetChucNang: target ? target.chucNang : null,
        isSelfSihua,
        isOppositeSihua
      };
      if (target && incomingByPalace[target.chiIndex]) {
        incomingByPalace[target.chiIndex].push(flight);
      }
      return flight;
    });
    return {
      chiIndex: fromChiIndex,
      chiName: p.chiName || DIA_CHI2[fromChiIndex],
      canName: p.canName,
      chucNang: fromChucNang,
      isLaiNhanCung: primaryLaiNhan ? primaryLaiNhan.chiIndex === fromChiIndex : false,
      transforms: {
        Loc: transforms.Loc,
        Quyen: transforms.Quyen,
        Khoa: transforms.Khoa,
        Ky: transforms.Ky
      },
      flights,
      selfOut: selfInfo.selfOut,
      selfSihua: selfInfo.selfOut,
      oppositeIn: selfInfo.oppositeIn,
      xiangXinSihua: selfInfo.oppositeIn
    };
  });
  const selfSihua = palaceResults.flatMap(
    (p) => p.selfOut.map((item) => ({
      ...item,
      chiIndex: p.chiIndex,
      chiName: p.chiName,
      chucNang: p.chucNang
    }))
  );
  const xiangXinSihua = palaceResults.flatMap(
    (p) => p.oppositeIn.map((item) => ({
      ...item,
      targetChiIndex: p.chiIndex,
      targetChiName: p.chiName,
      targetChucNang: p.chucNang
    }))
  );
  return {
    laiNhanCung,
    palaces: palaceResults,
    incomingByPalace,
    selfSihua,
    xiangXinSihua
  };
}

// ../IChingNow/shared/src/utils/ziwei/shierShen.js
var JIANG_QIAN_SHEN = [
  "T\u01B0\u1EDBng Tinh",
  "Phan \xC1n",
  "Tu\u1EBF D\u1ECBch",
  "T\u1EE9c Th\u1EA7n",
  "Hoa C\xE1i",
  "Ki\u1EBFp S\xE1t",
  "Tai S\xE1t",
  "Thi\xEAn S\xE1t",
  "Ch\u1EC9 B\u1ED1i",
  "H\xE0m Tr\xEC",
  "Nguy\u1EC7t S\xE1t",
  "Vong Th\u1EA7n"
];
var SUI_QIAN_SHEN = [
  "Tu\u1EBF Ki\u1EBFn",
  "H\u1ED1i Kh\xED",
  "Tang M\xF4n",
  "Qu\xE1n S\xE1ch",
  "Quan Ph\xF9",
  "Ti\u1EC3u Hao",
  "Tu\u1EBF Ph\xE1",
  "Long \u0110\u1EE9c",
  "B\u1EA1ch H\u1ED5",
  "Thi\xEAn \u0110\u1EE9c",
  "\u0110i\u1EBFu Kh\xE1ch",
  "B\u1EC7nh Ph\xF9"
];
var THAI_TUE_SHEN_VI = [
  "Th\xE1i Tu\u1EBF",
  "Thi\u1EBFu D\u01B0\u01A1ng",
  "Tang M\xF4n",
  "Thi\u1EBFu \xC2m",
  "Quan Ph\xF9",
  "T\u1EED Ph\xF9",
  "Tu\u1EBF Ph\xE1",
  "Long \u0110\u1EE9c",
  "B\u1EA1ch H\u1ED5",
  "Ph\xFAc \u0110\u1EE9c",
  "\u0110i\u1EBFu Kh\xE1ch",
  "Tr\u1EF1c Ph\xF9"
];
var BOSHI_SHEN = [
  "B\xE1c S\u1EF9",
  "L\u1EF1c S\u0129",
  "Thanh Long",
  "Ti\u1EC3u Hao",
  "T\u01B0\u1EDBng Qu\xE2n",
  "T\u1EA5u Th\u01B0",
  "Phi Li\xEAm",
  "H\u1EF7 Th\u1EA7n",
  "B\u1EC7nh Ph\xF9",
  "\u0110\u1EA1i Hao",
  "Ph\u1EE5c Binh",
  "Quan Ph\u1EE7"
];
var LUCUN_TABLE = {
  0: 2,
  // Giáp: Dần
  1: 3,
  // Ất: Mão
  2: 5,
  // Bính: Tỵ
  3: 6,
  // Đinh: Ngọ
  4: 5,
  // Mậu: Tỵ
  5: 6,
  // Kỷ: Ngọ
  6: 8,
  // Canh: Thân
  7: 9,
  // Tân: Dậu
  8: 11,
  // Nhâm: Hợi
  9: 0
  // Quý: Tý
};
function jiangXingBranch(anchorBranch) {
  const b = (Math.trunc(anchorBranch) % 12 + 12) % 12;
  return [0, 9, 6, 3][b % 4];
}
function jiangQianShenByBranch(anchorBranch) {
  const start = jiangXingBranch(anchorBranch);
  const out = new Array(12);
  for (let shen = 0; shen < 12; shen++) {
    out[(start + shen) % 12] = shen;
  }
  return out;
}
function suiQianShenByBranch(anchorBranch) {
  const a = (Math.trunc(anchorBranch) % 12 + 12) % 12;
  const out = new Array(12);
  for (let shen = 0; shen < 12; shen++) {
    out[(a + shen) % 12] = shen;
  }
  return out;
}
function isMaleGender(gender) {
  if (gender === 1 || gender === "male" || gender === "Nam") return true;
  return false;
}
function boshiReverse(yearStem, gender) {
  const yangStem = (Math.trunc(yearStem) % 10 + 10) % 10 % 2 === 0;
  return yangStem !== isMaleGender(gender);
}
function boshiShenByStem(yearStem, gender = 1) {
  const stemIdx = (Math.trunc(yearStem) % 10 + 10) % 10;
  const start = LUCUN_TABLE[stemIdx];
  const reverse = boshiReverse(stemIdx, gender);
  const out = new Array(12);
  for (let shen = 0; shen < 12; shen++) {
    const branch = reverse ? (start - shen + 12) % 12 : (start + shen) % 12;
    out[branch] = shen;
  }
  return out;
}
function buildShierShenForChart(chart, options = {}) {
  const canChiParts = String(chart?.canChiNam || "").trim().split(/\s+/);
  const natalStemIdx = options.yearCanIndex !== void 0 ? options.yearCanIndex : Math.max(0, THIEN_CAN2.indexOf(canChiParts[0]));
  const natalBranchIdx = options.yearChiIndex !== void 0 ? options.yearChiIndex : Math.max(0, DIA_CHI2.indexOf(canChiParts[1]));
  const gender = options.gender !== void 0 ? options.gender : String(chart?.amDuongNamNu || "").includes("Nam") ? 1 : 0;
  const activeBranchIdx = options.activeBranchIndex !== void 0 && options.activeBranchIndex !== null ? (Math.trunc(options.activeBranchIndex) % 12 + 12) % 12 : natalBranchIdx;
  const boshiArr = boshiShenByStem(natalStemIdx, gender);
  const natalSuiQianArr = suiQianShenByBranch(natalBranchIdx);
  const natalJiangQianArr = jiangQianShenByBranch(natalBranchIdx);
  const activeSuiQianArr = suiQianShenByBranch(activeBranchIdx);
  const activeJiangQianArr = jiangQianShenByBranch(activeBranchIdx);
  return Array.from({ length: 12 }, (_, branch) => ({
    chiIndex: branch,
    chiName: DIA_CHI2[branch],
    boshi: BOSHI_SHEN[boshiArr[branch]],
    natalSuiQian: SUI_QIAN_SHEN[natalSuiQianArr[branch]],
    natalThaiTue: THAI_TUE_SHEN_VI[natalSuiQianArr[branch]],
    natalJiangQian: JIANG_QIAN_SHEN[natalJiangQianArr[branch]],
    activeSuiQian: SUI_QIAN_SHEN[activeSuiQianArr[branch]],
    activeThaiTue: THAI_TUE_SHEN_VI[activeSuiQianArr[branch]],
    activeJiangQian: JIANG_QIAN_SHEN[activeJiangQianArr[branch]]
  }));
}

// ../IChingNow/shared/src/utils/ziwei/yunxian.js
var CHILDHOOD_MING_OFFSET = {
  1: 0,
  2: -4,
  3: -5,
  4: -2,
  5: 2
};
var CHILDHOOD_PALACE_LABELS = {
  1: "M\u1EC7nh",
  2: "T\xE0i B\u1EA1ch",
  3: "T\u1EADt \xC1ch",
  4: "Phu Th\xEA",
  5: "Ph\xFAc \u0110\u1EE9c"
};
var TEN_DAI_HAN_CHUC_NANG = [
  "\u0110H.M\u1EC7nh",
  "\u0110H.Ph\u1EE5",
  "\u0110H.Ph\xFAc",
  "\u0110H.\u0110i\u1EC1n",
  "\u0110H.Quan",
  "\u0110H.N\xF4",
  "\u0110H.Di",
  "\u0110H.T\u1EADt",
  "\u0110H.T\xE0i",
  "\u0110H.T\u1EED",
  "\u0110H.Ph\u1ED1i",
  "\u0110H.Huynh"
];
var TEN_LUU_NIEN_CHUC_NANG = [
  "LN.M\u1EC7nh",
  "LN.Ph\u1EE5",
  "LN.Ph\xFAc",
  "LN.\u0110i\u1EC1n",
  "LN.Quan",
  "LN.N\xF4",
  "LN.Di",
  "LN.T\u1EADt",
  "LN.T\xE0i",
  "LN.T\u1EED",
  "LN.Ph\u1ED1i",
  "LN.Huynh"
];
var TEN_LUU_NGUYET_CHUC_NANG = [
  "LNg.M\u1EC7nh",
  "LNg.Ph\u1EE5",
  "LNg.Ph\xFAc",
  "LNg.\u0110i\u1EC1n",
  "LNg.Quan",
  "LNg.N\xF4",
  "LNg.Di",
  "LNg.T\u1EADt",
  "LNg.T\xE0i",
  "LNg.T\u1EED",
  "LNg.Ph\u1ED1i",
  "LNg.Huynh"
];
function cleanPalaceName(name) {
  return String(name || "").replace(/\s*<THÂN>/g, "").trim();
}
function getMenhBranchFromChart(chart) {
  const palates = chart?.palates || [];
  const menhPalace = palates.find((p) => p.isMenh || cleanPalaceName(p.chucNang) === "M\u1EC7nh");
  if (menhPalace) return menhPalace.chiIndex;
  const idx = DIA_CHI2.indexOf(chart?.menhCung);
  return idx >= 0 ? idx : 0;
}
function getActiveDaXianForAge(chart, age) {
  const palates = chart?.palates || [];
  if (!palates.length || !Number.isFinite(age)) return null;
  const safeAge = Math.trunc(age);
  const cucNum = chart?.cucNumber || Math.min(...palates.map((p) => p.daiHan || 2));
  if (safeAge >= 1 && safeAge < cucNum) {
    const menhBranch = getMenhBranchFromChart(chart);
    const offset = CHILDHOOD_MING_OFFSET[safeAge] ?? 0;
    const branch = ((menhBranch + offset) % 12 + 12) % 12;
    const targetPalace = palates.find((p) => p.chiIndex === branch) || palates[0];
    return {
      isChildhood: true,
      age: safeAge,
      startAge: safeAge,
      endAge: safeAge,
      label: `\u0110\u1ED3ng H\u1EA1n (${safeAge} tu\u1ED5i \xB7 Cung ${CHILDHOOD_PALACE_LABELS[safeAge] || cleanPalaceName(targetPalace.chucNang)})`,
      chiIndex: targetPalace.chiIndex,
      chiName: targetPalace.chiName,
      canName: targetPalace.canName,
      natalChucNang: cleanPalaceName(targetPalace.chucNang),
      palace: targetPalace
    };
  }
  const found = palates.find((p) => safeAge >= p.daiHan && safeAge <= p.daiHan + 9);
  if (!found) return null;
  return {
    isChildhood: false,
    age: safeAge,
    startAge: found.daiHan,
    endAge: found.daiHan + 9,
    label: `\u0110\u1EA1i H\u1EA1n ${found.daiHan}\u2013${found.daiHan + 9} tu\u1ED5i (${found.canName} ${found.chiName} \xB7 ${cleanPalaceName(found.chucNang)})`,
    chiIndex: found.chiIndex,
    chiName: found.chiName,
    canName: found.canName,
    natalChucNang: cleanPalaceName(found.chucNang),
    palace: found
  };
}
function getChartDaXianList(chart) {
  const palates = chart?.palates || [];
  return [...palates].sort((a, b) => (a.daiHan || 0) - (b.daiHan || 0)).map((p, idx) => ({
    index: idx,
    chiIndex: p.chiIndex,
    chiName: p.chiName,
    canName: p.canName,
    natalChucNang: cleanPalaceName(p.chucNang),
    startAge: p.daiHan,
    endAge: p.daiHan + 9,
    label: `${p.daiHan}\u2013${p.daiHan + 9}t (${p.chiName})`,
    fullLabel: `\u0110\u1EA1i H\u1EA1n ${p.daiHan}\u2013${p.daiHan + 9} tu\u1ED5i \xB7 Cung ${cleanPalaceName(p.chucNang)} (${p.canName} ${p.chiName})`
  }));
}
function getDaXianPalaceNames(daXianChiIndex) {
  if (daXianChiIndex === void 0 || daXianChiIndex === null || daXianChiIndex < 0) return {};
  const base = (Math.trunc(daXianChiIndex) % 12 + 12) % 12;
  const map = {};
  for (let i = 0; i < 12; i++) {
    map[(base + i) % 12] = TEN_DAI_HAN_CHUC_NANG[i];
  }
  return map;
}
function getLuuNienPalaceNames(luuNienChiIndex) {
  if (luuNienChiIndex === void 0 || luuNienChiIndex === null || luuNienChiIndex < 0) return {};
  const base = (Math.trunc(luuNienChiIndex) % 12 + 12) % 12;
  const map = {};
  for (let i = 0; i < 12; i++) {
    map[(base + i) % 12] = TEN_LUU_NIEN_CHUC_NANG[i];
  }
  return map;
}
function getLuuNguyetPalaceNames(luuNguyetChiIndex) {
  if (luuNguyetChiIndex === void 0 || luuNguyetChiIndex === null || luuNguyetChiIndex < 0) return {};
  const base = (Math.trunc(luuNguyetChiIndex) % 12 + 12) % 12;
  const map = {};
  for (let i = 0; i < 12; i++) {
    map[(base + i) % 12] = TEN_LUU_NGUYET_CHUC_NANG[i];
  }
  return map;
}
function getTamPhuongTuChinh(chiIndex) {
  const c = (Math.trunc(chiIndex) % 12 + 12) % 12;
  const xungChieu = (c + 6) % 12;
  const tamHop = [(c + 4) % 12, (c + 8) % 12];
  const giapCung = [(c + 11) % 12, (c + 1) % 12];
  return {
    target: c,
    targetName: DIA_CHI2[c],
    xungChieu,
    xungChieuName: DIA_CHI2[xungChieu],
    tamHop,
    tamHopNames: tamHop.map((i) => DIA_CHI2[i]),
    giapCung,
    giapCungNames: giapCung.map((i) => DIA_CHI2[i]),
    allSanFangBranches: [c, tamHop[0], tamHop[1], xungChieu]
  };
}
function getBorrowedStarsForPalace(chart, chiIndex) {
  const palates = chart?.palates || [];
  const c = (Math.trunc(chiIndex) % 12 + 12) % 12;
  const palace = palates.find((p) => p.chiIndex === c);
  if (!palace) return null;
  const isVoChinhDieu = !Array.isArray(palace.chinhTinh) || palace.chinhTinh.length === 0;
  const oppIndex = (c + 6) % 12;
  const oppPalace = palates.find((p) => p.chiIndex === oppIndex) || null;
  const borrowedChinhTinh = isVoChinhDieu && oppPalace ? [...oppPalace.chinhTinh || []] : [];
  const borrowedMajorNames = borrowedChinhTinh.map((s) => String(s).split("(")[0].trim());
  const hasTuan = Boolean(palace.isTuan);
  const hasTriet = Boolean(palace.isTriet);
  let tuanTrietNote = null;
  if (isVoChinhDieu) {
    if (hasTuan && hasTriet) {
      tuanTrietNote = "V\xF4 Ch\xEDnh Di\u1EC7u \u0111\u1EAFc Tu\u1EA7n l\u1EABn Tri\u1EC7t (Tu\u1EA7n Tri\u1EC7t \u0111\u01B0\u01A1ng \u0111\u1EA7u, thi\u1EBFu ni\xEAn t\xE2n kh\u1ED5, trung v\u1EADn ph\xE1t \u0111\u1EA1t b\u1EC1n v\u1EEFng)";
    } else if (hasTriet) {
      tuanTrietNote = "V\xF4 Ch\xEDnh Di\u1EC7u \u0111\u1EAFc Tri\u1EC7t Kh\xF4ng (Tri\u1EC7t \u0111\xE1o kim cung / Kh\xF4ng cung \u0111\u1EAFc Tri\u1EC7t, h\xF3a gi\u1EA3i xung s\xE1t, bi\u1EBFn h\u01B0 th\xE0nh th\u1EF1c)";
    } else if (hasTuan) {
      tuanTrietNote = "V\xF4 Ch\xEDnh Di\u1EC7u \u0111\u1EAFc Tu\u1EA7n Kh\xF4ng (Tu\u1EA7n trung Kh\xF4ng Vong gi\u1EEF kh\xED, trung h\u1EADu v\u1EADn \u1ED5n \u0111\u1ECBnh)";
    } else {
      tuanTrietNote = `V\xF4 Ch\xEDnh Di\u1EC7u m\u01B0\u1EE3n ch\xEDnh tinh cung ${cleanPalaceName(oppPalace?.chucNang)} (${oppPalace?.chiName}) xung chi\u1EBFu (l\u1EF1c chi\u1EBFu ~70%)`;
    }
  }
  return {
    chiIndex: c,
    chiName: palace.chiName,
    chucNang: cleanPalaceName(palace.chucNang),
    isVoChinhDieu,
    effectiveChinhTinh: isVoChinhDieu ? borrowedChinhTinh : [...palace.chinhTinh || []],
    borrowedChinhTinh,
    borrowedMajorNames,
    borrowedFromChiIndex: isVoChinhDieu ? oppIndex : null,
    borrowedFromChiName: isVoChinhDieu ? oppPalace?.chiName : null,
    borrowedFromChucNang: isVoChinhDieu ? cleanPalaceName(oppPalace?.chucNang) : null,
    strengthRatio: isVoChinhDieu ? 0.7 : 1,
    hasTuan,
    hasTriet,
    tuanTrietNote
  };
}
function buildYunxianOverlay(chart, options = {}) {
  const palates = chart?.palates || [];
  if (!palates.length) return null;
  const mode = options.mode || "mingpan";
  const schoolConfig = options.schoolConfig || {};
  const birthYear = options.birthYear || null;
  const viewYear = options.viewYear || chart?.viewYear || null;
  const age = options.age ?? chart?.tuoiAm ?? (birthYear && viewYear ? viewYear - birthYear + 1 : null);
  let activeDaXian = null;
  if (options.daXianChiIndex !== void 0 && options.daXianChiIndex !== null) {
    const p = palates.find((pal) => pal.chiIndex === options.daXianChiIndex);
    if (p) {
      activeDaXian = {
        isChildhood: false,
        startAge: p.daiHan,
        endAge: p.daiHan + 9,
        chiIndex: p.chiIndex,
        chiName: p.chiName,
        canName: p.canName,
        natalChucNang: cleanPalaceName(p.chucNang),
        label: `\u0110\u1EA1i H\u1EA1n ${p.daiHan}\u2013${p.daiHan + 9} tu\u1ED5i (${p.canName} ${p.chiName} \xB7 ${cleanPalaceName(p.chucNang)})`,
        palace: p
      };
    }
  } else if (age !== null) {
    activeDaXian = getActiveDaXianForAge(chart, age);
  }
  const daXianPalaceMap = activeDaXian ? getDaXianPalaceNames(activeDaXian.chiIndex) : {};
  const daXianSiHua = activeDaXian ? getDaXianSiHua(chart, { chiIndex: activeDaXian.chiIndex }, schoolConfig) : null;
  let liuNianSiHua = null;
  let luuNienChiIndex = null;
  if (viewYear !== null && Number.isFinite(viewYear)) {
    liuNianSiHua = getLiuNianSiHua(viewYear, schoolConfig);
    luuNienChiIndex = liuNianSiHua.branchIndex;
  } else if (chart?.viewYearStr) {
    const parts = String(chart.viewYearStr).trim().split(/\s+/);
    const stemIdx = THIEN_CAN2.indexOf(parts[0]);
    const branchIdx = DIA_CHI2.indexOf(parts[1]);
    if (stemIdx >= 0 && branchIdx >= 0) {
      liuNianSiHua = {
        year: viewYear,
        stemIndex: stemIdx,
        stemName: parts[0],
        branchIndex: branchIdx,
        branchName: parts[1],
        transforms: getSiHuaByStem(stemIdx, schoolConfig)
      };
      luuNienChiIndex = branchIdx;
    }
  }
  const luuNienPalaceMap = luuNienChiIndex !== null ? getLuuNienPalaceNames(luuNienChiIndex) : {};
  const lunarMonth = options.lunarMonth || 1;
  let liuYueSiHua = null;
  let luuNguyetPalaceMap = {};
  if (liuNianSiHua) {
    const tieuHanIdx = Number.isInteger(options.tieuHanChiIndex) ? options.tieuHanChiIndex : chart?.tieuHanCung ? DIA_CHI2.indexOf(chart.tieuHanCung) : -1;
    liuYueSiHua = getLiuYueSiHua(
      liuNianSiHua.stemIndex,
      lunarMonth,
      {
        ...options,
        yearBranchIndex: luuNienChiIndex,
        tieuHanChiIndex: tieuHanIdx >= 0 ? tieuHanIdx : null
      },
      schoolConfig
    );
    luuNguyetPalaceMap = getLuuNguyetPalaceNames(liuYueSiHua.branchIndex);
  }
  const lunarDay = options.lunarDay || 1;
  const hourIndex = options.hourIndex ?? 0;
  const liuRiSiHua = viewYear ? getLiuRiSiHua(viewYear, lunarMonth, lunarDay, Boolean(options.isLeapMonth), schoolConfig) : null;
  const liuShiSiHua = liuRiSiHua ? getLiuShiSiHua(liuRiSiHua.stemIndex, hourIndex, schoolConfig) : null;
  let activeBranchIndex = null;
  if (mode === "daxian" && activeDaXian) activeBranchIndex = activeDaXian.chiIndex;
  else if (mode === "liunian" && luuNienChiIndex !== null) activeBranchIndex = luuNienChiIndex;
  else if (mode === "liuyue" && liuYueSiHua) activeBranchIndex = liuYueSiHua.branchIndex;
  else if (mode === "liushi") activeBranchIndex = hourIndex;
  const shierShen = buildShierShenForChart(chart, { activeBranchIndex });
  return {
    mode,
    age,
    viewYear,
    lunarMonth,
    lunarDay,
    hourIndex,
    activeDaXian,
    daXianPalaceMap,
    luuNienPalaceMap,
    luuNguyetPalaceMap,
    sihuaLayers: {
      daXian: daXianSiHua,
      liuNian: liuNianSiHua,
      liuYue: liuYueSiHua,
      liuRi: liuRiSiHua,
      liuShi: liuShiSiHua
    },
    shierShen
  };
}

// ../IChingNow/shared/src/utils/ziwei/patternsQuanshuHelpers.js
var KONG_STAR_NAMES = [
  "Tu\u1EA7n Kh\xF4ng",
  "Tri\u1EC7t Kh\xF4ng",
  "Kh\xF4ng Vong",
  "Tu\u1EA7n Trung Kh\xF4ng Vong",
  "Tri\u1EC7t L\u1ED9 Kh\xF4ng Vong"
];
var JI_STAR_NAMES = [
  "T\u1EA3 Ph\u1EE5",
  "H\u1EEFu B\u1EADt",
  "V\u0103n X\u01B0\u01A1ng",
  "V\u0103n Kh\xFAc",
  "Thi\xEAn Kh\xF4i",
  "Thi\xEAn Vi\u1EC7t",
  "L\u1ED9c T\u1ED3n",
  "Thi\xEAn M\xE3"
];
var SHA_6_NAMES = [
  "K\xECnh D\u01B0\u01A1ng",
  "\u0110\xE0 La",
  "H\u1ECFa Tinh",
  "Linh Tinh",
  "\u0110\u1ECBa Kh\xF4ng",
  "\u0110\u1ECBa Ki\u1EBFp"
];
var SHA_4_NAMES = ["K\xECnh D\u01B0\u01A1ng", "\u0110\xE0 La", "H\u1ECFa Tinh", "Linh Tinh"];
var KONG_JIE_NAMES = ["\u0110\u1ECBa Kh\xF4ng", "\u0110\u1ECBa Ki\u1EBFp"];
function cleanPalaceName2(chucNang) {
  return String(chucNang || "").replace(/\s*<THÂN>/g, "").trim();
}
function getPalates(chart) {
  return chart?.palates || chart?.palaces || [];
}
function normBranch(branch) {
  return (Math.trunc(branch) % 12 + 12) % 12;
}
function palaceAt(chart, branch) {
  const b = normBranch(branch);
  return getPalates(chart).find((p) => p.chiIndex === b || p.branch === b) || null;
}
function getPalaceBranch(palace) {
  if (!palace) return -1;
  if (Number.isInteger(palace.chiIndex)) return palace.chiIndex;
  if (Number.isInteger(palace.branch)) return palace.branch;
  return -1;
}
function getMenhBranch(chart) {
  const palates = getPalates(chart);
  const menh = palates.find((p) => p.isMenh || cleanPalaceName2(p.chucNang || p.name) === "M\u1EC7nh");
  if (menh) return getPalaceBranch(menh);
  if (Number.isInteger(chart?.mingGongBranch)) return chart.mingGongBranch;
  const idx = DIA_CHI2.indexOf(chart?.menhCung);
  return idx >= 0 ? idx : 0;
}
function getThanBranch(chart) {
  const palates = getPalates(chart);
  const than = palates.find((p) => p.isThan || String(p.chucNang || "").includes("<TH\xC2N>"));
  if (than) return getPalaceBranch(than);
  if (Number.isInteger(chart?.shenGongBranch)) return chart.shenGongBranch;
  const idx = DIA_CHI2.indexOf(chart?.thanCung);
  return idx >= 0 ? idx : 0;
}
function palaceBranchByRole(chart, roleName) {
  const found = getPalates(chart).find(
    (p) => cleanPalaceName2(p.chucNang || p.name) === roleName
  );
  return found ? getPalaceBranch(found) : -1;
}
function getMajorStarNames(palace) {
  if (!palace) return [];
  return (palace.chinhTinh || []).map((s) => String(s).split("(")[0].trim());
}
function getMinorStarNames(palace) {
  if (!palace) return [];
  return (palace.phuTinh || []).filter((s) => !String(s).startsWith("L.")).map((s) => String(s).split("(")[0].trim());
}
function getAllStarNames(palace) {
  return [...getMajorStarNames(palace), ...getMinorStarNames(palace)];
}
function hasStar(chart, branch, starName) {
  const p = palaceAt(chart, branch);
  return p ? getAllStarNames(p).includes(starName) : false;
}
function hasAnyStar(chart, branch, starNames) {
  return starNames.some((name) => hasStar(chart, branch, name));
}
function starBranch(chart, starName) {
  const palates = getPalates(chart);
  const found = palates.find((p) => getAllStarNames(p).includes(starName));
  return found ? getPalaceBranch(found) : -1;
}
function sanFang(b) {
  const base = normBranch(b);
  return [base, (base + 4) % 12, (base + 8) % 12, (base + 6) % 12];
}
function prevBranch(b) {
  return (normBranch(b) + 11) % 12;
}
function nextBranch(b) {
  return (normBranch(b) + 1) % 12;
}
function oppositeBranch(b) {
  return (normBranch(b) + 6) % 12;
}
function isKong(chart, branch) {
  const p = palaceAt(chart, branch);
  if (!p) return false;
  if (p.isTuan || p.isTriet) return true;
  return KONG_STAR_NAMES.some((name) => getAllStarNames(p).includes(name));
}
function getChartBirthSiHuaMap(chart) {
  const stemName = chart?.canChiNam ? String(chart.canChiNam).trim().split(/\s+/)[0] : "Gi\xE1p";
  const schoolCfg = chart?.ziweiMeta?.schoolConfig;
  const t = getSiHuaByStem(stemName, schoolCfg);
  return {
    [t.Loc]: "L\u1ED9c",
    [t.Quyen]: "Quy\u1EC1n",
    [t.Khoa]: "Khoa",
    [t.Ky]: "K\u1EF5"
  };
}
function hasHua(chart, branch, huaShort) {
  const p = palaceAt(chart, branch);
  if (!p) return false;
  const normalized = huaShort.replace(/^Hóa\s+/, "");
  const fullHua = `H\xF3a ${normalized}`;
  if (getMinorStarNames(p).includes(fullHua)) return true;
  const birthMap = getChartBirthSiHuaMap(chart);
  return getAllStarNames(p).some((star) => !star.startsWith("H\xF3a ") && birthMap[star] === normalized);
}
function getStarsWithHua(chart, branch, huaShort) {
  const p = palaceAt(chart, branch);
  if (!p) return [];
  const normalized = huaShort.replace(/^Hóa\s+/, "");
  const birthMap = getChartBirthSiHuaMap(chart);
  return getAllStarNames(p).filter((star) => !star.startsWith("H\xF3a ") && birthMap[star] === normalized);
}
function getStarBrightnessCode(chart, branch, starName) {
  const p = palaceAt(chart, branch);
  if (!p) return null;
  for (const raw of [...p.chinhTinh || [], ...p.phuTinh || []]) {
    const clean = String(raw).split("(")[0].trim();
    if (clean === starName) {
      const m = String(raw).match(/\(([^)]+)\)/);
      if (m) return m[1].trim();
    }
  }
  const school = chart?.ziweiMeta?.schoolConfig?.brightnessSchool || "v11";
  const info = getSchoolStarBrightness(starName, normBranch(branch), school);
  return info?.code || null;
}
function isMiaoWang(chart, branch, starName) {
  const code = getStarBrightnessCode(chart, branch, starName);
  return code === "M" || code === "V";
}
function isXian(chart, branch, starName) {
  return getStarBrightnessCode(chart, branch, starName) === "H";
}
function jiCount(chart, branch) {
  const p = palaceAt(chart, branch);
  if (!p) return 0;
  const stars = getAllStarNames(p);
  let count = stars.filter((s) => JI_STAR_NAMES.includes(s)).length;
  for (const h of ["L\u1ED9c", "Quy\u1EC1n", "Khoa"]) {
    if (hasHua(chart, branch, h)) count += 1;
  }
  return count;
}
function majorCount(chart, branch) {
  const p = palaceAt(chart, branch);
  return p ? getMajorStarNames(p).length : 0;
}
function resolveBirthYearBranchIndex(chart) {
  const branchStr = chart?.canChiNam ? String(chart.canChiNam).trim().split(/\s+/)[1] : "";
  const idx = DIA_CHI2.indexOf(branchStr);
  if (idx >= 0) return idx;
  if (Number.isInteger(chart?.namSinh)) return ((chart.namSinh - 4) % 12 + 12) % 12;
  if (Number.isInteger(chart?.lunarYear)) return ((chart.lunarYear - 4) % 12 + 12) % 12;
  return 0;
}

// ../IChingNow/shared/src/utils/ziwei/patternsDinggui.js
var DING_GUI_GE = [
  {
    no: 1,
    name: "Nh\u1EADt Nguy\u1EC7t Gi\xE1p M\u1EC7nh",
    nameZh: "\u65E5\u6708\u5939\u547D",
    note: "B\u1EA5t t\u1ECDa Kh\xF4ng Vong, ng\u1ED9 ph\xF9ng b\u1EA3n cung h\u1EEFu c\xE1t tinh th\u1ECB d\xE3 (kh\xF4ng \u0111\xF3ng Tu\u1EA7n/Tri\u1EC7t Kh\xF4ng Vong v\xE0 b\u1EA3n cung c\xF3 c\xE1t tinh).",
    noteZh: "\u4E0D\u5750\u7A7A\u4EA1\uFF0C\u9047\u9022\u672C\u5BAB\u6709\u5409\u661F\u662F\u4E5F",
    status: "derivable",
    inProject: "loose",
    fn: (c) => {
      const b = getMenhBranch(c);
      if (isKong(c, b)) return false;
      if (jiCount(c, b) === 0) return false;
      return hasStar(c, prevBranch(b), "Th\xE1i D\u01B0\u01A1ng") && hasStar(c, nextBranch(b), "Th\xE1i \xC2m") || hasStar(c, prevBranch(b), "Th\xE1i \xC2m") && hasStar(c, nextBranch(b), "Th\xE1i D\u01B0\u01A1ng");
    }
  },
  {
    no: 2,
    name: "Nh\u1EADt Xu\u1EA5t Ph\xF9 Tang",
    nameZh: "\u65E5\u51FA\u6276\u6851",
    note: "Nh\u1EADt t\u1EA1i M\xE3o th\u1EE7 M\u1EC7nh th\u1ECB d\xE3, th\u1EE7 Quan L\u1ED9c cung di\u1EC7c nhi\xEAn.",
    noteZh: "\u65E5\u5728\u536F\u5B88\u547D\u662F\u4E5F\uFF0C\u5B88\u5B98\u7984\u5BAB\u4EA6\u7136",
    status: "derivable",
    inProject: "none",
    fn: (c) => starBranch(c, "Th\xE1i D\u01B0\u01A1ng") === 3 && (getMenhBranch(c) === 3 || palaceBranchByRole(c, "Quan L\u1ED9c") === 3)
  },
  {
    no: 3,
    name: "Nguy\u1EC7t L\u1EA1c H\u1EE3i Cung (Nguy\u1EC7t L\xE3ng Thi\xEAn M\xF4n)",
    nameZh: "\u6708\u843D\u4EA5\u5BAB",
    note: "Nguy\u1EC7t t\u1EA1i H\u1EE3i th\u1EE7 M\u1EC7nh th\u1ECB d\xE3, h\u1EF1u danh Nguy\u1EC7t L\xE3ng Thi\xEAn M\xF4n.",
    noteZh: "\u6708\u5728\u4EA5\u5B88\u547D\u662F\u4E5F\uFF0C\u53C8\u540D\u6708\u6717\u5929\u95E8",
    status: "derivable",
    inProject: "none",
    fn: (c) => starBranch(c, "Th\xE1i \xC2m") === 11 && getMenhBranch(c) === 11
  },
  {
    no: 4,
    name: "Nguy\u1EC7t Sinh Th\u01B0\u01A1ng H\u1EA3i",
    nameZh: "\u6708\u751F\u6CA7\u6D77",
    note: "Nguy\u1EC7t t\u1EA1i T\xFD cung th\u1EE7 \u0110i\u1EC1n Tr\u1EA1ch th\u1ECB d\xE3.",
    noteZh: "\u6708\u5728\u5B50\u5BAB\u5B88\u7530\u5B85\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => starBranch(c, "Th\xE1i \xC2m") === 0 && palaceBranchByRole(c, "\u0110i\u1EC1n Tr\u1EA1ch") === 0
  },
  {
    no: 5,
    name: "Ph\u1EE5 B\u1EADt C\u1EE7ng Ch\u1EE7",
    nameZh: "\u8F85\u5F3C\u62F1\u4E3B",
    note: "T\u1EED Vi th\u1EE7 M\u1EC7nh, nh\u1ECB tinh lai c\u1EE7ng th\u1ECB d\xE3, gi\xE1p chi di\u1EC7c nhi\xEAn.",
    noteZh: "\u7D2B\u5FAE\u5B88\u547D\uFF0C\u4E8C\u661F\u6765\u62F1\u662F\u4E5F\uFF0C\u5939\u4E4B\u4EA6\u7136",
    status: "derivable",
    inProject: "loose",
    fn: (c) => {
      const b = getMenhBranch(c);
      if (!hasStar(c, b, "T\u1EED Vi")) return false;
      const gong = sanFang(b).some((x) => hasStar(c, x, "T\u1EA3 Ph\u1EE5")) && sanFang(b).some((x) => hasStar(c, x, "H\u1EEFu B\u1EADt"));
      const jia = hasStar(c, prevBranch(b), "T\u1EA3 Ph\u1EE5") && hasStar(c, nextBranch(b), "H\u1EEFu B\u1EADt") || hasStar(c, prevBranch(b), "H\u1EEFu B\u1EADt") && hasStar(c, nextBranch(b), "T\u1EA3 Ph\u1EE5");
      const tong = hasStar(c, b, "T\u1EA3 Ph\u1EE5") && hasStar(c, b, "H\u1EEFu B\u1EADt");
      return gong || jia || tong;
    }
  },
  {
    no: 6,
    name: "Qu\xE2n Th\u1EA7n Kh\xE1nh H\u1ED9i",
    nameZh: "\u541B\u81E3\u5E86\u4F1A",
    note: "T\u1EED Vi T\u1EA3 H\u1EEFu \u0111\u1ED3ng th\u1EE7 M\u1EC7nh th\u1ECB d\xE3, c\xE1nh h\u1ED9i T\u01B0\u1EDBng V\u0169 \xC2m di\u1EC7u th\u01B0\u1EE3ng.",
    noteZh: "\u7D2B\u5FAE\u5DE6\u53F3\u540C\u5B88\u547D\u662F\u4E5F\uFF0C\u66F4\u4F1A\u76F8\u6B66\u9634\u5999\u4E0A",
    status: "derivable",
    inProject: "loose",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasStar(c, b, "T\u1EED Vi") && hasStar(c, b, "T\u1EA3 Ph\u1EE5") && hasStar(c, b, "H\u1EEFu B\u1EADt");
    }
  },
  {
    no: 7,
    name: "T\xE0i \u1EA4n Gi\xE1p L\u1ED9c",
    nameZh: "\u8D22\u5370\u5939\u7984",
    note: "L\u1ED9c th\u1EE7 M\u1EC7nh, L\u01B0\u01A1ng T\u01B0\u1EDBng lai gi\xE1p th\u1ECB d\xE3, nh\u1EADp T\xE0i di\u1EC7c nhi\xEAn.",
    noteZh: "\u7984\u5B88\u547D\uFF0C\u6881\u76F8\u6765\u5939\u662F\u4E5F\uFF0C\u5165\u8D22\u4EA6\u7136",
    status: "unreachable",
    why: "Thi\xEAn L\u01B0\u01A1ng lu\xF4n \u0111\u1EE9ng li\u1EC1n sau Thi\xEAn T\u01B0\u1EDBng 1 cung theo chi\u1EC1u thu\u1EADn (kho\u1EA3ng c\xE1ch c\u1ED1 \u0111\u1ECBnh = 1). Hai sao li\u1EC1n k\u1EC1 kh\xF4ng bao gi\u1EDD ph\xE2n c\u01B0 hai b\xEAn gi\xE1p m\u1ED9t cung \u0111\u01B0\u1EE3c.",
    inProject: "none"
  },
  {
    no: 8,
    name: "L\u1ED9c M\xE3 B\u1ED9i \u1EA4n",
    nameZh: "\u7984\u9A6C\u4F69\u5370",
    note: "M\xE3 ti\u1EC1n h\u1EEFu L\u1ED9c, \u1EA4n tinh \u0111\u1ED3ng cung th\u1ECB d\xE3 (Thi\xEAn M\xE3 + Thi\xEAn T\u01B0\u1EDBng th\u1EE7 M\u1EC7nh, L\u1ED9c T\u1ED3n ho\u1EB7c H\xF3a L\u1ED9c \u0111\u1ED3ng cung ho\u1EB7c li\u1EC1n k\u1EC1).",
    noteZh: "\u9A6C\u524D\u6709\u7984\uFF0C\u5370\u661F\u540C\u5BAB\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      if (!hasStar(c, b, "Thi\xEAn M\xE3")) return false;
      const luAt = (x) => hasStar(c, x, "L\u1ED9c T\u1ED3n") || hasHua(c, x, "L\u1ED9c");
      return (luAt(b) || luAt(nextBranch(b))) && hasStar(c, b, "Thi\xEAn T\u01B0\u1EDBng");
    }
  },
  {
    no: 9,
    name: "T\u1ECDa Qu\xFD H\u01B0\u1EDBng Qu\xFD",
    nameZh: "\u5750\u8D35\u5411\u8D35",
    note: "V\u1ECB Kh\xF4i Vi\u1EC7t t\u1EA1i M\u1EC7nh \u0111i\u1EC7t t\u01B0\u01A1ng t\u1ECDa c\u1EE7ng th\u1ECB d\xE3 (m\u1ED9t t\u1ECDa M\u1EC7nh, m\u1ED9t t\u1EA1i Thi\xEAn Di xung chi\u1EBFu).",
    noteZh: "\u8C13\u9B41\u94BA\u5728\u547D\u8FED\u76F8\u5750\u62F1\u662F\u4E5F",
    status: "derivable",
    inProject: "loose",
    fn: (c) => {
      const b = getMenhBranch(c);
      const dui = oppositeBranch(b);
      return hasStar(c, b, "Thi\xEAn Kh\xF4i") && hasStar(c, dui, "Thi\xEAn Vi\u1EC7t") || hasStar(c, b, "Thi\xEAn Vi\u1EC7t") && hasStar(c, dui, "Thi\xEAn Kh\xF4i");
    }
  },
  {
    no: 10,
    name: "M\xE3 \u0110\u1EA7u \u0110\xE1i Ki\u1EBFm",
    nameZh: "\u9A6C\u5934\u5E26\u5251",
    note: "V\u1ECB M\xE3 h\u1EEFu Nh\u1EABn th\u1ECB d\xE3, b\u1EA5t th\u1ECB c\u01B0 Ng\u1ECD c\xE1ch.",
    noteZh: "\u8C13\u9A6C\u6709\u5203\u662F\u4E5F\uFF0C\u4E0D\u662F\u5C45\u5348\u683C",
    status: "unreachable",
    why: "Thi\xEAn M\xE3 ch\u1EC9 \u0111\xF3ng t\u1EA1i D\u1EA7n/Th\xE2n/T\u1EF5/H\u1EE3i v\xE0 kh\xF4ng bao gi\u1EDD \u0111\u1ED3ng cung v\u1EDBi K\xECnh D\u01B0\u01A1ng (lu\xF4n \u0111\u1EE9ng sau L\u1ED9c T\u1ED3n 1 cung). Nguy\xEAn v\u0103n c\u0169ng ph\u1EE7 \u0111\u1ECBnh ph\xE9p \u0111\u1ECDc M\u1EC7nh c\u01B0 Ng\u1ECD.",
    inProject: "wrong"
  },
  {
    no: 11,
    name: "Th\u1EA5t S\xE1t Tri\u1EC1u \u0110\u1EA9u",
    nameZh: "\u4E03\u6740\u671D\u6597",
    note: 'C\u1ED1t T\u1EE7y Ph\xFA: "Th\u1EA5t S\xE1t tri\u1EC1u \u0111\u1EA9u, t\u01B0\u1EDBc l\u1ED9c vinh x\u01B0\u01A1ng" (Th\u1EA5t S\xE1t th\u1EE7 M\u1EC7nh t\u1EA1i T\xFD, D\u1EA7n, Ng\u1ECD, Th\xE2n).',
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u3008\u9AA8\u9AD3\u8D4B\u3009\uFF1A\u300C\u4E03\u6740\u671D\u6597\uFF0C\u7235\u7984\u8363\u660C\u300D",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasStar(c, b, "Th\u1EA5t S\xE1t") && [0, 2, 6, 8].includes(b);
    }
  },
  {
    no: 12,
    name: "Nh\u1EADt Nguy\u1EC7t T\u1ECBnh Minh",
    nameZh: "\u65E5\u6708\u5E76\u660E",
    note: "C\xE1ch \u0111\u1ECDc ph\u1ED5 th\xF4ng: Th\xE1i D\u01B0\u01A1ng t\u1EA1i T\u1EF5, Th\xE1i \xC2m t\u1EA1i D\u1EADu, M\u1EC7nh l\u1EADp t\u1EA1i T\u1EF5 ho\u1EB7c D\u1EADu.",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u901A\u884C\u89E3\uFF1A\u592A\u9633\u5728\u5DF3\u3001\u592A\u9634\u5728\u9149\uFF0C\u547D\u5750\u5DF3\u6216\u9149",
    status: "disputed",
    why: 'Ch\xFA v\u0103n ch\u1EC9 ghi "ki\u1EBFn ti\u1EC1n ph\xEA ch\xFA", c\xE1c ph\xE1i c\xF3 v\xE0i c\xE1ch an cung kh\xE1c nhau; d\xF9ng \u0111\u1ECBnh ngh\u0129a ph\u1ED5 bi\u1EBFn nh\u1EA5t (Nh\u1EADt t\u1EA1i T\u1EF5, Nguy\u1EC7t t\u1EA1i D\u1EADu, M\u1EC7nh \u1EDF T\u1EF5 ho\u1EB7c D\u1EADu).',
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return starBranch(c, "Th\xE1i D\u01B0\u01A1ng") === 5 && starBranch(c, "Th\xE1i \xC2m") === 9 && (b === 5 || b === 9);
    }
  },
  {
    no: 13,
    name: "Minh Ch\xE2u Xu\u1EA5t H\u1EA3i",
    nameZh: "\u660E\u73E0\u51FA\u6D77",
    note: "M\u1EC7nh l\u1EADp t\u1EA1i M\xF9i V\xF4 Ch\xEDnh Di\u1EC7u, \u0111\u1ED1i cung S\u1EEDu c\xF3 Th\xE1i D\u01B0\u01A1ng Th\xE1i \xC2m \u0111\u1ED3ng \u0111\u1ED9 xung chi\u1EBFu.",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u547D\u672A\u7A7A\u5BAB\uFF0C\u5BF9\u5BAB\u4E11\u65E5\u6708\u540C\u5EA6\u62F1\u7167",
    status: "derivable",
    inProject: "ok",
    fn: (c) => {
      const b = getMenhBranch(c);
      if (b !== 7) return false;
      if (majorCount(c, b) > 0) return false;
      const dui = oppositeBranch(b);
      return hasStar(c, dui, "Th\xE1i D\u01B0\u01A1ng") && hasStar(c, dui, "Th\xE1i \xC2m");
    }
  },
  {
    no: 14,
    name: "Nh\u1EADt Nguy\u1EC7t \u0110\u1ED3ng L\xE2m (\u0110\u1ED3ng Cung)",
    nameZh: "\u65E5\u6708\u540C\u4E34",
    note: "Th\xE1i D\u01B0\u01A1ng v\xE0 Th\xE1i \xC2m \u0111\u1ED3ng cung th\u1EE7 M\u1EC7nh.",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u65E5\u6708\u540C\u5BAB\u5B88\u547D",
    status: "derivable",
    inProject: "ok",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasStar(c, b, "Th\xE1i D\u01B0\u01A1ng") && hasStar(c, b, "Th\xE1i \xC2m");
    }
  },
  {
    no: 15,
    name: "H\xECnh T\xF9 Gi\xE1p \u1EA4n",
    nameZh: "\u5211\u56DA\u5939\u5370",
    note: "Thi\xEAn H\xECnh Li\xEAm Trinh \u0111\u1ED3ng l\xE2m Th\xE2n M\u1EC7nh, ch\u1EE7 v\xF5 d\u0169ng chi nh\xE2n.",
    noteZh: "\u5929\u5211\u5EC9\u8D1E\u540C\u4E34\u8EAB\u547D\uFF0C\u4E3B\u6B66\u52C7\u4E4B\u4EBA",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const shen = getThanBranch(c);
      const ming = getMenhBranch(c);
      const hit = (b) => hasStar(c, b, "Thi\xEAn H\xECnh") && hasStar(c, b, "Li\xEAm Trinh");
      return hit(ming) || hit(shen);
    }
  },
  {
    no: 16,
    name: "Khoa Quy\u1EC1n L\u1ED9c C\u1EE7ng",
    nameZh: "\u79D1\u6743\u7984\u62F1",
    note: "H\xF3a Khoa, H\xF3a Quy\u1EC1n, H\xF3a L\u1ED9c tam h\xF3a h\u1ED9i M\u1EC7nh Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh.",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u79D1\u6743\u7984\u4E09\u5316\u4F1A\u547D\u4E09\u65B9",
    status: "derivable",
    inProject: "partial",
    fn: (c) => {
      const s = sanFang(getMenhBranch(c));
      return ["L\u1ED9c", "Quy\u1EC1n", "Khoa"].every((h) => s.some((x) => hasHua(c, x, h)));
    }
  },
  {
    no: 17,
    name: "Tham H\u1ECFa T\u01B0\u01A1ng Ph\xF9ng",
    nameZh: "\u8D2A\u706B\u76F8\u9022",
    note: "V\u1ECB nh\u1ECB tinh th\u1EE7 M\u1EC7nh \u0111\u1ED3ng c\u01B0 Mi\u1EBFu V\u01B0\u1EE3ng th\u1ECB d\xE3 (Tham Lang + H\u1ECFa Tinh \u0111\u1ED3ng th\u1EE7 M\u1EC7nh v\xE0 c\xF9ng Mi\u1EBFu/V\u01B0\u1EE3ng).",
    noteZh: "\u8C13\u4E8C\u661F\u5B88\u547D\u540C\u5C45\u5E99\u65FA\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasStar(c, b, "Tham Lang") && hasStar(c, b, "H\u1ECFa Tinh") && isMiaoWang(c, b, "Tham Lang") && isMiaoWang(c, b, "H\u1ECFa Tinh");
    }
  },
  {
    no: 18,
    name: "V\u0169 Kh\xFAc Th\u1EE7 Vi\xEAn",
    nameZh: "\u6B66\u66F2\u5B88\u57A3",
    note: "V\u0169 th\u1EE7 M\u1EC7nh M\xE3o cung th\u1ECB d\xE3, d\u01B0 b\u1EA5t th\u1ECB.",
    noteZh: "\u6B66\u5B88\u547D\u536F\u5BAB\u662F\u4E5F\uFF0C\u4F59\u4E0D\u662F",
    status: "derivable",
    inProject: "none",
    fn: (c) => getMenhBranch(c) === 3 && hasStar(c, 3, "V\u0169 Kh\xFAc")
  },
  {
    no: 19,
    name: "Ph\u1EE7 T\u01B0\u1EDBng Tri\u1EC1u Vi\xEAn",
    nameZh: "\u5E9C\u76F8\u671D\u57A3",
    note: "M\u1EC7nh l\u1EADp D\u1EA7n/Th\xE2n, Thi\xEAn Ph\u1EE7 v\xE0 Thi\xEAn T\u01B0\u1EDBng ph\xE2n c\u01B0 T\xE0i B\u1EA1ch - Quan L\u1ED9c tri\u1EC1u M\u1EC7nh.",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u547D\u5BC5\u7533\uFF0C\u5E9C\u76F8\u5206\u5C45\u8D22\u5E1B\u3001\u5B98\u7984\u671D\u547D",
    status: "derivable",
    inProject: "loose",
    fn: (c) => {
      const b = getMenhBranch(c);
      if (b !== 2 && b !== 8) return false;
      const cai = palaceBranchByRole(c, "T\xE0i B\u1EA1ch");
      const guan = palaceBranchByRole(c, "Quan L\u1ED9c");
      const tf = starBranch(c, "Thi\xEAn Ph\u1EE7");
      const tx = starBranch(c, "Thi\xEAn T\u01B0\u1EDBng");
      return tf === cai && tx === guan || tf === guan && tx === cai;
    }
  },
  {
    no: 20,
    name: "T\u1EED Ph\u1EE7 Tri\u1EC1u Vi\xEAn",
    nameZh: "\u7D2B\u5E9C\u671D\u57A3",
    note: "M\u1EC7nh t\u1ECDa D\u1EA7n/Th\xE2n, T\u1EED Vi Thi\xEAn Ph\u1EE7 \u0111\u1ED3ng cung.",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u547D\u5750\u5BC5\u7533\uFF0C\u7D2B\u5E9C\u540C\u5BAB",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return (b === 2 || b === 8) && hasStar(c, b, "T\u1EED Vi") && hasStar(c, b, "Thi\xEAn Ph\u1EE7");
    }
  },
  {
    no: 21,
    name: "V\u0103n Tinh \xC1m C\u1EE7ng",
    nameZh: "\u6587\u661F\u6697\u62F1",
    note: "X\u01B0\u01A1ng Kh\xFAc gi\xE1p M\u1EC7nh (\xC1m C\u1EE7ng).",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u660C\u66F2\u5939\u547D\uFF08\u6697\u62F1\uFF09",
    status: "unreachable",
    why: "Kho\u1EA3ng c\xE1ch \u0111\u1ECBa chi gi\u1EEFa V\u0103n X\u01B0\u01A1ng v\xE0 V\u0103n Kh\xFAc lu\xF4n ch\u1EB5n (0/2/4/6/8/10), kh\xF4ng bao gi\u1EDD ph\xE2n c\u01B0 hai cung li\u1EC1n k\u1EC1 \u0111\u1EC3 gi\xE1p M\u1EC7nh (\xB11).",
    inProject: "ok"
  },
  {
    no: 22,
    name: "Quy\u1EC1n L\u1ED9c Sinh Ph\xF9ng",
    nameZh: "\u6743\u7984\u751F\u9022",
    note: "Nh\u1ECB tinh th\u1EE7 M\u1EC7nh Mi\u1EBFu V\u01B0\u1EE3ng th\u1ECB d\xE3, H\xE3m b\u1EA5t th\u1ECB (H\xF3a Quy\u1EC1n + H\xF3a L\u1ED9c \u0111\u1ED3ng th\u1EE7 M\u1EC7nh v\xE0 kh\xF4ng L\u1EA1c H\xE3m).",
    noteZh: "\u4E8C\u661F\u5B88\u547D\u5E99\u65FA\u662F\u4E5F\uFF0C\u9677\u4E0D\u662F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      if (!hasHua(c, b, "Quy\u1EC1n") || !hasHua(c, b, "L\u1ED9c")) return false;
      const huaStars = [...getStarsWithHua(c, b, "Quy\u1EC1n"), ...getStarsWithHua(c, b, "L\u1ED9c")];
      if (huaStars.length === 0) return false;
      return huaStars.every((starName) => !isXian(c, b, starName));
    }
  },
  {
    no: 23,
    name: "D\u01B0\u01A1ng Nh\u1EABn Nh\u1EADp Mi\u1EBFu",
    nameZh: "\u7F8A\u5203\u5165\u5E99",
    note: "Th\xECn Tu\u1EA5t S\u1EEDu M\xF9i th\u1EE7 M\u1EC7nh ng\u1ED9 c\xE1t th\u1ECB d\xE3 (K\xECnh D\u01B0\u01A1ng th\u1EE7 M\u1EC7nh t\u1EA1i T\u1EE9 M\u1ED9 v\xE0 c\xF3 c\xE1t tinh).",
    noteZh: "\u8FB0\u620C\u4E11\u672A\u5B88\u547D\u9047\u5409\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      if (![1, 4, 7, 10].includes(b)) return false;
      if (!hasStar(c, b, "K\xECnh D\u01B0\u01A1ng")) return false;
      return jiCount(c, b) > 0;
    }
  },
  {
    no: 24,
    name: "C\u1EF1 C\u01A1 C\u01B0 M\xE3o",
    nameZh: "\u5DE8\u673A\u5C45\u536F",
    note: "C\u1EF1 M\xF4n Thi\xEAn C\u01A1 \u0111\u1ED3ng cung M\xE3o th\u1EE7 M\u1EC7nh.",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u5DE8\u95E8\u5929\u673A\u540C\u5BAB\u536F\u5B88\u547D",
    status: "derivable",
    inProject: "none",
    fn: (c) => getMenhBranch(c) === 3 && hasStar(c, 3, "C\u1EF1 M\xF4n") && hasStar(c, 3, "Thi\xEAn C\u01A1")
  },
  {
    no: 25,
    name: "Minh L\u1ED9c \xC1m L\u1ED9c",
    nameZh: "\u660E\u7984\u6697\u7984",
    note: "L\u1ED9c T\u1ED3n th\u1EE7 M\u1EC7nh (Minh), \u0111\u1ED1i cung c\xF3 H\xF3a L\u1ED9c (\xC1m).",
    noteZh: "\u89C1\u524D\u6279\u6CE8\u3002\u7984\u5B58\u5B88\u547D\uFF08\u660E\uFF09\uFF0C\u5BF9\u5BAB\u5316\u7984\uFF08\u6697\uFF09",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasStar(c, b, "L\u1ED9c T\u1ED3n") && hasHua(c, oppositeBranch(b), "L\u1ED9c");
    }
  },
  {
    no: 26,
    name: "Khoa Minh \xC1m L\u1ED9c",
    nameZh: "\u79D1\u660E\u6697\u7984",
    note: "M\u1EC7nh cung t\u1ECDa H\xF3a Khoa (Minh), \u0111\u1ED1i cung c\xF3 L\u1ED9c T\u1ED3n (\xC1m).",
    noteZh: "\u89C1\u524D\u6279\u6CE8\uFF08\u6240\u6307\u8D4B\u53E5\u4E0D\u660E\uFF0C\u901A\u884C\u6CE8\u5BB6\u6709\u4E8C\u89E3\uFF09",
    status: "disputed",
    why: "C\u1ED5 th\u01B0 c\xF3 hai c\xE1ch gi\u1EA3i (H\xF3a Khoa th\u1EE7 M\u1EC7nh + L\u1ED9c T\u1ED3n \u0111\u1ED1i cung vs H\xF3a Khoa th\u1EE7 M\u1EC7nh + Tam Ph\u01B0\u01A1ng h\u1ED9i L\u1ED9c); d\xF9ng ph\xE9p \u0111\u1ED1i chi\u1EBFu t\u01B0\u01A1ng x\u1EE9ng v\u1EDBi Minh L\u1ED9c \xC1m L\u1ED9c.",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasHua(c, b, "Khoa") && hasStar(c, oppositeBranch(b), "L\u1ED9c T\u1ED3n");
    }
  },
  {
    no: 27,
    name: "Kim D\u01B0 Ph\xF9 Gi\xE1",
    nameZh: "\u91D1\u8206\u6276\u9A7E",
    note: "T\u1EED Vi th\u1EE7 M\u1EC7nh, ti\u1EC1n h\u1EADu h\u1EEFu Nh\u1EADt Nguy\u1EC7t lai gi\xE1p th\u1ECB d\xE3.",
    noteZh: "\u7D2B\u5FAE\u5B88\u547D\uFF0C\u524D\u540E\u6709\u65E5\u6708\u6765\u5939\u662F\u4E5F",
    status: "unreachable",
    why: "Th\xE1i D\u01B0\u01A1ng lu\xF4n c\xE1ch T\u1EED Vi c\u1ED1 \u0111\u1ECBnh 9 cung thu\u1EADn chi\u1EC1u (t\u1EE9c sau T\u1EED Vi 3 cung), n\xEAn Nh\u1EADt Nguy\u1EC7t kh\xF4ng bao gi\u1EDD k\u1EB9p hai b\xEAn cung c\xF3 T\u1EED Vi.",
    inProject: "none"
  }
];
function detectDingGui(chart) {
  const out = [];
  for (const g of DING_GUI_GE) {
    if (!g.fn) continue;
    if (g.fn(chart)) {
      out.push({
        no: g.no,
        name: g.name,
        nameZh: g.nameZh,
        note: g.note,
        status: g.status
      });
    }
  }
  return out;
}
var DING_GUI_JUDGEABLE = DING_GUI_GE.filter((g) => !!g.fn).length;
var DING_GUI_UNREACHABLE = DING_GUI_GE.filter((g) => g.status === "unreachable");

// ../IChingNow/shared/src/utils/ziwei/patternsDingfu.js
var DING_FU_GE = [
  {
    no: 1,
    name: "T\xE0i \u1EA4m Gi\xE1p \u1EA4n",
    nameZh: "\u8D22\u836B\u5939\u5370",
    note: "T\u01B0\u1EDBng th\u1EE7 M\u1EC7nh, V\u0169 L\u01B0\u01A1ng lai gi\xE1p th\u1ECB d\xE3, \u0110i\u1EC1n Tr\u1EA1ch cung di\u1EC7c nhi\xEAn.",
    noteZh: "\u76F8\u5B88\u547D\uFF0C\u6B66\u6881\u6765\u5939\u662F\u4E5F\uFF0C\u7530\u5B85\u5BAB\u4EA6\u7136",
    status: "unreachable",
    inProject: "none",
    why: "Thi\xEAn L\u01B0\u01A1ng lu\xF4n \u0111\u1EE9ng li\u1EC1n sau Thi\xEAn T\u01B0\u1EDBng 1 cung v\xE0 kho\u1EA3ng c\xE1ch V\u0169 Kh\xFAc\u2013Thi\xEAn T\u01B0\u1EDBng lu\xF4n ch\u1EB5n (0/2/4/6/8/10), n\xEAn V\u0169 Kh\xFAc kh\xF4ng bao gi\u1EDD \u0111\u1EE9ng k\u1EC1 Thi\xEAn T\u01B0\u1EDBng \u0111\u1EC3 gi\xE1p cung."
  },
  {
    no: 2,
    name: "Nh\u1EADt Nguy\u1EC7t Gi\xE1p T\xE0i",
    nameZh: "\u65E5\u6708\u5939\u8D22",
    note: "V\u0169 th\u1EE7 M\u1EC7nh, Nh\u1EADt Nguy\u1EC7t lai gi\xE1p th\u1ECB d\xE3, T\xE0i B\u1EA1ch cung di\u1EC7c nhi\xEAn.",
    noteZh: "\u6B66\u5B88\u547D\uFF0C\u65E5\u6708\u6765\u5939\u662F\u4E5F\uFF0C\u8D22\u5E1B\u5BAB\u4EA6\u7136",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const wu = starBranch(c, "V\u0169 Kh\xFAc");
      if (wu < 0) return false;
      const jia = (palace) => hasStar(c, prevBranch(palace), "Th\xE1i \xC2m") && hasStar(c, nextBranch(palace), "Th\xE1i D\u01B0\u01A1ng");
      const mingFu = getMenhBranch(c) === wu && jia(wu);
      const caiFu = palaceBranchByRole(c, "T\xE0i B\u1EA1ch") === wu && jia(wu);
      return mingFu || caiFu;
    },
    why: "Th\xE1i D\u01B0\u01A1ng lu\xF4n \u0111\u1EE9ng li\u1EC1n sau V\u0169 Kh\xFAc 1 cung n\xEAn h\xECnh th\xE1i kh\u1EA3 d\u0129 duy nh\u1EA5t l\xE0 Th\xE1i \xC2m tr\u01B0\u1EDBc 1 cung, Th\xE1i D\u01B0\u01A1ng sau 1 cung."
  },
  {
    no: 3,
    name: "T\xE0i L\u1ED9c Gi\xE1p M\xE3",
    nameZh: "\u8D22\u7984\u5939\u9A6C",
    note: "M\xE3 th\u1EE7 M\u1EC7nh, V\u0169 L\u1ED9c lai gi\xE1p th\u1ECB d\xE3, ph\xF9ng Sinh V\u01B0\u1EE3ng v\u01B0u di\u1EC7u.",
    noteZh: "\u9A6C\u5B88\u547D\uFF0C\u6B66\u7984\u6765\u5939\u662F\u4E5F\uFF0C\u9022\u751F\u65FA\u5C24\u5999",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      if (!hasStar(c, b, "Thi\xEAn M\xE3")) return false;
      return hasStar(c, prevBranch(b), "V\u0169 Kh\xFAc") && hasStar(c, nextBranch(b), "L\u1ED9c T\u1ED3n");
    },
    why: "Do quy lu\u1EADt Thi\xEAn M\xE3 (ch\u1EC9 t\u1EA1i D\u1EA7n/Th\xE2n/T\u1EF5/H\u1EE3i) v\xE0 L\u1ED9c T\u1ED3n (kh\xF4ng bao gi\u1EDD \u1EDF cung tr\u01B0\u1EDBc Thi\xEAn M\xE3), h\xECnh th\xE1i duy nh\u1EA5t l\xE0 V\u0169 Kh\xFAc k\u1EC1 tr\u01B0\u1EDBc v\xE0 L\u1ED9c T\u1ED3n k\u1EC1 sau."
  },
  {
    no: 4,
    name: "\u1EA4m \u1EA4n C\u1EE7ng Th\xE2n",
    nameZh: "\u836B\u5370\u62F1\u8EAB",
    note: "Th\xE2n l\xE2m \u0110i\u1EC1n Tr\u1EA1ch, L\u01B0\u01A1ng T\u01B0\u1EDBng c\u1EE7ng xung th\u1ECB d\xE3, v\u1EADt t\u1ECDa Kh\xF4ng Vong.",
    noteZh: "\u8EAB\u4E34\u7530\u5B85\uFF0C\u6881\u76F8\u62F1\u51B2\u662F\u4E5F\uFF0C\u52FF\u5750\u7A7A\u4EA1",
    status: "unreachable",
    inProject: "none",
    why: "Thi\xEAn L\u01B0\u01A1ng lu\xF4n \u0111\u1EE9ng li\u1EC1n sau Thi\xEAn T\u01B0\u1EDBng 1 cung, c\xF2n c\xE1c cung tam h\u1EE3p/xung chi\u1EBFu (+4, +6, +8) c\xE1ch nhau t\u1ED1i thi\u1EC3u 2 cung n\xEAn hai sao li\u1EC1n k\u1EC1 kh\xF4ng bao gi\u1EDD c\xF9ng c\u1EE7ng/xung m\u1ED9t cung."
  },
  {
    no: 5,
    name: "Nh\u1EADt Nguy\u1EC7t Chi\u1EBFu B\xEDch",
    nameZh: "\u65E5\u6708\u7167\u58C1",
    note: "Nh\u1EADt Nguy\u1EC7t l\xE2m \u0110i\u1EC1n Tr\u1EA1ch cung th\u1ECB d\xE3, h\u1EF7 c\u01B0 M\u1ED9 Kh\u1ED1 (S\u1EEDu/M\xF9i).",
    noteZh: "\u65E5\u6708\u4E34\u7530\u5B85\u5BAB\u662F\u4E5F\uFF0C\u559C\u5C45\u5893\u5E93",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const tz = palaceBranchByRole(c, "\u0110i\u1EC1n Tr\u1EA1ch");
      if (tz < 0) return false;
      return hasStar(c, tz, "Th\xE1i D\u01B0\u01A1ng") && hasStar(c, tz, "Th\xE1i \xC2m");
    },
    why: 'Th\xE1i D\u01B0\u01A1ng v\xE0 Th\xE1i \xC2m ch\u1EC9 \u0111\u1ED3ng cung t\u1EA1i S\u1EEDu ho\u1EB7c M\xF9i (\u0111\u1EA5t T\u1EE9 M\u1ED9 Kh\u1ED1), t\u1EF1 nhi\xEAn \u0111\xE1p \u1EE9ng \u0111i\u1EC1u ki\u1EC7n "h\u1EF7 c\u01B0 M\u1ED9 Kh\u1ED1".'
  },
  {
    no: 6,
    name: "Kim X\xE1n Quang Huy",
    nameZh: "\u91D1\u707F\u5149\u8F89",
    note: "Th\xE1i D\u01B0\u01A1ng \u0111\u01A1n th\u1EE7, M\u1EC7nh t\u1EA1i Ng\u1ECD cung th\u1ECB d\xE3.",
    noteZh: "\u592A\u9633\u5355\u5B88\uFF0C\u547D\u5728\u5348\u5BAB\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => getMenhBranch(c) === 6 && hasStar(c, 6, "Th\xE1i D\u01B0\u01A1ng") && majorCount(c, 6) === 1
  }
];
function detectDingFu(chart) {
  const out = [];
  for (const g of DING_FU_GE) {
    if (!g.fn) continue;
    if (g.fn(chart)) {
      out.push({
        no: g.no,
        name: g.name,
        nameZh: g.nameZh,
        note: g.note,
        status: g.status
      });
    }
  }
  return out;
}
var DING_FU_JUDGEABLE = DING_FU_GE.filter((g) => !!g.fn).length;
var DING_FU_UNREACHABLE = DING_FU_GE.filter((g) => g.status === "unreachable");

// ../IChingNow/shared/src/utils/ziwei/patternsDingpin.js
var DING_PIN_GE = [
  {
    no: 1,
    name: "Sinh B\u1EA5t Ph\xF9ng Th\u1EDDi",
    nameZh: "\u751F\u4E0D\u9022\u65F6",
    note: "M\u1EC7nh t\u1ECDa Kh\xF4ng Vong ph\xF9ng Li\xEAm Trinh th\u1ECB d\xE3.",
    noteZh: "\u547D\u5750\u7A7A\u4EA1\u9022\u5EC9\u8D1E\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return isKong(c, b) && hasStar(c, b, "Li\xEAm Trinh");
    }
  },
  {
    no: 2,
    name: "L\u1ED9c Ph\xF9ng L\u01B0\u1EE1ng S\xE1t",
    nameZh: "\u7984\u9022\u4E24\u6740",
    note: "L\u1ED9c t\u1ECDa Kh\xF4ng Vong h\u1EF1u ph\xF9ng Kh\xF4ng Ki\u1EBFp s\xE1t tinh th\u1ECB d\xE3 (L\u1ED9c T\u1ED3n/H\xF3a L\u1ED9c t\u1EA1i M\u1EC7nh \u0111\xF3ng Kh\xF4ng Vong v\xE0 \u0111\u1ED3ng g\u1EB7p \u0110\u1ECBa Kh\xF4ng + \u0110\u1ECBa Ki\u1EBFp).",
    noteZh: "\u7984\u5750\u7A7A\u4EA1\u53C8\u9022\u7A7A\u52AB\u6740\u661F\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      const lu = hasStar(c, b, "L\u1ED9c T\u1ED3n") || hasHua(c, b, "L\u1ED9c");
      return lu && isKong(c, b) && KONG_JIE_NAMES.every((x) => hasStar(c, b, x));
    },
    why: "Ph\xE9p \u0111\u1ECDc nghi\xEAm ng\u1EB7t \u0111\xF2i h\u1ECFi \u0110\u1ECBa Kh\xF4ng v\xE0 \u0110\u1ECBa Ki\u1EBFp \u0111\u1ED3ng th\u1EDDi t\u1EE5 h\u1ED9i (ch\u1EC9 x\u1EA3y ra v\u1EDBi gi\u1EDD T\xFD/Ng\u1ECD)."
  },
  {
    no: 3,
    name: "M\xE3 L\u1EA1c Kh\xF4ng Vong",
    nameZh: "\u9A6C\u843D\u7A7A\u4EA1",
    note: "M\xE3 k\xFD l\u1EA1c vong, tuy L\u1ED9c xung h\u1ED9i v\xF4 d\u1EE5ng, ch\u1EE7 b\xF4n ba (Thi\xEAn M\xE3 th\u1EE7 M\u1EC7nh \u0111\xF3ng Tu\u1EA7n/Tri\u1EC7t Kh\xF4ng Vong).",
    noteZh: "\u9A6C\u65E2\u843D\u4EA1\uFF0C\u867D\u7984\u51B2\u4F1A\u65E0\u7528\uFF0C\u4E3B\u5954\u6CE2",
    status: "disputed",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasStar(c, b, "Thi\xEAn M\xE3") && isKong(c, b);
    },
    why: "Thu h\u1EB9p v\u1EC1 h\u1EC7 th\u1ED1ng cung M\u1EC7nh \u0111\u1EC3 gi\u1EEF t\xEDnh ph\xE2n bi\u1EC7t c\u1EE7a c\xE1ch c\u1EE5c thay v\xEC k\xEDch ho\u1EA1t tr\xE0n lan \u1EDF cung ph\u1EE5."
  },
  {
    no: 4,
    name: "Nh\u1EADt Nguy\u1EC7t T\xE0ng Huy",
    nameZh: "\u65E5\u6708\u85CF\u8F89",
    note: "Nh\u1EADt Nguy\u1EC7t ph\u1EA3n b\u1ED1i h\u1EF1u ph\xF9ng C\u1EF1 \xC1m th\u1ECB d\xE3 (Th\xE1i D\u01B0\u01A1ng ho\u1EB7c Th\xE1i \xC2m L\u1EA1c H\xE3m, Tam Ph\u01B0\u01A1ng M\u1EC7nh g\u1EB7p C\u1EF1 M\xF4n L\u1EA1c H\xE3m).",
    noteZh: "\u65E5\u6708\u53CD\u80CC\u53C8\u9022\u5DE8\u6697\u662F\u4E5F",
    status: "disputed",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      const riB = starBranch(c, "Th\xE1i D\u01B0\u01A1ng");
      const yueB = starBranch(c, "Th\xE1i \xC2m");
      if (riB < 0 || yueB < 0) return false;
      const fanBei = isXian(c, riB, "Th\xE1i D\u01B0\u01A1ng") || isXian(c, yueB, "Th\xE1i \xC2m");
      if (!fanBei) return false;
      return sanFang(b).some((x) => hasStar(c, x, "C\u1EF1 M\xF4n") && isXian(c, x, "C\u1EF1 M\xF4n"));
    },
    why: "Th\xE1i D\u01B0\u01A1ng v\xE0 C\u1EF1 M\xF4n thu\u1ED9c c\xF9ng h\u1EC7 T\u1EED Vi n\xEAn kh\xF4ng th\u1EC3 \u0111\u1ED3ng th\u1EDDi L\u1EA1c H\xE3m c\xF9ng l\xFAc v\u1EDBi Th\xE1i \xC2m; d\xF9ng ph\xE9p \u0111\u1ECDc ph\u1ED5 bi\u1EBFn (Nh\u1EADt ho\u1EB7c Nguy\u1EC7t ph\u1EA3n b\u1ED1i + C\u1EF1 M\xF4n H\xE3m t\u1EA1i Tam Ph\u01B0\u01A1ng)."
  },
  {
    no: 5,
    name: "T\xE0i D\u1EEF T\xF9 C\u1EEBu",
    nameZh: "\u8D22\u4E0E\u56DA\u4EC7",
    note: "V\u0169 Trinh \u0111\u1ED3ng th\u1EE7 Th\xE2n M\u1EC7nh th\u1ECB d\xE3 (V\u0169 Kh\xFAc v\xE0 Li\xEAm Trinh ph\xE2n th\u1EE7 M\u1EC7nh \u2013 Th\xE2n).",
    noteZh: "\u6B66\u8D1E\u540C\u5B88\u8EAB\u547D\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      const s = getThanBranch(c);
      return hasStar(c, b, "V\u0169 Kh\xFAc") && hasStar(c, s, "Li\xEAm Trinh") || hasStar(c, b, "Li\xEAm Trinh") && hasStar(c, s, "V\u0169 Kh\xFAc");
    },
    why: 'V\u0169 Kh\xFAc v\xE0 Li\xEAm Trinh lu\xF4n c\xE1ch nhau c\u1ED1 \u0111\u1ECBnh 4 cung (kh\xF4ng \u0111\u1ED3ng cung), n\xEAn "\u0111\u1ED3ng th\u1EE7 Th\xE2n M\u1EC7nh" ngh\u0129a l\xE0 m\u1ED9t sao th\u1EE7 M\u1EC7nh, m\u1ED9t sao th\u1EE7 Th\xE2n.'
  },
  {
    no: 6,
    name: "Nh\u1EA5t Sinh C\xF4 B\u1EA7n",
    nameZh: "\u4E00\u751F\u5B64\u8D2B",
    note: "V\u1ECB Ph\xE1 th\u1EE7 M\u1EC7nh tinh H\xE3m \u0111\u1ECBa th\u1ECB d\xE3 (Ph\xE1 Qu\xE2n th\u1EE7 M\u1EC7nh L\u1EA1c H\xE3m).",
    noteZh: "\u8C13\u7834\u5B88\u547D\u661F\u9677\u5730\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasStar(c, b, "Ph\xE1 Qu\xE2n") && isXian(c, b, "Ph\xE1 Qu\xE2n");
    }
  },
  {
    no: 7,
    name: "Qu\xE2n T\u1EED T\u1EA1i D\xE3",
    nameZh: "\u541B\u5B50\u5728\u91CE",
    note: "V\u1ECB T\u1EE9 S\xE1t th\u1EE7 Th\xE2n M\u1EC7nh nhi ng\xF4n l\xE2m H\xE3m \u0111\u1ECBa th\u1ECB d\xE3 (cung M\u1EC7nh c\xF3 t\u1EEB 2 T\u1EE9 S\xE1t tr\u1EDF l\xEAn v\xE0 c\xF3 \xEDt nh\u1EA5t 1 sao L\u1EA1c H\xE3m).",
    noteZh: "\u8C13\u56DB\u6740\u5B88\u8EAB\u547D\u800C\u8A00\u4E34\u9677\u5730\u662F\u4E5F",
    status: "disputed",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      const sha = SHA_4_NAMES.filter((n) => hasStar(c, b, n));
      if (sha.length < 2) return false;
      return sha.some((n) => isXian(c, b, n));
    },
    why: "N\u1EBFu \u0111\xF2i \u0111\u1EE7 c\u1EA3 K\xECnh \u0110\xE0 H\u1ECFa Linh t\u1EE5 t\u1EA1i Th\xE2n M\u1EC7nh th\xEC t\u1EF7 l\u1EC7 g\u1EB7p g\u1EA7n b\u1EB1ng 0; d\xF9ng ph\xE9p \u0111\u1ECDc th\u1EF1c ti\u1EC5n (M\u1EC7nh c\xF3 >= 2 T\u1EE9 S\xE1t v\xE0 c\xF3 sao H\xE3m \u0111\u1ECBa)."
  },
  {
    no: 8,
    name: "L\u01B0\u1EE1ng Tr\xF9ng Hoa C\xE1i",
    nameZh: "\u4E24\u91CD\u534E\u76D6",
    note: "V\u1ECB L\u1ED9c T\u1ED3n H\xF3a L\u1ED9c t\u1ECDa M\u1EC7nh ng\u1ED9 Kh\xF4ng Ki\u1EBFp th\u1ECB d\xE3.",
    noteZh: "\u8C13\u7984\u5B58\u5316\u7984\u5750\u547D\u9047\u7A7A\u52AB\u662F\u4E5F",
    status: "derivable",
    inProject: "none",
    fn: (c) => {
      const b = getMenhBranch(c);
      return hasStar(c, b, "L\u1ED9c T\u1ED3n") && hasHua(c, b, "L\u1ED9c") && hasAnyStar(c, b, KONG_JIE_NAMES);
    },
    why: 'Hi\u1EC3u theo "L\u01B0\u1EE1ng Tr\xF9ng" nghi\xEAm ng\u1EB7t: L\u1ED9c T\u1ED3n v\xE0 H\xF3a L\u1ED9c song L\u1ED9c \u0111\u1ED3ng t\u1ECDa cung M\u1EC7nh, l\u1EA1i g\u1EB7p \u0110\u1ECBa Kh\xF4ng ho\u1EB7c \u0110\u1ECBa Ki\u1EBFp.'
  }
];
function detectDingPin(chart) {
  const out = [];
  for (const g of DING_PIN_GE) {
    if (!g.fn) continue;
    if (g.fn(chart)) {
      out.push({
        no: g.no,
        name: g.name,
        nameZh: g.nameZh,
        note: g.note,
        status: g.status
      });
    }
  }
  return out;
}
var DING_PIN_JUDGEABLE = DING_PIN_GE.filter((g) => !!g.fn).length;
var DING_PIN_UNREACHABLE = DING_PIN_GE.filter((g) => g.status === "unreachable");

// ../IChingNow/shared/src/utils/ziwei/patterns.js
var LEVEL_LABELS = {
  excellent: "Th\u01B0\u1EE3ng C\xE1ch",
  good: "C\xE1t C\xE1ch",
  neutral: "B\xECnh H\xF2a",
  caution: "Hung C\xE1ch / C\u1EA7n L\u01B0u \xDD"
};
var SHA_NAMES = ["K\xECnh D\u01B0\u01A1ng", "\u0110\xE0 La", "H\u1ECFa Tinh", "Linh Tinh", "\u0110\u1ECBa Kh\xF4ng", "\u0110\u1ECBa Ki\u1EBFp"];
var SHA_HARD = ["K\xECnh D\u01B0\u01A1ng", "\u0110\xE0 La", "H\u1ECFa Tinh", "Linh Tinh"];
var SHA_KONG = ["\u0110\u1ECBa Kh\xF4ng", "\u0110\u1ECBa Ki\u1EBFp"];
function cleanPalaceName3(chucNang) {
  return String(chucNang || "").replace(/\s*<THÂN>/g, "").trim();
}
function getPalates2(chart) {
  return chart?.palates || chart?.palaces || [];
}
function getMenhBranch2(chart) {
  const palates = getPalates2(chart);
  const menh = palates.find((p) => p.isMenh || cleanPalaceName3(p.chucNang) === "M\u1EC7nh");
  if (menh) return menh.chiIndex;
  const idx = DIA_CHI2.indexOf(chart?.menhCung);
  return idx >= 0 ? idx : 0;
}
function getThanBranch2(chart) {
  const palates = getPalates2(chart);
  const than = palates.find((p) => p.isThan || String(p.chucNang || "").includes("<TH\xC2N>"));
  if (than) return than.chiIndex;
  const idx = DIA_CHI2.indexOf(chart?.thanCung);
  return idx >= 0 ? idx : 0;
}
function getMajorStarNames2(palace) {
  if (!palace) return [];
  return (palace.chinhTinh || []).map((s) => String(s).split("(")[0].trim());
}
function getMinorStarNames2(palace) {
  if (!palace) return [];
  return (palace.phuTinh || []).filter((s) => !String(s).startsWith("L.")).map((s) => String(s).split("(")[0].trim());
}
function getAllStarNames2(palace) {
  return [...getMajorStarNames2(palace), ...getMinorStarNames2(palace)];
}
function hasStar2(palace, name) {
  return getAllStarNames2(palace).includes(name);
}
function findStarPalace(chart, name) {
  return getPalates2(chart).find((p) => hasStar2(p, name));
}
function getPalaceByBranch(chart, branch) {
  const b = (Math.trunc(branch) % 12 + 12) % 12;
  return getPalates2(chart).find((p) => p.chiIndex === b);
}
function getStarBrightnessCode2(palace, starName) {
  if (!palace) return null;
  const raw = (palace.chinhTinh || []).find((s) => String(s).split("(")[0].trim() === starName);
  if (!raw) return null;
  const m = String(raw).match(/\(([^)]+)\)/);
  return m ? m[1].trim() : null;
}
function isBright(palace, starName) {
  const code = getStarBrightnessCode2(palace, starName);
  return code === "M" || code === "V" || code === "\u0110";
}
function isDim(palace, starName) {
  const code = getStarBrightnessCode2(palace, starName);
  return code === "H";
}
function shaCountInPalace(palace, list = SHA_HARD) {
  const stars = getAllStarNames2(palace);
  return stars.filter((s) => list.includes(s)).length;
}
function hasShaInPalace(palace, list = SHA_NAMES) {
  return shaCountInPalace(palace, list) > 0;
}
function getSanFangPalaces(chart) {
  const m = getMenhBranch2(chart);
  const branches = [m, (m + 4) % 12, (m + 8) % 12, (m + 6) % 12];
  return getPalates2(chart).filter((p) => branches.includes(p.chiIndex));
}
function isInSanFang(chart, branch) {
  const m = getMenhBranch2(chart);
  return [m, (m + 4) % 12, (m + 8) % 12, (m + 6) % 12].includes(branch);
}
function getDuiGong(chart, branch) {
  return getPalaceByBranch(chart, (branch + 6) % 12);
}
function getJiaPalaces(chart, branch) {
  return {
    prev: getPalaceByBranch(chart, (branch + 11) % 12),
    next: getPalaceByBranch(chart, (branch + 1) % 12)
  };
}
function sanFangAllStars(chart) {
  return new Set(getSanFangPalaces(chart).flatMap((p) => getAllStarNames2(p)));
}
function sanFangShaCount(chart, list = SHA_HARD) {
  return getSanFangPalaces(chart).reduce((sum, p) => sum + shaCountInPalace(p, list), 0);
}
function getChartBirthSiHuaMap2(chart) {
  const stemName = chart?.canChiNam ? String(chart.canChiNam).trim().split(/\s+/)[0] : "Gi\xE1p";
  const t = getSiHuaByStem(stemName);
  return {
    [t.Loc]: "H\xF3a L\u1ED9c",
    [t.Quyen]: "H\xF3a Quy\u1EC1n",
    [t.Khoa]: "H\xF3a Khoa",
    [t.Ky]: "H\xF3a K\u1EF5"
  };
}
function getStarSiHua(chart, palace, starName) {
  if (!hasStar2(palace, starName)) return void 0;
  const map = getChartBirthSiHuaMap2(chart);
  return map[starName];
}
function palaceHasSiHua(palace, huaName, chart = null) {
  const fullHua = huaName.startsWith("H\xF3a ") ? huaName : `H\xF3a ${huaName}`;
  if (getMinorStarNames2(palace).includes(fullHua)) return true;
  if (chart) {
    const birthMap = getChartBirthSiHuaMap2(chart);
    return getAllStarNames2(palace).some((s) => birthMap[s] === fullHua);
  }
  return false;
}
function sanFangHasSiHua(chart, huaName) {
  return getSanFangPalaces(chart).some((p) => palaceHasSiHua(p, huaName, chart));
}
function pushPattern(patterns, pat) {
  const level = pat.level || "neutral";
  patterns.push({
    id: pat.id,
    name: pat.name,
    nameZh: pat.nameZh || "",
    level,
    levelLabel: LEVEL_LABELS[level] || "B\xECnh H\xF2a",
    description: pat.description,
    palaces: pat.palaces || ["M\u1EC7nh"],
    conditions: {
      required: pat.conditions?.required || [],
      bonus: pat.conditions?.bonus || [],
      breaking: pat.conditions?.breaking || []
    },
    source: pat.source || "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectJunChenQingHui(chart, ming, patterns) {
  if (!hasStar2(ming, "T\u1EED Vi")) return;
  const sanFangSet = sanFangAllStars(chart);
  if (!sanFangSet.has("T\u1EA3 Ph\u1EE5") || !sanFangSet.has("H\u1EEFu B\u1EADt")) return;
  const required = ["T\u1EED Vi t\u1ECDa th\u1EE7 cung M\u1EC7nh", "T\u1EA3 Ph\u1EE5 v\xE0 H\u1EEFu B\u1EADt \u0111\u1ED3ng h\u1ED9i trong Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh"];
  const bonus = [];
  const breaking = [];
  if (sanFangSet.has("V\u0103n X\u01B0\u01A1ng") || sanFangSet.has("V\u0103n Kh\xFAc")) bonus.push("H\u1ED9i th\xEAm V\u0103n X\u01B0\u01A1ng ho\u1EB7c V\u0103n Kh\xFAc (v\u0103n v\xF5 to\xE0n t\xE0i)");
  if (sanFangSet.has("Thi\xEAn Kh\xF4i") || sanFangSet.has("Thi\xEAn Vi\u1EC7t")) bonus.push("Thi\xEAn Kh\xF4i / Thi\xEAn Vi\u1EC7t qu\xFD nh\xE2n gia h\u1ED9i");
  if (getStarSiHua(chart, ming, "T\u1EED Vi") === "H\xF3a Quy\u1EC1n") bonus.push("T\u1EED Vi H\xF3a Quy\u1EC1n uy quy\u1EC1n hi\u1EC3n h\xE1ch");
  if (sanFangShaCount(chart, SHA_KONG) >= 2) breaking.push("\u0110\u1ECBa Kh\xF4ng \u0110\u1ECBa Ki\u1EBFp h\u1ED9i chi\u1EBFu (\u0110\u1EBF t\u1ECDa k\u1EF5 Kh\xF4ng Ki\u1EBFp)");
  pushPattern(patterns, {
    id: "quan-than-khanh-hoi",
    name: "Qu\xE2n Th\u1EA7n Kh\xE1nh H\u1ED9i",
    nameZh: "\u541B\u81E3\u5E86\u4F1A",
    level: breaking.length ? "good" : "excellent",
    description: "T\u1EED Vi t\u1ECDa M\u1EC7nh \u0111\u01B0\u1EE3c T\u1EA3 Ph\u1EE5, H\u1EEFu B\u1EADt c\xF9ng h\u1ED9i chi\u1EBFu nh\u01B0 Vua hi\u1EC1n g\u1EB7p t\xF4i gi\u1ECFi ph\xF2 t\xE1, ch\u1EE7 v\u1EC1 \u0111\u1EA1i ph\xFA \u0111\u1EA1i qu\xFD, n\u0103ng l\u1EF1c th\u1ED1ng l\u0129nh v\xE0 qu\u1EA3n tr\u1ECB xu\u1EA5t ch\xFAng. C\u1EA3 \u0111\u1EDDi nhi\u1EC1u qu\xFD nh\xE2n ph\xF9 tr\u1EE3, h\u1EE3p l\xE3nh \u0111\u1EA1o ch\xEDnh gi\u1EDBi, t\u1EADp \u0111o\xE0n l\u1EDBn ho\u1EB7c l\xE0m ch\u1EE7 t\u1ED5 ch\u1EE9c.",
    palaces: ["M\u1EC7nh"],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Qu\xE2n Th\u1EA7n Kh\xE1nh H\u1ED9i C\xE1ch\u300B"
  });
}
function detectZiFu(chart, ming, patterns) {
  const ziwei = findStarPalace(chart, "T\u1EED Vi");
  const tianfu = findStarPalace(chart, "Thi\xEAn Ph\u1EE7");
  if (!ziwei || !tianfu || ziwei.chiIndex !== tianfu.chiIndex) return;
  const inMing = ziwei.chiIndex === getMenhBranch2(chart);
  const required = inMing ? [`T\u1EED Vi v\xE0 Thi\xEAn Ph\u1EE7 \u0111\u1ED3ng cung t\u1ECDa M\u1EC7nh t\u1EA1i ${ziwei.chiName}`] : [`T\u1EED Vi v\xE0 Thi\xEAn Ph\u1EE7 \u0111\u1ED3ng cung t\u1EA1i ${cleanPalaceName3(ziwei.chucNang)} (${ziwei.chiName})`];
  const bonus = [];
  const breaking = [];
  const sanFangSet = sanFangAllStars(chart);
  if (sanFangSet.has("T\u1EA3 Ph\u1EE5") && sanFangSet.has("H\u1EEFu B\u1EADt")) bonus.push("T\u1EA3 Ph\u1EE5 H\u1EEFu B\u1EADt \u0111\u1ED3ng h\u1ED9i");
  if (sanFangSet.has("V\u0103n X\u01B0\u01A1ng") || sanFangSet.has("V\u0103n Kh\xFAc")) bonus.push("H\u1ED9i h\u1EE3p V\u0103n X\u01B0\u01A1ng / V\u0103n Kh\xFAc");
  if (hasShaInPalace(ziwei, SHA_KONG)) breaking.push("Cung T\u1EED Ph\u1EE7 g\u1EB7p \u0110\u1ECBa Kh\xF4ng / \u0110\u1ECBa Ki\u1EBFp l\xE0m hao t\u1ED5n qu\xFD kh\xED");
  if (shaCountInPalace(ziwei, SHA_HARD) >= 2) breaking.push("Cung T\u1EED Ph\u1EE7 g\u1EB7p t\u1EEB 2 T\u1EE9 S\xE1t tr\u1EDF l\xEAn");
  pushPattern(patterns, {
    id: "tu-phu-dong-cung",
    name: "T\u1EED Ph\u1EE7 \u0110\u1ED3ng Cung",
    nameZh: "\u7D2B\u5E9C\u540C\u5BAB",
    level: inMing && !breaking.length ? "excellent" : "good",
    description: inMing ? "T\u1EED Vi (\u0110\u1EBF tinh) v\xE0 Thi\xEAn Ph\u1EE7 (T\xE0i kh\u1ED1) \u0111\u1ED3ng cung nh\u1EADp M\u1EC7nh t\u1EA1i D\u1EA7n/Th\xE2n, B\u1EAFc \u0110\u1EA9u v\xE0 Nam \u0110\u1EA9u quy nguy\xEAn, ch\u1EE7 v\u1EC1 ph\u1EA9m ch\u1EA5t \u0111\u0129nh \u0111\u1EA1c, t\xE0i l\u1ED9c d\u1ED3i d\xE0o, su\u1ED1t \u0111\u1EDDi \xE1o c\u01A1m sung t\xFAc, h\u1EE3p n\u1EAFm gi\u1EEF tr\u1ECDng tr\xE1ch qu\u1EA3n l\xFD v\xE0 t\xE0i ch\xEDnh." : "T\u1EED Vi v\xE0 Thi\xEAn Ph\u1EE7 \u0111\u1ED3ng cung t\u1EA1i cung ch\u1EE9c n\u0103ng tr\xEAn l\xE1 s\u1ED1, t\u1EA1o \u0111i\u1EC3m t\u1EF1a qu\xFD kh\xED v\xE0 n\u0103ng l\u1EF1c t\xEDch l\u0169y v\u1EEFng v\xE0ng cho l\u0129nh v\u1EF1c cung \u0111\xF3.",
    palaces: [cleanPalaceName3(ziwei.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 T\u1EED Ph\u1EE7 \u0110\u1ED3ng Cung C\xE1ch\u300B"
  });
}
function detectFuXiangChaoYuan(chart, ming, patterns) {
  const tianfu = findStarPalace(chart, "Thi\xEAn Ph\u1EE7");
  const tianxiang = findStarPalace(chart, "Thi\xEAn T\u01B0\u1EDBng");
  if (!tianfu || !tianxiang) return;
  const menhBranch = getMenhBranch2(chart);
  if (!isInSanFang(chart, tianfu.chiIndex) || !isInSanFang(chart, tianxiang.chiIndex)) return;
  if (tianfu.chiIndex === menhBranch && tianxiang.chiIndex === menhBranch) return;
  if (tianfu.chiIndex === tianxiang.chiIndex) return;
  const required = ["Thi\xEAn Ph\u1EE7 c\u01B0 Tam Ph\u01B0\u01A1ng c\u1EE7a M\u1EC7nh", "Thi\xEAn T\u01B0\u1EDBng c\u01B0 Tam Ph\u01B0\u01A1ng c\u1EE7a M\u1EC7nh", "Ph\u1EE7 T\u01B0\u1EDBng ph\xE2n th\u1EE7 hai cung tam h\u1EE3p ch\u1EA7u v\u1EC1"];
  const bonus = [];
  const breaking = [];
  if (hasStar2(ming, "L\u1ED9c T\u1ED3n") || palaceHasSiHua(ming, "H\xF3a L\u1ED9c", chart)) bonus.push("Cung M\u1EC7nh \u0111\u1EAFc L\u1ED9c (L\u1ED9c T\u1ED3n ho\u1EB7c H\xF3a L\u1ED9c)");
  if (sanFangAllStars(chart).has("T\u1EA3 Ph\u1EE5") || sanFangAllStars(chart).has("H\u1EEFu B\u1EADt")) bonus.push("H\u1ED9i th\xEAm T\u1EA3 Ph\u1EE5 / H\u1EEFu B\u1EADt");
  if (isDim(tianxiang, "Thi\xEAn T\u01B0\u1EDBng")) breaking.push(`Thi\xEAn T\u01B0\u1EDBng l\u1EA1c h\xE3m t\u1EA1i ${tianxiang.chiName} l\xE0m suy gi\u1EA3m \u1EA5n l\u1EF1c`);
  if (isDim(tianfu, "Thi\xEAn Ph\u1EE7")) breaking.push(`Thi\xEAn Ph\u1EE7 l\u1EA1c h\xE3m t\u1EA1i ${tianfu.chiName}`);
  if (hasShaInPalace(ming, SHA_HARD)) breaking.push("Cung M\u1EC7nh t\u1ECDa T\u1EE9 S\xE1t (K\xECnh/\u0110\xE0/H\u1ECFa/Linh)");
  if (hasShaInPalace(ming, SHA_KONG)) breaking.push("Cung M\u1EC7nh g\u1EB7p \u0110\u1ECBa Kh\xF4ng / \u0110\u1ECBa Ki\u1EBFp (Ph\u1EE7 T\u01B0\u1EDBng k\u1EF5 Kh\xF4ng Ki\u1EBFp)");
  if (sanFangShaCount(chart, SHA_NAMES) >= 3) breaking.push("Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh h\u1ED9i nhi\u1EC1u s\xE1t tinh / Kh\xF4ng Ki\u1EBFp");
  const resolvedLevel = breaking.length >= 2 ? "neutral" : breaking.length === 1 ? "good" : "excellent";
  pushPattern(patterns, {
    id: "phu-tuong-trieu-vien",
    name: "Ph\u1EE7 T\u01B0\u1EDBng Tri\u1EC1u Vi\xEAn",
    nameZh: "\u5E9C\u76F8\u671D\u57A3",
    level: resolvedLevel,
    description: 'Thi\xEAn Ph\u1EE7 (T\xE0i kh\u1ED1) v\xE0 Thi\xEAn T\u01B0\u1EDBng (\u1EA4n tinh) ph\xE2n c\u01B0 Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh ch\u1EA7u v\u1EC1 M\u1EC7nh, c\u1ED5 th\u01B0 ca ng\u1EE3i "Ph\u1EE7 T\u01B0\u1EDBng tri\u1EC1u vi\xEAn thi\xEAn chung th\u1EF1c l\u1ED9c". Ch\u1EE7 v\u1EC1 b\u1ED5ng l\u1ED9c d\u1ED3i d\xE0o, nh\xE2n duy\xEAn \u0111\u1EAFc l\u1EF1c, c\u1EF1c h\u1EE3p ch\xEDnh gi\u1EDBi, t\xE0i ch\xEDnh, qu\u1EA3n tr\u1ECB doanh nghi\u1EC7p (c\u1EA7n Ph\u1EE7 T\u01B0\u1EDBng mi\u1EBFu v\u01B0\u1EE3ng v\xE0 tr\xE1nh Kh\xF4ng Ki\u1EBFp/T\u1EE9 S\xE1t x\xE2m ph\u1EA1m).',
    palaces: [cleanPalaceName3(tianfu.chucNang), cleanPalaceName3(tianxiang.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Ph\u1EE7 T\u01B0\u1EDBng Tri\u1EC1u Vi\xEAn C\xE1ch\u300B"
  });
}
function detectYangLiangChangLu(chart, ming, patterns) {
  const sanFangSet = sanFangAllStars(chart);
  const hasLu = sanFangSet.has("L\u1ED9c T\u1ED3n") || sanFangHasSiHua(chart, "H\xF3a L\u1ED9c");
  if (!sanFangSet.has("Th\xE1i D\u01B0\u01A1ng") || !sanFangSet.has("Thi\xEAn L\u01B0\u01A1ng") || !sanFangSet.has("V\u0103n X\u01B0\u01A1ng") || !hasLu) return;
  const sun = findStarPalace(chart, "Th\xE1i D\u01B0\u01A1ng");
  const liang = findStarPalace(chart, "Thi\xEAn L\u01B0\u01A1ng");
  const required = [
    "Th\xE1i D\u01B0\u01A1ng h\u1ED9i Tam Ph\u01B0\u01A1ng cung M\u1EC7nh",
    "Thi\xEAn L\u01B0\u01A1ng h\u1ED9i Tam Ph\u01B0\u01A1ng cung M\u1EC7nh",
    "V\u0103n X\u01B0\u01A1ng h\u1ED9i Tam Ph\u01B0\u01A1ng cung M\u1EC7nh",
    "H\u1ED9i L\u1ED9c T\u1ED3n ho\u1EB7c H\xF3a L\u1ED9c trong Tam Ph\u01B0\u01A1ng"
  ];
  const bonus = [];
  const breaking = [];
  if (sun && isBright(sun, "Th\xE1i D\u01B0\u01A1ng")) bonus.push("Th\xE1i D\u01B0\u01A1ng mi\u1EBFu v\u01B0\u1EE3ng r\u1EF1c r\u1EE1");
  if (liang && isBright(liang, "Thi\xEAn L\u01B0\u01A1ng")) bonus.push("Thi\xEAn L\u01B0\u01A1ng mi\u1EBFu v\u01B0\u1EE3ng");
  if (sanFangHasSiHua(chart, "H\xF3a Khoa")) bonus.push("H\u1ED9i th\xEAm H\xF3a Khoa (khoa danh hi\u1EC3n \u0111\u1EA1t)");
  if (sun && isDim(sun, "Th\xE1i D\u01B0\u01A1ng")) breaking.push("Th\xE1i D\u01B0\u01A1ng l\u1EA1c h\xE3m l\xE0m gi\u1EA3m \xE1nh s\xE1ng D\u01B0\u01A1ng L\u01B0\u01A1ng");
  if (sanFangShaCount(chart, SHA_HARD) >= 2) breaking.push("Tam Ph\u01B0\u01A1ng g\u1EB7p nhi\u1EC1u s\xE1t tinh");
  pushPattern(patterns, {
    id: "duong-luong-xuong-loc",
    name: "D\u01B0\u01A1ng L\u01B0\u01A1ng X\u01B0\u01A1ng L\u1ED9c",
    nameZh: "\u9633\u6881\u660C\u7984",
    level: breaking.length ? "good" : "excellent",
    description: 'Th\xE1i D\u01B0\u01A1ng, Thi\xEAn L\u01B0\u01A1ng, V\u0103n X\u01B0\u01A1ng v\xE0 L\u1ED9c T\u1ED3n (ho\u1EB7c H\xF3a L\u1ED9c) c\xF9ng h\u1ED9i chi\u1EBFu cung M\u1EC7nh, c\u1ED5 ph\xFA vi\u1EBFt "Th\xE1i D\u01B0\u01A1ng \u1EA5m tinh t\u1EADp X\u01B0\u01A1ng L\u1ED9c, truy\u1EC1n l\xF4 \u0111\u1EC7 nh\u1EA5t danh". \u0110\u1EA1i l\u1EE3i thi c\u1EED, h\u1ECDc thu\u1EADt, nghi\xEAn c\u1EE9u, y d\u01B0\u1EE3c, lu\u1EADt ph\xE1p v\xE0 ch\u1EE9ng ch\u1EC9 chuy\xEAn m\xF4n cao c\u1EA5p.',
    palaces: [cleanPalaceName3(sun?.chucNang), cleanPalaceName3(liang?.chucNang)].filter(Boolean),
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 D\u01B0\u01A1ng L\u01B0\u01A1ng X\u01B0\u01A1ng L\u1ED9c C\xE1ch\u300B"
  });
}
function detectHuoTanLingTan(chart, ming, patterns) {
  const tan = findStarPalace(chart, "Tham Lang");
  if (!tan) return;
  const huo = findStarPalace(chart, "H\u1ECFa Tinh");
  const ling = findStarPalace(chart, "Linh Tinh");
  for (const [shaName, shaPalace, id, patName, zhName] of [
    ["H\u1ECFa Tinh", huo, "hoa-tham-cach", "H\u1ECFa Tham C\xE1ch", "\u706B\u8D2A\u683C"],
    ["Linh Tinh", ling, "linh-tham-cach", "Linh Tham C\xE1ch", "\u94C3\u8D2A\u683C"]
  ]) {
    if (!shaPalace) continue;
    const sameOrTrine = tan.chiIndex === shaPalace.chiIndex || (tan.chiIndex + 4) % 12 === shaPalace.chiIndex || (tan.chiIndex + 8) % 12 === shaPalace.chiIndex || (tan.chiIndex + 6) % 12 === shaPalace.chiIndex;
    if (!sameOrTrine) continue;
    if (!isInSanFang(chart, tan.chiIndex)) continue;
    const required = [
      `Tham Lang ${tan.chiIndex === shaPalace.chiIndex ? "\u0111\u1ED3ng cung" : "h\u1ED9i chi\u1EBFu"} c\xF9ng ${shaName}`,
      "Tham Lang n\u1EB1m trong Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh c\u1EE7a M\u1EC7nh"
    ];
    const bonus = [];
    const breaking = [];
    if (isBright(tan, "Tham Lang")) bonus.push("Tham Lang \u0111\u1EAFc mi\u1EBFu v\u01B0\u1EE3ng");
    const sh = getStarSiHua(chart, tan, "Tham Lang");
    if (sh === "H\xF3a L\u1ED9c" || sh === "H\xF3a Quy\u1EC1n") bonus.push(`Tham Lang ${sh}`);
    if (hasShaInPalace(tan, ["K\xECnh D\u01B0\u01A1ng", "\u0110\xE0 La"])) breaking.push("Cung Tham Lang g\u1EB7p th\xEAm K\xECnh D\u01B0\u01A1ng / \u0110\xE0 La l\xE0m gi\u1EA3m l\u1EF1c b\u1ED9c ph\xE1t");
    if (hasShaInPalace(tan, SHA_KONG)) breaking.push("Tham Lang ng\u1ED9 Kh\xF4ng Ki\u1EBFp (t\xE0i \u0111\u1EBFn nhanh \u0111i nhanh)");
    pushPattern(patterns, {
      id,
      name: patName,
      nameZh: zhName,
      level: breaking.length ? "good" : "excellent",
      description: `Tham Lang g\u1EB7p ${shaName} ${tan.chiIndex === shaPalace.chiIndex ? "\u0111\u1ED3ng cung" : "tam ph\u01B0\u01A1ng h\u1ED9i chi\u1EBFu"}, c\u1ED5 th\u01B0 vi\u1EBFt "Tham H\u1ECFa t\u01B0\u01A1ng ph\xF9ng danh ch\u1EA5n ch\u01B0 bang", ch\u1EE7 v\u1EC1 c\u01A1 h\u1ED9i b\u1ED9c ph\xE1t b\u1EA5t ng\u1EDD, ho\u1EA1nh ph\xE1t t\xE0i l\u1ED9c ho\u1EB7c l\u1EADp c\xF4ng l\u1EDBn n\u01A1i th\u01B0\u01A1ng tr\u01B0\u1EDDng. Khi th\xE0nh c\xF4ng c\u1EA7n bi\u1EBFt gi\u1EEF th\xE0nh qu\u1EA3.`,
      palaces: [.../* @__PURE__ */ new Set([cleanPalaceName3(tan.chucNang), cleanPalaceName3(shaPalace.chucNang)])],
      conditions: { required, bonus, breaking },
      source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA\u300B"
    });
  }
}
function detectWuTan(chart, ming, patterns) {
  const wu = findStarPalace(chart, "V\u0169 Kh\xFAc");
  const tan = findStarPalace(chart, "Tham Lang");
  if (!wu || !tan) return;
  const sameOrOppose = wu.chiIndex === tan.chiIndex || (wu.chiIndex + 6) % 12 === tan.chiIndex;
  if (!sameOrOppose) return;
  if (!isInSanFang(chart, wu.chiIndex) && !isInSanFang(chart, tan.chiIndex)) return;
  const required = [
    wu.chiIndex === tan.chiIndex ? `V\u0169 Kh\xFAc v\xE0 Tham Lang \u0111\u1ED3ng cung t\u1EA1i ${wu.chiName}` : "V\u0169 Kh\xFAc v\xE0 Tham Lang \u0111\u1ED1i cung xung chi\u1EBFu",
    "H\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh"
  ];
  const bonus = [];
  const breaking = [];
  const sf = sanFangAllStars(chart);
  if (sf.has("H\u1ECFa Tinh") || sf.has("Linh Tinh")) bonus.push("H\u1ED9i th\xEAm H\u1ECFa Tinh / Linh Tinh (V\u0169 Tham H\u1ECFa Linh \u0111\u1EA1i ph\xE1t)");
  if (getStarSiHua(chart, wu, "V\u0169 Kh\xFAc") === "H\xF3a L\u1ED9c") bonus.push("V\u0169 Kh\xFAc H\xF3a L\u1ED9c");
  if (hasShaInPalace(wu, ["K\xECnh D\u01B0\u01A1ng", "\u0110\xE0 La"])) breaking.push("Cung V\u0169 Tham g\u1EB7p K\xECnh \u0110\xE0");
  if (hasShaInPalace(wu, SHA_KONG)) breaking.push("Cung V\u0169 Tham g\u1EB7p Kh\xF4ng Ki\u1EBFp");
  pushPattern(patterns, {
    id: "vu-tham-cach",
    name: "V\u0169 Tham C\xE1ch",
    nameZh: "\u6B66\u8D2A\u683C",
    level: breaking.length ? "good" : "excellent",
    description: 'V\u0169 Kh\xFAc (T\xE0i tinh) v\xE0 Tham Lang \u0111\u1ED3ng \u0111\u1ED9 t\u1EA1i S\u1EEDu/M\xF9i ho\u1EB7c \u0111\u1ED1i chi\u1EBFu, c\u1ED5 ph\xFA vi\u1EBFt "V\u0169 Tham b\u1EA5t ph\xE1t thi\u1EBFu ni\xEAn nh\xE2n" \u2014 ti\u1EC1n v\u1EADn c\u1EA7n r\xE8n luy\u1EC7n b\u1EA3n l\u0129nh, sau tu\u1ED5i 30\u201335 h\u1EADu v\u1EADn b\u1ED9c ph\xE1t m\u1EA1nh m\u1EBD v\u1EC1 t\xE0i ch\xEDnh, th\u01B0\u01A1ng m\u1EA1i, \u0111\u1EA7u t\u01B0.',
    palaces: [.../* @__PURE__ */ new Set([cleanPalaceName3(wu.chucNang), cleanPalaceName3(tan.chucNang)])],
    conditions: { required, bonus, breaking },
    source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA\u300B"
  });
}
function detectShaPoLang(chart, ming, patterns) {
  const sanFangSet = sanFangAllStars(chart);
  const has = ["Th\u1EA5t S\xE1t", "Ph\xE1 Qu\xE2n", "Tham Lang"].filter((s) => sanFangSet.has(s));
  if (has.length < 3) return;
  const required = ["Th\u1EA5t S\xE1t, Ph\xE1 Qu\xE2n, Tham Lang tam h\u1EE3p h\u1ED9i chi\u1EBFu M\u1EC7nh - T\xE0i - Quan"];
  const bonus = [];
  const breaking = [];
  if (sanFangHasSiHua(chart, "H\xF3a L\u1ED9c") || sanFangHasSiHua(chart, "H\xF3a Quy\u1EC1n")) bonus.push("Tam Ph\u01B0\u01A1ng c\xF3 H\xF3a L\u1ED9c ho\u1EB7c H\xF3a Quy\u1EC1n (khai s\xE1ng \u0111\u1EAFc l\u1EF1c)");
  if (sanFangSet.has("T\u1EA3 Ph\u1EE5") && sanFangSet.has("H\u1EEFu B\u1EADt")) bonus.push("T\u1EA3 Ph\u1EE5 H\u1EEFu B\u1EADt \u0111\u1ED3ng h\u1ED9i");
  if (sanFangShaCount(chart, SHA_HARD) >= 3) breaking.push("Tam Ph\u01B0\u01A1ng h\u1ED9i qu\xE1 nhi\u1EC1u s\xE1t tinh (bi\u1EBFn \u0111\u1ED9ng v\u1EA5t v\u1EA3)");
  if (hasShaInPalace(ming, SHA_KONG)) breaking.push("M\u1EC7nh t\u1ECDa Kh\xF4ng Ki\u1EBFp");
  pushPattern(patterns, {
    id: "sat-pha-lang",
    name: "S\xE1t Ph\xE1 Lang (Tr\xFAc La Tam H\u1EA1n)",
    nameZh: "\u6740\u7834\u72FC",
    level: breaking.length ? "caution" : "good",
    description: "Th\u1EA5t S\xE1t, Ph\xE1 Qu\xE2n, Tham Lang h\u1ED9i t\u1EE5 M\u1EC7nh - T\xE0i - Quan, l\xE0 m\u1EABu ng\u01B0\u1EDDi ti\xEAn phong, d\xE1m ngh\u0129 d\xE1m l\xE0m, \u01B0a \u0111\u1ED9t ph\xE1 v\xE0 kh\xF4ng ch\u1ECBu khu\u1EA5t ph\u1EE5c ho\xE0n c\u1EA3nh. H\u1EE3p kh\u1EDFi nghi\u1EC7p, kinh doanh, k\u1EF9 thu\u1EADt m\u0169i nh\u1ECDn, qu\xE2n \u0111\u1ED9i ho\u1EB7c m\u1EDF th\u1ECB tr\u01B0\u1EDDng m\u1EDBi.",
    palaces: getSanFangPalaces(chart).filter((p) => has.some((s) => getMajorStarNames2(p).includes(s))).map((p) => cleanPalaceName3(p.chucNang)),
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 S\xE1t Ph\xE1 Lang\u300B"
  });
}
function detectJiYueTongLiang(chart, ming, patterns) {
  const sanFangSet = sanFangAllStars(chart);
  const has = ["Thi\xEAn C\u01A1", "Th\xE1i \xC2m", "Thi\xEAn \u0110\u1ED3ng", "Thi\xEAn L\u01B0\u01A1ng"].filter((s) => sanFangSet.has(s));
  if (has.length < 4) return;
  const required = ["Thi\xEAn C\u01A1, Th\xE1i \xC2m, Thi\xEAn \u0110\u1ED3ng, Thi\xEAn L\u01B0\u01A1ng \u0111\u1EE7 4 sao h\u1ED9i Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh"];
  const bonus = [];
  const breaking = [];
  if (sanFangSet.has("V\u0103n X\u01B0\u01A1ng") || sanFangSet.has("V\u0103n Kh\xFAc")) bonus.push("H\u1ED9i th\xEAm V\u0103n X\u01B0\u01A1ng / V\u0103n Kh\xFAc");
  if (sanFangHasSiHua(chart, "H\xF3a Khoa") || sanFangHasSiHua(chart, "H\xF3a L\u1ED9c")) bonus.push("H\u1ED9i H\xF3a Khoa / H\xF3a L\u1ED9c");
  if (sanFangShaCount(chart, SHA_HARD) >= 3) breaking.push("Tam Ph\u01B0\u01A1ng g\u1EB7p nhi\u1EC1u s\xE1t tinh (C\u01A1 Nguy\u1EC7t \u0110\u1ED3ng L\u01B0\u01A1ng k\u1EF5 s\xE1t)");
  if (hasShaInPalace(ming, SHA_HARD)) breaking.push("Cung M\u1EC7nh t\u1ECDa T\u1EE9 S\xE1t");
  pushPattern(patterns, {
    id: "co-nguyet-dong-luong",
    name: "C\u01A1 Nguy\u1EC7t \u0110\u1ED3ng L\u01B0\u01A1ng (T\xE1c L\u1EA1i Nh\xE2n)",
    nameZh: "\u673A\u6708\u540C\u6881",
    level: breaking.length ? "good" : "excellent",
    description: 'Thi\xEAn C\u01A1, Th\xE1i \xC2m, Thi\xEAn \u0110\u1ED3ng, Thi\xEAn L\u01B0\u01A1ng \u0111\u1EE7 4 sao h\u1ED9i v\xE0o M\u1EC7nh - T\xE0i - Quan - Di, c\u1ED5 ph\xFA vi\u1EBFt "C\u01A1 Nguy\u1EC7t \u0110\u1ED3ng L\u01B0\u01A1ng t\xE1c l\u1EA1i nh\xE2n". Ch\u1EE7 v\u1EC1 tr\xED tu\u1EC7 m\u01B0u l\u01B0\u1EE3c, l\xE0m vi\u1EC7c b\xE0i b\u1EA3n, c\u1EF1c h\u1EE3p qu\u1EA3n l\xFD h\xE0nh ch\xEDnh, t\xE0i ch\xEDnh ng\xE2n h\xE0ng, gi\xE1o d\u1EE5c, y t\u1EBF, c\xF4ng ngh\u1EC7 v\xE0 tham m\u01B0u.',
    palaces: getSanFangPalaces(chart).filter((p) => has.some((s) => getMajorStarNames2(p).includes(s))).map((p) => cleanPalaceName3(p.chucNang)),
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 C\u01A1 Nguy\u1EC7t \u0110\u1ED3ng L\u01B0\u01A1ng C\xE1ch\u300B"
  });
}
function detectLianXiang(chart, patterns) {
  const lian = findStarPalace(chart, "Li\xEAm Trinh");
  const xiang = findStarPalace(chart, "Thi\xEAn T\u01B0\u1EDBng");
  if (!lian || !xiang || lian.chiIndex !== xiang.chiIndex) return;
  const inMing = lian.chiIndex === getMenhBranch2(chart);
  const required = [`Li\xEAm Trinh v\xE0 Thi\xEAn T\u01B0\u1EDBng \u0111\u1ED3ng cung t\u1EA1i ${lian.chiName}`];
  const bonus = [];
  const breaking = [];
  if (hasStar2(lian, "L\u1ED9c T\u1ED3n") || getStarSiHua(chart, lian, "Li\xEAm Trinh") === "H\xF3a L\u1ED9c") bonus.push("\u0110\u1EAFc L\u1ED9c T\u1ED3n ho\u1EB7c Li\xEAm Trinh H\xF3a L\u1ED9c (Thanh B\u1EA1ch N\u0103ng T\u01B0\u01A1ng Th\u1EE7)");
  if (sanFangAllStars(chart).has("T\u1EA3 Ph\u1EE5")) bonus.push("H\u1ED9i T\u1EA3 Ph\u1EE5");
  if (hasShaInPalace(lian, ["K\xECnh D\u01B0\u01A1ng"])) breaking.push("G\u1EB7p K\xECnh D\u01B0\u01A1ng \u0111\u1ED3ng \u0111\u1ED9 (H\xECnh T\xF9 Gi\xE1p \u1EA4n)");
  if (getStarSiHua(chart, lian, "Li\xEAm Trinh") === "H\xF3a K\u1EF5") breaking.push("Li\xEAm Trinh H\xF3a K\u1EF5 (c\u1EA9n tr\u1ECDng gi\u1EA5y t\u1EDD ph\xE1p l\xFD)");
  pushPattern(patterns, {
    id: "liem-trinh-thien-tuong",
    name: "Li\xEAm T\u01B0\u1EDBng \u0110\u1ED3ng Cung (H\xECnh \u1EA4n T\u01B0\u01A1ng Ph\u1ED1i)",
    nameZh: "\u5EC9\u8D1E\u5929\u76F8\u683C",
    level: breaking.length ? "caution" : inMing ? "good" : "neutral",
    description: "Li\xEAm Trinh \u0111\u1ED3ng cung Thi\xEAn T\u01B0\u1EDBng t\u1EA1i T\xFD/Ng\u1ECD, Thi\xEAn T\u01B0\u1EDBng d\xF9ng th\u1EE7y ch\u1EBF h\xF3a t\xEDnh h\u1ECFa c\u1EE7a Li\xEAm Trinh th\xE0nh c\xE1ch c\u1EE5c thanh li\xEAm, c\u1EA9n tr\u1ECDng, gi\u1ECFi h\xE0nh ch\xEDnh, ph\xE1p ch\u1EBF v\xE0 \u0111i\u1EC1u h\xE0nh.",
    palaces: [cleanPalaceName3(lian.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectWuQiSha(chart, patterns) {
  const wu = findStarPalace(chart, "V\u0169 Kh\xFAc");
  const qi = findStarPalace(chart, "Th\u1EA5t S\xE1t");
  if (!wu || !qi || wu.chiIndex !== qi.chiIndex) return;
  const inMing = wu.chiIndex === getMenhBranch2(chart);
  const required = [`V\u0169 Kh\xFAc v\xE0 Th\u1EA5t S\xE1t \u0111\u1ED3ng cung t\u1EA1i ${wu.chiName}`];
  const bonus = [];
  const breaking = [];
  if (getStarSiHua(chart, wu, "V\u0169 Kh\xFAc") === "H\xF3a Quy\u1EC1n") bonus.push("V\u0169 Kh\xFAc H\xF3a Quy\u1EC1n");
  if (getStarSiHua(chart, wu, "V\u0169 Kh\xFAc") === "H\xF3a L\u1ED9c") bonus.push("V\u0169 Kh\xFAc H\xF3a L\u1ED9c");
  if (getStarSiHua(chart, wu, "V\u0169 Kh\xFAc") === "H\xF3a K\u1EF5") breaking.push("V\u0169 Kh\xFAc H\xF3a K\u1EF5 (c\u1EA7n c\u1EA9n tr\u1ECDng qu\u1EA3n tr\u1ECB d\xF2ng ti\u1EC1n)");
  if (hasShaInPalace(wu, SHA_HARD)) breaking.push("Cung V\u0169 S\xE1t g\u1EB7p th\xEAm T\u1EE9 S\xE1t");
  pushPattern(patterns, {
    id: "vu-khuc-that-sat",
    name: "V\u0169 Kh\xFAc Th\u1EA5t S\xE1t (T\u01B0\u1EDBng Tinh Ph\u1ED1i T\xE0i)",
    nameZh: "\u6B66\u66F2\u4E03\u6740",
    level: breaking.length ? "caution" : inMing ? "excellent" : "good",
    description: "V\u0169 Kh\xFAc v\xE0 Th\u1EA5t S\xE1t \u0111\u1ED3ng \u0111\u1ED9 t\u1EA1i M\xE3o/D\u1EADu, k\u1EBFt h\u1EE3p s\u1EF1 quy\u1EBFt \u0111o\xE1n c\u1EE7a T\u01B0\u1EDBng tinh v\u1EDBi n\u0103ng l\u1EF1c th\u1EF1c thi c\u1EE7a T\xE0i tinh. Ch\u1EE7 v\u1EC1 b\u1EA3n l\u0129nh s\u1EAFc b\xE9n, d\xE1m \u0111\u01B0\u01A1ng \u0111\u1EA7u th\u1EED th\xE1ch l\u1EDBn.",
    palaces: [cleanPalaceName3(wu.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectTongLiang(chart, patterns) {
  const tong = findStarPalace(chart, "Thi\xEAn \u0110\u1ED3ng");
  const liang = findStarPalace(chart, "Thi\xEAn L\u01B0\u01A1ng");
  if (!tong || !liang || tong.chiIndex !== liang.chiIndex) return;
  const required = [`Thi\xEAn \u0110\u1ED3ng v\xE0 Thi\xEAn L\u01B0\u01A1ng \u0111\u1ED3ng cung t\u1EA1i ${tong.chiName}`];
  const bonus = [];
  const breaking = [];
  if (sanFangAllStars(chart).has("V\u0103n X\u01B0\u01A1ng") || sanFangAllStars(chart).has("V\u0103n Kh\xFAc")) bonus.push("H\u1ED9i V\u0103n X\u01B0\u01A1ng / V\u0103n Kh\xFAc");
  if (getStarSiHua(chart, tong, "Thi\xEAn \u0110\u1ED3ng") === "H\xF3a L\u1ED9c") bonus.push("Thi\xEAn \u0110\u1ED3ng H\xF3a L\u1ED9c");
  if (hasShaInPalace(tong, SHA_HARD)) breaking.push("G\u1EB7p T\u1EE9 S\xE1t \u0111\u1ED3ng cung");
  pushPattern(patterns, {
    id: "thien-dong-thien-luong",
    name: "\u0110\u1ED3ng L\u01B0\u01A1ng D\u1EA7n Th\xE2n (Cung \u1EA4m Tri\u1EC1u C\u01B0\u01A1ng)",
    nameZh: "\u5929\u540C\u5929\u6881\u683C",
    level: breaking.length ? "neutral" : "good",
    description: "Thi\xEAn \u0110\u1ED3ng (Ph\xFAc tinh) v\xE0 Thi\xEAn L\u01B0\u01A1ng (\u1EA4m tinh) \u0111\u1ED3ng \u0111\u1ED9 t\u1EA1i D\u1EA7n/Th\xE2n, t\xEDnh c\xE1ch nh\xE2n h\u1EADu, \u0111i\u1EC1m \u0111\u1EA1m, \u0111\u01B0\u1EE3c qu\xFD nh\xE2n v\xE0 tr\u01B0\u1EDFng b\u1ED1i che ch\u1EDF, h\u1EE3p y d\u01B0\u1EE3c, gi\xE1o d\u1EE5c, v\u0103n h\xF3a, ph\xFAc l\u1EE3i x\xE3 h\u1ED9i.",
    palaces: [cleanPalaceName3(tong.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectRiYueTongGong(chart, patterns) {
  const sun = findStarPalace(chart, "Th\xE1i D\u01B0\u01A1ng");
  const moon = findStarPalace(chart, "Th\xE1i \xC2m");
  if (!sun || !moon || sun.chiIndex !== moon.chiIndex) return;
  if (sun.chiIndex !== 1 && sun.chiIndex !== 7) return;
  const inMing = sun.chiIndex === getMenhBranch2(chart);
  const required = [`Th\xE1i D\u01B0\u01A1ng v\xE0 Th\xE1i \xC2m \u0111\u1ED3ng cung t\u1EA1i ${sun.chiName}`];
  const bonus = [];
  const breaking = [];
  if (sun.chiIndex === 7) bonus.push("T\u1ECDa cung M\xF9i (Nh\u1EADt Nguy\u1EC7t \u0111\u1ED3ng minh chi\u1EBFu r\u1EA1ng)");
  if (sanFangAllStars(chart).has("V\u0103n X\u01B0\u01A1ng") && sanFangAllStars(chart).has("V\u0103n Kh\xFAc")) bonus.push("X\u01B0\u01A1ng Kh\xFAc h\u1ED9i chi\u1EBFu");
  if (hasShaInPalace(sun, SHA_HARD)) breaking.push("Cung Nh\u1EADt Nguy\u1EC7t g\u1EB7p T\u1EE9 S\xE1t");
  pushPattern(patterns, {
    id: "nhat-nguyet-dong-cung",
    name: "Nh\u1EADt Nguy\u1EC7t \u0110\u1ED3ng Cung",
    nameZh: "\u65E5\u6708\u540C\u5BAB",
    level: breaking.length ? "good" : inMing ? "excellent" : "good",
    description: `Th\xE1i D\u01B0\u01A1ng v\xE0 Th\xE1i \xC2m \u0111\u1ED3ng \u0111\u1ED9 t\u1EA1i cung ${sun.chiName}, \xC2m D\u01B0\u01A1ng giao h\xF2a, v\u0103n v\xF5 ki\xEAm to\xE0n, t\u1EA7m nh\xECn linh ho\u1EA1t \u0111a chi\u1EC1u, d\u1EC5 l\u1EADp danh ti\u1EBFng v\xE0 c\xF3 duy\xEAn ngo\u1EA1i giao r\u1ED9ng m\u1EDF.`,
    palaces: [cleanPalaceName3(sun.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectRiYueJiaMing(chart, patterns) {
  const { prev, next } = getJiaPalaces(chart, getMenhBranch2(chart));
  if (!prev || !next) return;
  const prevHasSun = hasStar2(prev, "Th\xE1i D\u01B0\u01A1ng");
  const prevHasMoon = hasStar2(prev, "Th\xE1i \xC2m");
  const nextHasSun = hasStar2(next, "Th\xE1i D\u01B0\u01A1ng");
  const nextHasMoon = hasStar2(next, "Th\xE1i \xC2m");
  if (!(prevHasSun && nextHasMoon || prevHasMoon && nextHasSun)) return;
  const sunPalace = prevHasSun ? prev : next;
  const moonPalace = prevHasMoon ? prev : next;
  const required = ["Th\xE1i D\u01B0\u01A1ng v\xE0 Th\xE1i \xC2m ph\xE2n c\u01B0 hai cung gi\xE1p k\u1EC1 cung M\u1EC7nh"];
  const bonus = [];
  const breaking = [];
  if (isBright(sunPalace, "Th\xE1i D\u01B0\u01A1ng")) bonus.push("Th\xE1i D\u01B0\u01A1ng mi\u1EBFu v\u01B0\u1EE3ng");
  if (isBright(moonPalace, "Th\xE1i \xC2m")) bonus.push("Th\xE1i \xC2m mi\u1EBFu v\u01B0\u1EE3ng");
  if (isDim(sunPalace, "Th\xE1i D\u01B0\u01A1ng") || isDim(moonPalace, "Th\xE1i \xC2m")) breaking.push("Nh\u1EADt ho\u1EB7c Nguy\u1EC7t l\u1EA1c h\xE3m l\xE0m gi\u1EA3m l\u1EF1c gi\xE1p chi\u1EBFu");
  pushPattern(patterns, {
    id: "nhat-nguyet-giap-menh",
    name: "Nh\u1EADt Nguy\u1EC7t Gi\xE1p M\u1EC7nh",
    nameZh: "\u65E5\u6708\u5939\u547D",
    level: breaking.length ? "good" : "excellent",
    description: 'Th\xE1i D\u01B0\u01A1ng v\xE0 Th\xE1i \xC2m ph\xE2n c\u01B0 hai b\xEAn gi\xE1p cung M\u1EC7nh, c\u1ED5 ph\xFA vi\u1EBFt "Nh\u1EADt Nguy\u1EC7t gi\xE1p M\u1EC7nh, b\u1EA5t quy\u1EC1n t\u1EAFc ph\xFA". Ch\u1EE7 v\u1EC1 c\u1EA3 \u0111\u1EDDi \u0111\u01B0\u1EE3c qu\xFD nh\xE2n v\xE0 gia \u0111\xECnh n\xE2ng \u0111\u1EE1, t\xE0i quy\u1EC1n song m\u1EF9.',
    palaces: ["M\u1EC7nh", cleanPalaceName3(sunPalace.chucNang), cleanPalaceName3(moonPalace.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Nh\u1EADt Nguy\u1EC7t Gi\xE1p M\u1EC7nh\u300B"
  });
}
function detectJuRiTongGong(chart, patterns) {
  const ju = findStarPalace(chart, "C\u1EF1 M\xF4n");
  const sun = findStarPalace(chart, "Th\xE1i D\u01B0\u01A1ng");
  if (!ju || !sun || ju.chiIndex !== sun.chiIndex) return;
  if (ju.chiIndex !== 2 && ju.chiIndex !== 8) return;
  const inMing = ju.chiIndex === getMenhBranch2(chart);
  const required = [`C\u1EF1 M\xF4n v\xE0 Th\xE1i D\u01B0\u01A1ng \u0111\u1ED3ng cung t\u1EA1i ${ju.chiName}`];
  const bonus = [];
  const breaking = [];
  if (ju.chiIndex === 2) bonus.push("T\u1ECDa cung D\u1EA7n: Th\xE1i D\u01B0\u01A1ng ban mai h\xF3a gi\u1EA3i \xE1m kh\xED c\u1EE7a C\u1EF1 M\xF4n");
  const juSh = getStarSiHua(chart, ju, "C\u1EF1 M\xF4n");
  if (juSh === "H\xF3a L\u1ED9c" || juSh === "H\xF3a Quy\u1EC1n") bonus.push(`C\u1EF1 M\xF4n ${juSh} (kh\u1EA9u t\xE0i sinh l\u1ED9c)`);
  if (juSh === "H\xF3a K\u1EF5") breaking.push("C\u1EF1 M\xF4n H\xF3a K\u1EF5 (d\u1EC5 v\u01B0\u1EDBng th\u1ECB phi tranh bi\u1EC7n)");
  if (ju.chiIndex === 8) breaking.push("T\u1ECDa cung Th\xE2n: Th\xE1i D\u01B0\u01A1ng x\u1EBF chi\u1EC1u, l\u1EF1c h\xF3a gi\u1EA3i gi\u1EA3m nh\u1EB9");
  pushPattern(patterns, {
    id: "cu-nhat-dong-cung",
    name: "C\u1EF1 Nh\u1EADt \u0110\u1ED3ng Cung",
    nameZh: "\u5DE8\u65E5\u540C\u5BAB",
    level: breaking.length ? "caution" : inMing && ju.chiIndex === 2 ? "excellent" : "good",
    description: `C\u1EF1 M\xF4n v\xE0 Th\xE1i D\u01B0\u01A1ng \u0111\u1ED3ng \u0111\u1ED9 t\u1EA1i cung ${ju.chiName}, \xE1nh s\xE1ng Th\xE1i D\u01B0\u01A1ng xua tan \xE1m kh\xED c\u1EE7a C\u1EF1 M\xF4n, c\u1ED5 th\u01B0 khen "C\u1EF1 Nh\u1EADt \u0111\u1ED3ng cung, quan phong tam \u0111\u1EA1i". R\u1EA5t h\u1EE3p ngo\u1EA1i giao, lu\u1EADt s\u01B0, truy\u1EC1n th\xF4ng, ngo\u1EA1i ng\u1EEF, gi\u1EA3ng d\u1EA1y.`,
    palaces: [cleanPalaceName3(ju.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 C\u1EF1 Nh\u1EADt \u0110\u1ED3ng Cung\u300B"
  });
}
function detectShiZhongYinYu(chart, ming, patterns) {
  if (!hasStar2(ming, "C\u1EF1 M\xF4n")) return;
  if (ming.chiIndex !== 0 && ming.chiIndex !== 6) return;
  const required = [`C\u1EF1 M\xF4n t\u1ECDa th\u1EE7 cung M\u1EC7nh t\u1EA1i ${ming.chiName}`];
  const bonus = [];
  const breaking = [];
  const sh = getStarSiHua(chart, ming, "C\u1EF1 M\xF4n");
  if (sh === "H\xF3a L\u1ED9c" || sh === "H\xF3a Quy\u1EC1n" || sanFangHasSiHua(chart, "H\xF3a Khoa")) bonus.push("\u0110\u1EAFc H\xF3a L\u1ED9c / H\xF3a Quy\u1EC1n / H\xF3a Khoa khai m\u1EDF ng\u1ECDc qu\xFD");
  if (sanFangAllStars(chart).has("V\u0103n X\u01B0\u01A1ng") || sanFangAllStars(chart).has("V\u0103n Kh\xFAc")) bonus.push("H\u1ED9i V\u0103n X\u01B0\u01A1ng / V\u0103n Kh\xFAc");
  if (sh === "H\xF3a K\u1EF5") breaking.push("C\u1EF1 M\xF4n H\xF3a K\u1EF5");
  if (hasShaInPalace(ming, SHA_HARD)) breaking.push("Cung M\u1EC7nh t\u1ECDa T\u1EE9 S\xE1t");
  pushPattern(patterns, {
    id: "thach-trung-an-ngoc",
    name: "Th\u1EA1ch Trung \u1EA8n Ng\u1ECDc (Ng\u1ECDc \u1EA8n Trong \u0110\xE1)",
    nameZh: "\u77F3\u4E2D\u9690\u7389",
    level: breaking.length ? "caution" : "excellent",
    description: "C\u1EF1 M\xF4n t\u1ECDa M\u1EC7nh t\u1EA1i T\xFD ho\u1EB7c Ng\u1ECD, v\xED nh\u01B0 vi\xEAn ng\u1ECDc qu\xFD \u1EA9n trong \u0111\xE1: v\u1EBB ngo\xE0i khi\xEAm nh\u01B0\u1EDDng nh\u01B0ng n\u1ED9i l\u1EF1c, tr\xED tu\u1EC7 v\xE0 t\xE0i h\xF9ng bi\u1EC7n c\u1EF1c k\u1EF3 s\xE2u s\u1EAFc. Qua m\xE0i gi\u0169a ti\u1EC1n v\u1EADn s\u1EBD t\u1ECFa s\xE1ng r\u1EF1c r\u1EE1 \u1EDF trung h\u1EADu v\u1EADn.",
    palaces: ["M\u1EC7nh"],
    conditions: { required, bonus, breaking },
    source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA \xB7 Th\u1EA1ch Trung \u1EA8n Ng\u1ECDc\u300B"
  });
}
function detectMingZhuChuHai(chart, ming, patterns) {
  if (ming.chiIndex !== 7) return;
  if (getMajorStarNames2(ming).length > 0) return;
  const dui = getDuiGong(chart, ming.chiIndex);
  if (!dui || !hasStar2(dui, "Th\xE1i D\u01B0\u01A1ng") || !hasStar2(dui, "Th\xE1i \xC2m")) return;
  const required = [
    "Cung M\u1EC7nh an t\u1EA1i M\xF9i V\xF4 Ch\xEDnh Di\u1EC7u",
    "\u0110\u1ED1i cung S\u1EEDu c\xF3 Th\xE1i D\u01B0\u01A1ng v\xE0 Th\xE1i \xC2m \u0111\u1ED3ng \u0111\u1ED9 xung chi\u1EBFu",
    "Tam h\u1EE3p M\xE3o (Th\xE1i D\u01B0\u01A1ng / Thi\xEAn L\u01B0\u01A1ng) v\xE0 H\u1EE3i (Th\xE1i \xC2m) h\u1ED9i chi\u1EBFu"
  ];
  const bonus = [];
  const breaking = [];
  const sf = sanFangAllStars(chart);
  if (sf.has("V\u0103n X\u01B0\u01A1ng") || sf.has("V\u0103n Kh\xFAc")) bonus.push("H\u1ED9i V\u0103n X\u01B0\u01A1ng / V\u0103n Kh\xFAc");
  if (sf.has("T\u1EA3 Ph\u1EE5") || sf.has("H\u1EEFu B\u1EADt")) bonus.push("H\u1ED9i T\u1EA3 Ph\u1EE5 / H\u1EEFu B\u1EADt");
  if (sanFangShaCount(chart, SHA_HARD) >= 2) breaking.push("Tam Ph\u01B0\u01A1ng g\u1EB7p s\xE1t tinh l\xE0m m\u1EDD \xE1nh ch\xE2u ng\u1ECDc");
  pushPattern(patterns, {
    id: "minh-chau-xuat-hai",
    name: "Minh Ch\xE2u Xu\u1EA5t H\u1EA3i (Ch\xE2u S\xE1ng V\u01B0\u1EE3t Bi\u1EC3n)",
    nameZh: "\u660E\u73E0\u51FA\u6D77",
    level: breaking.length ? "good" : "excellent",
    description: 'M\u1EC7nh l\u1EADp t\u1EA1i M\xF9i V\xF4 Ch\xEDnh Di\u1EC7u, \u0111\u01B0\u1EE3c Nh\u1EADt Nguy\u1EC7t t\u1EEB cung S\u1EEDu xung chi\u1EBFu c\xF9ng Thi\xEAn L\u01B0\u01A1ng, Th\xE1i \xC2m tam h\u1EE3p h\u1ED9i v\u1EC1, c\u1ED5 ph\xFA ca ng\u1EE3i "Minh ch\xE2u xu\u1EA5t h\u1EA3i, t\xE0i quan song m\u1EF9". Ch\u1EE7 v\u1EC1 t\xE0i n\u0103ng v\u01B0\u1EE3t tr\u1ED9i, danh v\u1ECDng v\u01B0\u01A1n xa.',
    palaces: ["M\u1EC7nh", cleanPalaceName3(dui.chucNang)],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n T\u1EADp \xB7 Minh Ch\xE2u Xu\u1EA5t H\u1EA3i\u300B"
  });
}
function detectZiWeiInMing(chart, ming, patterns) {
  if (!hasStar2(ming, "T\u1EED Vi") || getMajorStarNames2(ming).length > 1) return;
  const isNgo = ming.chiIndex === 6;
  const required = [
    isNgo ? "T\u1EED Vi \u0111\u1ED9c t\u1ECDa cung M\u1EC7nh t\u1EA1i Ng\u1ECD (C\u1EF1c H\u01B0\u1EDBng Ly Minh)" : `T\u1EED Vi \u0111\u1ED9c t\u1ECDa cung M\u1EC7nh t\u1EA1i ${ming.chiName}`
  ];
  const bonus = [];
  const breaking = [];
  const sf = sanFangAllStars(chart);
  if (sf.has("T\u1EA3 Ph\u1EE5") && sf.has("H\u1EEFu B\u1EADt")) bonus.push("T\u1EA3 Ph\u1EE5 H\u1EEFu B\u1EADt \u0111\u1ED3ng h\u1ED9i");
  if (sf.has("V\u0103n X\u01B0\u01A1ng") && sf.has("V\u0103n Kh\xFAc")) bonus.push("V\u0103n X\u01B0\u01A1ng V\u0103n Kh\xFAc \u0111\u1ED3ng h\u1ED9i");
  if (!sf.has("T\u1EA3 Ph\u1EE5") && !sf.has("H\u1EEFu B\u1EADt")) breaking.push("Thi\u1EBFu T\u1EA3 Ph\u1EE5 H\u1EEFu B\u1EADt (\u0110\u1EBF t\u1ECDa c\xF4 qu\xE2n)");
  if (hasShaInPalace(ming, SHA_KONG)) breaking.push("T\u1EED Vi g\u1EB7p \u0110\u1ECBa Kh\xF4ng / \u0110\u1ECBa Ki\u1EBFp");
  pushPattern(patterns, {
    id: "tu-vi-doc-toa-nhap-menh",
    name: isNgo ? "C\u1EF1c H\u01B0\u1EDBng Ly Minh (T\u1EED Vi \u0110\u1ED9c T\u1ECDa Ng\u1ECD)" : "T\u1EED Vi \u0110\u1ED9c T\u1ECDa Nh\u1EADp M\u1EC7nh",
    nameZh: isNgo ? "\u6781\u5411\u79BB\u660E" : "\u7D2B\u5FAE\u5165\u547D",
    level: breaking.length ? "caution" : isNgo || bonus.length ? "excellent" : "good",
    description: isNgo ? 'T\u1EED Vi \u0111\u1ED9c t\u1ECDa cung M\u1EC7nh t\u1EA1i Ng\u1ECD kh\xF4ng g\u1EB7p s\xE1t tinh, c\u1ED5 th\u01B0 g\u1ECDi l\xE0 "C\u1EF1c H\u01B0\u1EDBng Ly Minh" \u2014 vua ng\u1EF1 ph\u01B0\u01A1ng Nam tr\xF4ng v\u1EC1 ph\u01B0\u01A1ng B\u1EAFc, kh\xED ph\xE1ch \u0111\u01B0\u1EDDng ho\xE0ng, ch\u1EE7 v\u1EC1 \u0111\u1EA1i qu\xFD v\xE0 uy t\xEDn l\xE3nh \u0111\u1EA1o l\u1EDBn.' : 'T\u1EED Vi \u0111\u1ED9c t\u1ECDa cung M\u1EC7nh, t\xE2m th\u1EBF t\u1EF1 ch\u1EE7 v\xE0 c\xF3 kh\xED ch\u1EA5t d\u1EABn d\u1EAFt. R\u1EA5t c\u1EA7n h\u1ED9i h\u1EE3p T\u1EA3 Ph\u1EE5, H\u1EEFu B\u1EADt \u0111\u1EC3 tr\xE1nh th\u1EBF "C\xF4 Qu\xE2n T\u1EA1i D\xE3".',
    palaces: ["M\u1EC7nh"],
    conditions: { required, bonus, breaking },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectFuBiJiaMing(chart, patterns) {
  const { prev, next } = getJiaPalaces(chart, getMenhBranch2(chart));
  if (!prev || !next) return;
  const ok = hasStar2(prev, "T\u1EA3 Ph\u1EE5") && hasStar2(next, "H\u1EEFu B\u1EADt") || hasStar2(prev, "H\u1EEFu B\u1EADt") && hasStar2(next, "T\u1EA3 Ph\u1EE5");
  if (!ok) return;
  const bonus = [];
  if (sanFangAllStars(chart).has("Thi\xEAn Kh\xF4i") || sanFangAllStars(chart).has("Thi\xEAn Vi\u1EC7t")) bonus.push("H\u1ED9i th\xEAm Thi\xEAn Kh\xF4i / Thi\xEAn Vi\u1EC7t");
  pushPattern(patterns, {
    id: "phu-bat-giap-menh",
    name: "T\u1EA3 H\u1EEFu Gi\xE1p M\u1EC7nh (Ph\u1EE5 B\u1EADt Gi\xE1p \u0110\u1EBF)",
    nameZh: "\u8F85\u5F3C\u5939\u547D",
    level: "excellent",
    description: "T\u1EA3 Ph\u1EE5 v\xE0 H\u1EEFu B\u1EADt ph\xE2n c\u01B0 hai cung gi\xE1p k\u1EC1 cung M\u1EC7nh, ch\u1EE7 v\u1EC1 c\u1EA3 \u0111\u1EDDi \u0111\u01B0\u1EE3c qu\xFD nh\xE2n v\xE0 c\u1ED9ng s\u1EF1 \u0111\u1EAFc l\u1EF1c bao b\u1ECDc, n\u0103ng l\u1EF1c t\u1ED5 ch\u1EE9c v\xE0 \u0111i\u1EC1u ph\u1ED1i nh\xE2n s\u1EF1 xu\u1EA5t s\u1EAFc.",
    palaces: ["M\u1EC7nh", cleanPalaceName3(prev.chucNang), cleanPalaceName3(next.chucNang)],
    conditions: { required: ["T\u1EA3 Ph\u1EE5 v\xE0 H\u1EEFu B\u1EADt ph\xE2n c\u01B0 hai cung gi\xE1p cung M\u1EC7nh"], bonus, breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Ph\u1EE5 B\u1EADt Gi\xE1p M\u1EC7nh\u300B"
  });
}
function detectChangQuJiaMing(chart, patterns) {
  const { prev, next } = getJiaPalaces(chart, getMenhBranch2(chart));
  if (!prev || !next) return;
  const ok = hasStar2(prev, "V\u0103n X\u01B0\u01A1ng") && hasStar2(next, "V\u0103n Kh\xFAc") || hasStar2(prev, "V\u0103n Kh\xFAc") && hasStar2(next, "V\u0103n X\u01B0\u01A1ng");
  if (!ok) return;
  pushPattern(patterns, {
    id: "xuong-khuc-giap-menh",
    name: "X\u01B0\u01A1ng Kh\xFAc Gi\xE1p M\u1EC7nh",
    nameZh: "\u660C\u66F2\u5939\u547D",
    level: "excellent",
    description: 'V\u0103n X\u01B0\u01A1ng v\xE0 V\u0103n Kh\xFAc ph\xE2n c\u01B0 hai cung gi\xE1p cung M\u1EC7nh, c\u1ED5 ph\xFA vi\u1EBFt "X\u01B0\u01A1ng Kh\xFAc gi\xE1p M\u1EC7nh t\u1ED1i vi k\u1EF3". Ch\u1EE7 v\u1EC1 th\xF4ng tu\u1EC7, h\u1ECDc v\u1EA5n uy\xEAn b\xE1c, v\u0103n ch\u01B0\u01A1ng ngh\u1EC7 thu\u1EADt v\xE0 khoa c\u1EED thu\u1EADn l\u1EE3i.',
    palaces: ["M\u1EC7nh", cleanPalaceName3(prev.chucNang), cleanPalaceName3(next.chucNang)],
    conditions: { required: ["V\u0103n X\u01B0\u01A1ng v\xE0 V\u0103n Kh\xFAc ph\xE2n c\u01B0 hai cung gi\xE1p cung M\u1EC7nh"], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectKuiYueJiaMing(chart, patterns) {
  const { prev, next } = getJiaPalaces(chart, getMenhBranch2(chart));
  if (!prev || !next) return;
  const ok = hasStar2(prev, "Thi\xEAn Kh\xF4i") && hasStar2(next, "Thi\xEAn Vi\u1EC7t") || hasStar2(prev, "Thi\xEAn Vi\u1EC7t") && hasStar2(next, "Thi\xEAn Kh\xF4i");
  if (!ok) return;
  pushPattern(patterns, {
    id: "khoi-viet-giap-menh",
    name: "Kh\xF4i Vi\u1EC7t Gi\xE1p M\u1EC7nh (T\u1ECDa Qu\xFD H\u01B0\u1EDBng Qu\xFD)",
    nameZh: "\u9B41\u94BA\u5939\u547D",
    level: "good",
    description: "Thi\xEAn Kh\xF4i v\xE0 Thi\xEAn Vi\u1EC7t ph\xE2n c\u01B0 hai b\xEAn gi\xE1p cung M\u1EC7nh, ch\u1EE7 v\u1EC1 c\u01A1 duy\xEAn g\u1EB7p qu\xFD nh\xE2n n\xE2ng \u0111\u1EE1 \u0111\xFAng l\xFAc trong thi c\u1EED, th\u0103ng ti\u1EBFn v\xE0 nh\u1EEFng b\u01B0\u1EDBc ngo\u1EB7t tr\u1ECDng \u0111\u1EA1i.",
    palaces: ["M\u1EC7nh", cleanPalaceName3(prev.chucNang), cleanPalaceName3(next.chucNang)],
    conditions: { required: ["Thi\xEAn Kh\xF4i v\xE0 Thi\xEAn Vi\u1EC7t ph\xE2n c\u01B0 hai cung gi\xE1p cung M\u1EC7nh"], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectShuangLuChaoYuan(chart, ming, patterns) {
  const sanFang2 = getSanFangPalaces(chart);
  const huaLuFound = sanFang2.some((p) => palaceHasSiHua(p, "H\xF3a L\u1ED9c", chart));
  const luCunFound = sanFang2.some((p) => hasStar2(p, "L\u1ED9c T\u1ED3n"));
  if (!huaLuFound || !luCunFound) return;
  const breaking = hasShaInPalace(ming, SHA_KONG) ? ["Cung M\u1EC7nh g\u1EB7p \u0110\u1ECBa Kh\xF4ng / \u0110\u1ECBa Ki\u1EBFp (L\u1ED9c ng\u1ED9 Kh\xF4ng Vong)"] : [];
  pushPattern(patterns, {
    id: "song-loc-trieu-vien",
    name: "Song L\u1ED9c Tri\u1EC1u Vi\xEAn (Minh L\u1ED9c \xC1m L\u1ED9c)",
    nameZh: "\u53CC\u7984\u671D\u57A3",
    level: breaking.length ? "good" : "excellent",
    description: 'H\xF3a L\u1ED9c v\xE0 L\u1ED9c T\u1ED3n c\xF9ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh c\u1EE7a cung M\u1EC7nh, c\u1ED5 th\u01B0 ca ng\u1EE3i "Song L\u1ED9c tri\u1EC1u vi\xEAn, ph\xFA t\u1EF7 \u0110\xE0o Chu". Ch\u1EE7 v\u1EC1 ngu\u1ED3n t\xE0i ch\xEDnh d\u1ED3i d\xE0o, v\u1EEBa gi\u1ECFi m\u1EDF r\u1ED9ng d\xF2ng ti\u1EC1n v\u1EEBa gi\u1ECFi t\xEDch l\u0169y.',
    palaces: sanFang2.map((p) => cleanPalaceName3(p.chucNang)),
    conditions: {
      required: ["H\xF3a L\u1ED9c h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh", "L\u1ED9c T\u1ED3n h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh"],
      bonus: [],
      breaking
    },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Song L\u1ED9c Tri\u1EC1u Vi\xEAn\u300B"
  });
}
function detectSanQiJiaHui(chart, patterns) {
  const sanFang2 = getSanFangPalaces(chart);
  const lu = sanFang2.some((p) => palaceHasSiHua(p, "H\xF3a L\u1ED9c", chart));
  const quan = sanFang2.some((p) => palaceHasSiHua(p, "H\xF3a Quy\u1EC1n", chart));
  const khoa = sanFang2.some((p) => palaceHasSiHua(p, "H\xF3a Khoa", chart));
  if (!(lu && quan && khoa)) return;
  pushPattern(patterns, {
    id: "tam-ky-gia-hoi",
    name: "Tam K\u1EF3 Gia H\u1ED9i (Khoa Quy\u1EC1n L\u1ED9c H\u1ED9i)",
    nameZh: "\u4E09\u5947\u52A0\u4F1A",
    level: "excellent",
    description: "H\xF3a Khoa, H\xF3a Quy\u1EC1n, H\xF3a L\u1ED9c c\xF9ng h\u1ED9i t\u1EE5 trong Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh c\u1EE7a cung M\u1EC7nh. \u0110\xE2y l\xE0 m\u1ED9t trong nh\u1EEFng \u0111\u1EA1i c\xE1t c\xE1ch b\u1EADc nh\u1EA5t c\u1EE7a T\u1EED Vi \u0110\u1EA9u S\u1ED1, ch\u1EE7 v\u1EC1 danh ti\u1EBFng (Khoa), th\u1EF1c quy\u1EC1n (Quy\u1EC1n) v\xE0 t\xE0i l\u1ED9c (L\u1ED9c) h\u1ED9i t\u1EE5.",
    palaces: sanFang2.map((p) => cleanPalaceName3(p.chucNang)),
    conditions: { required: ["H\xF3a L\u1ED9c, H\xF3a Quy\u1EC1n, H\xF3a Khoa c\xF9ng h\u1ED9i chi\u1EBFu M\u1EC7nh - T\xE0i - Quan - Di"], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Tam K\u1EF3 Gia H\u1ED9i\u300B"
  });
}
function detectHuaLuRuMing(chart, ming, patterns) {
  if (!palaceHasSiHua(ming, "H\xF3a L\u1ED9c", chart)) return;
  const birthMap = getChartBirthSiHuaMap2(chart);
  const luStar = getAllStarNames2(ming).find((s) => birthMap[s] === "H\xF3a L\u1ED9c") || "Ch\xEDnh tinh";
  pushPattern(patterns, {
    id: "hoa-loc-nhap-menh",
    name: `${luStar} H\xF3a L\u1ED9c Nh\u1EADp M\u1EC7nh`,
    nameZh: "\u5316\u7984\u5165\u547D",
    level: "good",
    description: `${luStar} H\xF3a L\u1ED9c t\u1ECDa th\u1EE7 ngay cung M\u1EC7nh, ch\u1EE7 v\u1EC1 nh\xE2n duy\xEAn t\u1ED1t \u0111\u1EB9p, t\xEDnh t\xECnh c\u1EDFi m\u1EDF, \u0111i t\u1EDBi \u0111\xE2u c\u0169ng d\u1EC5 g\u1EB7p c\u01A1 h\u1ED9i t\xE0i l\u1ED9c v\xE0 thu\u1EADn l\u1EE3i trong vi\u1EC7c bi\u1EBFn n\u0103ng l\u1EF1c b\u1EA3n th\xE2n th\xE0nh gi\xE1 tr\u1ECB th\u1EF1c t\u1EBF.`,
    palaces: ["M\u1EC7nh"],
    conditions: { required: [`${luStar} H\xF3a L\u1ED9c t\u1ECDa th\u1EE7 cung M\u1EC7nh`], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectHuaJiRuMingQian(chart, patterns) {
  const menhBranch = getMenhBranch2(chart);
  const qianBranch = (menhBranch + 6) % 12;
  const birthMap = getChartBirthSiHuaMap2(chart);
  for (const palace of getPalates2(chart)) {
    if (palace.chiIndex !== menhBranch && palace.chiIndex !== qianBranch) continue;
    if (!palaceHasSiHua(palace, "H\xF3a K\u1EF5", chart)) continue;
    const jiStar = getAllStarNames2(palace).find((s) => birthMap[s] === "H\xF3a K\u1EF5") || "Ch\xEDnh tinh";
    const inMing = palace.chiIndex === menhBranch;
    pushPattern(patterns, {
      id: inMing ? "hoa-ky-nhap-menh" : "hoa-ky-nhap-di",
      name: `${jiStar} H\xF3a K\u1EF5 Nh\u1EADp ${inMing ? "M\u1EC7nh" : "Thi\xEAn Di"}`,
      nameZh: inMing ? "\u5316\u5FCC\u5165\u547D" : "\u5316\u5FCC\u5165\u8FC1",
      level: "caution",
      description: inMing ? `${jiStar} H\xF3a K\u1EF5 t\u1ECDa th\u1EE7 cung M\u1EC7nh: t\xE2m t\u01B0 s\xE2u s\u1EAFc, hay t\u1EF1 t\u1EA1o \xE1p l\u1EF1c ho\u1EB7c c\u1EA7u to\xE0n qu\xE1 m\u1EE9c. H\xF3a K\u1EF5 kh\xF4ng h\u1EB3n l\xE0 x\u1EA5u n\u1EBFu bi\u1EBFt bi\u1EBFn s\u1EF1\u6267\u7740 (chuy\xEAn t\xE2m) th\xE0nh k\u1EF9 n\u0103ng nghi\xEAn c\u1EE9u chuy\xEAn s\xE2u.` : `${jiStar} H\xF3a K\u1EF5 t\u1ECDa cung Thi\xEAn Di xung chi\u1EBFu M\u1EC7nh: khi ra ngo\xE0i giao ti\u1EBFp ho\u1EB7c \u0111i xa c\u1EA7n ch\xFA \xFD gi\u1EEF h\xF2a kh\xED, c\u1EA9n tr\u1ECDng h\u1EE3p \u0111\u1ED3ng v\xE0 tr\xE1nh n\xF3ng v\u1ED9i.`,
      palaces: [cleanPalaceName3(palace.chucNang)],
      conditions: { required: [`${jiStar} H\xF3a K\u1EF5 t\u1ECDa cung ${cleanPalaceName3(palace.chucNang)}`], bonus: [], breaking: [] },
      source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
    });
  }
}
function detectYangTuoJiaJi(chart, patterns) {
  const ming = getPalaceByBranch(chart, getMenhBranch2(chart));
  if (!ming || !palaceHasSiHua(ming, "H\xF3a K\u1EF5", chart)) return;
  const { prev, next } = getJiaPalaces(chart, ming.chiIndex);
  if (!prev || !next) return;
  const ok = hasStar2(prev, "K\xECnh D\u01B0\u01A1ng") && hasStar2(next, "\u0110\xE0 La") || hasStar2(prev, "\u0110\xE0 La") && hasStar2(next, "K\xECnh D\u01B0\u01A1ng");
  if (!ok) return;
  pushPattern(patterns, {
    id: "duong-da-giap-ky",
    name: "D\u01B0\u01A1ng \u0110\xE0 Gi\xE1p K\u1EF5",
    nameZh: "\u7F8A\u9640\u5939\u5FCC",
    level: "caution",
    description: 'Cung M\u1EC7nh c\xF3 L\u1ED9c T\u1ED3n \u0111\u1ED3ng \u0111\u1ED9 H\xF3a K\u1EF5, hai b\xEAn gi\xE1p K\xECnh D\u01B0\u01A1ng v\xE0 \u0110\xE0 La ("D\u01B0\u01A1ng \u0110\xE0 gi\xE1p K\u1EF5"). C\u1EA7n \u0111\u1EB7c bi\u1EC7t ch\xFA \xFD qu\u1EA3n tr\u1ECB r\u1EE7i ro t\xE0i ch\xEDnh, gi\u1EEF t\xE2m th\u1EBF b\xECnh t\u0129nh v\xE0 tr\xE1nh \u0111\u1EA7u t\u01B0 m\u1EA1o hi\u1EC3m.',
    palaces: ["M\u1EC7nh", cleanPalaceName3(prev.chucNang), cleanPalaceName3(next.chucNang)],
    conditions: { required: ["H\xF3a K\u1EF5 t\u1ECDa M\u1EC7nh", "K\xECnh D\u01B0\u01A1ng v\xE0 \u0110\xE0 La gi\xE1p hai b\xEAn cung M\u1EC7nh"], bonus: [], breaking: [] },
    source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA \xB7 D\u01B0\u01A1ng \u0110\xE0 Gi\xE1p K\u1EF5\u300B"
  });
}
function detectHuoLingJiaMing(chart, patterns) {
  const { prev, next } = getJiaPalaces(chart, getMenhBranch2(chart));
  if (!prev || !next) return;
  const ok = hasStar2(prev, "H\u1ECFa Tinh") && hasStar2(next, "Linh Tinh") || hasStar2(prev, "Linh Tinh") && hasStar2(next, "H\u1ECFa Tinh");
  if (!ok) return;
  pushPattern(patterns, {
    id: "hoa-linh-giap-menh",
    name: "H\u1ECFa Linh Gi\xE1p M\u1EC7nh",
    nameZh: "\u706B\u94C3\u5939\u547D",
    level: "caution",
    description: "H\u1ECFa Tinh v\xE0 Linh Tinh ph\xE2n c\u01B0 hai cung gi\xE1p cung M\u1EC7nh, ch\u1EE7 v\u1EC1 nh\u1ECBp s\u1ED1ng g\u1EA5p g\xE1p, nhi\u1EC1u bi\u1EBFn \u0111\u1ED9ng b\u1EA5t ng\u1EDD. C\u1EA7n r\xE8n luy\u1EC7n s\u1EF1 ki\xEAn nh\u1EABn v\xE0 tr\xE1nh ra quy\u1EBFt \u0111\u1ECBnh khi \u0111ang n\xF3ng gi\u1EADn.",
    palaces: ["M\u1EC7nh", cleanPalaceName3(prev.chucNang), cleanPalaceName3(next.chucNang)],
    conditions: { required: ["H\u1ECFa Tinh v\xE0 Linh Tinh ph\xE2n c\u01B0 hai cung gi\xE1p cung M\u1EC7nh"], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectKongJieJiaMing(chart, patterns) {
  const { prev, next } = getJiaPalaces(chart, getMenhBranch2(chart));
  if (!prev || !next) return;
  const ok = hasStar2(prev, "\u0110\u1ECBa Kh\xF4ng") && hasStar2(next, "\u0110\u1ECBa Ki\u1EBFp") || hasStar2(prev, "\u0110\u1ECBa Ki\u1EBFp") && hasStar2(next, "\u0110\u1ECBa Kh\xF4ng");
  if (!ok) return;
  pushPattern(patterns, {
    id: "khong-kiep-giap-menh",
    name: "Kh\xF4ng Ki\u1EBFp Gi\xE1p M\u1EC7nh",
    nameZh: "\u7A7A\u52AB\u5939\u547D",
    level: "caution",
    description: "\u0110\u1ECBa Kh\xF4ng v\xE0 \u0110\u1ECBa Ki\u1EBFp ph\xE2n c\u01B0 hai b\xEAn gi\xE1p cung M\u1EC7nh, t\u01B0 duy \u0111\u1ED9c \u0111\xE1o kh\xE1c th\u01B0\u1EDDng nh\u01B0ng ti\u1EC1n b\u1EA1c d\u1EC5 t\u1EE5 t\xE1n th\u1EA5t th\u01B0\u1EDDng. H\u1EE3p ph\xE1t tri\u1EC3n chuy\xEAn m\xF4n s\xE2u, tri\u1EBFt h\u1ECDc, s\xE1ng t\u1EA1o, c\xF4ng ngh\u1EC7 h\u01A1n l\xE0 \u0111\u1EA7u c\u01A1 ng\u1EAFn h\u1EA1n.",
    palaces: ["M\u1EC7nh", cleanPalaceName3(prev.chucNang), cleanPalaceName3(next.chucNang)],
    conditions: { required: ["\u0110\u1ECBa Kh\xF4ng v\xE0 \u0110\u1ECBa Ki\u1EBFp ph\xE2n c\u01B0 hai cung gi\xE1p cung M\u1EC7nh"], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectLianShaYang(chart, patterns) {
  const sf = sanFangAllStars(chart);
  if (!(sf.has("Li\xEAm Trinh") && sf.has("Th\u1EA5t S\xE1t") && sf.has("K\xECnh D\u01B0\u01A1ng"))) return;
  pushPattern(patterns, {
    id: "liem-sat-duong",
    name: "Li\xEAm S\xE1t K\xECnh D\u01B0\u01A1ng H\u1ED9i (H\xECnh T\xF9 H\u1ED9i S\xE1t)",
    nameZh: "\u5EC9\u6740\u7F8A",
    level: "caution",
    description: "Li\xEAm Trinh (T\xF9 tinh), Th\u1EA5t S\xE1t (T\u01B0\u1EDBng tinh) v\xE0 K\xECnh D\u01B0\u01A1ng (H\xECnh tinh) c\xF9ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh. Nh\u1EAFc nh\u1EDF c\u1EA7n tu\xE2n th\u1EE7 ph\xE1p lu\u1EADt nghi\xEAm ng\u1EB7t, ch\xFA \xFD an to\xE0n giao th\xF4ng v\xE0 ki\u1EC3m so\xE1t xung \u0111\u1ED9t.",
    palaces: ["M\u1EC7nh"],
    conditions: { required: ["Li\xEAm Trinh, Th\u1EA5t S\xE1t, K\xECnh D\u01B0\u01A1ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh"], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0\u300B"
  });
}
function detectJuHuoYang(chart, patterns) {
  const sf = sanFangAllStars(chart);
  if (!(sf.has("C\u1EF1 M\xF4n") && sf.has("H\u1ECFa Tinh") && sf.has("K\xECnh D\u01B0\u01A1ng"))) return;
  pushPattern(patterns, {
    id: "cu-hoa-duong",
    name: "C\u1EF1 H\u1ECFa K\xECnh D\u01B0\u01A1ng H\u1ED9i",
    nameZh: "\u5DE8\u706B\u7F8A",
    level: "caution",
    description: "C\u1EF1 M\xF4n, H\u1ECFa Tinh v\xE0 K\xECnh D\u01B0\u01A1ng c\xF9ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng. Kh\u1EA9u kh\xED th\u1EB3ng th\u1EAFn d\u1EC5 d\u1EABn \u0111\u1EBFn tranh ch\u1EA5p ho\u1EB7c \xE1p l\u1EF1c tinh th\u1EA7n; c\u1EA7n r\xE8n luy\u1EC7n ngh\u1EC7 thu\u1EADt l\u1EAFng nghe v\xE0 gi\u1EEF l\u1EDDi n\xF3i \xF4n h\xF2a.",
    palaces: ["M\u1EC7nh"],
    conditions: { required: ["C\u1EF1 M\xF4n, H\u1ECFa Tinh, K\xECnh D\u01B0\u01A1ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh"], bonus: [], breaking: [] },
    source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA\u300B"
  });
}
function detectLingChangTuoWu(chart, patterns) {
  const sf = sanFangAllStars(chart);
  if (!(sf.has("Linh Tinh") && sf.has("V\u0103n X\u01B0\u01A1ng") && sf.has("\u0110\xE0 La") && sf.has("V\u0169 Kh\xFAc"))) return;
  pushPattern(patterns, {
    id: "linh-xuong-da-vu",
    name: "Linh X\u01B0\u01A1ng \u0110\xE0 V\u0169 H\u1ED9i",
    nameZh: "\u94C3\u660C\u9640\u6B66",
    level: "caution",
    description: "Linh Tinh, V\u0103n X\u01B0\u01A1ng, \u0110\xE0 La v\xE0 V\u0169 Kh\xFAc c\xF9ng h\u1ED9i trong Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh. C\u1ED5 th\u01B0 nh\u1EAFc nh\u1EDF khi g\u1EB7p t\u1ED5 h\u1EE3p n\xE0y c\u1EA7n h\u1EBFt s\u1EE9c th\u1EADn tr\u1ECDng trong k\xFD k\u1EBFt v\u0103n th\u01B0, b\u1EA3o l\xE3nh t\xE0i ch\xEDnh v\xE0 gi\u1EEF v\u1EEFng t\xE2m l\xFD tr\u01B0\u1EDBc bi\u1EBFn c\u1ED1.",
    palaces: ["M\u1EC7nh"],
    conditions: { required: ["Linh Tinh, V\u0103n X\u01B0\u01A1ng, \u0110\xE0 La, V\u0169 Kh\xFAc h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh"], bonus: [], breaking: [] },
    source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA \xB7 Linh X\u01B0\u01A1ng \u0110\xE0 V\u0169\u300B"
  });
}
function detectMaTouDaiJian(chart, ming, patterns) {
  if (ming.chiIndex !== 6) return;
  if (!hasStar2(ming, "K\xECnh D\u01B0\u01A1ng")) return;
  const required = ["K\xECnh D\u01B0\u01A1ng t\u1ECDa th\u1EE7 cung M\u1EC7nh t\u1EA1i Ng\u1ECD"];
  const bonus = [];
  const sf = sanFangAllStars(chart);
  if (sf.has("Th\u1EA5t S\xE1t") || sf.has("Ph\xE1 Qu\xE2n") || hasStar2(ming, "Thi\xEAn \u0110\u1ED3ng")) bonus.push("H\u1ED9i Th\u1EA5t S\xE1t / Ph\xE1 Qu\xE2n / Thi\xEAn \u0110\u1ED3ng Th\xE1i \xC2m (B\xEDnh M\u1EADu h\u1EA1n ph\xE1t v\xF5 qu\xFD)");
  if (sf.has("Thi\xEAn Kh\xF4i") || sf.has("Thi\xEAn Vi\u1EC7t")) bonus.push("Kh\xF4i Vi\u1EC7t qu\xFD nh\xE2n gia h\u1ED9i");
  pushPattern(patterns, {
    id: "ma-dau-dai-tien",
    name: "M\xE3 \u0110\u1EA7u \u0110\xE1i Ti\u1EC5n (Ng\u1EF1a Mang Cung T\xEAn)",
    nameZh: "\u9A6C\u5934\u5E26\u7BAD",
    level: bonus.length ? "good" : "caution",
    description: 'K\xECnh D\u01B0\u01A1ng t\u1ECDa M\u1EC7nh t\u1EA1i cung Ng\u1ECD, c\u1ED5 ph\xFA vi\u1EBFt "M\xE3 \u0111\u1EA7u \u0111\xE1i ti\u1EC5n, uy tr\u1EA5n bi\xEAn c\u01B0\u01A1ng". Ch\u1EE7 v\u1EC1 \xFD ch\xED ki\xEAn c\u01B0\u1EDDng, h\xE0nh \u0111\u1ED9ng quy\u1EBFt li\u1EC7t, sau nhi\u1EC1u th\u1EED th\xE1ch gian lao s\u1EBD l\u1EADp n\xEAn nghi\u1EC7p l\u1EDBn.',
    palaces: ["M\u1EC7nh"],
    conditions: { required, bonus, breaking: [] },
    source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA \xB7 M\xE3 \u0110\u1EA7u \u0110\xE1i Ti\u1EC5n\u300B"
  });
}
function detectLuCunShouShen(chart, patterns) {
  const luCunPalace = findStarPalace(chart, "L\u1ED9c T\u1ED3n");
  if (!luCunPalace) return;
  const inMing = luCunPalace.chiIndex === getMenhBranch2(chart);
  const inShen = luCunPalace.chiIndex === getThanBranch2(chart);
  if (!inMing && !inShen) return;
  pushPattern(patterns, {
    id: inMing ? "loc-ton-thu-menh" : "loc-ton-thu-than",
    name: inMing ? "L\u1ED9c T\u1ED3n Th\u1EE7 M\u1EC7nh" : "L\u1ED9c T\u1ED3n Th\u1EE7 Th\xE2n",
    nameZh: inMing ? "\u7984\u5B58\u5B88\u547D" : "\u7984\u5B58\u5B88\u8EAB",
    level: "good",
    description: inMing ? "L\u1ED9c T\u1ED3n (Thi\xEAn L\u1ED9c) t\u1ECDa th\u1EE7 cung M\u1EC7nh, ch\u1EE7 v\u1EC1 su\u1ED1t \u0111\u1EDDi c\u01A1m \xE1o v\u1EEFng v\xE0ng, c\u1EA9n tr\u1ECDng v\xE0 gi\u1ECFi t\xEDch l\u0169y t\xE0i s\u1EA3n. N\u1EBFu h\u1ED9i th\xEAm H\xF3a L\u1ED9c ho\u1EB7c Thi\xEAn M\xE3 c\xE0ng \u0111\u1EA1i ph\xE1t." : "L\u1ED9c T\u1ED3n t\u1ECDa th\u1EE7 cung Th\xE2n, h\u1EADu v\u1EADn sau tu\u1ED5i 35 t\xE0i l\u1ED9c \u1ED5n \u0111\u1ECBnh, ph\xFAc l\u1ED9c d\u1ED3i d\xE0o.",
    palaces: [inMing ? "M\u1EC7nh" : cleanPalaceName3(luCunPalace.chucNang)],
    conditions: { required: [inMing ? "L\u1ED9c T\u1ED3n t\u1ECDa cung M\u1EC7nh" : "L\u1ED9c T\u1ED3n t\u1ECDa cung Th\xE2n"], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 L\u1ED9c T\u1ED3n Tinh\u300B"
  });
}
function detectTianMaRuMing(chart, patterns) {
  const tianMaPalace = findStarPalace(chart, "Thi\xEAn M\xE3");
  if (!tianMaPalace) return;
  const menhBranch = getMenhBranch2(chart);
  const inMing = tianMaPalace.chiIndex === menhBranch;
  const inQian = tianMaPalace.chiIndex === (menhBranch + 6) % 12;
  const sf = sanFangAllStars(chart);
  if (sf.has("Thi\xEAn M\xE3") && (sf.has("L\u1ED9c T\u1ED3n") || sanFangHasSiHua(chart, "H\xF3a L\u1ED9c"))) {
    pushPattern(patterns, {
      id: "loc-ma-giao-tri",
      name: "L\u1ED9c M\xE3 Giao Tr\xEC",
      nameZh: "\u7984\u9A6C\u4EA4\u9A70",
      level: "excellent",
      description: 'Thi\xEAn M\xE3 h\u1ED9i h\u1EE3p L\u1ED9c T\u1ED3n ho\u1EB7c H\xF3a L\u1ED9c trong Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh ("L\u1ED9c M\xE3 giao tr\xEC, ph\xE1t t\xE0i vi\u1EC5n qu\u1EADn"). C\xE0ng n\u0103ng \u0111\u1ED9ng di chuy\u1EC3n, xu\u1EA5t ngo\u1EA1i, giao th\u01B0\u01A1ng ho\u1EB7c \u0111\u1ED5i m\u1EDBi c\xE0ng ph\xE1t \u0111\u1EA1t l\u1EDBn v\u1EC1 t\xE0i l\u1ED9c.',
      palaces: [cleanPalaceName3(tianMaPalace.chucNang)],
      conditions: { required: ["Thi\xEAn M\xE3 h\u1ED9i c\xF9ng L\u1ED9c T\u1ED3n ho\u1EB7c H\xF3a L\u1ED9c trong Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh"], bonus: [], breaking: [] },
      source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA \xB7 L\u1ED9c M\xE3 Giao Tr\xEC\u300B"
    });
  }
  if (!inMing && !inQian) return;
  pushPattern(patterns, {
    id: inMing ? "thien-ma-nhap-menh" : "thien-ma-tai-di",
    name: inMing ? "Thi\xEAn M\xE3 Nh\u1EADp M\u1EC7nh" : "Thi\xEAn M\xE3 C\u01B0 Thi\xEAn Di",
    nameZh: inMing ? "\u5929\u9A6C\u5165\u547D" : "\u5929\u9A6C\u5728\u8FC1",
    level: "neutral",
    description: inMing ? "Thi\xEAn M\xE3 t\u1ECDa th\u1EE7 cung M\u1EC7nh, t\xEDnh c\xE1ch n\u0103ng \u0111\u1ED9ng, th\xEDch d\u1ECBch chuy\u1EC3n, h\u1EE3p l\xE0m vi\u1EC7c \u0111a qu\u1ED1c gia, th\u01B0\u01A1ng m\u1EA1i, logistics ho\u1EB7c ph\xE1t tri\u1EC3n s\u1EF1 nghi\u1EC7p ph\u01B0\u01A1ng xa." : "Thi\xEAn M\xE3 c\u01B0 cung Thi\xEAn Di, ra ngo\xE0i nhi\u1EC1u c\u01A1 h\u1ED9i m\u1EDF mang t\u1EA7m m\u1EAFt, l\u1EADp nghi\u1EC7p ph\u01B0\u01A1ng xa thu\u1EADn l\u1EE3i.",
    palaces: [cleanPalaceName3(tianMaPalace.chucNang)],
    conditions: { required: [inMing ? "Thi\xEAn M\xE3 t\u1ECDa cung M\u1EC7nh" : "Thi\xEAn M\xE3 t\u1ECDa cung Thi\xEAn Di"], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Thi\xEAn M\xE3 Tinh\u300B"
  });
}
function detectHuaLuRuCai(chart, patterns) {
  const cai = getPalates2(chart).find((p) => cleanPalaceName3(p.chucNang) === "T\xE0i B\u1EA1ch");
  if (!cai || !palaceHasSiHua(cai, "H\xF3a L\u1ED9c", chart)) return;
  const birthMap = getChartBirthSiHuaMap2(chart);
  const luStar = getAllStarNames2(cai).find((s) => birthMap[s] === "H\xF3a L\u1ED9c") || "Ch\xEDnh tinh";
  pushPattern(patterns, {
    id: "hoa-loc-nhap-tai",
    name: "H\xF3a L\u1ED9c Nh\u1EADp T\xE0i B\u1EA1ch",
    nameZh: "\u5316\u7984\u5165\u8D22",
    level: "good",
    description: `${luStar} H\xF3a L\u1ED9c t\u1ECDa th\u1EE7 cung T\xE0i B\u1EA1ch, ch\u1EE7 v\u1EC1 d\xF2ng ti\u1EC1n th\xF4ng su\u1ED1t, nh\u1EA1y b\xE9n v\u1EDBi c\u01A1 h\u1ED9i ki\u1EBFm ti\u1EC1n v\xE0 c\xF3 duy\xEAn t\xE0i ch\xEDnh t\u1EF1 nhi\xEAn.`,
    palaces: ["T\xE0i B\u1EA1ch"],
    conditions: { required: [`${luStar} H\xF3a L\u1ED9c t\u1ECDa th\u1EE7 cung T\xE0i B\u1EA1ch`], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 T\u1EE9 H\xF3a Lu\u1EADn\u300B"
  });
}
function detectHuaQuanRuGuan(chart, patterns) {
  const guan = getPalates2(chart).find((p) => cleanPalaceName3(p.chucNang) === "Quan L\u1ED9c");
  if (!guan || !palaceHasSiHua(guan, "H\xF3a Quy\u1EC1n", chart)) return;
  const birthMap = getChartBirthSiHuaMap2(chart);
  const quanStar = getAllStarNames2(guan).find((s) => birthMap[s] === "H\xF3a Quy\u1EC1n") || "Ch\xEDnh tinh";
  pushPattern(patterns, {
    id: "hoa-quyen-nhap-quan",
    name: "H\xF3a Quy\u1EC1n Nh\u1EADp Quan L\u1ED9c",
    nameZh: "\u5316\u6743\u5165\u5B98",
    level: "good",
    description: `${quanStar} H\xF3a Quy\u1EC1n t\u1ECDa th\u1EE7 cung Quan L\u1ED9c, ch\u1EE7 v\u1EC1 n\u0103ng l\u1EF1c \u0111i\u1EC1u h\xE0nh, quy\u1EBFt \u0111o\xE1n trong c\xF4ng vi\u1EC7c, d\u1EC5 n\u1EAFm gi\u1EEF v\u1ECB tr\xED qu\u1EA3n l\xFD ho\u1EB7c chuy\xEAn gia \u0111\u1EA7u ng\xE0nh.`,
    palaces: ["Quan L\u1ED9c"],
    conditions: { required: [`${quanStar} H\xF3a Quy\u1EC1n t\u1ECDa th\u1EE7 cung Quan L\u1ED9c`], bonus: [], breaking: [] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 T\u1EE9 H\xF3a Lu\u1EADn\u300B"
  });
}
function detectHuaKeRuMingShen(chart, patterns) {
  const ming = getPalaceByBranch(chart, getMenhBranch2(chart));
  const shen = getPalaceByBranch(chart, getThanBranch2(chart));
  const birthMap = getChartBirthSiHuaMap2(chart);
  for (const p of [ming, shen].filter(Boolean)) {
    if (!palaceHasSiHua(p, "H\xF3a Khoa", chart)) continue;
    const keStar = getAllStarNames2(p).find((s) => birthMap[s] === "H\xF3a Khoa") || "Ch\xEDnh tinh";
    const isMing = p.chiIndex === getMenhBranch2(chart);
    pushPattern(patterns, {
      id: isMing ? "hoa-khoa-nhap-menh" : "hoa-khoa-nhap-than",
      name: isMing ? "H\xF3a Khoa Nh\u1EADp M\u1EC7nh" : "H\xF3a Khoa Nh\u1EADp Th\xE2n",
      nameZh: isMing ? "\u5316\u79D1\u5165\u547D" : "\u5316\u79D1\u5165\u8EAB",
      level: "good",
      description: `${keStar} H\xF3a Khoa t\u1ECDa th\u1EE7 cung ${isMing ? "M\u1EC7nh" : "Th\xE2n"}, ch\u1EE7 v\u1EC1 h\u1ECDc th\u1EE9c, uy t\xEDn chuy\xEAn m\xF4n, phong th\xE1i nho nh\xE3 v\xE0 c\xF3 n\u0103ng l\u1EF1c gi\u1EA3i \xE1ch tr\u1EEB nguy.`,
      palaces: [cleanPalaceName3(p.chucNang)],
      conditions: { required: [`${keStar} H\xF3a Khoa t\u1ECDa th\u1EE7 cung ${cleanPalaceName3(p.chucNang)}`], bonus: [], breaking: [] },
      source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 T\u1EE9 H\xF3a Lu\u1EADn\u300B"
    });
    return;
  }
}
function detectJiYueTongLiangPartial(chart, ming, patterns) {
  const sanFangSet = sanFangAllStars(chart);
  const has = ["Thi\xEAn C\u01A1", "Th\xE1i \xC2m", "Thi\xEAn \u0110\u1ED3ng", "Thi\xEAn L\u01B0\u01A1ng"].filter((s) => sanFangSet.has(s));
  if (has.length !== 3) return;
  const missing = ["Thi\xEAn C\u01A1", "Th\xE1i \xC2m", "Thi\xEAn \u0110\u1ED3ng", "Thi\xEAn L\u01B0\u01A1ng"].filter((s) => !sanFangSet.has(s));
  pushPattern(patterns, {
    id: "co-nguyet-dong-luong-tam-tinh",
    name: "C\u01A1 Nguy\u1EC7t \u0110\u1ED3ng L\u01B0\u01A1ng Tam Tinh H\u1ED9i",
    nameZh: "\u673A\u6708\u540C\u6881\u4E09\u661F\u4F1A",
    level: "neutral",
    description: `Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh h\u1ED9i 3 trong 4 sao h\u1EC7 C\u01A1 Nguy\u1EC7t \u0110\u1ED3ng L\u01B0\u01A1ng (${has.join(", ")}; khuy\u1EBFt ${missing.join(", ")}). Mang kh\xED ch\u1EA5t \u0111i\u1EC1m \u0111\u1EA1m, tr\xED tu\u1EC7, h\u1EE3p c\xF4ng vi\u1EC7c chuy\xEAn m\xF4n, gi\xE1o d\u1EE5c, nghi\xEAn c\u1EE9u v\xE0 qu\u1EA3n tr\u1ECB \u1ED5n \u0111\u1ECBnh.`,
    palaces: getSanFangPalaces(chart).filter((p) => has.some((s) => getMajorStarNames2(p).includes(s))).map((p) => cleanPalaceName3(p.chucNang)),
    conditions: { required: [`Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh h\u1ED9i ${has.join(", ")}`] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 C\u01A1 Nguy\u1EC7t \u0110\u1ED3ng L\u01B0\u01A1ng C\xE1ch\u300B"
  });
}
function detectChangQuTongHui(chart, patterns) {
  const sf = sanFangAllStars(chart);
  if (!sf.has("V\u0103n X\u01B0\u01A1ng") || !sf.has("V\u0103n Kh\xFAc")) return;
  const ming = getPalaceByBranch(chart, getMenhBranch2(chart));
  if (!ming) return;
  const inMing = hasStar2(ming, "V\u0103n X\u01B0\u01A1ng") && hasStar2(ming, "V\u0103n Kh\xFAc");
  pushPattern(patterns, {
    id: inMing ? "xuong-khuc-toa-menh" : "xuong-khuc-dong-hoi",
    name: inMing ? "V\u0103n Tinh \xC1m C\u1EE7ng (X\u01B0\u01A1ng Kh\xFAc T\u1ECDa M\u1EC7nh)" : "X\u01B0\u01A1ng Kh\xFAc \u0110\u1ED3ng H\u1ED9i",
    nameZh: inMing ? "\u660C\u66F2\u5750\u547D" : "\u660C\u66F2\u540C\u4F1A",
    level: "good",
    description: inMing ? "V\u0103n X\u01B0\u01A1ng v\xE0 V\u0103n Kh\xFAc \u0111\u1ED3ng cung t\u1ECDa M\u1EC7nh, ch\u1EE7 v\u1EC1 t\u01B0 ch\u1EA5t th\xF4ng minh, t\xE0i hoa ngh\u1EC7 thu\u1EADt, ng\xF4n t\u1EEB s\u1EAFc s\u1EA3o v\xE0 h\u1ECDc nhanh hi\u1EC3u r\u1ED9ng." : "V\u0103n X\u01B0\u01A1ng v\xE0 V\u0103n Kh\xFAc c\xF9ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh, l\u1EE3i cho h\u1ECDc h\xE0nh, thi c\u1EED, truy\u1EC1n th\xF4ng v\xE0 s\xE1ng t\u1EA1o tri th\u1EE9c.",
    palaces: ["M\u1EC7nh"],
    conditions: { required: ["V\u0103n X\u01B0\u01A1ng v\xE0 V\u0103n Kh\xFAc \u0111\u1ED3ng h\u1ED9i Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh"] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 V\u0103n Tinh Lu\u1EADn\u300B"
  });
}
function detectFuBiTongHui(chart, patterns) {
  const sf = sanFangAllStars(chart);
  if (!sf.has("T\u1EA3 Ph\u1EE5") || !sf.has("H\u1EEFu B\u1EADt")) return;
  pushPattern(patterns, {
    id: "phu-bat-dong-hoi",
    name: "T\u1EA3 H\u1EEFu \u0110\u1ED3ng H\u1ED9i (Ph\u1EE5 B\u1EADt T\u01B0\u01A1ng Ph\xF9ng)",
    nameZh: "\u8F85\u5F3C\u540C\u4F1A",
    level: "good",
    description: "T\u1EA3 Ph\u1EE5 v\xE0 H\u1EEFu B\u1EADt c\xF9ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh, ch\u1EE7 v\u1EC1 h\u1EADu thu\u1EABn nh\xE2n s\u1EF1 v\u1EEFng ch\u1EAFc, h\u1EE3p l\xE0m vi\u1EC7c \u0111\u1ED9i nh\xF3m v\xE0 l\xE3nh \u0111\u1EA1o t\u1EADp th\u1EC3.",
    palaces: ["M\u1EC7nh"],
    conditions: { required: ["T\u1EA3 Ph\u1EE5 v\xE0 H\u1EEFu B\u1EADt \u0111\u1ED3ng h\u1ED9i Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh"] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Ph\u1EE5 B\u1EADt Lu\u1EADn\u300B"
  });
}
function detectKuiYueTongHui(chart, patterns) {
  const sf = sanFangAllStars(chart);
  if (!sf.has("Thi\xEAn Kh\xF4i") || !sf.has("Thi\xEAn Vi\u1EC7t")) return;
  pushPattern(patterns, {
    id: "khoi-viet-dong-hoi",
    name: "Kh\xF4i Vi\u1EC7t \u0110\u1ED3ng H\u1ED9i (Thi\xEAn \u1EA4t Qu\xFD Nh\xE2n)",
    nameZh: "\u9B41\u94BA\u540C\u4F1A",
    level: "good",
    description: 'Thi\xEAn Kh\xF4i v\xE0 Thi\xEAn Vi\u1EC7t c\xF9ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh, c\u1ED5 ph\xFA vi\u1EBFt "Kh\xF4i Vi\u1EC7t \u0111\u1ED3ng cung danh li\u1EC7t tam khanh", lu\xF4n c\xF3 qu\xFD nh\xE2n xu\u1EA5t hi\u1EC7n tr\u1EE3 gi\xFAp khi g\u1EB7p b\u01B0\u1EDBc ngo\u1EB7t.',
    palaces: ["M\u1EC7nh"],
    conditions: { required: ["Thi\xEAn Kh\xF4i v\xE0 Thi\xEAn Vi\u1EC7t \u0111\u1ED3ng h\u1ED9i Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh"] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Kh\xF4i Vi\u1EC7t Lu\u1EADn\u300B"
  });
}
function detectKeQuanShuangHui(chart, patterns) {
  const sfPalaces = getSanFangPalaces(chart);
  const hasKe = sfPalaces.some((p) => palaceHasSiHua(p, "H\xF3a Khoa", chart));
  const hasQuan = sfPalaces.some((p) => palaceHasSiHua(p, "H\xF3a Quy\u1EC1n", chart));
  if (!hasKe || !hasQuan) return;
  pushPattern(patterns, {
    id: "khoa-quyen-song-hoi",
    name: "Khoa Quy\u1EC1n Song H\u1ED9i",
    nameZh: "\u79D1\u6743\u53CC\u4F1A",
    level: "good",
    description: "H\xF3a Khoa v\xE0 H\xF3a Quy\u1EC1n c\xF9ng h\u1ED9i chi\u1EBFu Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh, v\u1EEBa c\xF3 uy t\xEDn h\u1ECDc thu\u1EADt/danh ti\u1EBFng (Khoa) v\u1EEBa c\xF3 n\u0103ng l\u1EF1c quy\u1EBFt \u0111o\xE1n th\u1EF1c thi (Quy\u1EC1n).",
    palaces: ["M\u1EC7nh"],
    conditions: { required: ["H\xF3a Khoa v\xE0 H\xF3a Quy\u1EC1n \u0111\u1ED3ng h\u1ED9i Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh cung M\u1EC7nh"] },
    source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 T\u1EE9 H\xF3a H\u1ED9i Chi\u1EBFu\u300B"
  });
}
function detectQiShaChaoDou(chart, ming, patterns) {
  if (!hasStar2(ming, "Th\u1EA5t S\xE1t") || getMajorStarNames2(ming).length > 1) return;
  if (![0, 6, 2, 8].includes(ming.chiIndex)) return;
  const isDanThan = ming.chiIndex === 2 || ming.chiIndex === 8;
  pushPattern(patterns, {
    id: "that-sat-trieu-dau",
    name: isDanThan ? "Th\u1EA5t S\xE1t Tri\u1EC1u \u0110\u1EA9u (D\u1EA7n / Th\xE2n)" : "Th\u1EA5t S\xE1t Ng\u01B0\u1EE1ng \u0110\u1EA9u (T\xFD / Ng\u1ECD)",
    nameZh: "\u4E03\u6740\u671D\u6597",
    level: "excellent",
    description: `Th\u1EA5t S\xE1t \u0111\u1ED9c t\u1ECDa cung M\u1EC7nh t\u1EA1i ${ming.chiName}, \u0111\u1ED1i cung c\xF3 T\u1EED Vi Thi\xEAn Ph\u1EE7 xung chi\u1EBFu, c\u1ED5 ph\xFA vi\u1EBFt "Th\u1EA5t S\xE1t tri\u1EC1u \u0111\u1EA9u, t\u01B0\u1EDBc l\u1ED9c vinh x\u01B0\u01A1ng". Ch\u1EE7 v\u1EC1 uy quy\u1EC1n l\u1EDBn, b\u1EA3n l\u0129nh th\u1ED1ng l\u0129nh v\xE0 t\u1EF1 tay g\xE2y d\u1EF1ng c\u01A1 \u0111\u1ED3.`,
    palaces: ["M\u1EC7nh"],
    conditions: { required: [`Th\u1EA5t S\xE1t \u0111\u1ED9c t\u1ECDa cung M\u1EC7nh t\u1EA1i ${ming.chiName} mi\u1EBFu \u0111\u1ECBa`] },
    source: "\u300A\u0110\u1EA9u S\u1ED1 C\u1ED1t T\u1EE7y Ph\xFA \xB7 Th\u1EA5t S\xE1t Tri\u1EC1u \u0110\u1EA9u\u300B"
  });
}
function detectRiYueSpecialMing(chart, ming, patterns) {
  if (ming.chiIndex === 3 && hasStar2(ming, "Th\xE1i D\u01B0\u01A1ng")) {
    pushPattern(patterns, {
      id: "nhat-chieu-loi-mon",
      name: "Nh\u1EADt Chi\u1EBFu L\xF4i M\xF4n (Nh\u1EADt Xu\u1EA5t Ph\xF9 Tang)",
      nameZh: "\u65E5\u7167\u96F7\u95E8",
      level: "excellent",
      description: "Th\xE1i D\u01B0\u01A1ng \u0111\u1ED3ng \u0111\u1ED9 Thi\xEAn L\u01B0\u01A1ng t\u1EA1i cung M\xE3o (Ch\u1EA5n cung - L\xF4i M\xF4n) v\xE0o gi\u1EDD M\xE3o m\u1EB7t tr\u1EDDi m\u1ECDc r\u1EA1ng r\u1EE1 kh\u1EAFp nh\xE2n gian. Ch\u1EE7 v\u1EC1 danh ti\u1EBFng vang xa, t\xE2m h\u1ED3n quang minh ch\xEDnh \u0111\u1EA1i, ph\xFA qu\xFD vinh hi\u1EC3n.",
      palaces: ["M\u1EC7nh"],
      conditions: { required: ["Th\xE1i D\u01B0\u01A1ng t\u1ECDa th\u1EE7 cung M\u1EC7nh t\u1EA1i M\xE3o"] },
      source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Nh\u1EADt Chi\u1EBFu L\xF4i M\xF4n\u300B"
    });
  }
  if (ming.chiIndex === 11 && hasStar2(ming, "Th\xE1i \xC2m")) {
    pushPattern(patterns, {
      id: "nguyet-lang-thien-mon",
      name: "Nguy\u1EC7t L\xE3ng Thi\xEAn M\xF4n (Tr\u0103ng S\xE1ng C\u1ED5ng Tr\u1EDDi)",
      nameZh: "\u6708\u6717\u5929\u95E8",
      level: "excellent",
      description: 'Th\xE1i \xC2m \u0111\u1ED9c t\u1ECDa cung M\u1EC7nh t\u1EA1i H\u1EE3i (Thi\xEAn M\xF4n) ban \u0111\xEAm tr\u0103ng s\xE1ng v\u1EB1ng v\u1EB7c, c\u1ED5 ph\xFA khen "Nguy\u1EC7t l\xE3ng Thi\xEAn M\xF4n, t\u1EA5n t\u01B0\u1EDBc phong h\u1EA7u". Ch\u1EE7 v\u1EC1 tr\xED tu\u1EC7 thanh cao, t\xE0i ph\xFA d\u1ED3i d\xE0o v\xE0 nh\xE2n duy\xEAn t\u1ED1t \u0111\u1EB9p.',
      palaces: ["M\u1EC7nh"],
      conditions: { required: ["Th\xE1i \xC2m \u0111\u1ED9c t\u1ECDa cung M\u1EC7nh t\u1EA1i H\u1EE3i"] },
      source: "\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Nguy\u1EC7t L\xE3ng Thi\xEAn M\xF4n\u300B"
    });
  }
}
function detectQuanshuStrict(chart) {
  const out = [];
  const appendTable = (hits, tableKey, tableVi, level) => {
    for (const h of hits) {
      const disputedNote = h.status === "disputed" ? " [C\xE1ch c\u1EE5c c\xF3 d\u1ECB b\u1EA3n c\u1ED5 ch\xFA; x\xE9t theo c\xE1ch \u0111\u1ECDc th\xF4ng d\u1EE5ng nh\u1EA5t]" : "";
      out.push({
        id: `quanshu-${tableKey}-${h.no}`,
        name: h.name,
        nameZh: h.nameZh,
        level,
        levelLabel: LEVEL_LABELS[level] || "B\xECnh H\xF2a",
        description: `Nguy\xEAn b\u1EA3n c\u1ED5 th\u01B0 \u0111i\u1EC1u ${h.no} (${tableVi}): ${h.note}${disputedNote}`,
        palaces: ["M\u1EC7nh"],
        conditions: {
          required: [`\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 ${tableVi}\u300B \u0110i\u1EC1u ${h.no}: ${h.note}`],
          bonus: [],
          breaking: []
        },
        source: `\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Quy\u1EC3n 1 \xB7 ${tableVi}\u300B \u0110i\u1EC1u ${h.no}`,
        quanshuMeta: {
          table: tableVi,
          no: h.no,
          status: h.status
        }
      });
    }
  };
  appendTable(detectDingGui(chart), "dinggui", "\u0110\u1ECBnh Qu\xFD C\u1EE5c", "excellent");
  appendTable(detectDingFu(chart), "dingfu", "\u0110\u1ECBnh Ph\xFA C\u1EE5c", "good");
  appendTable(detectDingPin(chart), "dingpin", "\u0110\u1ECBnh B\u1EA7n Ti\u1EC7n C\u1EE5c", "caution");
  return out;
}
function detectPatterns(chart) {
  const patterns = [];
  const ming = getPalaceByBranch(chart, getMenhBranch2(chart));
  if (!ming) return patterns;
  detectJunChenQingHui(chart, ming, patterns);
  detectZiFu(chart, ming, patterns);
  detectFuXiangChaoYuan(chart, ming, patterns);
  detectYangLiangChangLu(chart, ming, patterns);
  detectHuoTanLingTan(chart, ming, patterns);
  detectWuTan(chart, ming, patterns);
  detectShaPoLang(chart, ming, patterns);
  detectJiYueTongLiang(chart, ming, patterns);
  detectLianXiang(chart, patterns);
  detectWuQiSha(chart, patterns);
  detectTongLiang(chart, patterns);
  detectRiYueTongGong(chart, patterns);
  detectRiYueJiaMing(chart, patterns);
  detectJuRiTongGong(chart, patterns);
  detectShiZhongYinYu(chart, ming, patterns);
  detectMingZhuChuHai(chart, ming, patterns);
  detectZiWeiInMing(chart, ming, patterns);
  detectQiShaChaoDou(chart, ming, patterns);
  detectRiYueSpecialMing(chart, ming, patterns);
  detectFuBiJiaMing(chart, patterns);
  detectChangQuJiaMing(chart, patterns);
  detectKuiYueJiaMing(chart, patterns);
  detectShuangLuChaoYuan(chart, ming, patterns);
  detectSanQiJiaHui(chart, patterns);
  detectHuaLuRuMing(chart, ming, patterns);
  detectHuaJiRuMingQian(chart, patterns);
  detectYangTuoJiaJi(chart, patterns);
  detectHuoLingJiaMing(chart, patterns);
  detectKongJieJiaMing(chart, patterns);
  detectLianShaYang(chart, patterns);
  detectJuHuoYang(chart, patterns);
  detectLingChangTuoWu(chart, patterns);
  detectMaTouDaiJian(chart, ming, patterns);
  detectLuCunShouShen(chart, patterns);
  detectTianMaRuMing(chart, patterns);
  detectHuaLuRuCai(chart, patterns);
  detectHuaQuanRuGuan(chart, patterns);
  detectHuaKeRuMingShen(chart, patterns);
  detectJiYueTongLiangPartial(chart, ming, patterns);
  detectChangQuTongHui(chart, patterns);
  detectFuBiTongHui(chart, patterns);
  detectKuiYueTongHui(chart, patterns);
  detectKeQuanShuangHui(chart, patterns);
  const strict = detectQuanshuStrict(chart);
  const looseByNameZh = new Map(patterns.filter((p) => p.nameZh).map((p) => [p.nameZh, p]));
  const out = patterns.slice();
  for (const s of strict) {
    const loose = looseByNameZh.get(s.nameZh);
    if (loose) {
      const idx = out.indexOf(loose);
      if (idx >= 0) {
        out[idx] = {
          ...s,
          id: loose.id || s.id,
          conditions: {
            required: s.conditions.required,
            bonus: loose.conditions?.bonus || [],
            breaking: loose.conditions?.breaking || []
          }
        };
      }
    } else {
      out.push(s);
    }
  }
  return out;
}
var STAR_KEYWORD_MAP_VI = {
  "T\u1EED Vi": ["T\xF4n Qu\xFD", "\u0110\u1ED9c L\u1EADp", "L\xE3nh \u0110\u1EA1o"],
  "Thi\xEAn C\u01A1": ["Tr\xED Tu\u1EC7", "Linh Ho\u1EA1t", "M\u01B0u L\u01B0\u1EE3c"],
  "Th\xE1i D\u01B0\u01A1ng": ["Quang Minh", "Qu\xFD Kh\xED", "H\xE0o S\u1EA3ng"],
  "V\u0169 Kh\xFAc": ["T\xE0i Ph\xFA", "C\u01B0\u01A1ng Ngh\u1ECB", "Quy\u1EBFt \u0110o\xE1n"],
  "Thi\xEAn \u0110\u1ED3ng": ["\xD4n H\xF2a", "Ph\xFAc H\u1EADu", "Thung Dung"],
  "Li\xEAm Trinh": ["T\xE0i Ngh\u1EC7", "\u0110\xE0o Hoa", "Ch\xEDnh Tr\u1EF1c"],
  "Thi\xEAn Ph\u1EE7": ["T\xE0i Kh\u1ED1", "\u0110i\u1EC1m \u0110\u1EA1m", "B\u1EA3o To\xE0n"],
  "Th\xE1i \xC2m": ["Tinh T\u1EBF", "T\xE0i Ph\xFA", "N\u1ED9i T\xE2m"],
  "Tham Lang": ["\u0110a T\xE0i", "Giao T\u1EBF", "Kh\xE1t V\u1ECDng"],
  "C\u1EF1 M\xF4n": ["H\xF9ng Bi\u1EC7n", "S\xE2u S\u1EAFc", "Ph\xE2n T\xEDch"],
  "Thi\xEAn T\u01B0\u1EDBng": ["\u1EA4n T\xEDn", "\u0110i\u1EC1u H\xE0nh", "Tr\u1ECDng Ngh\u0129a"],
  "Thi\xEAn L\u01B0\u01A1ng": ["Che Ch\u1EDF", "Y D\u01B0\u1EE3c", "\u0110\u1EE9c \u0110\u1ED9"],
  "Th\u1EA5t S\xE1t": ["T\u01B0\u1EDBng Tinh", "Qu\u1EA3 Quy\u1EBFt", "Ti\xEAn Phong"],
  "Ph\xE1 Qu\xE2n": ["Khai S\xE1ng", "\u0110\u1ED9t Ph\xE1", "\u0110\u1ED5i M\u1EDBi"]
};
var STAR_NATURE_MAP_VI = {
  "T\u1EED Vi": "\u0110\u1EBF V\u01B0\u01A1ng Tinh",
  "Thi\xEAn C\u01A1": "Tr\xED Tu\u1EC7 Tinh",
  "Th\xE1i D\u01B0\u01A1ng": "Qu\xFD Nh\xE2n Tinh",
  "V\u0169 Kh\xFAc": "T\xE0i B\u1EA1ch Tinh",
  "Thi\xEAn \u0110\u1ED3ng": "Ph\xFAc \u0110\u1EE9c Tinh",
  "Li\xEAm Trinh": "Quy\u1EC1n T\xF9 Tinh",
  "Thi\xEAn Ph\u1EE7": "T\xE0i Kh\u1ED1 Tinh",
  "Th\xE1i \xC2m": "T\xE0i Ph\xFA Tinh",
  "Tham Lang": "\u0110\xE0o Hoa / \u0110a Ngh\u1EC7 Tinh",
  "C\u1EF1 M\xF4n": "Ng\xF4n Ng\u1EEF Tinh",
  "Thi\xEAn T\u01B0\u1EDBng": "\u1EA4n Th\u1EE5 Tinh",
  "Thi\xEAn L\u01B0\u01A1ng": "\u1EA4m Tinh",
  "Th\u1EA5t S\xE1t": "T\u01B0\u1EDBng So\xE1i Tinh",
  "Ph\xE1 Qu\xE2n": "Khai S\xE1ng Tinh"
};
function getMingGongSummary(chart) {
  const mingPalace = getPalaceByBranch(chart, getMenhBranch2(chart));
  if (!mingPalace) return { stars: [], keywords: [], nature: "", borrowedFromDuiGong: false };
  let starNames = getMajorStarNames2(mingPalace);
  let borrowedFromDuiGong = false;
  if (starNames.length === 0) {
    const dui = getDuiGong(chart, mingPalace.chiIndex);
    const duiMajors = getMajorStarNames2(dui);
    if (duiMajors.length > 0) {
      starNames = duiMajors;
      borrowedFromDuiGong = true;
    }
  }
  const keywords = starNames.flatMap((n) => STAR_KEYWORD_MAP_VI[n] ?? []).slice(0, 6);
  const nature = borrowedFromDuiGong ? `M\u1EC7nh V\xF4 Ch\xEDnh Di\u1EC7u (M\u01B0\u1EE3n ${starNames.join(" \xB7 ")} xung chi\u1EBFu)` : starNames.length > 0 ? starNames.map((s) => STAR_NATURE_MAP_VI[s]).filter(Boolean).join(" \xB7 ") : "M\u1EC7nh V\xF4 Ch\xEDnh Di\u1EC7u";
  return {
    stars: starNames,
    keywords,
    nature,
    borrowedFromDuiGong
  };
}

// ../IChingNow/shared/src/utils/ziwei/patternsDingza.js
var MU_BRANCHES = [1, 4, 7, 10];
function resolveDaXianList(chart) {
  return [...getPalates(chart)].filter((p) => Number.isInteger(p.daiHan)).map((p) => ({
    palaceBranch: getPalaceBranch(p),
    palaceName: cleanPalaceName2(p.chucNang || p.name),
    startAge: p.daiHan,
    endAge: p.daiHan + 9
  })).sort((a, b) => a.startAge - b.startAge);
}
function isWeakPalace(chart, branch) {
  const p = palaceAt(chart, branch);
  if (!p) return true;
  const majors = getMajorStarNames(p);
  return majors.length === 0 || majors.every((star) => isXian(chart, branch, star));
}
function isStrongPalace(chart, branch) {
  const p = palaceAt(chart, branch);
  if (!p) return false;
  const majors = getMajorStarNames(p);
  return majors.some((star) => isMiaoWang(chart, branch, star));
}
function jiCountIn(chart, branches) {
  let count = 0;
  for (const b of branches) {
    const p = palaceAt(chart, b);
    if (!p) continue;
    const allStars = getAllStarNames(p);
    count += allStars.filter((s) => JI_STAR_NAMES.includes(s)).length;
    for (const h of ["L\u1ED9c", "Quy\u1EC1n", "Khoa"]) {
      if (hasHua(chart, b, h)) count += 1;
    }
  }
  return count;
}
function shaCountIn(chart, branches) {
  let count = 0;
  for (const b of branches) {
    const p = palaceAt(chart, b);
    if (!p) continue;
    const allStars = getAllStarNames(p);
    count += allStars.filter((s) => SHA_6_NAMES.includes(s)).length;
  }
  return count;
}
function isXianHao(chart, dx) {
  const b = dx.palaceBranch;
  if (!isStrongPalace(chart, b)) return false;
  const sf = sanFang(b);
  return jiCountIn(chart, sf) >= 2 && shaCountIn(chart, sf) <= 1;
}
function starSitsKong(chart, starName) {
  const b = starBranch(chart, starName);
  return b >= 0 ? isKong(chart, b) : false;
}
function yearBranchOf(chart, age) {
  const birthBranch = resolveBirthYearBranchIndex(chart);
  return ((birthBranch + age - 1) % 12 + 12) % 12;
}
function liuNianGrade(chart, age) {
  const b = yearBranchOf(chart, age);
  const p = palaceAt(chart, b);
  const shaInMing = p ? getAllStarNames(p).filter((s) => SHA_6_NAMES.includes(s)).length : 0;
  if (hasHua(chart, b, "K\u1EF5") || shaInMing >= 2) return "xiong";
  const sf = sanFang(b);
  const hasLu = sf.some((x) => hasStar(chart, x, "L\u1ED9c T\u1ED3n") || hasHua(chart, x, "L\u1ED9c"));
  if (hasLu || jiCountIn(chart, sf) >= 2) return "ji";
  return "ping";
}
var DING_ZA_GE = [
  {
    no: 1,
    name: "Phong V\xE2n T\u1EBF H\u1ED9i",
    nameZh: "\u98CE\u4E91\u9645\u4F1A",
    note: "Th\xE2n M\u1EC7nh tuy nh\u01B0\u1EE3c, nh\u1ECB h\u1EA1n ph\xF9ng L\u1ED9c M\xE3 th\u1ECB d\xE3 (M\u1EC7nh Th\xE2n \u0111\u1EC1u y\u1EBFu nh\u01B0ng \u0110\u1EA1i H\u1EA1n h\u1ED9i \u0111\u1EE7 L\u1ED9c v\xE0 Thi\xEAn M\xE3).",
    noteZh: "\u8EAB\u547D\u867D\u5F31\u4E8C\u9650\u9022\u7984\u9A6C\u662F\u4E5F",
    status: "derivable",
    unit: "\u0110\u1EA1i H\u1EA1n",
    why: "Khi M\u1EC7nh v\xE0 Th\xE2n y\u1EBFu nh\u01B0ng b\u01B0\u1EDBc v\xE0o \u0110\u1EA1i H\u1EA1n h\u1ED9i \u0111\u1EE7 L\u1ED9c T\u1ED3n/H\xF3a L\u1ED9c v\xE0 Thi\xEAn M\xE3 t\u1EA1i Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh, ch\u1EE7 v\u1EC1 g\u1EB7p th\u1EDDi chuy\u1EC3n v\u1EADn b\u1EE9t ph\xE1.",
    judge: (c, dxs) => {
      if (!isWeakPalace(c, getMenhBranch(c))) return [];
      if (!isWeakPalace(c, getThanBranch(c))) return [];
      return dxs.filter((dx) => {
        const sf = sanFang(dx.palaceBranch);
        const hasLu = sf.some((b) => hasStar(c, b, "L\u1ED9c T\u1ED3n") || hasHua(c, b, "L\u1ED9c"));
        const hasMa = sf.some((b) => hasStar(c, b, "Thi\xEAn M\xE3"));
        return hasLu && hasMa;
      }).map((dx) => ({ dx }));
    }
  },
  {
    no: 2,
    name: "C\u1EA9m Th\u01B0\u1EE3ng Thi\xEAm Hoa",
    nameZh: "\u9526\u4E0A\u6DFB\u82B1",
    note: "V\u1ECB h\u1EA1n ph\xE1 \xE1c tinh nhi h\xE0nh c\xE1t \u0111\u1ECBa th\u1ECB d\xE3 (\u0110\u1EA1i H\u1EA1n g\u1EB7p s\xE1t tinh \u0111\u1ED3ng cung nh\u01B0ng th\xE2n cung Mi\u1EBFu V\u01B0\u1EE3ng, Tam Ph\u01B0\u01A1ng nhi\u1EC1u c\xE1t \xEDt s\xE1t).",
    noteZh: "\u8C13\u9650\u7834\u6076\u661F\u800C\u884C\u5409\u5730\u662F\u4E5F",
    status: "derivable",
    unit: "\u0110\u1EA1i H\u1EA1n",
    judge: (c, dxs) => dxs.filter((dx) => {
      const p = palaceAt(c, dx.palaceBranch);
      const hasSha = p ? getAllStarNames(p).some((s) => SHA_6_NAMES.includes(s)) : false;
      return hasSha && isXianHao(c, dx);
    }).map((dx) => ({ dx }))
  },
  {
    no: 3,
    name: "L\u1ED9c Suy M\xE3 Kh\u1ED1n",
    nameZh: "\u7984\u8870\u9A6C\u56F0",
    note: "H\u1EA1n ph\xF9ng Th\u1EA5t S\xE1t, L\u1ED9c M\xE3 Kh\xF4ng Vong th\u1ECB d\xE3 (\u0110\u1EA1i H\u1EA1n h\u1ED9i Th\u1EA5t S\xE1t trong khi c\u1EA3 L\u1ED9c T\u1ED3n l\u1EABn Thi\xEAn M\xE3 \u0111\u1EC1u \u0111\xF3ng Tu\u1EA7n/Tri\u1EC7t Kh\xF4ng Vong).",
    noteZh: "\u9650\u9022\u4E03\u6740\u7984\u9A6C\u7A7A\u4EA1\u662F\u4E5F",
    status: "derivable",
    unit: "\u0110\u1EA1i H\u1EA1n",
    judge: (c, dxs) => dxs.filter((dx) => {
      const sf = sanFang(dx.palaceBranch);
      const sha7 = sf.some((b) => hasStar(c, b, "Th\u1EA5t S\xE1t"));
      return sha7 && starSitsKong(c, "L\u1ED9c T\u1ED3n") && starSitsKong(c, "Thi\xEAn M\xE3");
    }).map((dx) => ({ dx }))
  },
  {
    no: 4,
    name: "Y C\u1EA9m Ho\xE0n H\u01B0\u01A1ng",
    nameZh: "\u8863\u9526\u8FD8\u4E61",
    note: "Thi\u1EBFu ni\xEAn b\u1EA5t to\u1EA1i, t\u1EE9 th\u1EADp h\u1EADu h\xE0nh M\u1ED9 v\u1EADn th\u1ECB d\xE3 (t\u1EEB 40 tu\u1ED5i tr\u1EDF l\xEAn \u0111i v\xE0o \u0110\u1EA1i H\u1EA1n T\u1EE9 M\u1ED9 S\u1EEDu/Th\xECn/M\xF9i/Tu\u1EA5t).",
    noteZh: "\u5C11\u5E74\u4E0D\u9042\u56DB\u5341\u540E\u884C\u5893\u8FD0\u662F\u4E5F",
    status: "disputed",
    unit: "\u0110\u1EA1i H\u1EA1n",
    why: "Ti\xEAu ch\xED \u0111\u1ECBnh l\u01B0\u1EE3ng tr\xEAn l\xE1 s\u1ED1 x\xE9t ph\u1EA7n h\u1EADu b\xE1n: \u0110\u1EA1i H\u1EA1n kh\u1EDFi t\u1EEB 40 tu\u1ED5i tr\u1EDF l\xEAn v\xE0 cung \u0110\u1EA1i H\u1EA1n an t\u1EA1i T\u1EE9 M\u1ED9 Kh\u1ED1 (S\u1EEDu, Th\xECn, M\xF9i, Tu\u1EA5t).",
    judge: (_c, dxs) => dxs.filter((dx) => dx.startAge >= 40 && MU_BRANCHES.includes(dx.palaceBranch)).map((dx) => ({ dx }))
  },
  {
    no: 5,
    name: "B\u1ED9 S\u1ED1 V\xF4 Y",
    nameZh: "\u6B65\u6570\u65E0\u4F9D",
    note: "Ti\u1EC1n h\u1EA1n ti\u1EBFp h\u1EADu h\u1EA1n li\xEAn mi\xEAn b\u1EA5t ph\xE2n th\u1ECB d\xE3 (hai \u0110\u1EA1i H\u1EA1n li\xEAn ti\u1EBFp cung H\u1EA1n \u0111\u1EC1u V\xF4 Ch\xEDnh Di\u1EC7u ho\u1EB7c to\xE0n Ch\xEDnh Tinh H\xE3m).",
    noteZh: "\u524D\u9650\u63A5\u540E\u9650\u8FDE\u7EF5\u4E0D\u5206\u662F\u4E5F",
    status: "disputed",
    unit: "\u0110\u1EA1i H\u1EA1n",
    why: "L\u1EA5y c\xE1ch hi\u1EC3u hai \u0110\u1EA1i H\u1EA1n k\u1EC1 nhau \u0111\u1EC1u \u1EDF tr\u1EA1ng th\xE1i cung y\u1EBFu (thi\u1EBFu \u0111i\u1EC3m t\u1EF1a Ch\xEDnh Tinh s\xE1ng s\u1EE7a).",
    judge: (c, dxs) => {
      const out = [];
      for (let i = 1; i < dxs.length; i++) {
        const prev = dxs[i - 1];
        const cur = dxs[i];
        if (isWeakPalace(c, prev.palaceBranch) && isWeakPalace(c, cur.palaceBranch)) {
          const prevPal = palaceAt(c, prev.palaceBranch);
          out.push({
            dx: cur,
            detail: `H\u1EA1n tr\u01B0\u1EDBc ${prev.startAge}\u2013${prev.endAge} tu\u1ED5i (${cleanPalaceName2(prevPal?.chucNang || prevPal?.name)}) v\xE0 h\u1EA1n n\xE0y \u0111\u1EC1u \u1EDF th\u1EBF cung y\u1EBFu`
          });
        }
      }
      return out;
    }
  },
  {
    no: 6,
    name: "Th\u1EE7y Th\u01B0\u1EE3ng Gi\xE1 Tinh",
    nameZh: "\u6C34\u4E0A\u9A7E\u661F",
    note: "Nh\u1EA5t ni\xEAn h\u1EA3o nh\u1EA5t ni\xEAn b\u1EA5t h\u1EA3o th\u1ECB d\xE3 (hai n\u0103m L\u01B0u Ni\xEAn li\u1EC1n k\u1EC1 C\xE1t \u2013 Hung lu\xE2n phi\xEAn).",
    noteZh: "\u4E00\u5E74\u597D\u4E00\u5E74\u4E0D\u597D\u662F\u4E5F",
    status: "disputed",
    unit: "L\u01B0u Ni\xEAn",
    why: "X\xE9t hai tu\u1ED5i \xE2m li\u1EC1n k\u1EC1 c\xF3 L\u01B0u Ni\xEAn \u0111\u1ED1i c\u1EF1c tr\u1EF1c ti\u1EBFp gi\u1EEFa C\xE1t v\xE0 Hung m\xE0 kh\xF4ng c\xF3 n\u0103m B\xECnh H\xF2a \u0111\u1EC7m.",
    judge: (c, dxs) => {
      const lastAge = dxs.length ? dxs[dxs.length - 1].endAge : 100;
      const out = [];
      for (let a = 1; a < lastAge; a++) {
        const g1 = liuNianGrade(c, a);
        const g2 = liuNianGrade(c, a + 1);
        const alt = g1 === "ji" && g2 === "xiong" || g1 === "xiong" && g2 === "ji";
        if (alt) {
          const b2 = yearBranchOf(c, a + 1);
          const pal2 = palaceAt(c, b2);
          out.push({
            startAge: a,
            endAge: a + 1,
            detail: `Giai \u0111o\u1EA1n ${a}\u2013${a + 1} tu\u1ED5i \xE2m c\xE1t hung \u0111\u1EA3o chi\u1EC1u li\xEAn ti\u1EBFp (n\u0103m sau LN.M\u1EC7nh t\u1EA1i ${cleanPalaceName2(pal2?.chucNang || pal2?.name)})`
          });
        }
      }
      return out;
    }
  },
  {
    no: 7,
    name: "C\xE1t Hung T\u01B0\u01A1ng B\u1EA1n",
    nameZh: "\u5409\u51F6\u76F8\u4F34",
    note: "M\u1EC7nh h\u1EEFu ch\u1EE7 tinh, h\u1EA1n ti\u1EC1n t\u1EAFc ph\xE1t, h\u1EA1n suy b\u1EA5t ph\xE1t th\u1ECB d\xE3 (M\u1EC7nh c\xF3 Ch\xEDnh Tinh, v\xE0o \u0110\u1EA1i H\u1EA1n v\u01B0\u1EE3ng c\xE1t th\xEC ph\xE1t \u0111\u1EA1t).",
    noteZh: "\u547D\u6709\u4E3B\u661F\u9650\u524D\u5219\u53D1\u9650\u8870\u4E0D\u53D1\u662F\u4E5F",
    status: "disputed",
    unit: "\u0110\u1EA1i H\u1EA1n",
    why: "C\xE1ch ng\u1EAFt c\xE2u c\u1ED5 th\u01B0 c\xF3 nhi\u1EC1u b\u1EA3n \u0111\u1ECDc; chu\u1EA9n h\xF3a theo: M\u1EC7nh c\xF3 Ch\xEDnh Tinh t\u1ECDa th\u1EE7 v\xE0 \u0110\u1EA1i H\u1EA1n n\xE0y \u0111\u1EA1t chu\u1EA9n H\u1EA1n T\u1ED1t.",
    judge: (c, dxs) => {
      const ming = palaceAt(c, getMenhBranch(c));
      if (!ming || getMajorStarNames(ming).length === 0) return [];
      return dxs.filter((dx) => isXianHao(c, dx)).map((dx) => ({ dx }));
    }
  },
  {
    no: 8,
    name: "Kh\xF4 M\u1ED9c Ph\xF9ng Xu\xE2n",
    nameZh: "\u67AF\u6728\u9022\u6625",
    note: "V\u1ECB M\u1EC7nh suy h\u1EA1n h\u1EA3o th\u1ECB d\xE3 (cung M\u1EC7nh g\u1ED1c suy y\u1EBFu nh\u01B0ng b\u01B0\u1EDBc v\xE0o \u0110\u1EA1i H\u1EA1n t\u1ED1t \u0111\u1EB9p).",
    noteZh: "\u8C13\u547D\u8870\u9650\u597D\u662F\u4E5F",
    status: "derivable",
    unit: "\u0110\u1EA1i H\u1EA1n",
    judge: (c, dxs) => {
      if (!isWeakPalace(c, getMenhBranch(c))) return [];
      return dxs.filter((dx) => isXianHao(c, dx)).map((dx) => ({ dx }));
    }
  }
];
function detectDingZa(chart, opts = {}) {
  const dxs = resolveDaXianList(chart);
  const out = [];
  const filterAge = opts?.age !== void 0 && opts?.age !== null ? Number(opts.age) : void 0;
  const filterBranch = opts?.daXianBranch !== void 0 && opts?.daXianBranch !== null ? Number(opts.daXianBranch) : void 0;
  for (const g of DING_ZA_GE) {
    if (!g.judge) continue;
    for (const u of g.judge(chart, dxs)) {
      const dx = u.dx;
      const startAge = dx?.startAge ?? u.startAge;
      const endAge = dx?.endAge ?? u.endAge;
      const b = dx?.palaceBranch ?? (u.startAge !== void 0 ? yearBranchOf(chart, u.endAge ?? u.startAge) : void 0);
      if (filterAge !== void 0 && Number.isFinite(filterAge)) {
        if (startAge === void 0 || endAge === void 0) continue;
        if (g.unit === "\u0110\u1EA1i H\u1EA1n") {
          if (filterAge < startAge || filterAge > endAge) continue;
        } else if (filterAge !== startAge && filterAge !== endAge) {
          continue;
        }
      } else if (filterBranch !== void 0 && Number.isFinite(filterBranch)) {
        if (g.unit === "\u0110\u1EA1i H\u1EA1n" && b !== filterBranch) continue;
        if (g.unit === "L\u01B0u Ni\xEAn") continue;
      }
      const pal = b === void 0 ? null : palaceAt(chart, b);
      out.push({
        id: `dingza-${g.no}-${startAge ?? "x"}-${endAge ?? "x"}`,
        no: g.no,
        name: g.name,
        nameZh: g.nameZh,
        note: g.note,
        status: g.status,
        unit: g.unit,
        startAge,
        endAge,
        palaceBranch: b,
        palaceName: pal ? cleanPalaceName2(pal.chucNang || pal.name) : void 0,
        palaceChiName: pal?.chiName,
        detail: u.detail,
        why: g.why,
        source: `\u300AT\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Quy\u1EC3n 1 \xB7 \u0110\u1ECBnh T\u1EA1p C\u1EE5c\u300B \u0110i\u1EC1u ${g.no}`
      });
    }
  }
  out.sort((a, b) => a.no - b.no || (a.startAge ?? 0) - (b.startAge ?? 0));
  return out;
}
var DING_ZA_JUDGEABLE = DING_ZA_GE.filter((g) => !!g.judge).length;

// ../IChingNow/shared/src/utils/ziwei/knowledge.js
var CAN_LUONG_POEMS = {
  "2.1": {
    poem: "Nh\u1ECB l\u01B0\u1EE3ng nh\u1EA5t ch\u1EC9 m\u1EC7nh c\xF4 h\xE0n, y th\u1EF1c b\xF4n ba s\u1EF1 s\u1EF1 nan. Nh\u01B0\u1EE3c \u0111\u1EAFc kh\u1ED5 t\xE2m c\u1EA7n ki\u1EC7m th\u1EE7, v\xE3n ni\xEAn ph\u01B0\u01A1ng \u0111\u1EAFc b\u1EA3o b\xECnh an.",
    meaning: "M\u1EC7nh 2 l\u01B0\u1EE3ng 1 ch\u1EC9 ti\u1EC1n v\u1EADn v\u1EA5t v\u1EA3 b\xF4n ba, t\u1EF1 l\u1EF1c c\xE1nh sinh. Nh\u1EDD \xFD ch\xED ki\xEAn c\u01B0\u1EDDng, ch\u0103m ch\u1EC9 t\xEDch l\u0169y v\xE0 gi\u1EEF t\xE2m thi\u1EC7n l\xE0nh n\xEAn h\u1EADu v\u1EADn an \u1ED5n.",
    tier: "T\u1EF1 L\u1EADp Ki\xEAn C\u01B0\u1EDDng"
  },
  "2.2": {
    poem: "Th\xE2n h\xE0n c\u1ED1t l\u1EA1nh kh\u1ED5 linh \u0111inh, nh\u1EADt nh\u1EADt b\xF4n ba s\u1EF1 b\u1EA5t th\xE0nh. \u0110\u1EE3i \u0111\u1EBFn trung ni\xEAn v\u1EADn chuy\u1EC3n th\xE1i, y l\u01B0\u01A1ng ph\u01B0\u01A1ng \u0111\u1EAFc t\xFAc b\xECnh sinh.",
    meaning: "Ti\u1EC1n v\u1EADn nhi\u1EC1u th\u1EED th\xE1ch, ph\u1EA3i t\u1EF1 tay b\u01B0\u01A1n ch\u1EA3i. T\u1EEB trung ni\xEAn tr\u1EDF \u0111i v\u1EADn th\u1EBF chuy\u1EC3n bi\u1EBFn s\xE1ng s\u1EE7a, c\u01A1m \xE1o \u0111\u1EE7 \u0111\u1EA7y.",
    tier: "Ti\u1EC1n Kh\u1ED5 H\u1EADu An"
  },
  "2.5": {
    poem: "Th\u1EED m\u1EC7nh sinh lai t\u1ED5 nghi\u1EC7p vi, gia m\xF4n v\xF4 l\u1EF1c t\u1EF1 tr\xEC tr\xEC. L\u1EE5c th\xE2n c\u1ED1t nh\u1EE5c nh\u01B0 b\u0103ng th\xE1n, nh\u1EA5t th\u1EBF t\u1EF1 l\u1EADp th\u1EAFng t\u1ED5 c\u01A1.",
    meaning: "\xCDt nh\u1EDD c\u1EADy t\u1ED5 nghi\u1EC7p hay h\u1ECD h\xE0ng, m\u1ED9t tay t\u1EF1 l\u1EADp g\xE2y d\u1EF1ng s\u1EF1 nghi\u1EC7p b\u1EC1n v\u1EEFng b\u1EB1ng ch\xEDnh s\u1EE9c m\xECnh.",
    tier: "B\u1EA1ch Th\u1EE7 Th\xE0nh Gia"
  },
  "2.8": {
    poem: "Nh\u1EA5t sinh t\xE1c s\u1EF1 t\u1EF1 th\u01B0\u01A1ng l\u01B0\u1EE3ng, t\u1ED5 nghi\u1EC7p tuy h\u1EEFu nh\u01B0 m\u1ED9ng tr\u01B0\u1EDDng. Nh\u01B0\u1EE3c b\u1EA5t t\u1EF1 th\xE2n c\u1EA7n n\u1ED7 l\u1EF1c, nh\u01B0 h\xE0 \u0111\u1EAFc ki\u1EBFn ph\xFAc vinh x\u01B0\u01A1ng.",
    meaning: "M\u1ECDi vi\u1EC7c \u0111\u1EC1u do b\u1EA3n th\xE2n t\u1EF1 lo li\u1EC7u t\xEDnh to\xE1n; c\xE0ng ch\u1EE7 \u0111\u1ED9ng h\u1ECDc h\u1ECFi v\xE0 \u0111\u1ED5i m\u1EDBi c\xE0ng s\u1EDBm \u0111\xF3n ph\xFAc l\u1ED9c.",
    tier: "Ch\u1EE7 \u0110\u1ED9ng \u0110\u1ED5i M\u1EDBi"
  },
  "3.0": {
    poem: "Lao t\xE2m lao l\u1EF1c m\u1EC7nh trung c\u1EA7u, t\u1ED5 nghi\u1EC7p vi s\u01A1 t\u1EF1 mi\u1EC5n s\u1EA7u. \u0110\u1EE3i \u0111\u1EAFc tam tu\u1EA7n v\u1EADn khai th\xE1i, t\xE0i nguy\xEAn c\u1ED5n c\u1ED5n nh\u1EADp gia l\xE2u.",
    meaning: "Th\u1EDDi tr\u1EBB ch\u1ECBu kh\xF3 r\xE8n luy\u1EC7n t\xE2m tr\xED, ngo\xE0i 30 tu\u1ED5i v\u1EADn tr\xECnh hanh th\xF4ng, t\xE0i l\u1ED9c d\u1ED3i d\xE0o \u0111\u1ED5 v\u1EC1.",
    tier: "Trung V\u1EADn Khai Th\xE1i"
  },
  "3.2": {
    poem: "S\u01A1 ni\xEAn v\u1EADn h\u1EA1n s\u1EF1 nan m\u01B0u, bi\u1EBFn h\u1EA3o th\xE0nh kh\xF4ng v\u1ECB t\u1EA5t c\u1EA7u. \u0110\u1EE3i \u0111\u1EAFc trung ni\xEAn th\u1EDDi v\u1EADn \u0111\u1EBFn, t\xE0i nguy\xEAn nh\u01B0 th\u1EE7y nh\u1EADp giang l\u01B0u.",
    meaning: "Ti\u1EC1n v\u1EADn m\u01B0u s\u1EF1 c\u1EA7n ki\xEAn nh\u1EABn, sang trung v\u1EADn g\u1EB7p th\u1EDDi c\u01A1 thu\u1EADn l\u1EE3i, t\xE0i l\u1ED9c nh\u01B0 n\u01B0\u1EDBc ch\u1EA3y v\u1EC1 s\xF4ng l\u1EDBn.",
    tier: "H\u1EADu Ph\xE1t T\xE0i L\u1ED9c"
  },
  "3.4": {
    poem: "Th\u1EED m\u1EC7nh ph\xFAc kh\xED qu\u1EA3 nh\u01B0 h\xE0, t\u0103ng \u0111\u1EA1o m\xF4n trung ph\xFAc l\u1ED9c \u0111a. Ly t\u1ED5 xu\u1EA5t gia ph\u01B0\u01A1ng \u0111\u1EAFc v\u01B0\u1EE3ng, tri\u1EC1u t\u1ECBch l\u1EC5 Ph\u1EADt ni\u1EC7m Di \u0110\xE0.",
    meaning: "T\xE2m t\xEDnh thanh cao, c\xF3 duy\xEAn v\u1EDBi h\u1ECDc thu\u1EADt, tri\u1EBFt l\xFD, \u0111i xa l\u1EADp nghi\u1EC7p ho\u1EB7c \u0111\u1ED5i m\u1EDBi m\xF4i tr\u01B0\u1EDDng s\u1ED1ng s\u1EBD r\u1EA5t v\u01B0\u1EE3ng.",
    tier: "T\xE2m \u0110\u1EA1o Thanh Cao"
  },
  "3.6": {
    poem: "B\u1EA5t tu lao l\u1EF1c d\u1EEF lao t\xE2m, t\u1EF1 h\u1EEFu ph\xFAc tinh chi\u1EBFu m\u1EC7nh l\xE2m. Nh\u1EA5t sinh y l\u1ED9c giai thi\xEAn \u0111\u1ECBnh, b\xE1ch s\u1EF1 hanh th\xF4ng th\u1EAFng v\u1EA1n c\xE2m.",
    meaning: "C\xF3 ph\xFAc tinh chi\u1EBFu m\u1EC7nh, kh\xF4ng ph\u1EA3i qu\xE1 lao l\u1EF1c c\u1EF1c nh\u1ECDc m\xE0 vi\u1EC7c l\u1EDBn nh\u1ECF \u0111\u1EC1u c\xF3 qu\xFD nh\xE2n gi\xFAp s\u1EE9c, ph\xFAc l\u1ED9c v\u1EB9n to\xE0n.",
    tier: "Ph\xFAc Tinh Chi\u1EBFu M\u1EC7nh"
  },
  "3.8": {
    poem: "Nh\u1EA5t th\xE2n c\u1ED1t nh\u1EE5c t\u1ED1i thanh cao, t\u1EA3o nh\u1EADp khoa m\xF4n t\xEDnh danh h\xE0o. \u0110\u1EE3i \u0111\u1EAFc ni\xEAn \u0111\u0103ng tam th\u1EADp l\u1EE5c, lam b\xE0o tho\xE1t kh\u01B0\u1EDBc ho\xE1n h\u1ED3ng b\xE0o.",
    meaning: "C\u1ED1t c\xE1ch thanh cao, th\xF4ng minh hi\u1EBFu h\u1ECDc; ngo\xE0i 36 tu\u1ED5i c\xF4ng danh s\u1EF1 nghi\u1EC7p b\u01B0\u1EDBc l\xEAn t\u1EA7m cao r\u1EF1c r\u1EE1.",
    tier: "Khoa Gi\xE1p Hi\u1EC3n \u0110\u1EA1t"
  },
  "4.0": {
    poem: "B\xECnh sinh ph\xFAc l\u1ED9c t\u1EF1 mi\xEAn tr\u01B0\u1EDDng, ti\u1EC1n h\u1EADu vinh hoa th\u1ECD m\u1EC7nh kh\u01B0\u01A1ng. Nh\u01B0\u1EE3c v\u1EA5n th\u1EED sinh ch\xE2n t\u1EA1o h\xF3a, nh\xE2n nh\xE2n kh\xE2m k\xEDnh t\xEDnh danh h\u01B0\u01A1ng.",
    meaning: "Ph\xFAc l\u1ED9c\u7EF5tr\u01B0\u1EDDng b\u1EC1n v\u1EEFng, ti\u1EC1n v\u1EADn r\xE8n luy\u1EC7n, h\u1EADu v\u1EADn vinh hoa tr\u01B0\u1EDDng th\u1ECD, \u0111\u01B0\u1EE3c m\u1ECDi ng\u01B0\u1EDDi k\xEDnh tr\u1ECDng.",
    tier: "Ph\xFAc L\u1ED9c Mi\xEAn Tr\u01B0\u1EDDng"
  },
  "4.2": {
    poem: "\u0110\u1EAFc khoan ho\xE0i x\u1EE9 th\u1EA3 khoan ho\xE0i, h\xE0 d\u1EE5ng song mi tr\u1EE9u b\u1EA5t khai. Trung ni\xEAn t\u1EF1 h\u1EEFu phong v\xE2n h\u1ED9i, t\xE0i l\u1ED9c c\xF4ng danh c\u1ED5n c\u1ED5n lai.",
    meaning: "H\xE3y m\u1EDF r\u1ED9ng t\u1EA5m l\xF2ng l\u1EA1c quan; \u0111\u1EBFn trung ni\xEAn g\u1EB7p h\u1ED9i phong v\xE2n, t\xE0i l\u1ED9c v\xE0 c\xF4ng danh c\xF9ng l\xFAc h\u1ED9i t\u1EE5.",
    tier: "Phong V\xE2n T\u1EBF H\u1ED9i"
  },
  "4.5": {
    poem: "Danh l\u1EE3i suy lai v\u1ECB t\u1EA5t nhi\xEAn, ti\u1EC1n \u0111\u1ED3 t\xE2n kh\u1ED5 h\u1EADu \u0111o\xE0n vi\xEAn. Trung ni\xEAn v\u1EADn ch\xED t\xE0i nguy\xEAn v\u01B0\u1EE3ng, t\u1EED hi\u1EBFu t\xF4n hi\u1EC1n ph\xFAc l\u1ED9c to\xE0n.",
    meaning: "Ti\u1EC1n v\u1EADn d\xE0y c\xF4ng vun \u0111\u1EAFp, trung v\xE0 h\u1EADu v\u1EADn t\xE0i nguy\xEAn h\u01B0ng v\u01B0\u1EE3ng, con ch\xE1u hi\u1EBFu th\u1EA3o hi\u1EC1n t\xE0i, gia \u0111\u1EA1o vi\xEAn m\xE3n.",
    tier: "Gia \u0110\u1EA1o Vi\xEAn M\xE3n"
  },
  "4.6": {
    poem: "\u0110\xF4ng t\xE2y nam b\u1EAFc t\u1EADn giai th\xF4ng, xu\u1EA5t t\xEDnh canh danh c\xE1nh h\u1EEFu c\xF4ng. Trung v\u1EADn l\u1ED9c nguy\xEAn \u0111a ph\xFA t\xFAc, v\xE3n ni\xEAn vinh qu\xFD t\u1EF1 h\u01B0ng long.",
    meaning: "S\u1ED1 c\xF3 duy\xEAn \u0111i xa, \u0111\u1ED5i m\u1EDBi m\xF4i tr\u01B0\u1EDDng ho\u1EB7c l\u1EADp nghi\u1EC7p ph\u01B0\u01A1ng xa r\u1EA5t \u0111\u1EAFc l\u1EE3i; trung v\u1EADn t\xE0i l\u1ED9c sung t\xFAc, h\u1EADu v\u1EADn vinh hi\u1EC3n h\u01B0ng v\u01B0\u1EE3ng.",
    tier: "Ph\u01B0\u01A1ng Xa \u0110\u1EAFc L\u1ED9c"
  },
  "4.7": {
    poem: "B\xECnh sinh t\xEDnh v\u01B0\u1EE3ng t\u1EA1i h\u1EADu ni\xEAn, t\u1EA3o tu\u1EBF b\xF4n ba v\u1ECB \u0111\u1EAFc nh\xE0n. Th\u1EDDi v\u1EADn nh\u1EA5t lai hoan h\u1EF7 ch\xED, t\xE0i nguy\xEAn c\u1ED5n c\u1ED5n t\u1EF1 thi\xEAn ban.",
    meaning: "V\u01B0\u1EE3ng kh\xED t\u1EE5 m\u1EA1nh \u1EDF trung v\xE0 h\u1EADu v\u1EADn; tu\u1ED5i tr\u1EBB n\u0103ng \u0111\u1ED9ng b\u01B0\u01A1n ch\u1EA3i, \u0111\u1EBFn khi g\u1EB7p th\u1EDDi th\xEC t\xE0i l\u1ED9c cu\u1ED3n cu\u1ED9n t\u1EF1 nhi\xEAn t\u1EDBi.",
    tier: "H\u1EADu V\u1EADn \u0110\u1EA1i V\u01B0\u1EE3ng"
  },
  "4.8": {
    poem: "S\u01A1 ni\xEAn v\u1EADn \u0111\u1EA1o v\u1ECB t\u1EEBng th\xF4ng, k\u1EF7 \u0111\u1ED9 b\xF4n ba k\u1EF7 \u0111\u1ED9 kh\xF4ng. H\u1EADu v\u1EADn t\u1EF1 nhi\xEAn h\u01B0ng gia nghi\u1EC7p, vinh hoa ph\xFA qu\xFD nh\u1EADp m\xF4n trung.",
    meaning: "Tu\u1ED5i tr\u1EBB tr\u1EA3i qua v\xE0i phen th\u1EED th\xE1ch \u0111\u1EC3 trui r\xE8n b\u1EA3n l\u0129nh; trung h\u1EADu v\u1EADn t\u1EF1 tay h\u01B0ng kh\u1EDFi \u0111\u1EA1i nghi\u1EC7p, ph\xFA qu\xFD \u0111\u1EA7y nh\xE0.",
    tier: "\u0110\u1EA1i Nghi\u1EC7p H\u01B0ng Kh\u1EDFi"
  },
  "5.0": {
    poem: "Vi l\u1EE3i vi danh chung nh\u1EADt lao, trung ni\xEAn ph\xFAc l\u1ED9c d\xE3 \u0111a h\xE0o. T\u1EF1 h\u1EEFu t\xE0i tinh chi\u1EBFu m\u1EA1ng th\u01B0\u1EE3ng, nh\u1EA5t sinh y l\u1ED9c t\u1EF1 phong cao.",
    meaning: "Lu\xF4n n\u1ED7 l\u1EF1c v\xEC m\u1EE5c ti\xEAu l\u1EDBn, c\xF3 T\xE0i tinh chi\u1EBFu m\u1EC7nh n\xEAn trung v\xE0 h\u1EADu v\u1EADn ph\xFAc l\u1ED9c d\u1ED3i d\xE0o, \u0111\u1ECBa v\u1ECB cao sang.",
    tier: "T\xE0i Tinh Chi\u1EBFu M\u1EC7nh"
  },
  "5.2": {
    poem: "Nh\u1EA5t th\u1EBF hanh th\xF4ng s\u1EF1 s\u1EF1 n\u0103ng, b\u1EA5t tu lao t\u1EE9 t\u1EF1 nhi\xEAn h\u01B0ng. Gia t\u01B0 t\xEDch t\u1EE5 nh\u01B0 s\u01A1n nh\u1EA1c, t\u1EED qu\xFD t\xF4n vinh ph\xFAc l\u1ED9c t\u0103ng.",
    meaning: "T\xE0i n\u0103ng to\xE0n di\u1EC7n, m\u01B0u s\u1EF1 hanh th\xF4ng, gia s\u1EA3n t\xEDch l\u0169y v\u1EEFng nh\u01B0 n\xFAi, con ch\xE1u vinh hi\u1EC3n n\u1ED1i ti\u1EBFp ph\xFAc \u1EA5m.",
    tier: "Ph\xFA Qu\xFD Song To\xE0n"
  },
  "5.5": {
    poem: "T\u1EA9u m\xE3 d\u01B0\u01A1ng\u97AD tranh l\u1EE3i danh, thi\u1EBFu ni\xEAn t\xE1c s\u1EF1 ph\xED t\xE2m t\xECnh. Nh\u1EA5t tri\u1EC1u th\u1EDDi v\u1EADn phong v\xE2n h\u1ED9i, kim ng\u1ECDc m\xE3n \u0111\u01B0\u1EDDng l\u1ED9c t\u1EF1 sinh.",
    meaning: "Tu\u1ED5i tr\u1EBB ch\xED l\u1EDBn x\xF4ng pha, m\u1ED9t khi g\u1EB7p v\u1EADn h\u1ED9i th\xEC v\xE0ng ng\u1ECDc \u0111\u1EA7y nh\xE0, c\xF4ng th\xE0nh danh to\u1EA1i.",
    tier: "Kim Ng\u1ECDc M\xE3n \u0110\u01B0\u1EDDng"
  },
  "5.8": {
    poem: "B\xECnh sinh y l\u1ED9c t\u1EF1 nhi\xEAn lai, danh l\u1EE3i ki\xEAm to\xE0n ph\xFAc th\u1ECD giai. Chi\u1EBFm \u0111\u1EAFc th\u1EED trung ch\xE2n di\u1EC7u l\xFD, quan cao t\u01B0\u1EDBc tr\u1ECDng \u0111\u1ED1ng l\u01B0\u01A1ng t\xE0i.",
    meaning: "Ph\xFAc l\u1ED9c t\u1EF1 nhi\xEAn h\u1ED9i t\u1EE5, danh l\u1EE3i song to\xE0n, l\xE0 b\u1EADc tr\u1EE5 c\u1ED9t \u0111\u1ED1ng l\u01B0\u01A1ng, s\u1EF1 nghi\u1EC7p v\xE0 uy v\u1ECDng l\u1EDBn lao.",
    tier: "\u0110\u1ED1ng L\u01B0\u01A1ng Chi T\xE0i"
  },
  "6.0": {
    poem: "Nh\u1EA5t tri\u1EC1u kim b\u1EA3ng \u0111\u1EC7 danh \xE2m, v\u1EA1n h\u1ED9c minh ch\xE2u l\u1ED9c t\u1EF1 l\xE2m. Gia nghi\u1EC7p h\u01B0ng\uB96D vinh t\u1ED5 kh\u1EA3o, t\u1EED t\xF4n k\u1EBF th\u1EBF ch\u01B0\u1EDFng tri\u1EC1u tr\xE2m.",
    meaning: "B\u1EA3ng v\xE0ng \u0111\u1EC1 danh, t\xE0i l\u1ED9c v\xE0 danh v\u1ECDng \u0111\u1EC1u \u1EDF b\u1EADc th\u01B0\u1EE3ng c\xE1ch, l\xE0m r\u1EA1ng danh gia t\u1ED9c.",
    tier: "Kim B\u1EA3ng \u0110\u1EC1 Danh"
  },
  "6.5": {
    poem: "T\u1EBF th\u1EBF an bang \u0111\u1EA1i tr\u01B0\u1EE3ng phu, c\xF4ng th\xE0nh danh to\u1EA1i v\u1EA1n nh\xE2n ph\xF9. Vinh hoa ph\xFA qu\xFD thi\xEAn nhi\xEAn \u0111\u1ECBnh, ph\xFAc l\u1ED9c mi\xEAn tr\u01B0\u1EDDng th\u1EBF th\u01B0\u1EE3ng v\xF4.",
    meaning: "B\u1EADc \u0111\u1EA1i kh\xED kinh bang t\u1EBF th\u1EBF, c\xF4ng th\xE0nh danh to\u1EA1i, \u0111\u01B0\u1EE3c mu\xF4n ng\u01B0\u1EDDi ng\u01B0\u1EE1ng m\u1ED9, ph\xFAc l\u1ED9c tr\u01B0\u1EDDng c\u1EEDu.",
    tier: "Kinh Bang T\u1EBF Th\u1EBF"
  },
  "7.0": {
    poem: "Th\u1EED m\u1EC7nh th\xF4i lai ph\xFAc b\u1EA5t khinh, b\u1EA5t tu s\u1EA7u l\u1EF1 t\u1EF1 quang minh. Nh\u1EA5t sinh y l\u1ED9c thi\xEAn nhi\xEAn \u0111\u1ECBnh, vinh hi\u1EC3n gi\xE0u sang h\u01B0\u1EDFng th\xE1i b\xECnh.",
    meaning: "\u0110\u1EA1i ph\xFAc \u0111\u1EA1i qu\xFD, cu\u1ED9c \u0111\u1EDDi quang minh r\u1EA1ng r\u1EE1, b\u1ED5ng l\u1ED9c v\xE0 uy t\xEDn \u1EDF \u0111\u1EC9nh cao.",
    tier: "\u0110\u1EA1i Ph\xFA \u0110\u1EA1i Qu\xFD"
  },
  "7.2": {
    poem: "Th\u1EED c\xE1ch thi\xEAn h\u1EA1 h\xE3n h\u1EEFu chi, \u0111\u1EBF v\u01B0\u01A1ng khanh t\u01B0\u1EDBng \u0111\u1EA1i c\u01A1 nghi. Nh\u1EA5t h\xF4 b\xE1ch \u1EE9ng uy thi\xEAn h\u1EA1, v\u1EA1n c\u1ED5 l\u01B0u ph\u01B0\u01A1ng v\u1EA1n th\u1EBF tri.",
    meaning: "Th\u01B0\u1EE3ng c\xE1ch hi\u1EBFm c\xF3 trong thi\xEAn h\u1EA1, kh\xED ch\u1EA5t th\u1ED1ng l\u0129nh xu\u1EA5t ch\xFAng, c\xF4ng nghi\u1EC7p v\xE0 danh ti\u1EBFng l\u01B0u truy\u1EC1n.",
    tier: "Th\u01B0\u1EE3ng C\xE1ch C\u1EF1c Ph\u1EA9m"
  }
};
function getCanLuongPoem(canLuongStr) {
  if (!canLuongStr || typeof canLuongStr !== "string") return null;
  const m = canLuongStr.match(/(\d+)\s*lượng\s*(\d+)\s*chỉ/i);
  if (!m) return null;
  const luong = Number(m[1]);
  const chi = Number(m[2]);
  const totalChi = luong * 10 + chi;
  const key = `${luong}.${chi}`;
  if (CAN_LUONG_POEMS[key]) {
    const entry = CAN_LUONG_POEMS[key];
    return {
      canLuongStr,
      luong,
      chi,
      totalChi,
      ...entry,
      title: entry.tier,
      poemHanViet: entry.poem,
      interpretation: entry.meaning
    };
  }
  const availableKeys = Object.keys(CAN_LUONG_POEMS);
  let closestKey = availableKeys[0];
  let minDiff = Infinity;
  for (const k of availableKeys) {
    const [l, c] = k.split(".").map(Number);
    const diff = Math.abs(l * 10 + c - totalChi);
    if (diff < minDiff) {
      minDiff = diff;
      closestKey = k;
    }
  }
  const base = CAN_LUONG_POEMS[closestKey];
  const tier = totalChi >= 50 ? "Th\u01B0\u1EE3ng C\xE1ch Ph\xFAc H\u1EADu" : totalChi >= 38 ? "Trung Th\u01B0\u1EE3ng C\xE1ch Kh\u1EDFi Ph\xE1t" : "T\u1EF1 L\u1EADp Ti\u1EC1n Kh\u1ED5 H\u1EADu Th\xE0nh";
  return {
    canLuongStr,
    luong,
    chi,
    totalChi,
    poem: base.poem,
    meaning: base.meaning,
    tier,
    title: tier,
    poemHanViet: base.poem,
    interpretation: base.meaning
  };
}

// ../IChingNow/shared/src/utils/ziwei/index.js
function computeZiweiMeta(chart, inputData = {}, schoolConfig = DEFAULT_SCHOOL_CONFIG) {
  if (!chart || !Array.isArray(chart.palates)) return null;
  const mergedConfig = { ...DEFAULT_SCHOOL_CONFIG, ...schoolConfig || {} };
  const patterns = detectPatterns(chart);
  const mingSummary = getMingGongSummary(chart);
  const flyingSihua = buildChartFlyingSihua(chart, mergedConfig);
  const laiNhanCung = flyingSihua.laiNhanCung;
  const shierShen = buildShierShenForChart(chart, {
    yearCanIndex: inputData?.yearCanIndex,
    yearChiIndex: inputData?.yearChiIndex,
    gender: inputData?.gender,
    activeBranchIndex: inputData?.viewYearChiIndex
  });
  const emptyPalaceBorrowing = Array.from({ length: 12 }, (_, i) => getBorrowedStarsForPalace(chart, i));
  const tamPhuongMap = Array.from({ length: 12 }, (_, i) => getTamPhuongTuChinh(i));
  const canLuongPoem = getCanLuongPoem(chart.canLuongStr);
  const daXianList = getChartDaXianList(chart);
  const activeDaXian = chart.tuoiAm ? getActiveDaXianForAge(chart, chart.tuoiAm) : null;
  const yunxianOverlay = buildYunxianOverlay(chart, {
    mode: inputData?.yunxianMode || (chart.viewYear ? "liunian" : "mingpan"),
    daXianChiIndex: inputData?.daXianChiIndex,
    viewYear: chart.viewYear ?? inputData?.viewYear,
    lunarMonth: inputData?.viewLunarMonth || 1,
    lunarDay: inputData?.viewLunarDay || 1,
    hourIndex: inputData?.viewHourIndex ?? 0,
    schoolConfig: mergedConfig
  });
  let parsedSolarFromStr = null;
  if (inputData && !inputData.isLunar && typeof inputData.solarDateStr === "string") {
    const m = inputData.solarDateStr.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (m) {
      parsedSolarFromStr = { day: Number(m[1]), month: Number(m[2]), year: Number(m[3]) };
    }
  }
  const solarSrc = inputData?.solarInput || (inputData && !inputData.isLunar && inputData.year && inputData.month && inputData.day ? { year: Number(inputData.year), month: Number(inputData.month), day: Number(inputData.day) } : parsedSolarFromStr);
  let trueSolarTimeInfo = null;
  if (solarSrc && inputData?.clockHour !== void 0 && inputData?.clockMinute !== void 0 && inputData?.clockHour !== "" && inputData?.clockMinute !== "") {
    trueSolarTimeInfo = calculateTrueSolarTime({
      year: Number(solarSrc.year),
      month: Number(solarSrc.month),
      day: Number(solarSrc.day),
      clockHour: Number(inputData.clockHour),
      clockMinute: Number(inputData.clockMinute),
      longitude: inputData.longitude !== void 0 && inputData.longitude !== "" ? Number(inputData.longitude) : void 0,
      utcOffsetMinutes: inputData.utcOffsetMinutes !== void 0 ? Number(inputData.utcOffsetMinutes) : 420
    });
  }
  let fourPillarsInfo = null;
  if (solarSrc && solarSrc.year && solarSrc.month && solarSrc.day) {
    const resolvedHourIdx = inputData?.lunarHourIndex ?? inputData?.hourIndex ?? trueSolarTimeInfo?.branch ?? 0;
    fourPillarsInfo = getFourPillarsFromSolar(
      Number(solarSrc.year),
      Number(solarSrc.month),
      Number(solarSrc.day),
      Number(resolvedHourIdx),
      mergedConfig.leapMonth || "split"
    );
  }
  const brightnessSchool = mergedConfig.brightnessSchool || "v11";
  const schoolStarBrightnessMap = {};
  for (const p of chart.palates) {
    const palaceMap = {};
    for (const rawStar of [...p.chinhTinh || [], ...p.phuTinh || []]) {
      const cleanName = String(rawStar).replace(/^L\./, "").split("(")[0].trim();
      const bInfo = getSchoolStarBrightness(cleanName, p.chiIndex, brightnessSchool);
      if (bInfo) palaceMap[cleanName] = bInfo;
    }
    schoolStarBrightnessMap[p.chiIndex] = palaceMap;
  }
  const activeAgeForDingZa = yunxianOverlay?.age ?? chart.tuoiAm ?? activeDaXian?.startAge;
  const dingZaPatterns = activeAgeForDingZa !== void 0 && activeAgeForDingZa !== null ? detectDingZa(chart, { age: activeAgeForDingZa }) : [];
  return {
    schoolConfig: mergedConfig,
    patterns,
    dingZaPatterns,
    mingSummary,
    flyingSihua,
    laiNhanCung,
    shierShen,
    emptyPalaceBorrowing,
    tamPhuongMap,
    canLuongPoem,
    daXianList,
    activeDaXian,
    yunxianOverlay,
    fourPillarsInfo,
    trueSolarTimeInfo,
    schoolStarBrightnessMap
  };
}
function enrichTuViChart(chart, inputData = {}, schoolConfig = DEFAULT_SCHOOL_CONFIG) {
  if (!chart || !Array.isArray(chart.palates)) return chart;
  const ziweiMeta = computeZiweiMeta(chart, inputData, schoolConfig);
  return {
    ...chart,
    ziweiMeta
  };
}

// ../IChingNow/shared/src/utils/tuViEngine.js
var TUVI_ENGINE_VERSION = "user-v11";
function requireInteger(value, min, max, label) {
  if (!Number.isInteger(value) || value < min || value > max)
    throw new Error(`${label} kh\xF4ng h\u1EE3p l\u1EC7.`);
}
function anLaSoTuVi2(input) {
  requireInteger(input.yearCanIndex, 0, 9, "Can n\u0103m sinh");
  requireInteger(input.yearChiIndex, 0, 11, "Chi n\u0103m sinh");
  requireInteger(input.lunarMonth, 1, 12, "Th\xE1ng \xE2m l\u1ECBch");
  requireInteger(input.lunarDay, 1, 30, "Ng\xE0y \xE2m l\u1ECBch");
  requireInteger(input.lunarHourIndex, 0, 11, "Gi\u1EDD sinh");
  requireInteger(input.gender, 0, 1, "Gi\u1EDBi t\xEDnh");
  const hasViewYear = input.viewYearCanIndex !== void 0 || input.viewYearChiIndex !== void 0;
  if (hasViewYear) {
    requireInteger(input.viewYearCanIndex, 0, 9, "Can n\u0103m xem");
    requireInteger(input.viewYearChiIndex, 0, 11, "Chi n\u0103m xem");
  }
  const namSinh = input.namSinh ?? input.lunarYear;
  const namXem = input.namXem ?? input.viewYear;
  if (namSinh !== void 0) requireInteger(namSinh, 1, 9999, "N\u0103m sinh \xE2m l\u1ECBch");
  if (namXem !== void 0) {
    requireInteger(namXem, 1, 9999, "N\u0103m xem");
    if (namSinh !== void 0 && namXem < namSinh) throw new Error("N\u0103m xem ph\u1EA3i t\u1EEB n\u0103m sinh \xE2m l\u1ECBch tr\u1EDF \u0111i.");
  }
  const result = anLaSoTuVi({ ...input, namSinh: namXem === void 0 ? void 0 : namSinh, namXem });
  const menhIndex = DIA_CHI.indexOf(result.menhCung);
  const thanIndex = DIA_CHI.indexOf(result.thanCung);
  const chart = {
    ...result,
    engineVersion: TUVI_ENGINE_VERSION,
    isThuan: input.yearCanIndex % 2 === 0 === (input.gender === 1),
    tuanCung: result.palates.filter((p) => p.isTuan).map((p) => p.chiName),
    trietCung: result.palates.filter((p) => p.isTriet).map((p) => p.chiName),
    ...hasViewYear ? {
      viewYear: namXem,
      viewYearCanChi: `${THIEN_CAN[input.viewYearCanIndex]} ${DIA_CHI[input.viewYearChiIndex]}`
    } : {},
    palates: result.palates.map((p) => ({ ...p, isMenh: p.chiIndex === menhIndex, isThan: p.chiIndex === thanIndex }))
  };
  if (input.enrichZiwei) {
    return enrichTuViChart(chart, input, input.schoolConfig);
  }
  return chart;
}

// ../IChingNow/tuvinow/src/utils/tuViEngine.js
function resolveLeapAdjustedEngineInput(input) {
  if (!input || typeof input !== "object") return input;
  const isLeap = Boolean(input.isLeap || input.isLeapMonth);
  if (!isLeap) return input;
  const policy = input?.schoolConfig?.leapMonth || DEFAULT_SCHOOL_CONFIG.leapMonth || "split";
  if (policy === "prev-month" || policy === "origin-month") {
    return input;
  }
  const rawMonth = Number(input.lunarMonth);
  const rawDay = Number(input.lunarDay);
  if (!Number.isInteger(rawMonth) || !Number.isInteger(rawDay)) {
    return input;
  }
  const shouldAdvanceMonth = policy === "next-month" || policy === "split" && rawDay > 15;
  if (!shouldAdvanceMonth) {
    return input;
  }
  let effectiveMonth = rawMonth + 1;
  let effectiveYear = input.lunarYear;
  let yearCanIndex = input.yearCanIndex;
  let yearChiIndex = input.yearChiIndex;
  if (effectiveMonth > 12) {
    effectiveMonth = 1;
    if (Number.isInteger(effectiveYear)) {
      effectiveYear += 1;
      yearCanIndex = ((effectiveYear - 4) % 10 + 10) % 10;
      yearChiIndex = ((effectiveYear - 4) % 12 + 12) % 12;
    }
  }
  let effectiveDay = rawDay;
  if (Number.isInteger(effectiveYear)) {
    try {
      const targetMonthObj = import_lunar_javascript3.LunarMonth.fromYm(effectiveYear, effectiveMonth);
      const maxDays = targetMonthObj?.getDayCount?.();
      if (typeof maxDays === "number" && maxDays > 0 && effectiveDay > maxDays) {
        effectiveDay = maxDays;
      }
    } catch {
    }
  }
  const safeLunarYear = input.viewYear !== void 0 && Number.isInteger(effectiveYear) && input.viewYear < effectiveYear ? input.lunarYear : effectiveYear;
  return {
    ...input,
    lunarYear: safeLunarYear,
    lunarMonth: effectiveMonth,
    lunarDay: effectiveDay,
    yearCanIndex,
    yearChiIndex
  };
}
function anLaSoTuVi3(input) {
  return anLaSoTuVi2(resolveLeapAdjustedEngineInput(input));
}

// ../IChingNow/tuvinow/src/utils/tuviAnnualEngine.js
var import_lunar_javascript5 = require("lunar-javascript");

// ../IChingNow/shared/src/utils/lunarConverter.js
var import_lunar_javascript4 = require("lunar-javascript");
var THIEN_CAN_VI = ["Gi\xE1p", "\u1EA4t", "B\xEDnh", "\u0110inh", "M\u1EADu", "K\u1EF7", "Canh", "T\xE2n", "Nh\xE2m", "Qu\xFD"];
var DIA_CHI_VI = ["T\xFD", "S\u1EEDu", "D\u1EA7n", "M\xE3o", "Th\xECn", "T\u1EF5", "Ng\u1ECD", "M\xF9i", "Th\xE2n", "D\u1EADu", "Tu\u1EA5t", "H\u1EE3i"];
var GIO_SINH_OPTIONS = [
  { label: "T\xFD (23:00 \u2013 01:00)", value: 0 },
  { label: "S\u1EEDu (01:00 \u2013 03:00)", value: 1 },
  { label: "D\u1EA7n (03:00 \u2013 05:00)", value: 2 },
  { label: "M\xE3o (05:00 \u2013 07:00)", value: 3 },
  { label: "Th\xECn (07:00 \u2013 09:00)", value: 4 },
  { label: "T\u1EF5 (09:00 \u2013 11:00)", value: 5 },
  { label: "Ng\u1ECD (11:00 \u2013 13:00)", value: 6 },
  { label: "M\xF9i (13:00 \u2013 15:00)", value: 7 },
  { label: "Th\xE2n (15:00 \u2013 17:00)", value: 8 },
  { label: "D\u1EADu (17:00 \u2013 19:00)", value: 9 },
  { label: "Tu\u1EA5t (19:00 \u2013 21:00)", value: 10 },
  { label: "H\u1EE3i (21:00 \u2013 23:00)", value: 11 }
];
function solarToLunar(year, month, day) {
  try {
    const y = Number(year);
    const m = Number(month);
    const d = Number(day);
    if (!validateSolarDate(y, m, d)) {
      throw new Error("Ng\xE0y d\u01B0\u01A1ng l\u1ECBch kh\xF4ng h\u1EE3p l\u1EC7.");
    }
    const solar = import_lunar_javascript4.Solar.fromYmd(y, m, d);
    const lunar = solar.getLunar();
    const lunarYear = lunar.getYear();
    const lunarMonth = lunar.getMonth();
    const lunarDay = lunar.getDay();
    const isLeap = lunar.getMonth() < 0;
    const yearCanIndex = yearCanIndexFromLunarYear(lunarYear);
    const yearChiIndex = yearChiIndexFromLunarYear(lunarYear);
    return {
      lunarYear,
      lunarMonth: Math.abs(lunarMonth),
      lunarDay,
      isLeap,
      yearCanIndex,
      yearChiIndex,
      yearCanName: THIEN_CAN_VI[yearCanIndex],
      yearChiName: DIA_CHI_VI[yearChiIndex],
      lunarDateStr: `${Math.abs(lunarMonth)}/${lunarDay}/${lunarYear} (\xC2m l\u1ECBch)`,
      solarDateStr: `${d}/${m}/${y} (D\u01B0\u01A1ng l\u1ECBch)`
    };
  } catch (err) {
    console.error("Solar to Lunar conversion error:", err);
    throw new Error("Kh\xF4ng chuy\u1EC3n \u0111\u01B0\u1EE3c ng\xE0y sinh sang \xE2m l\u1ECBch. Vui l\xF2ng ki\u1EC3m tra ng\xE0y ho\u1EB7c nh\u1EADp \xE2m l\u1ECBch tr\u1EF1c ti\u1EBFp.");
  }
}
function validateSolarDate(year, month, day) {
  if (!Number.isInteger(year) || year < 1900 || year > 2100) return false;
  if (!Number.isInteger(month) || month < 1 || month > 12) return false;
  const maxDay = new Date(year, month, 0).getDate();
  if (!Number.isInteger(day) || day < 1 || day > maxDay) return false;
  try {
    const solar = import_lunar_javascript4.Solar.fromYmd(year, month, day);
    return solar.getYear() === year && solar.getMonth() === month && solar.getDay() === day;
  } catch {
    return false;
  }
}
function validateLunarDate(year, month, day) {
  if (!Number.isInteger(year) || year < 1900 || year > 2100) return false;
  if (!Number.isInteger(month) || month < 1 || month > 12) return false;
  if (!Number.isInteger(day) || day < 1 || day > 30) return false;
  try {
    const lunar = import_lunar_javascript4.Lunar.fromYmd(year, month, day);
    return lunar.getYear() === year && lunar.getMonth() === month && lunar.getDay() === day;
  } catch {
    return false;
  }
}
function yearCanIndexFromLunarYear(lunarYear) {
  return ((lunarYear - 4) % 10 + 10) % 10;
}
function yearChiIndexFromLunarYear(lunarYear) {
  return ((lunarYear - 4) % 12 + 12) % 12;
}

// ../IChingNow/tuvinow/src/utils/tuViStarRating.js
function resolveEffectiveChartForRating(result, inputData = {}, yunxianState = null) {
  if (!result || !yunxianState) return result;
  const mode = yunxianState.mode;
  if (mode === "mingpan" || mode === "daxian") {
    const hasAnnualStars = Array.isArray(result.palates) && result.palates.some(
      (p) => Array.isArray(p.phuTinh) && p.phuTinh.some((s) => String(s).startsWith("L."))
    );
    if (!hasAnnualStars) return result;
    return {
      ...result,
      viewYear: void 0,
      palates: result.palates.map((p) => ({
        ...p,
        phuTinh: (p.phuTinh || []).filter((s) => !String(s).startsWith("L."))
      }))
    };
  }
  if (mode !== "liunian" && mode !== "liuyue") return result;
  const targetYear = yunxianState.viewYear !== void 0 && yunxianState.viewYear !== null ? Number(yunxianState.viewYear) : null;
  if (!targetYear || !Number.isFinite(targetYear)) return result;
  const viewYearCanIndex = ((targetYear - 4) % 10 + 10) % 10;
  const viewYearChiIndex = ((targetYear - 4) % 12 + 12) % 12;
  const hasExactAnnualChart = result.viewYear === targetYear && Array.isArray(result.palates?.[viewYearChiIndex]?.phuTinh) && result.palates[viewYearChiIndex].phuTinh.includes("L.Th\xE1i Tu\u1EBF");
  if (hasExactAnnualChart) return result;
  const lunarYear = Number(inputData?.lunarYear ?? inputData?.namSinh ?? inputData?.year);
  const lunarMonth = Number(inputData?.lunarMonth ?? inputData?.month);
  const lunarDay = Number(inputData?.lunarDay ?? inputData?.day);
  const lunarHourIndex = Number(inputData?.lunarHourIndex ?? inputData?.hourIndex);
  const yearCanIndex = Number.isInteger(inputData?.yearCanIndex) ? inputData.yearCanIndex : Number.isInteger(lunarYear) ? ((lunarYear - 4) % 10 + 10) % 10 : null;
  const yearChiIndex = Number.isInteger(inputData?.yearChiIndex) ? inputData.yearChiIndex : Number.isInteger(lunarYear) ? ((lunarYear - 4) % 12 + 12) % 12 : null;
  const gender = inputData?.gender === 1 || inputData?.gender === "nam" || inputData?.gender === "male" ? 1 : inputData?.gender === 0 || inputData?.gender === "nu" || inputData?.gender === "female" ? 0 : null;
  if (Number.isInteger(yearCanIndex) && Number.isInteger(yearChiIndex) && Number.isInteger(lunarMonth) && Number.isInteger(lunarDay) && Number.isInteger(lunarHourIndex) && Number.isInteger(gender) && Number.isInteger(lunarYear) && targetYear >= lunarYear) {
    try {
      return anLaSoTuVi3({
        ...inputData,
        lunarYear,
        namSinh: lunarYear,
        lunarMonth,
        lunarDay,
        lunarHourIndex,
        yearCanIndex,
        yearChiIndex,
        gender,
        viewYear: targetYear,
        namXem: targetYear,
        viewYearCanIndex,
        viewYearChiIndex
      });
    } catch {
      return result;
    }
  }
  return result;
}
function palaceHasStarName(palace, targetStar) {
  if (!palace || !targetStar) return false;
  const all = [...palace.chinhTinh || [], ...palace.phuTinh || []];
  return all.some((s) => String(s).split("(")[0].trim() === targetStar);
}
var STAR_BRIGHTNESS_DELTAS = {
  M: 0.54,
  V: 0.38,
  \u0110: 0.18,
  B: 0,
  H: -0.46
};
var LUC_CAT_STARS = /* @__PURE__ */ new Set([
  "T\u1EA3 Ph\u1EE5",
  "H\u1EEFu B\u1EADt",
  "V\u0103n X\u01B0\u01A1ng",
  "V\u0103n Kh\xFAc",
  "Thi\xEAn Kh\xF4i",
  "Thi\xEAn Vi\u1EC7t"
]);
var MINOR_AUSPICIOUS_STARS = /* @__PURE__ */ new Set([
  "Thi\xEAn M\xE3",
  "\xC2n Quang",
  "Thi\xEAn Qu\xFD",
  "Thi\xEAn Quan",
  "Thi\xEAn Ph\xFAc",
  "H\u1ED3ng Loan",
  "Thi\xEAn H\u1EF7",
  "\u0110\xE0o Hoa",
  "Long Tr\xEC",
  "Ph\u01B0\u1EE3ng C\xE1c",
  "Gi\u1EA3i Th\u1EA7n",
  "Thi\xEAn Gi\u1EA3i",
  "\u0110\u1ECBa Gi\u1EA3i",
  "B\xE1c S\u1EF9"
]);
var AUSPICIOUS_SECONDARY_STARS = [
  ...LUC_CAT_STARS,
  ...MINOR_AUSPICIOUS_STARS
];
var MINOR_MALEFIC_PENALTIES = {
  "Thi\xEAn H\xECnh": -0.12,
  "Thi\xEAn Ri\xEAu": -0.1,
  "Ki\u1EBFp S\xE1t": -0.1,
  "\u0110\u1EA1i Hao": -0.12,
  "Ti\u1EC3u Hao": -0.08,
  "Tang M\xF4n": -0.11,
  "B\u1EA1ch H\u1ED5": -0.11,
  "Thi\xEAn Kh\u1ED1c": -0.08,
  "Thi\xEAn H\u01B0": -0.08,
  "C\xF4 Th\u1EA7n": -0.08,
  "Qu\u1EA3 T\xFA": -0.08,
  "Tu\u1EBF Ph\xE1": -0.1,
  "Ph\xE1 To\xE1i": -0.06,
  "L\u01B0u H\xE0": -0.08,
  "Quan Ph\xF9": -0.06
};
function softBoundStars(raw, floor = 3, ceil = 4.8) {
  if (raw < floor + 0.32) {
    const d = raw - (floor + 0.32);
    return floor + 0.32 * Math.exp(d / 0.5);
  }
  if (raw > ceil - 0.25) {
    const d = raw - (ceil - 0.25);
    return ceil - 0.25 * Math.exp(-d / 0.45);
  }
  return raw;
}
var SI_MUA_BRANCHES = /* @__PURE__ */ new Set([1, 4, 7, 10]);
function cleanPalaceName4(chucNang) {
  return String(chucNang || "").replace(/\s*<THÂN>/g, "").trim();
}
function renderStarsText(stars) {
  const numeric = typeof stars === "number" ? stars : parseFloat(stars) || 0;
  const clamped = Math.max(0, Math.min(5, Math.round(numeric * 2) / 2));
  const fullStars = Math.floor(clamped);
  const hasHalf = clamped % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
  return "\u2605".repeat(fullStars) + (hasHalf ? "\xBD" : "") + "\u2606".repeat(Math.max(0, emptyStars));
}
function getRatingTier(stars) {
  const num = typeof stars === "number" ? stars : parseFloat(stars) || 0;
  if (num >= 4.2) {
    return {
      tierKey: "thuong-cat",
      tierLabel: "Th\u01B0\u1EE3ng C\xE1t",
      color: "#10b981",
      badgeClass: "tier-thuong-cat"
    };
  }
  if (num >= 3.8) {
    return {
      tierKey: "cat-loi",
      tierLabel: "C\xE1t L\u1EE3i",
      color: "#22c55e",
      badgeClass: "tier-cat-loi"
    };
  }
  if (num >= 3.5) {
    return {
      tierKey: "kha-tot",
      tierLabel: "Kh\xE1 T\u1ED1t",
      color: "#3b82f6",
      badgeClass: "tier-kha-tot"
    };
  }
  if (num >= 3.3) {
    return {
      tierKey: "binh-hoa",
      tierLabel: "B\xECnh H\xF2a",
      color: "#f59e0b",
      badgeClass: "tier-binh-hoa"
    };
  }
  return {
    tierKey: "can-luu-y",
    tierLabel: "C\u1EA7n L\u01B0u \xDD",
    color: "#d97706",
    badgeClass: "tier-can-luu-y"
  };
}
function hasMieuVuongInStars(starList) {
  if (!Array.isArray(starList)) return false;
  return starList.some((s) => {
    const m = String(s).match(/\(([MVĐBH])\)/);
    return m && (m[1] === "M" || m[1] === "V");
  });
}
function allHamInStars(starList) {
  if (!Array.isArray(starList) || starList.length === 0) return false;
  return starList.every((s) => {
    const m = String(s).match(/\(([MVĐBH])\)/);
    return m && m[1] === "H";
  });
}
function getNormalizedMajorDelta(starList) {
  if (!Array.isArray(starList) || starList.length === 0) return 0;
  const deltas = starList.map((star) => {
    const m = String(star).match(/\(([MVĐBH])\)/);
    return m && STAR_BRIGHTNESS_DELTAS[m[1]] !== void 0 ? STAR_BRIGHTNESS_DELTAS[m[1]] : null;
  }).filter((v) => v !== null);
  if (deltas.length === 0) return 0;
  const avgDelta = deltas.reduce((s, d) => s + d, 0) / deltas.length;
  const synergy = deltas.length >= 2 && deltas.every((d) => d >= 0.36) ? 0.1 : 0;
  return avgDelta + synergy;
}
function getStarBrightnessTier(starName, chiIndex, school = "v11") {
  const b = getSchoolStarBrightness(starName, chiIndex, school);
  if (!b) return "normal";
  if (b.code === "M" || b.code === "V") return "bright";
  if (b.code === "H" || b.code === "Bt" || b.code === "N") return "dim";
  return "normal";
}
function evaluateIntrinsicPalaceEnergy(palace, allPalaces = [], school = "v11") {
  if (!palace) return { e0: 3.24, isVoChinhDieu: true, hasMieuVuong: false };
  let e0 = 3.24;
  const chinhTinh = Array.isArray(palace.chinhTinh) ? palace.chinhTinh : [];
  const phuTinh = Array.isArray(palace.phuTinh) ? palace.phuTinh : [];
  const nonAnnual = phuTinh.filter((s) => !String(s).startsWith("L."));
  const cleanNonAnnual = nonAnnual.map((s) => String(s).split("(")[0].trim());
  const isVoChinhDieu = chinhTinh.length === 0;
  let hasMieuVuong = false;
  let allHam = false;
  if (!isVoChinhDieu) {
    hasMieuVuong = hasMieuVuongInStars(chinhTinh);
    allHam = allHamInStars(chinhTinh);
    e0 += getNormalizedMajorDelta(chinhTinh);
    if (palace.isTuan || palace.isTriet) {
      if (hasMieuVuong) e0 -= 0.18;
      else if (allHam) e0 += 0.22;
      else e0 -= 0.04;
    }
  } else {
    const oppChiIndex = (palace.chiIndex + 6) % 12;
    const oppPalace = allPalaces.find((p) => p.chiIndex === oppChiIndex);
    if (oppPalace && Array.isArray(oppPalace.chinhTinh) && oppPalace.chinhTinh.length > 0) {
      hasMieuVuong = hasMieuVuongInStars(oppPalace.chinhTinh);
      e0 += getNormalizedMajorDelta(oppPalace.chinhTinh) * 0.7;
    }
    e0 += palace.isTuan || palace.isTriet ? 0.2 : -0.06;
  }
  const hasKongJie = cleanNonAnnual.includes("\u0110\u1ECBa Kh\xF4ng") || cleanNonAnnual.includes("\u0110\u1ECBa Ki\u1EBFp");
  const hasKhoa = nonAnnual.some((s) => s.includes("H\xF3a Khoa"));
  if (nonAnnual.some((s) => s.includes("H\xF3a L\u1ED9c"))) e0 += 0.38;
  if (nonAnnual.some((s) => s.includes("H\xF3a Quy\u1EC1n"))) e0 += 0.28;
  if (hasKhoa) e0 += 0.26;
  if (cleanNonAnnual.includes("L\u1ED9c T\u1ED3n")) {
    const locPoisedByVoid = Boolean(palace.isTuan || palace.isTriet || hasKongJie);
    e0 += locPoisedByVoid ? 0.02 : 0.32;
  }
  let catBonus = 0;
  let hungPen = 0;
  for (const sName of cleanNonAnnual) {
    if (LUC_CAT_STARS.has(sName)) catBonus += 0.14;
    else if (MINOR_AUSPICIOUS_STARS.has(sName)) catBonus += 0.06;
    if (MINOR_MALEFIC_PENALTIES[sName] !== void 0) {
      hungPen += MINOR_MALEFIC_PENALTIES[sName];
    }
  }
  if (cleanNonAnnual.includes("T\u1EA3 Ph\u1EE5") && cleanNonAnnual.includes("H\u1EEFu B\u1EADt")) catBonus += 0.1;
  if (cleanNonAnnual.includes("V\u0103n X\u01B0\u01A1ng") && cleanNonAnnual.includes("V\u0103n Kh\xFAc")) catBonus += 0.1;
  if (cleanNonAnnual.includes("Thi\xEAn Kh\xF4i") && cleanNonAnnual.includes("Thi\xEAn Vi\u1EC7t")) catBonus += 0.1;
  e0 += Math.min(0.56, catBonus) + Math.max(-0.46, hungPen);
  const thamLangEntry = chinhTinh.find((s) => String(s).startsWith("Tham Lang"));
  const isThamMieuVuong = thamLangEntry && /\([MV]\)/.test(thamLangEntry);
  const hasHuoLing = cleanNonAnnual.includes("H\u1ECFa Tinh") || cleanNonAnnual.includes("Linh Tinh");
  const skipHuoLingPenalty = Boolean(isThamMieuVuong && hasHuoLing);
  if (skipHuoLingPenalty) {
    e0 += 0.3;
  }
  const shaMod = hasMieuVuong ? 0.78 : allHam ? 1.08 : 0.96;
  if (nonAnnual.some((s) => s.includes("H\xF3a K\u1EF5"))) {
    const kyBase = hasKhoa ? -0.24 : -0.46;
    e0 += kyBase * shaMod;
  }
  for (const rawName of cleanNonAnnual) {
    if (rawName === "\u0110\u1ECBa Kh\xF4ng" || rawName === "\u0110\u1ECBa Ki\u1EBFp") {
      const t = getStarBrightnessTier(rawName, palace.chiIndex, school);
      const base = t === "bright" ? -0.18 : t === "dim" ? -0.34 : -0.28;
      e0 += base * shaMod;
    } else if (rawName === "K\xECnh D\u01B0\u01A1ng" || rawName === "\u0110\xE0 La") {
      if (rawName === "K\xECnh D\u01B0\u01A1ng" && SI_MUA_BRANCHES.has(palace.chiIndex)) {
        e0 += catBonus > 0 ? 0.1 : -0.05;
      } else {
        const t = getStarBrightnessTier(rawName, palace.chiIndex, school);
        const base = t === "bright" ? -0.16 : t === "dim" ? -0.31 : -0.25;
        e0 += base * shaMod;
      }
    } else if (rawName === "H\u1ECFa Tinh" || rawName === "Linh Tinh") {
      if (!skipHuoLingPenalty) {
        const t = getStarBrightnessTier(rawName, palace.chiIndex, school);
        const base = t === "bright" ? -0.14 : t === "dim" ? -0.28 : -0.22;
        e0 += base * shaMod;
      }
    }
  }
  return { e0, isVoChinhDieu, hasMieuVuong, shaMod };
}
function buildHumanTransformText(transformsList) {
  if (!Array.isArray(transformsList) || transformsList.length === 0) return "";
  return transformsList.join(", ");
}
function evaluatePalaceRating(palace, allPalaces = [], result = null, yunxianContext = null, precomputedIntrinsicMap = null) {
  if (!palace) return null;
  const school = result?.ziweiMeta?.schoolConfig?.brightnessSchool || "v11";
  let intrinsicMap = precomputedIntrinsicMap;
  if (!intrinsicMap) {
    intrinsicMap = /* @__PURE__ */ new Map();
    if (allPalaces.length > 0) {
      for (const item of allPalaces) {
        intrinsicMap.set(item.chiIndex, evaluateIntrinsicPalaceEnergy(item, allPalaces, school));
      }
    } else {
      intrinsicMap.set(palace.chiIndex, evaluateIntrinsicPalaceEnergy(palace, [palace], school));
    }
  }
  const selfInfo = intrinsicMap.get(palace.chiIndex) || evaluateIntrinsicPalaceEnergy(palace, allPalaces, school);
  const { isVoChinhDieu, hasMieuVuong, shaMod } = selfInfo;
  const xungChi = (palace.chiIndex + 6) % 12;
  const hop1Chi = (palace.chiIndex + 4) % 12;
  const hop2Chi = (palace.chiIndex + 8) % 12;
  const eSelf = selfInfo.e0;
  const eXung = intrinsicMap.get(xungChi)?.e0 ?? 3.24;
  const eHop1 = intrinsicMap.get(hop1Chi)?.e0 ?? 3.24;
  const eHop2 = intrinsicMap.get(hop2Chi)?.e0 ?? 3.24;
  let score = allPalaces.length >= 4 ? eSelf * 0.4 + eXung * 0.3 + eHop1 * 0.15 + eHop2 * 0.15 : eSelf;
  if (allPalaces.length >= 4) {
    const supportAvg = (eXung + eHop1 + eHop2) / 3;
    if (eSelf >= 3.5 && supportAvg >= 3.42) score += 0.18;
    else if (eSelf <= 2.98 && supportAvg <= 3.06) score -= 0.18;
  }
  const selfHasNatalKy = (palace.phuTinh || []).some((s) => !String(s).startsWith("L.") && s.includes("H\xF3a K\u1EF5"));
  const oppPalace = allPalaces.find((p) => p.chiIndex === xungChi);
  let oppHasNatalKy = false;
  if (oppPalace) {
    const oppNonAnnual = (oppPalace.phuTinh || []).filter((s) => !String(s).startsWith("L."));
    if (oppNonAnnual.some((s) => s.includes("H\xF3a K\u1EF5"))) {
      oppHasNatalKy = true;
      const shieldFactor = isVoChinhDieu && (palace.isTuan || palace.isTriet) ? 0.65 : 1;
      score -= 0.26 * shieldFactor;
    }
  }
  if (allPalaces.length >= 12) {
    const prevP = allPalaces.find((p) => p.chiIndex === (palace.chiIndex + 11) % 12);
    const nextP = allPalaces.find((p) => p.chiIndex === (palace.chiIndex + 1) % 12);
    if (prevP && nextP) {
      const jiaC\u00E1t = palaceHasStarName(prevP, "T\u1EA3 Ph\u1EE5") && palaceHasStarName(nextP, "H\u1EEFu B\u1EADt") || palaceHasStarName(prevP, "H\u1EEFu B\u1EADt") && palaceHasStarName(nextP, "T\u1EA3 Ph\u1EE5") || palaceHasStarName(prevP, "V\u0103n X\u01B0\u01A1ng") && palaceHasStarName(nextP, "V\u0103n Kh\xFAc") || palaceHasStarName(prevP, "V\u0103n Kh\xFAc") && palaceHasStarName(nextP, "V\u0103n X\u01B0\u01A1ng") || palaceHasStarName(prevP, "Th\xE1i \xC2m") && palaceHasStarName(nextP, "Th\xE1i D\u01B0\u01A1ng");
      if (jiaC\u00E1t) score += 0.16;
      const jiaHung = palaceHasStarName(prevP, "\u0110\u1ECBa Kh\xF4ng") && palaceHasStarName(nextP, "\u0110\u1ECBa Ki\u1EBFp") || palaceHasStarName(prevP, "\u0110\u1ECBa Ki\u1EBFp") && palaceHasStarName(nextP, "\u0110\u1ECBa Kh\xF4ng") || (palaceHasStarName(prevP, "K\xECnh D\u01B0\u01A1ng") || palaceHasStarName(nextP, "K\xECnh D\u01B0\u01A1ng")) && (palaceHasStarName(prevP, "\u0110\xE0 La") || palaceHasStarName(nextP, "\u0110\xE0 La")) && (palace.phuTinh || []).some((s) => s.includes("H\xF3a K\u1EF5"));
      if (jiaHung) score -= 0.16;
    }
  }
  let rotatedRole = null;
  const activeTransforms = [];
  if (yunxianContext && yunxianContext.mode && yunxianContext.mode !== "mingpan") {
    const { mode, overlay, liuYueExtraStars } = yunxianContext;
    if (mode === "daxian") {
      rotatedRole = overlay?.daXianPalaceMap?.[palace.chiIndex] || null;
    } else if (mode === "liunian") {
      rotatedRole = overlay?.luuNienPalaceMap?.[palace.chiIndex] || null;
    } else if (mode === "liuyue") {
      rotatedRole = overlay?.luuNguyetPalaceMap?.[palace.chiIndex] || null;
    }
    const activeLayers = [];
    if (mode === "daxian" && overlay?.sihuaLayers?.daXian?.transforms) {
      activeLayers.push({ transforms: overlay.sihuaLayers.daXian.transforms, weight: 0.9, humanSuffix: "\u0111\u1EA1i h\u1EA1n" });
    } else if (mode === "liunian") {
      if (overlay?.sihuaLayers?.daXian?.transforms) {
        activeLayers.push({ transforms: overlay.sihuaLayers.daXian.transforms, weight: 0.35, humanSuffix: "\u0111\u1EA1i h\u1EA1n" });
      }
      if (overlay?.sihuaLayers?.liuNian?.transforms) {
        activeLayers.push({ transforms: overlay.sihuaLayers.liuNian.transforms, weight: 1.15, humanSuffix: "n\u0103m" });
      }
    } else if (mode === "liuyue") {
      if (overlay?.sihuaLayers?.daXian?.transforms) {
        activeLayers.push({ transforms: overlay.sihuaLayers.daXian.transforms, weight: 0.2, humanSuffix: "\u0111\u1EA1i h\u1EA1n" });
      }
      if (overlay?.sihuaLayers?.liuNian?.transforms) {
        activeLayers.push({ transforms: overlay.sihuaLayers.liuNian.transforms, weight: 0.35, humanSuffix: "n\u0103m" });
      }
      if (overlay?.sihuaLayers?.liuYue?.transforms) {
        activeLayers.push({ transforms: overlay.sihuaLayers.liuYue.transforms, weight: 1.15, humanSuffix: "th\xE1ng" });
      }
    }
    const hopPalaces = [hop1Chi, hop2Chi].map((b) => allPalaces.find((item) => item.chiIndex === b)).filter(Boolean);
    let kyHits = selfHasNatalKy || oppHasNatalKy ? 1 : 0;
    let dynKyHits = 0;
    for (const { transforms, weight, humanSuffix } of activeLayers) {
      const locStar = transforms["H\xF3a L\u1ED9c"];
      const quyenStar = transforms["H\xF3a Quy\u1EC1n"];
      const khoaStar = transforms["H\xF3a Khoa"];
      const kyStar = transforms["H\xF3a K\u1EF5"];
      if (palaceHasStarName(palace, locStar)) {
        score += 0.52 * weight;
        activeTransforms.push(`H\xF3a L\u1ED9c ${humanSuffix}`);
      } else if (oppPalace && palaceHasStarName(oppPalace, locStar)) {
        score += 0.24 * weight;
      } else if (hopPalaces.some((hp) => palaceHasStarName(hp, locStar))) {
        score += 0.13 * weight;
      }
      if (palaceHasStarName(palace, quyenStar)) {
        score += 0.38 * weight;
        activeTransforms.push(`H\xF3a Quy\u1EC1n ${humanSuffix}`);
      } else if (oppPalace && palaceHasStarName(oppPalace, quyenStar)) {
        score += 0.16 * weight;
      } else if (hopPalaces.some((hp) => palaceHasStarName(hp, quyenStar))) {
        score += 0.09 * weight;
      }
      if (palaceHasStarName(palace, khoaStar)) {
        score += 0.34 * weight;
        activeTransforms.push(`H\xF3a Khoa ${humanSuffix}`);
      } else if (oppPalace && palaceHasStarName(oppPalace, khoaStar)) {
        score += 0.14 * weight;
      } else if (hopPalaces.some((hp) => palaceHasStarName(hp, khoaStar))) {
        score += 0.08 * weight;
      }
      if (palaceHasStarName(palace, kyStar)) {
        score -= 0.68 * weight;
        kyHits += 1;
        dynKyHits += 1;
        activeTransforms.push(`H\xF3a K\u1EF5 ${humanSuffix}`);
      } else if (oppPalace && palaceHasStarName(oppPalace, kyStar)) {
        score -= 0.74 * weight;
        kyHits += 1;
        dynKyHits += 1;
      } else if (hopPalaces.some((hp) => palaceHasStarName(hp, kyStar))) {
        score -= 0.22 * weight;
      }
    }
    if (dynKyHits >= 1 && kyHits >= 2) {
      score -= 0.36;
      if (!activeTransforms.includes("\u0110i\u1EC7p K\u1EF5 h\u1ED9i chi\u1EBFu")) {
        activeTransforms.push("\u0110i\u1EC7p K\u1EF5 h\u1ED9i chi\u1EBFu");
      }
    }
    if (mode === "liunian" || mode === "liuyue") {
      const annualWeight = mode === "liunian" ? 0.9 : 0.4;
      const evalAnnualStars = (targetPalace, ratio) => {
        if (!targetPalace) return;
        const stars2 = (targetPalace.phuTinh || []).filter((s) => String(s).startsWith("L."));
        for (const s of stars2) {
          const raw = String(s).trim();
          if (raw === "L.L\u1ED9c T\u1ED3n") score += 0.36 * annualWeight * ratio;
          else if (raw === "L.Thi\xEAn Kh\xF4i" || raw === "L.Thi\xEAn Vi\u1EC7t") {
            score += 0.24 * annualWeight * ratio;
          } else if (raw === "L.Thi\xEAn M\xE3") {
            score += 0.22 * annualWeight * ratio;
          } else if (raw === "L.H\u1ED3ng Loan" || raw === "L.Thi\xEAn H\u1EF7") {
            score += 0.12 * annualWeight * ratio;
          } else if (raw === "L.K\xECnh D\u01B0\u01A1ng" || raw === "L.\u0110\xE0 La") {
            score -= 0.28 * annualWeight * ratio;
          } else if (raw === "L.B\u1EA1ch H\u1ED5" || raw === "L.Tang M\xF4n") {
            score -= 0.14 * annualWeight * ratio;
          } else if (raw === "L.Thi\xEAn Kh\u1ED1c" || raw === "L.Thi\xEAn H\u01B0") {
            score -= 0.12 * annualWeight * ratio;
          }
        }
      };
      evalAnnualStars(palace, 1);
      evalAnnualStars(oppPalace, 0.45);
    }
    if (mode === "liuyue" && liuYueExtraStars) {
      if (liuYueExtraStars.locTonChi === palace.chiIndex) score += 0.32;
      else if (liuYueExtraStars.locTonChi === xungChi) score += 0.14;
      if (liuYueExtraStars.thienMaChi === palace.chiIndex) score += 0.16;
      if (liuYueExtraStars.kinhDuongChi === palace.chiIndex || liuYueExtraStars.daLaChi === palace.chiIndex) {
        score -= 0.3;
      } else if (liuYueExtraStars.kinhDuongChi === xungChi || liuYueExtraStars.daLaChi === xungChi) {
        score -= 0.14;
      }
    }
  }
  const rawScore = score;
  const bounded = softBoundStars(rawScore, 3, 4.8);
  const stars = Math.round(bounded * 10) / 10;
  const score100 = Math.round(stars * 20);
  const tier = getRatingTier(stars);
  const starsText = renderStarsText(stars);
  const pName = cleanPalaceName4(palace.chucNang);
  const chinhTinh = Array.isArray(palace.chinhTinh) ? palace.chinhTinh : [];
  const transformSuffix = activeTransforms.length > 0 ? ` (K\xEDch ho\u1EA1t: ${buildHumanTransformText(activeTransforms)})` : "";
  let summary = "";
  if (isVoChinhDieu) {
    if (palace.isTuan || palace.isTriet) {
      summary = `Cung ${pName} V\xF4 Ch\xEDnh Di\u1EC7u \u0111\u1EAFc Tu\u1EA7n/Tri\u1EC7t, m\u01B0\u1EE3n ch\xEDnh tinh xung chi\u1EBFu v\u1EEFng v\xE0ng, trong th\u1EED th\xE1ch t\u1EF1 t\u1EA1o c\u01A1 \u0111\u1ED3.${transformSuffix}`;
    } else {
      summary = `Cung ${pName} V\xF4 Ch\xEDnh Di\u1EC7u m\u01B0\u1EE3n ch\xEDnh tinh \u0111\u1ED1i cung, c\u1EA7n d\u1EF1a v\xE0o th\u1EF1c l\u1EF1c t\xEDch l\u0169y v\xE0 s\u1EF1 tr\u1EE3 l\u1EF1c c\u1EE7a Tam h\u1EE3p.${transformSuffix}`;
    }
  } else {
    const starNames = chinhTinh.map((s) => String(s).split("(")[0].trim()).join(", ");
    if (stars >= 4.2) {
      summary = `Ch\xEDnh tinh ${starNames} s\xE1ng \u0111\u1EB9p \u0111\u1EAFc c\xE1ch, Tam Ph\u01B0\u01A1ng h\u1ED9i c\xE1t kh\xED d\u1ED3i d\xE0o, l\xE0 \u0111i\u1EC3m s\xE1ng n\u1ED5i b\u1EADt.${transformSuffix}`;
    } else if (stars >= 3.8) {
      summary = `Ch\xEDnh tinh ${starNames} th\u1EBF cung c\xE1t l\u1EE3i, kh\xED s\u1EAFc v\u1EEFng v\xE0ng, thu\u1EADn l\u1EE3i ph\xE1t tri\u1EC3n b\u1EC1n b\u1EC9.${transformSuffix}`;
    } else if (stars >= 3.5) {
      summary = `Ch\xEDnh tinh ${starNames} \u1ED5n \u0111\u1ECBnh h\xE0i h\xF2a, gi\u1EEF nh\u1ECBp \u0111\u1EC1u v\xE0 ph\xE1t huy s\u1EDF tr\u01B0\u1EDDng s\u1EBD \u0111\u1EA1t k\u1EBFt qu\u1EA3 t\u1ED1t.${transformSuffix}`;
    } else if (stars >= 3.3) {
      summary = `Ch\xEDnh tinh ${starNames} \u1EDF th\u1EBF b\xECnh h\xF2a, n\xEAn ki\xEAn tr\xEC b\u1ED3i \u0111\u1EAFp n\u1EC1n t\u1EA3ng v\xE0 c\xE2n nh\u1EAFc k\u1EF9 tr\u01B0\u1EDBc thay \u0111\u1ED5i l\u1EDBn.${transformSuffix}`;
    } else {
      summary = `Ch\xEDnh tinh ${starNames} \u0111ang \u1EDF nh\u1ECBp r\xE8n gi\u0169a & t\xEDch l\u0169y, \u01B0u ti\xEAn \u0111i ch\u1EADm ch\u1EAFc, gi\u1EEF h\xF2a kh\xED v\xE0 ch\u1EE7 \u0111\u1ED9ng d\u1EF1 ph\xF2ng.${transformSuffix}`;
    }
  }
  return {
    palaceName: pName,
    rawPalaceName: palace.chucNang,
    rotatedRole,
    activeTransforms,
    chiIndex: palace.chiIndex,
    chiName: palace.chiName,
    canName: palace.canName,
    stars,
    starsText,
    score100,
    rawScore,
    tierKey: tier.tierKey,
    tierLabel: tier.tierLabel,
    tierColor: tier.color,
    badgeClass: tier.badgeClass,
    summary,
    isVoChinhDieu,
    chinhTinh,
    hasMieuVuong,
    isTuan: Boolean(palace.isTuan),
    isTriet: Boolean(palace.isTriet),
    isMenh: Boolean(palace.isMenh),
    isThan: Boolean(palace.isThan)
  };
}
function extractElementFromNapAm(napAm) {
  const str = String(napAm || "");
  if (str.includes("Kim")) return "Kim";
  if (str.includes("M\u1ED9c")) return "M\u1ED9c";
  if (str.includes("Th\u1EE7y")) return "Th\u1EE7y";
  if (str.includes("H\u1ECFa")) return "H\u1ECFa";
  if (str.includes("Th\u1ED5")) return "Th\u1ED5";
  return null;
}
function extractElementFromCucName(cucName) {
  const str = String(cucName || "");
  if (str.includes("Kim")) return "Kim";
  if (str.includes("M\u1ED9c")) return "M\u1ED9c";
  if (str.includes("Th\u1EE7y")) return "Th\u1EE7y";
  if (str.includes("H\u1ECFa")) return "H\u1ECFa";
  if (str.includes("Th\u1ED5")) return "Th\u1ED5";
  return null;
}
function getElementRelation(cucElement, menhElement) {
  if (!cucElement || !menhElement) return null;
  if (cucElement === menhElement) return "M\u1EC7nh C\u1EE5c T\u1EF7 H\xF2a";
  const sinh = { Th\u1EE7y: "M\u1ED9c", M\u1ED9c: "H\u1ECFa", H\u1ECFa: "Th\u1ED5", Th\u1ED5: "Kim", Kim: "Th\u1EE7y" };
  const khac = { Th\u1EE7y: "H\u1ECFa", H\u1ECFa: "Kim", Kim: "M\u1ED9c", M\u1ED9c: "Th\u1ED5", Th\u1ED5: "Th\u1EE7y" };
  if (sinh[cucElement] === menhElement) return "C\u1EE5c Sinh M\u1EC7nh";
  if (sinh[menhElement] === cucElement) return "M\u1EC7nh Sinh C\u1EE5c";
  if (khac[menhElement] === cucElement) return "M\u1EC7nh Kh\u1EAFc C\u1EE5c";
  if (khac[cucElement] === menhElement) return "C\u1EE5c Kh\u1EAFc M\u1EC7nh";
  return null;
}
function findRatingByPalaceName(ratings, targetName, rotatedSuffix = null, rotatedPrefix = null) {
  if (rotatedSuffix) {
    const rotFound = ratings.find((r) => {
      if (!r.rotatedRole || !r.rotatedRole.endsWith(`.${rotatedSuffix}`)) return false;
      if (rotatedPrefix && !r.rotatedRole.startsWith(`${rotatedPrefix}.`)) return false;
      return true;
    });
    if (rotFound) return rotFound;
  }
  const found = ratings.find((r) => r.palaceName === targetName || r.palaceName.includes(targetName));
  return found || { rawScore: 3.24, stars: 3.2, score100: 64, tierLabel: "C\u1EA7n L\u01B0u \xDD" };
}
function buildLayerRatingsFromMap(ratings, palaceMap, prefix) {
  return ratings.map((r) => ({
    ...r,
    rotatedRole: palaceMap?.[r.chiIndex] || (prefix ? `${prefix}.Kh\xE1c` : r.rotatedRole)
  }));
}
function evaluateTatAchSafety(palace, includeAnnual = false) {
  let healthSafety = 3.28;
  if (!palace) return healthSafety;
  const allTatAchStars = [
    ...palace.chinhTinh || [],
    ...(palace.phuTinh || []).filter((s) => includeAnnual || !String(s).startsWith("L."))
  ];
  if (allTatAchStars.some((s) => s.includes("H\xF3a Khoa"))) healthSafety += 0.36;
  if (allTatAchStars.some((s) => s.includes("Thi\xEAn L\u01B0\u01A1ng"))) healthSafety += 0.32;
  if (allTatAchStars.some((s) => s.includes("Thi\xEAn \u0110\u1ED3ng"))) healthSafety += 0.26;
  if (palace.isTuan || palace.isTriet) healthSafety += 0.2;
  if (allTatAchStars.some((s) => s.includes("B\xE1c S\u1EF9") || s.includes("\xC2n Quang") || s.includes("Thi\xEAn Qu\xFD"))) {
    healthSafety += 0.16;
  }
  for (const s of allTatAchStars) {
    const raw = String(s).split("(")[0].trim().replace(/^L\./, "");
    if (raw === "\u0110\u1ECBa Kh\xF4ng" || raw === "\u0110\u1ECBa Ki\u1EBFp") healthSafety -= 0.24;
    else if (raw === "K\xECnh D\u01B0\u01A1ng" || raw === "\u0110\xE0 La") healthSafety -= 0.22;
    else if (raw === "H\u1ECFa Tinh" || raw === "Linh Tinh" || raw === "H\xF3a K\u1EF5") healthSafety -= 0.2;
    else if (raw === "B\u1EA1ch H\u1ED5" || raw === "Tang M\xF4n" || raw === "Thi\xEAn Kh\u1ED1c" || raw === "Thi\xEAn H\u01B0") healthSafety -= 0.12;
  }
  return softBoundStars(healthSafety, 3, 4.8);
}
function computeSixAspectsVector(result, ratings, { rotatedPrefix = null, includeAnnual = false, patternDelta = 0 } = {}) {
  const useRot = Boolean(rotatedPrefix);
  const menh = findRatingByPalaceName(ratings, "M\u1EC7nh", useRot ? "M\u1EC7nh" : null, rotatedPrefix);
  const quanLoc = findRatingByPalaceName(ratings, "Quan L\u1ED9c", useRot ? "Quan" : null, rotatedPrefix);
  const taiBach = findRatingByPalaceName(ratings, "T\xE0i B\u1EA1ch", useRot ? "T\xE0i" : null, rotatedPrefix);
  const dienTrach = findRatingByPalaceName(ratings, "\u0110i\u1EC1n Tr\u1EA1ch", useRot ? "\u0110i\u1EC1n" : null, rotatedPrefix);
  const phucDuc = findRatingByPalaceName(ratings, "Ph\xFAc \u0110\u1EE9c", useRot ? "Ph\xFAc" : null, rotatedPrefix);
  const phuThe = findRatingByPalaceName(ratings, "Phu Th\xEA", useRot ? "Ph\u1ED1i" : null, rotatedPrefix);
  const tuTuc = findRatingByPalaceName(ratings, "T\u1EED T\u1EE9c", useRot ? "T\u1EED" : null, rotatedPrefix);
  const thienDi = findRatingByPalaceName(ratings, "Thi\xEAn Di", useRot ? "Di" : null, rotatedPrefix);
  const noBoc = findRatingByPalaceName(ratings, "N\xF4 B\u1ED9c", useRot ? "N\xF4" : null, rotatedPrefix);
  const huynhDe = findRatingByPalaceName(ratings, "Huynh \u0110\u1EC7", useRot ? "Huynh" : null, rotatedPrefix);
  const tatAchRating = findRatingByPalaceName(ratings, "T\u1EADt \xC1ch", useRot ? "T\u1EADt" : null, rotatedPrefix);
  const palates = result?.palates || [];
  const tatAchPalace = tatAchRating?.chiIndex !== void 0 ? palates.find((p) => p.chiIndex === tatAchRating.chiIndex) : palates.find((p) => cleanPalaceName4(p.chucNang) === "T\u1EADt \xC1ch");
  let thuanLyScore = 3.3;
  if (result?.isThuan !== void 0) thuanLyScore += result.isThuan ? 0.18 : -0.18;
  const menhEl = extractElementFromNapAm(result?.banMenhNapAm);
  const cucEl = extractElementFromCucName(result?.cucName);
  const rel = getElementRelation(cucEl, menhEl);
  if (rel === "C\u1EE5c Sinh M\u1EC7nh") thuanLyScore += 0.22;
  else if (rel === "M\u1EC7nh C\u1EE5c T\u1EF7 H\xF2a") thuanLyScore += 0.12;
  else if (rel === "M\u1EC7nh Sinh C\u1EE5c") thuanLyScore += 0.05;
  else if (rel === "M\u1EC7nh Kh\u1EAFc C\u1EE5c") thuanLyScore -= 0.08;
  else if (rel === "C\u1EE5c Kh\u1EAFc M\u1EC7nh") thuanLyScore -= 0.2;
  const clampedThuanLy = softBoundStars(thuanLyScore, 3, 4.8);
  const healthSafety = evaluateTatAchSafety(tatAchPalace, includeAnnual) * 0.55 + (tatAchRating?.rawScore ?? 3.24) * 0.45;
  const career = quanLoc.rawScore * 0.7 + menh.rawScore * 0.3 + patternDelta * 0.4;
  const wealth = taiBach.rawScore * 0.7 + dienTrach.rawScore * 0.3 + patternDelta * 0.3;
  const love = phuThe.rawScore * 0.72 + phucDuc.rawScore * 0.28 + (tuTuc.rawScore - 3.24) * 0.05;
  const fortune = phucDuc.rawScore * 0.7 + menh.rawScore * 0.15 + clampedThuanLy * 0.15 + patternDelta * 0.4;
  const social = thienDi.rawScore * 0.7 + noBoc.rawScore * 0.3 + (huynhDe.rawScore - 3.24) * 0.05;
  const health = healthSafety * 0.68 + menh.rawScore * 0.32;
  return {
    career,
    wealth,
    love,
    fortune,
    social,
    health,
    focusPalaces: { quanLoc, taiBach, phuThe, phucDuc, thienDi, tatAch: tatAchRating }
  };
}
function getNatalPatternAdjustment(result) {
  if (!result || !Array.isArray(result.palates) || result.palates.length < 12) {
    return { delta: 0, highlightNames: [] };
  }
  try {
    const patterns = detectPatterns(result);
    const exc = patterns.filter((p) => p.level === "excellent");
    const cau = patterns.filter((p) => p.level === "caution");
    const delta = Math.max(-0.2, Math.min(0.2, exc.length * 0.08 - cau.length * 0.08));
    const highlightNames = patterns.filter((p) => p.level === "excellent" || p.level === "caution").slice(0, 3).map((p) => p.name);
    return { delta, highlightNames };
  } catch {
    return { delta: 0, highlightNames: [] };
  }
}
function evaluateSixLifeAspects(result, palaceRatings, yunxianContext = null, natalAspects = null) {
  const mode = yunxianContext?.mode || "mingpan";
  const isDynamic = Boolean(mode && mode !== "mingpan");
  const overlay = yunxianContext?.overlay || null;
  const { delta: patternDelta } = getNatalPatternAdjustment(result);
  const natalVec = computeSixAspectsVector(result, palaceRatings, {
    rotatedPrefix: null,
    includeAnnual: false,
    patternDelta
  });
  let finalVec = natalVec;
  let focusVec = natalVec;
  if (isDynamic && palaceRatings.length >= 12) {
    const daXianRatings = overlay?.daXianPalaceMap ? buildLayerRatingsFromMap(palaceRatings, overlay.daXianPalaceMap, "\u0110H") : palaceRatings;
    const daXianVec = computeSixAspectsVector(result, daXianRatings, {
      rotatedPrefix: overlay?.daXianPalaceMap ? "\u0110H" : null,
      includeAnnual: false,
      patternDelta: patternDelta * 0.5
    });
    if (mode === "daxian") {
      focusVec = daXianVec;
      finalVec = {
        career: natalVec.career * 0.4 + daXianVec.career * 0.6,
        wealth: natalVec.wealth * 0.4 + daXianVec.wealth * 0.6,
        love: natalVec.love * 0.4 + daXianVec.love * 0.6,
        fortune: natalVec.fortune * 0.4 + daXianVec.fortune * 0.6,
        social: natalVec.social * 0.4 + daXianVec.social * 0.6,
        health: natalVec.health * 0.4 + daXianVec.health * 0.6
      };
    } else {
      const lnRatings = overlay?.luuNienPalaceMap ? buildLayerRatingsFromMap(palaceRatings, overlay.luuNianPalaceMap, "LN") : palaceRatings;
      const lnThaiTueVec = computeSixAspectsVector(result, lnRatings, {
        rotatedPrefix: overlay?.luuNienPalaceMap ? "LN" : null,
        includeAnnual: true,
        patternDelta: 0
      });
      let lnCombinedVec = lnThaiTueVec;
      const tieuHanChi = result?.tieuHanCung ? DIA_CHI2.indexOf(result.tieuHanCung) : -1;
      if (tieuHanChi >= 0) {
        const tieuHanRawMap = getDaXianPalaceNames(tieuHanChi);
        const tieuHanMap = {};
        for (const [k, v] of Object.entries(tieuHanRawMap)) {
          tieuHanMap[k] = String(v).replace(/^ĐH\./, "TH.");
        }
        const thRatings = buildLayerRatingsFromMap(palaceRatings, tieuHanMap, "TH");
        const thVec = computeSixAspectsVector(result, thRatings, {
          rotatedPrefix: "TH",
          includeAnnual: true,
          patternDelta: 0
        });
        lnCombinedVec = {
          career: lnThaiTueVec.career * 0.72 + thVec.career * 0.28,
          wealth: lnThaiTueVec.wealth * 0.72 + thVec.wealth * 0.28,
          love: lnThaiTueVec.love * 0.72 + thVec.love * 0.28,
          fortune: lnThaiTueVec.fortune * 0.72 + thVec.fortune * 0.28,
          social: lnThaiTueVec.social * 0.72 + thVec.social * 0.28,
          health: lnThaiTueVec.health * 0.72 + thVec.health * 0.28
        };
      }
      const annualVec = {
        career: natalVec.career * 0.3 + daXianVec.career * 0.25 + lnCombinedVec.career * 0.45,
        wealth: natalVec.wealth * 0.3 + daXianVec.wealth * 0.25 + lnCombinedVec.wealth * 0.45,
        love: natalVec.love * 0.3 + daXianVec.love * 0.25 + lnCombinedVec.love * 0.45,
        fortune: natalVec.fortune * 0.3 + daXianVec.fortune * 0.25 + lnCombinedVec.fortune * 0.45,
        social: natalVec.social * 0.3 + daXianVec.social * 0.25 + lnCombinedVec.social * 0.45,
        health: natalVec.health * 0.3 + daXianVec.health * 0.25 + lnCombinedVec.health * 0.45
      };
      if (mode === "liunian") {
        focusVec = lnThaiTueVec;
        finalVec = annualVec;
      } else {
        const lgnRatings = overlay?.luuNguyetPalaceMap ? buildLayerRatingsFromMap(palaceRatings, overlay.luuNguyetPalaceMap, "LNg") : palaceRatings;
        const lgnVec = computeSixAspectsVector(result, lgnRatings, {
          rotatedPrefix: overlay?.luuNguyetPalaceMap ? "LNg" : null,
          includeAnnual: true,
          patternDelta: 0
        });
        focusVec = lgnVec;
        finalVec = {
          career: annualVec.career * 0.32 + lgnVec.career * 0.68,
          wealth: annualVec.wealth * 0.32 + lgnVec.wealth * 0.68,
          love: annualVec.love * 0.32 + lgnVec.love * 0.68,
          fortune: annualVec.fortune * 0.32 + lgnVec.fortune * 0.68,
          social: annualVec.social * 0.32 + lgnVec.social * 0.68,
          health: annualVec.health * 0.32 + lgnVec.health * 0.68
        };
      }
    }
  }
  const formatFocus = (pRating) => {
    if (!isDynamic || !pRating || !pRating.chiName) return null;
    return `\u1EE8ng v\xE0o cung ${pRating.palaceName} (${pRating.chiName})`;
  };
  const aspectConfigs = [
    {
      id: "career",
      shortName: "S\u1EF1 Nghi\u1EC7p",
      name: "C\xF4ng Danh & S\u1EF1 Nghi\u1EC7p",
      icon: "\u{1F4BC}",
      raw: finalVec.career,
      rotatedFocus: formatFocus(focusVec.focusPalaces.quanLoc),
      getComment: (s) => s >= 4.2 ? "C\xF4ng danh r\u1ED9ng m\u1EDF, c\xF3 c\u01A1 h\u1ED9i th\u0103ng ti\u1EBFn v\xE0 kh\u1EB3ng \u0111\u1ECBnh uy t\xEDn v\u1EEFng ch\u1EAFc trong s\u1EF1 nghi\u1EC7p." : s >= 3.8 ? "S\u1EF1 nghi\u1EC7p ti\u1EBFn tri\u1EC3n thu\u1EADn l\u1EE3i, d\u1EC5 g\u1EB7t h\xE1i th\xE0nh qu\u1EA3 t\u1ED1t khi chuy\xEAn t\xE2m theo \u0111u\u1ED5i m\u1EE5c ti\xEAu." : s >= 3.5 ? "C\xF4ng vi\u1EC7c ti\u1EBFn tri\u1EC3n \u1ED5n \u0111\u1ECBnh, l\xE0m vi\u1EC7c ki\xEAn tr\xEC v\xE0 t\xEDch l\u0169y s\u1EBD \u0111\u1EA1t v\u1ECB tr\xED x\u1EE9ng \u0111\xE1ng." : s >= 3.3 ? "S\u1EF1 nghi\u1EC7p \u1EDF m\u1EE9c b\xECnh h\xF2a, n\xEAn trau d\u1ED3i chuy\xEAn m\xF4n v\xE0 chu\u1EA9n b\u1ECB k\u1EF9 tr\u01B0\u1EDBc c\xE1c b\u01B0\u1EDBc chuy\u1EC3n \u0111\u1ED5i." : "S\u1EF1 nghi\u1EC7p \u0111ang \u1EDF nh\u1ECBp r\xE8n ngh\u1EC1 & t\xEDch l\u0169y, \u01B0u ti\xEAn ho\xE0n thi\u1EC7n chuy\xEAn m\xF4n v\xE0 ki\u1EC3m tra k\u1EF9 k\u1EBF ho\u1EA1ch."
    },
    {
      id: "wealth",
      shortName: "T\xE0i L\u1ED9c",
      name: "T\xE0i L\u1ED9c & \u0110i\u1EC1n S\u1EA3n",
      icon: "\u{1F4B0}",
      raw: finalVec.wealth,
      rotatedFocus: formatFocus(focusVec.focusPalaces.taiBach),
      getComment: (s) => s >= 4.2 ? "T\xE0i v\u1EADn d\u1ED3i d\xE0o hanh th\xF4ng, c\xF3 duy\xEAn t\u1EE5 t\xE0i v\xE0 kh\u1EA3 n\u0103ng g\u1EA7y d\u1EF1ng \u0111i\u1EC1n s\u1EA3n h\u01B0ng th\u1ECBnh." : s >= 3.8 ? "T\xE0i ch\xEDnh v\u1EEFng v\xE0ng, ngu\u1ED3n thu m\u1EDF r\u1ED9ng, c\xF3 c\u01A1 h\u1ED9i gia t\u0103ng t\xEDch l\u0169y t\xE0i s\u1EA3n t\u1ED1t." : s >= 3.5 ? "T\xE0i ch\xEDnh \u1ED5n \u0111\u1ECBnh, thu chi c\xE2n \u0111\u1ED1i, c\u1EE7a c\u1EA3i t\xEDch l\u0169y b\u1EC1n v\u1EEFng theo th\u1EDDi gian." : s >= 3.3 ? "Ti\u1EC1n b\u1EA1c b\xECnh \u1ED5n \u0111\u1EE7 d\xF9ng, n\xEAn qu\u1EA3n l\xFD chi ti\xEAu h\u1EE3p l\xFD v\xE0 gi\u1EEF qu\u1EF9 d\u1EF1 ph\xF2ng an to\xE0n." : "N\xEAn \u01B0u ti\xEAn b\u1EA3o to\xE0n d\xF2ng ti\u1EC1n, h\u1EA1n ch\u1EBF \u0111\xF2n b\u1EA9y cao v\xE0 th\u1EADn tr\u1ECDng tr\u01B0\u1EDBc giao d\u1ECBch l\u1EDBn."
    },
    {
      id: "love",
      shortName: "T\xECnh Duy\xEAn",
      name: "T\xECnh Duy\xEAn & Gia \u0110\u1EA1o",
      icon: "\u{1F495}",
      raw: finalVec.love,
      rotatedFocus: formatFocus(focusVec.focusPalaces.phuThe),
      getComment: (s) => s >= 4.2 ? "T\xECnh c\u1EA3m th\u1EA5u hi\u1EC3u h\xE0i h\xF2a, b\u1EA1n \u0111\u1EDDi l\xE0 ch\u1ED7 d\u1EF1a tinh th\u1EA7n v\xE0 \u0111\u1ED3ng h\xE0nh tin c\u1EADy tr\u1ECDn \u0111\u1EDDi." : s >= 3.8 ? "Gia \u0111\u1EA1o \xEAm \u1EA5m vui t\u01B0\u01A1i, \u0111\u1EDDi s\u1ED1ng h\xF4n nh\xE2n thu\u1EADn h\xF2a v\xE0 h\u1ED7 tr\u1EE3 nhau c\xF9ng ti\u1EBFn b\u1ED9." : s >= 3.5 ? "Gia \u0111\u1EA1o y\xEAn vui, hai b\xEAn bi\u1EBFt l\u1EAFng nghe v\xE0 c\xF9ng nhau vun \u0111\u1EAFp h\u1EA1nh ph\xFAc gia \u0111\xECnh." : s >= 3.3 ? "T\xECnh duy\xEAn b\xECnh h\xF2a, c\u1EA7n d\xE0nh th\xEAm th\u1EDDi gian chia s\u1EBB \u0111\u1EC3 duy tr\xEC s\u1EF1 g\u1EAFn k\u1EBFt \u1EA5m \xE1p." : "N\xEAn ki\xEAn nh\u1EABn l\u1EAFng nghe, gi\u1EA3m n\xF3ng n\u1EA3y khi b\u1EA5t \u0111\u1ED3ng \u0111\u1EC3 gi\u1EEF h\xF2a kh\xED \u1EA5m \xEAm trong gia \u0111\u1EA1o."
    },
    {
      id: "fortune",
      shortName: "Ph\xFAc \u0110\u1EE9c",
      name: "Ph\xFAc \u0110\u1EE9c & N\u1ED9i T\xE2m",
      icon: "\u{1F33F}",
      raw: finalVec.fortune,
      rotatedFocus: formatFocus(focusVec.focusPalaces.phucDuc),
      getComment: (s) => s >= 4.2 ? "Ph\xFAc \u0111\u1EE9c d\xE0y d\u1EB7n, t\xE2m h\u1ED3n thanh th\u1EA3n an l\u1EA1c, g\u1EB7p hung h\xF3a c\xE1t nh\u1EDD n\u0103ng l\u01B0\u1EE3ng thi\u1EC7n l\xE0nh b\u1EC1n b\u1EC9." : s >= 3.8 ? "N\u1ED9i t\xE2m an \u1ED5n v\u1EEFng v\xE0ng, lu\xF4n t\xECm th\u1EA5y \u0111i\u1EC3m t\u1EF1a b\xECnh y\xEAn v\xE0 ni\u1EC1m vui trong cu\u1ED9c s\u1ED1ng." : s >= 3.5 ? "T\xE2m th\u1EBF b\xECnh an, cu\u1ED9c s\u1ED1ng thanh th\u1EA3n, gi\u1EEF t\xE2m thi\u1EC7n l\xE0nh s\u1EBD lu\xF4n \u0111\xF3n nh\u1EADn nhi\u1EC1u may m\u1EAFn." : s >= 3.3 ? "N\u1ED9i t\xE2m \u0111\xF4i l\xFAc c\xF2n suy t\u01B0, n\xEAn d\xE0nh th\u1EDDi gian t\u0129nh t\xE2m v\xE0 nu\xF4i d\u01B0\u1EE1ng l\xF2ng bi\u1EBFt \u01A1n." : "N\xEAn gi\u1EEF nh\u1ECBp s\u1ED1ng \u0111i\u1EC1u \u0111\u1ED9, th\u1EF1c h\xE0nh th\u01B0 gi\xE3n v\xE0 b\u1ED3i \u0111\u1EAFp ph\xFAc kh\xED \u0111\u1EC3 t\xE2m tr\xED th\xEAm v\u1EEFng v\xE0ng."
    },
    {
      id: "social",
      shortName: "Qu\xFD Nh\xE2n",
      name: "Qu\xFD Nh\xE2n & X\xE3 Giao",
      icon: "\u{1F91D}",
      raw: finalVec.social,
      rotatedFocus: formatFocus(focusVec.focusPalaces.thienDi),
      getComment: (s) => s >= 4.2 ? "Qu\xFD nh\xE2n n\xE2ng \u0111\u1EE1, \u0111\u1ED1i t\xE1c v\xE0 b\u1EA1n h\u1EEFu tr\u1EE3 l\u1EF1c \u0111\u1EAFc l\u1EF1c, ra ngo\xE0i m\u01B0u s\u1EF1 d\u1EC5 g\u1EB7p v\u1EADn may l\u1EDBn." : s >= 3.8 ? "M\u1ED1i quan h\u1EC7 b\u1EA1n b\xE8 r\u1ED9ng r\xE3i, d\u1EC5 t\u1EA1o \u0111\u01B0\u1EE3c thi\u1EC7n c\u1EA3m v\xE0 nh\u1EADn \u0111\u01B0\u1EE3c s\u1EF1 gi\xFAp \u0111\u1EE1 khi c\u1EA7n thi\u1EBFt." : s >= 3.5 ? "Giao ti\u1EBFp h\xF2a nh\xE3, c\xE1c m\u1ED1i quan h\u1EC7 x\xE3 h\u1ED9i thu\u1EADn h\xF2a v\xE0 t\u1EA1o m\xF4i tr\u01B0\u1EDDng l\xE0m vi\u1EC7c d\u1EC5 ch\u1ECBu." : s >= 3.3 ? "M\u1EA1ng l\u01B0\u1EDBi b\u1EA1n b\xE8 \u1EDF m\u1EE9c v\u1EEBa \u0111\u1EE7, n\xEAn m\u1EDF r\u1ED9ng giao l\u01B0u v\xE0 ch\u1ECDn ng\u01B0\u1EDDi tin c\u1EADy \u0111\u1EC3 \u0111\u1ED3ng h\xE0nh." : "N\xEAn gi\u1EEF giao ti\u1EBFp ch\u1EEBng m\u1EF1c, r\xF5 r\xE0ng quy\u1EC1n h\u1EA1n trong h\u1EE3p t\xE1c v\xE0 ki\u1EC3m ch\u1EE9ng k\u1EF9 cam k\u1EBFt."
    },
    {
      id: "health",
      shortName: "S\u1EE9c Kh\u1ECFe",
      name: "S\u1EE9c Kh\u1ECFe & B\xECnh An",
      icon: "\u2764\uFE0F\u200D\u{1FA79}",
      raw: finalVec.health,
      rotatedFocus: formatFocus(focusVec.focusPalaces.tatAch),
      getComment: (s) => s >= 4.2 ? "S\u1EE9c kh\u1ECFe d\u1ED3i d\xE0o, th\xE2n t\xE2m an \u1ED5n, c\xF3 sao c\u1EE9u gi\u1EA3i b\u1EA3o v\u1EC7 tr\u01B0\u1EDBc \u0111au \u1ED1m v\xE0 tai \u01B0\u01A1ng." : s >= 3.8 ? "Th\u1EC3 l\u1EF1c t\u1ED1t, kh\u1EA3 n\u0103ng h\u1ED3i ph\u1EE5c nhanh, duy tr\xEC sinh ho\u1EA1t \u0111i\u1EC1u \u0111\u1ED9 s\u1EBD r\u1EA5t tr\u01B0\u1EDDng th\u1ECD." : s >= 3.5 ? "Th\u1EC3 tr\u1EA1ng t\u01B0\u01A1ng \u0111\u1ED1i t\u1ED1t, ch\u1EC9 c\u1EA7n duy tr\xEC l\u1ED1i s\u1ED1ng l\xE0nh m\u1EA1nh v\xE0 t\u1EADp luy\u1EC7n th\u1EC3 thao \u0111\u1EC1u \u0111\u1EB7n." : s >= 3.3 ? "S\u1EE9c kh\u1ECFe b\xECnh th\u01B0\u1EDDng, c\u1EA7n ch\xFA \xFD gi\u1EA5c ng\u1EE7 v\xE0 ch\u1EBF \u0111\u1ED9 dinh d\u01B0\u1EE1ng \u0111\u1EC3 tr\xE1nh m\u1EC7t m\u1ECFi." : "C\u1EA7n \u01B0u ti\xEAn ngh\u1EC9 ng\u01A1i \u0111\xFAng gi\u1EDD, gi\u1EEF \u1EA5m c\u01A1 th\u1EC3 v\xE0 ki\u1EC3m tra s\u1EE9c kh\u1ECFe \u0111\u1ECBnh k\u1EF3 \u0111\u1EC3 lu\xF4n an t\xE2m."
    }
  ];
  return aspectConfigs.map((cfg) => {
    const bounded = softBoundStars(cfg.raw, 3, 4.8);
    const stars = Math.round(bounded * 10) / 10;
    const score100 = Math.round(stars * 20);
    const tier = getRatingTier(stars);
    const natalItem = Array.isArray(natalAspects) ? natalAspects.find((n) => n.id === cfg.id) : null;
    const natalStars = natalItem ? natalItem.stars : stars;
    const deltaStars = Math.round((stars - natalStars) * 10) / 10;
    return {
      id: cfg.id,
      shortName: cfg.shortName,
      name: cfg.name,
      icon: cfg.icon,
      rawScore: cfg.raw,
      stars,
      starsText: renderStarsText(stars),
      score100,
      natalStars,
      deltaStars,
      rotatedFocus: cfg.rotatedFocus,
      tierKey: tier.tierKey,
      tierLabel: tier.tierLabel,
      tierColor: tier.color,
      badgeClass: tier.badgeClass,
      comment: cfg.getComment(stars)
    };
  });
}
function evaluateActiveYunxianRating(result, inputData, yunxianState, palaceRatings = []) {
  const mode = yunxianState?.mode || (result?.viewYear ? "liunian" : "mingpan");
  const overlay = buildYunxianOverlay(result, {
    mode,
    daXianChiIndex: yunxianState?.daXianChiIndex,
    viewYear: yunxianState?.viewYear || result?.viewYear,
    lunarMonth: yunxianState?.lunarMonth || 1,
    birthLunarMonth: inputData?.lunarMonth,
    birthHourIndex: inputData?.lunarHourIndex,
    schoolConfig: inputData?.schoolConfig,
    birthYear: inputData?.lunarYear
  });
  const palates = result?.palates || [];
  const menhPalace = palates.find((p2) => p2.isMenh) || palates[0];
  const menhRating = palaceRatings.find((r) => r.isMenh) || palaceRatings[0] || {
    stars: 3.5,
    score100: 70,
    tierLabel: "Kh\xE1 T\u1ED1t",
    tierColor: "#3b82f6",
    badgeClass: "tier-kha-tot",
    summary: "Ch\u1EE7 M\u1EC7nh \u1ED5n \u0111\u1ECBnh, t\xEDch l\u0169y n\u1ED9i l\u1EF1c b\u1EC1n v\u1EEFng."
  };
  if (mode === "mingpan") {
    return {
      mode: "mingpan",
      modeLabel: "B\u1EA3n M\u1EC7nh",
      title: "B\u1EA3n M\u1EC7nh Tr\u1ECDn \u0110\u1EDDi",
      stars: menhRating.stars,
      starsText: renderStarsText(menhRating.stars),
      score100: menhRating.score100,
      tierLabel: menhRating.tierLabel,
      tierColor: menhRating.tierColor,
      badgeClass: menhRating.badgeClass,
      highlights: [
        `Cung M\u1EC7nh an t\u1EA1i ${menhPalace?.chiName || ""} (${menhPalace?.chinhTinh?.join(", ") || "V\xF4 Ch\xEDnh Di\u1EC7u"}): n\u1EC1n t\u1EA3ng c\u1ED1t l\xF5i \u0111\u1ECBnh h\xECnh t\xEDnh c\xE1ch v\xE0 n\u1ED9i l\u1EF1c.`,
        menhRating.summary,
        "\u0110\u1ECBnh h\u01B0\u1EDBng d\xE0i h\u1EA1n: Ph\xE1t huy s\u1EDF tr\u01B0\u1EDDng t\u1EF1 nhi\xEAn, gi\u1EEF t\xE2m b\xECnh an v\xE0 ki\xEAn \u0111\u1ECBnh v\u1EDBi m\u1EE5c ti\xEAu."
      ]
    };
  }
  if (mode === "daxian") {
    const adx = overlay?.activeDaXian;
    const targetChi2 = adx ? adx.chiIndex : menhPalace?.chiIndex || 0;
    const pRating2 = palaceRatings.find((p3) => p3.chiIndex === targetChi2) || menhRating;
    const p2 = palates.find((x) => x.chiIndex === targetChi2);
    const title2 = adx ? `\u0110\u1EA1i H\u1EA1n ${adx.startAge}\u2013${adx.endAge} tu\u1ED5i (${adx.chiName} \xB7 Cung ${adx.natalChucNang})` : "\u0110\u1EA1i H\u1EA1n 10 N\u0103m";
    return {
      mode: "daxian",
      modeLabel: "\u0110\u1EA1i H\u1EA1n",
      title: title2,
      stars: pRating2.stars,
      starsText: renderStarsText(pRating2.stars),
      score100: pRating2.score100,
      tierLabel: pRating2.tierLabel,
      tierColor: pRating2.tierColor,
      badgeClass: pRating2.badgeClass,
      highlights: [
        `Ch\u1EB7ng \u0111\u01B0\u1EDDng 10 n\u0103m chuy\u1EC3n v\u1EADn v\xE0o cung ${cleanPalaceName4(p2?.chucNang)} (${p2?.chiName || ""}), t\u1EA1o b\u1ED1i c\u1EA3nh ch\u1EE7 \u0111\u1EA1o cho c\u1EA3 th\u1EADp k\u1EF7.`,
        `Tr\u1EA1ng th\xE1i \u0111\u1EA1i h\u1EA1n: ${pRating2.summary}`,
        pRating2.stars >= 3.8 ? "\u0110\u1ECBnh h\u01B0\u1EDBng 10 n\u0103m: Th\u1EDDi c\u01A1 thu\u1EADn l\u1EE3i \u0111\u1EC3 m\u1EDF r\u1ED9ng quy m\xF4, tri\u1EC3n khai d\u1EF1 \u0111\u1ECBnh l\u1EDBn." : pRating2.stars >= 3 ? "\u0110\u1ECBnh h\u01B0\u1EDBng 10 n\u0103m: Ti\u1EBFn b\u01B0\u1EDBc v\u1EEFng ch\u1EAFc, \u01B0u ti\xEAn t\xEDch l\u0169y chuy\xEAn m\xF4n v\xE0 t\xE0i s\u1EA3n." : "\u0110\u1ECBnh h\u01B0\u1EDBng 10 n\u0103m: Gi\u1EEF th\u1EBF ph\xF2ng th\u1EE7 an to\xE0n, ki\u1EC3m so\xE1t r\u1EE7i ro v\xE0 ch\u0103m lo s\u1EE9c kh\u1ECFe."
      ]
    };
  }
  if (mode === "liunian") {
    const vYear = Number(yunxianState?.viewYear || result?.viewYear || (/* @__PURE__ */ new Date()).getFullYear());
    const liuNianLayer = overlay?.sihuaLayers?.liuNian || overlay?.liuNianSiHua;
    const targetChi2 = liuNianLayer?.branchIndex ?? ((vYear - 4) % 12 + 12) % 12;
    const pRating2 = palaceRatings.find((p3) => p3.chiIndex === targetChi2) || menhRating;
    const p2 = palates.find((x) => x.chiIndex === targetChi2);
    const stemName = liuNianLayer?.stemName || "";
    const branchName = liuNianLayer?.branchName || "";
    const yearCanChi = stemName && branchName ? ` (${stemName} ${branchName})` : "";
    const title2 = `L\u01B0u Ni\xEAn N\u0103m ${vYear}${yearCanChi}`.trim();
    return {
      mode: "liunian",
      modeLabel: "L\u01B0u Ni\xEAn",
      title: title2,
      stars: pRating2.stars,
      starsText: renderStarsText(pRating2.stars),
      score100: pRating2.score100,
      tierLabel: pRating2.tierLabel,
      tierColor: pRating2.tierColor,
      badgeClass: pRating2.badgeClass,
      highlights: [
        `V\u1EADn tr\xECnh n\u0103m ${vYear} h\u1ED9i chi\u1EBFu cung ${cleanPalaceName4(p2?.chucNang)} (${p2?.chiName || ""}), k\u1EBFt h\u1EE3p c\xF9ng \u0110\u1EA1i H\u1EA1n v\xE0 cung Ti\u1EC3u H\u1EA1n (${result?.tieuHanCung || "\u2014"}).`,
        `Kh\xED v\u1EADn n\u0103m: ${pRating2.summary}`,
        pRating2.stars >= 3.8 ? "L\u1EDDi khuy\xEAn n\u0103m: Kh\xED v\u1EADn hanh th\xF4ng, th\xEDch h\u1EE3p tri\u1EC3n khai k\u1EBF ho\u1EA1ch m\u1EDBi v\xE0 n\u1EAFm b\u1EAFt c\u01A1 h\u1ED9i." : pRating2.stars >= 3 ? "L\u1EDDi khuy\xEAn n\u0103m: Gi\u1EEF nh\u1ECBp \u1ED5n \u0111\u1ECBnh, ho\xE0n thi\u1EC7n c\xF4ng vi\u1EC7c hi\u1EC7n t\u1EA1i v\xE0 t\xEDch l\u0169y \u0111\u1EC1u \u0111\u1EB7n." : "L\u1EDDi khuy\xEAn n\u0103m: Th\u1EADn tr\u1ECDng trong chi ti\xEAu, h\u1EE3p \u0111\u1ED3ng v\xE0 gi\u1EEF g\xECn s\u1EE9c kh\u1ECFe, h\xF2a kh\xED."
      ]
    };
  }
  const lMonth = Number(yunxianState?.lunarMonth || 1);
  const liuYueLayer = overlay?.sihuaLayers?.liuYue || overlay?.liuYueSiHua;
  const targetChi = liuYueLayer?.branchIndex ?? ((lMonth + 1) % 12 + 12) % 12;
  const pRating = palaceRatings.find((p2) => p2.chiIndex === targetChi) || menhRating;
  const p = palates.find((x) => x.chiIndex === targetChi);
  const monthStem = liuYueLayer?.stemName || "";
  const monthBranch = liuYueLayer?.branchName || "";
  const monthCanChi = monthStem && monthBranch ? ` (${monthStem} ${monthBranch})` : "";
  const title = `L\u01B0u Nguy\u1EC7t Th\xE1ng ${lMonth} \xC2m L\u1ECBch${monthCanChi}`.trim();
  return {
    mode: "liuyue",
    modeLabel: "L\u01B0u Nguy\u1EC7t",
    title,
    stars: pRating.stars,
    starsText: renderStarsText(pRating.stars),
    score100: pRating.score100,
    tierLabel: pRating.tierLabel,
    tierColor: pRating.tierColor,
    badgeClass: pRating.badgeClass,
    highlights: [
      `Kh\xED v\u1EADn th\xE1ng ${lMonth} \xC2m L\u1ECBch (t\xEDnh t\u1EEB L\u01B0u Ni\xEAn \u0110\u1EA9u Qu\xE2n) \u1EE9ng v\xE0o cung ${cleanPalaceName4(p?.chucNang)} (${p?.chiName || ""}).`,
      `Di\u1EC5n bi\u1EBFn trong th\xE1ng: ${pRating.summary}`,
      pRating.stars >= 3.8 ? "L\u1EDDi khuy\xEAn th\xE1ng: Nhi\u1EC1u n\u0103ng l\u01B0\u1EE3ng t\xEDch c\u1EF1c, n\xEAn ch\u1EE7 \u0111\u1ED9ng gi\u1EA3i quy\u1EBFt vi\u1EC7c tr\u1ECDng \u0111i\u1EC3m." : "L\u1EDDi khuy\xEAn th\xE1ng: Gi\u1EEF nh\u1ECBp sinh ho\u1EA1t \u0111i\u1EC1u \u0111\u1ED9, c\xE2n nh\u1EAFc k\u1EF9 trong c\xE1c kho\u1EA3n chi ti\xEAu ph\xE1t sinh."
    ]
  };
}
function buildMethodologyReasons(result, mode, overlay, patternInfo) {
  const reasons = [];
  if (patternInfo.highlightNames.length > 0) {
    reasons.push(`C\xE1ch c\u1EE5c b\u1EA3n m\u1EC7nh n\u1ED5i b\u1EADt: ${patternInfo.highlightNames.join(", ")}.`);
  } else {
    reasons.push("C\xE2n \u0111\u1ED1i n\u0103ng l\u01B0\u1EE3ng Tam Ph\u01B0\u01A1ng T\u1EE9 Ch\xEDnh chu\u1EA9n h\u1ECDc thu\u1EADt (40% B\u1EA3n cung + 30% Xung chi\u1EBFu + 30% hai cung Tam h\u1EE3p).");
  }
  reasons.push("\xC1p d\u1EE5ng chu\u1EA9n to\xE0n b\xE0n B\u1EA3n M\u1EC7nh nh\xE2n v\u0103n (45% M\u1EC7nh + 25% Th\xE2n + 15% Ph\xFAc + 15% c\u1EB7p cung s\u1EDF tr\u01B0\u1EDDng n\u1ED5i tr\u1ED9i), m\u01B0\u1EE3n 70% \u0111\u1ED1i cung khi V\xF4 Ch\xEDnh Di\u1EC7u v\xE0 \u0111i\u1EC1u ti\u1EBFt bi\xEAn m\u1EC1m kh\xF4ng \u0111\xE1nh r\u1EDBt d\u01B0\u1EDBi trung b\xECnh.");
  if (mode === "daxian" && overlay?.activeDaXian) {
    reasons.push(`\u0110ang x\xE9t \u0110\u1EA1i H\u1EA1n ${overlay.activeDaXian.startAge}\u2013${overlay.activeDaXian.endAge} tu\u1ED5i (${overlay.activeDaXian.chiName} \xB7 cung ${overlay.activeDaXian.natalChucNang}) v\u1EDBi t\u1EF7 tr\u1ECDng 60% \u0110\u1EA1i H\u1EA1n + 40% B\u1EA3n M\u1EC7nh.`);
  } else if (mode === "liunian") {
    const dxLabel = overlay?.activeDaXian ? `\u0110\u1EA1i H\u1EA1n ${overlay.activeDaXian.startAge}\u2013${overlay.activeDaXian.endAge} tu\u1ED5i` : "\u0110\u1EA1i H\u1EA1n \u0111\u01B0\u01A1ng th\u1EDDi";
    const thLabel = result?.tieuHanCung ? `Ti\u1EC3u H\u1EA1n t\u1EA1i ${result.tieuHanCung}` : "Ti\u1EC3u H\u1EA1n";
    reasons.push(`Ph\u1ED1i h\u1EE3p Thi\xEAn\u2013\u0110\u1ECBa\u2013Nh\xE2n (T\u1EED Vi \u0110\u1EA9u S\u1ED1 T\xE2n Bi\xEAn): 30% B\u1EA3n M\u1EC7nh + 25% ${dxLabel} + 45% L\u01B0u Ni\xEAn (72% L\u01B0u Th\xE1i Tu\u1EBF + 28% ${thLabel}).`);
  } else if (mode === "liuyue") {
    reasons.push("T\u1EA7ng L\u01B0u Nguy\u1EC7t kh\u1EDFi t\u1EEB L\u01B0u Ni\xEAn \u0110\u1EA9u Qu\xE2n (To\xE0n Th\u01B0): 32% n\u1EC1n n\u0103m + 68% n\u0103ng l\u01B0\u1EE3ng th\xE1ng \xC2m l\u1ECBch (\u0111\u1ED3ng x\xE9t Song L\u1ED9c, K\u1EF5 Tr\xF9ng K\u1EF5 v\xE0 L\u1ED9c\u2013K\xECnh\u2013\u0110\xE0\u2013M\xE3 theo th\xE1ng).");
  }
  return reasons;
}
function buildScoreBreakdown({
  result,
  mode,
  overlay,
  patternInfo,
  natalScore,
  overallScore,
  natalPalaceRatings,
  palaceRatings
}) {
  const breakdown = [];
  const menhRating = (palaceRatings || []).find((r) => r.isMenh) || (natalPalaceRatings || []).find((r) => r.isMenh);
  const menhBase = (natalPalaceRatings || []).find((r) => r.isMenh);
  if (menhBase) {
    const chinhDesc = menhBase.chinhTinh?.length ? menhBase.chinhTinh.map((s) => String(s).trim()).join(", ") : `V\xF4 Ch\xEDnh Di\u1EC7u${menhBase.isTuan || menhBase.isTriet ? " (\u0111\u1EAFc Tu\u1EA7n/Tri\u1EC7t)" : " (m\u01B0\u1EE3n 70% \u0111\u1ED1i cung)"}`;
    breakdown.push({
      label: `N\u1EC1n t\u1EA3ng To\xE0n b\xE0n B\u1EA3n M\u1EC7nh (${chinhDesc})`,
      value: `${Number(natalScore).toFixed(1)}/5.0\u2605 (${Math.round(natalScore * 20)}/100)`,
      tone: natalScore >= 3.8 ? "positive" : natalScore < 3.3 ? "negative" : "neutral",
      source: "45% M\u1EC7nh \xB7 25% Th\xE2n \xB7 15% Ph\xFAc \xB7 15% S\u1EDF tr\u01B0\u1EDDng (Tam Ph\u01B0\u01A1ng 40/30/15/15)"
    });
  }
  if (patternInfo.highlightNames.length > 0) {
    const tone = patternInfo.delta > 0 ? "positive" : patternInfo.delta < 0 ? "negative" : "neutral";
    breakdown.push({
      label: `C\xE1ch c\u1EE5c \u300ATo\xE0n Th\u01B0\u300B: ${patternInfo.highlightNames.join(", ")}`,
      value: patternInfo.delta !== 0 ? `${patternInfo.delta > 0 ? "+" : ""}${patternInfo.delta.toFixed(2)}\u2605` : "C\xE2n b\u1EB1ng",
      tone,
      source: "T\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 Quy\u1EC3n 1"
    });
  }
  if (mode !== "mingpan" && overlay?.activeDaXian) {
    const dx = overlay.activeDaXian;
    const dxPalaceRating = (palaceRatings || []).find((r) => r.chiIndex === dx.chiIndex);
    breakdown.push({
      label: `\u0110\u1EA1i H\u1EA1n 10 n\u0103m (${dx.startAge}\u2013${dx.endAge} tu\u1ED5i \xB7 Cung ${dx.natalChucNang} t\u1EA1i ${dx.chiName})`,
      value: dxPalaceRating ? `${Number(dxPalaceRating.stars).toFixed(1)}/5.0\u2605` : "\u0110ang h\xE0nh v\u1EADn",
      tone: dxPalaceRating && dxPalaceRating.stars >= 3.8 ? "positive" : dxPalaceRating && dxPalaceRating.stars < 3.3 ? "negative" : "neutral",
      source: "Nguy\xEAn t\u1EAFc Thi\xEAn \u2013 \u0110\u1ECBa \u2013 Nh\xE2n (25% \u0110\u1EA1i H\u1EA1n trong n\u0103m)"
    });
  }
  if ((mode === "liunian" || mode === "liuyue") && overlay?.sihuaLayers?.liuNian) {
    const ln = overlay.sihuaLayers.liuNian;
    const lnPalaceRating = (palaceRatings || []).find((r) => r.chiIndex === ln.branchIndex);
    const thText = result?.tieuHanCung ? ` \xB7 Ti\u1EC3u H\u1EA1n ${result.tieuHanCung}` : "";
    const t = ln.transforms || {};
    breakdown.push({
      label: `L\u01B0u Th\xE1i Tu\u1EBF ${ln.branchName}${thText} (H\xF3a L\u1ED9c: ${t["H\xF3a L\u1ED9c"] || "\u2014"}, H\xF3a K\u1EF5: ${t["H\xF3a K\u1EF5"] || "\u2014"})`,
      value: lnPalaceRating ? `${Number(lnPalaceRating.stars).toFixed(1)}/5.0\u2605` : "\u0110ang x\xE9t",
      tone: overallScore >= 3.8 ? "positive" : overallScore < 3.3 ? "negative" : "neutral",
      source: "T\xE2n Bi\xEAn (72% L\u01B0u Th\xE1i Tu\u1EBF + 28% Ti\u1EC3u H\u1EA1n \xB7 45% t\u1EF7 tr\u1ECDng n\u0103m)"
    });
  }
  if (mode === "liuyue" && overlay?.sihuaLayers?.liuYue) {
    const ly = overlay.sihuaLayers.liuYue;
    const lyPalaceRating = (palaceRatings || []).find((r) => r.chiIndex === ly.branchIndex);
    const t = ly.transforms || {};
    breakdown.push({
      label: `L\u01B0u Nguy\u1EC7t kh\u1EDFi \u0110\u1EA9u Qu\xE2n t\u1EA1i ${ly.branchName} (H\xF3a L\u1ED9c: ${t["H\xF3a L\u1ED9c"] || "\u2014"}, H\xF3a K\u1EF5: ${t["H\xF3a K\u1EF5"] || "\u2014"})`,
      value: lyPalaceRating ? `${Number(lyPalaceRating.stars).toFixed(1)}/5.0\u2605` : "\u0110ang x\xE9t",
      tone: lyPalaceRating && lyPalaceRating.stars >= 3.8 ? "positive" : lyPalaceRating && lyPalaceRating.stars < 3.3 ? "negative" : "neutral",
      source: "T\u1EED Vi \u0110\u1EA9u S\u1ED1 To\xE0n Th\u01B0 \xB7 L\u01B0u Ni\xEAn \u0110\u1EA9u Qu\xE2n (68% tr\u1ECDng s\u1ED1 th\xE1ng)"
    });
  }
  if (menhRating && menhRating.activeTransforms?.length > 0) {
    breakdown.push({
      label: `T\u1EE9 H\xF3a chi\u1EBFu tr\u1EF1c ti\u1EBFp v\xE0o cung M\u1EC7nh`,
      value: menhRating.activeTransforms.join(", "),
      tone: menhRating.activeTransforms.some((x) => x.includes("K\u1EF5")) ? "negative" : "positive",
      source: "T\u1EE9 H\xF3a Phi Tinh"
    });
  }
  return breakdown;
}
function buildChartStarEvaluation(result, inputData, yunxianState) {
  if (!result || !Array.isArray(result.palates)) return null;
  const effectiveResult = resolveEffectiveChartForRating(result, inputData, yunxianState);
  const palates = effectiveResult.palates;
  const mode = yunxianState?.mode || (effectiveResult?.viewYear ? "liunian" : "mingpan");
  const isDynamic = mode !== "mingpan";
  const overlay = buildYunxianOverlay(effectiveResult, {
    mode,
    daXianChiIndex: yunxianState?.daXianChiIndex,
    viewYear: yunxianState?.viewYear || effectiveResult?.viewYear,
    lunarMonth: yunxianState?.lunarMonth || 1,
    birthLunarMonth: inputData?.lunarMonth,
    birthHourIndex: inputData?.lunarHourIndex,
    schoolConfig: inputData?.schoolConfig,
    birthYear: inputData?.lunarYear
  });
  const school = inputData?.schoolConfig?.brightnessSchool || effectiveResult?.ziweiMeta?.schoolConfig?.brightnessSchool || "v11";
  const patternInfo = getNatalPatternAdjustment(effectiveResult);
  const natalIntrinsicMap = /* @__PURE__ */ new Map();
  for (const p of palates) {
    natalIntrinsicMap.set(p.chiIndex, evaluateIntrinsicPalaceEnergy(p, palates, school));
  }
  const natalPalaceRatings = palates.map(
    (p) => evaluatePalaceRating(p, palates, effectiveResult, null, natalIntrinsicMap)
  );
  const natalAspects = evaluateSixLifeAspects(effectiveResult, natalPalaceRatings, { mode: "mingpan", overlay }, null);
  const natalMenhRating = natalPalaceRatings.find((r) => r.isMenh) || natalPalaceRatings[0];
  const natalThanRating = natalPalaceRatings.find((r) => r.isThan) || natalMenhRating;
  const natalPhucRating = natalPalaceRatings.find((r) => r.palaceName.includes("Ph\xFAc \u0110\u1EE9c")) || natalMenhRating;
  const sortedNatalRawScores = natalPalaceRatings.map((r) => r.rawScore ?? 3.24).sort((a, b) => b - a);
  const top2NatAvg = sortedNatalRawScores.length >= 2 ? (sortedNatalRawScores[0] + sortedNatalRawScores[1]) / 2 : natalMenhRating?.rawScore ?? 3.24;
  const natalCoreRaw = (natalMenhRating?.rawScore ?? 3.24) * 0.45 + (natalThanRating?.rawScore ?? 3.24) * 0.25 + (natalPhucRating?.rawScore ?? 3.24) * 0.15 + top2NatAvg * 0.15 + patternInfo.delta;
  const natalCoreBounded = softBoundStars(natalCoreRaw, 3.3, 4.8);
  const natalScore = Math.round(natalCoreBounded * 10) / 10;
  const natalStars = natalScore;
  const liuYueExtraStars = mode === "liuyue" && overlay?.sihuaLayers?.liuYue?.stemIndex !== void 0 ? getLiuYueExtraStars(
    overlay.sihuaLayers.liuYue.stemIndex,
    overlay.sihuaLayers.liuYue.nguyetKienBranchIndex
  ) : null;
  const yunxianContext = isDynamic ? { mode, overlay, liuYueExtraStars } : { mode: "mingpan", overlay, liuYueExtraStars: null };
  const palaceRatings = isDynamic ? palates.map((p) => evaluatePalaceRating(p, palates, effectiveResult, yunxianContext, natalIntrinsicMap)) : natalPalaceRatings;
  const aspects = isDynamic ? evaluateSixLifeAspects(effectiveResult, palaceRatings, yunxianContext, natalAspects) : natalAspects;
  const activeYunxian = evaluateActiveYunxianRating(effectiveResult, inputData, yunxianState, palaceRatings);
  let overallBounded = natalCoreBounded;
  if (isDynamic) {
    const dxChi = overlay?.activeDaXian?.chiIndex ?? (natalMenhRating?.chiIndex ?? 0);
    const dxRatings = mode === "daxian" ? palaceRatings : palates.map(
      (p) => evaluatePalaceRating(p, palates, effectiveResult, { mode: "daxian", overlay }, natalIntrinsicMap)
    );
    const dxMenh = dxRatings.find((r) => r.chiIndex === dxChi) || natalMenhRating;
    const dxPhuc = dxRatings.find((r) => r.chiIndex === (dxChi + 2) % 12) || dxMenh;
    const daXianLayerRaw = (dxMenh?.rawScore ?? 3.24) * 0.85 + (dxPhuc?.rawScore ?? 3.24) * 0.15;
    const daXianCoreBounded = softBoundStars(
      natalCoreBounded * 0.4 + daXianLayerRaw * 0.6,
      3.1,
      4.8
    );
    if (mode === "daxian") {
      overallBounded = daXianCoreBounded;
    } else {
      const lnChi = overlay?.sihuaLayers?.liuNian?.branchIndex ?? (natalMenhRating?.chiIndex ?? 0);
      const thChi = effectiveResult?.tieuHanCung ? DIA_CHI2.indexOf(effectiveResult.tieuHanCung) : lnChi;
      const lnRatings = mode === "liunian" ? palaceRatings : palates.map(
        (p) => evaluatePalaceRating(p, palates, effectiveResult, { mode: "liunian", overlay }, natalIntrinsicMap)
      );
      const lnMenh = lnRatings.find((r) => r.chiIndex === lnChi) || natalMenhRating;
      const lnTh = (thChi >= 0 ? lnRatings.find((r) => r.chiIndex === thChi) : null) || lnMenh;
      const liuNianLayerRaw = (lnMenh?.rawScore ?? 3.24) * 0.72 + (lnTh?.rawScore ?? 3.24) * 0.28;
      const annualCoreBounded = softBoundStars(
        natalCoreBounded * 0.3 + daXianCoreBounded * 0.25 + liuNianLayerRaw * 0.45,
        3.05,
        4.8
      );
      if (mode === "liunian") {
        overallBounded = annualCoreBounded;
      } else {
        const lgnChi = overlay?.sihuaLayers?.liuYue?.branchIndex ?? lnChi;
        const lgnMenh = palaceRatings.find((r) => r.chiIndex === lgnChi) || palaceRatings[0];
        overallBounded = softBoundStars(
          annualCoreBounded * 0.32 + (lgnMenh?.rawScore ?? 3.24) * 0.68,
          3,
          4.8
        );
        const lgnKyStar = overlay?.sihuaLayers?.liuYue?.transforms?.["H\xF3a K\u1EF5"];
        const lnKyStar = overlay?.sihuaLayers?.liuNian?.transforms?.["H\xF3a K\u1EF5"];
        const lgnKyPalace = palates.find((p) => palaceHasStarName(p, lgnKyStar));
        const lnKyPalace = palates.find((p) => palaceHasStarName(p, lnKyStar));
        if (lgnKyPalace) {
          const sanFangSet = /* @__PURE__ */ new Set([
            lgnChi,
            (lgnChi + 4) % 12,
            (lgnChi + 6) % 12,
            (lgnChi + 8) % 12
          ]);
          const rotRole = overlay?.luuNguyetPalaceMap?.[lgnKyPalace.chiIndex] || "";
          const hitsCoreRole = ["LNg.M\u1EC7nh", "LNg.T\xE0i", "LNg.Quan", "LNg.T\u1EADt"].includes(rotRole);
          const sameAsLnKy = lnKyPalace && lgnKyPalace.chiIndex === lnKyPalace.chiIndex;
          const overlapsNatalKyInSanFang = hitsCoreRole && sanFangSet.has(lgnKyPalace.chiIndex) && ((lgnKyPalace.phuTinh || []).some((s) => !String(s).startsWith("L.") && s.includes("H\xF3a K\u1EF5")) || lnKyPalace && sanFangSet.has(lnKyPalace.chiIndex));
          if (sameAsLnKy || overlapsNatalKyInSanFang) {
            overallBounded = Math.min(overallBounded, 3.35);
          }
        }
      }
    }
  }
  const overallScore = Math.round(Math.max(3, Math.min(4.8, overallBounded)) * 10) / 10;
  const overallStars = overallScore;
  const overallScore100 = Math.round(overallScore * 20);
  const overallTier = getRatingTier(overallScore);
  const deltaScore = Math.round((overallScore - natalScore) * 10) / 10;
  if (activeYunxian) {
    activeYunxian.stars = overallScore;
    activeYunxian.starsText = renderStarsText(overallStars);
    activeYunxian.score100 = overallScore100;
    activeYunxian.tierLabel = overallTier.tierLabel;
    activeYunxian.tierColor = overallTier.color;
    activeYunxian.badgeClass = overallTier.badgeClass;
  }
  const sortedAspects = [...aspects].sort((a, b) => b.stars - a.stars || b.rawScore - a.rawScore);
  const topStrengths = sortedAspects.slice(0, 2).map((a) => ({
    name: a.name,
    icon: a.icon,
    stars: a.stars,
    starsText: a.starsText,
    rotatedFocus: a.rotatedFocus || null,
    summary: a.comment
  }));
  const lowestAspect = sortedAspects[sortedAspects.length - 1];
  const periodPrefix = isDynamic && activeYunxian?.title ? `Trong ${activeYunxian.title}: ` : "";
  const coreAdvice = `${periodPrefix}Ph\xE1t huy th\u1EBF m\u1EA1nh \u1EDF ${sortedAspects[0].name.toLowerCase()} v\xE0 ${sortedAspects[1].name.toLowerCase()}, \u0111\u1ED3ng th\u1EDDi ch\xFA \xFD ch\u0103m lo ${lowestAspect.name.toLowerCase()} \u0111\u1EC3 gi\u1EEF c\xE2n b\u1EB1ng tr\u1ECDn v\u1EB9n.`;
  const methodologyReasons = buildMethodologyReasons(effectiveResult, mode, overlay, patternInfo);
  const scoreBreakdown = buildScoreBreakdown({
    result: effectiveResult,
    mode,
    overlay,
    patternInfo,
    natalScore,
    overallScore,
    natalPalaceRatings,
    palaceRatings
  });
  const quickTags = [];
  if (effectiveResult.isThuan !== void 0) {
    quickTags.push(effectiveResult.isThuan ? "\xC2m D\u01B0\u01A1ng Thu\u1EADn L\xFD" : "\xC2m D\u01B0\u01A1ng Ngh\u1ECBch L\xFD");
  }
  const menhEl = extractElementFromNapAm(effectiveResult.banMenhNapAm);
  const cucEl = extractElementFromCucName(effectiveResult.cucName);
  if (menhEl && cucEl) {
    const relation = getElementRelation(cucEl, menhEl);
    if (relation) quickTags.push(relation);
  }
  if (effectiveResult.banMenhNapAm) {
    quickTags.push(`M\u1EC7nh: ${effectiveResult.banMenhNapAm}`);
  }
  const thanPalace = palates.find((p) => p.isThan);
  if (thanPalace) {
    quickTags.push(`Th\xE2n: C\u01B0 ${cleanPalaceName4(thanPalace.chucNang)}`);
  }
  if (effectiveResult.canLuongStr) {
    quickTags.push(`C\xE2n l\u01B0\u1EE3ng: ${effectiveResult.canLuongStr}`);
  }
  return {
    overall: {
      score: overallScore,
      stars: overallStars,
      starsText: renderStarsText(overallStars),
      score100: overallScore100,
      natalScore,
      natalStars,
      deltaScore,
      isDynamic,
      mode,
      contextLabel: activeYunxian?.title || "B\u1EA3n M\u1EC7nh Tr\u1ECDn \u0110\u1EDDi",
      tierKey: overallTier.tierKey,
      tierLabel: overallTier.tierLabel,
      tierColor: overallTier.color,
      badgeClass: overallTier.badgeClass,
      topStrengths,
      coreAdvice,
      methodologyReasons,
      scoreBreakdown
    },
    aspects,
    natalAspects,
    palaceRatings,
    activeYunxian,
    quickTags
  };
}

// ../IChingNow/tuvinow/src/utils/tuviAnnualEngine.js
var ANNUAL_FORMULA_VERSION = "annual-v7";
var PALACE_TO_HUMAN_DOMAIN = {
  M\u1EC7nh: "\u0110\u1ECBnh h\u01B0\u1EDBng b\u1EA3n th\xE2n",
  "Ph\u1EE5 M\u1EABu": "Gia \u0111\xECnh & Ng\u01B0\u1EDDi th\xE2n",
  "Ph\xFAc \u0110\u1EE9c": "Tinh th\u1EA7n & Ph\xFAc kh\xED",
  "\u0110i\u1EC1n Tr\u1EA1ch": "Nh\xE0 c\u1EEDa & T\xEDch l\u0169y",
  "Quan L\u1ED9c": "C\xF4ng vi\u1EC7c & S\u1EF1 nghi\u1EC7p",
  "N\xF4 B\u1ED9c": "Quan h\u1EC7 & C\u1ED9ng s\u1EF1",
  "Thi\xEAn Di": "M\u1EDF r\u1ED9ng & Di chuy\u1EC3n",
  "T\u1EADt \xC1ch": "S\u1EE9c kh\u1ECFe & Ngh\u1EC9 ng\u01A1i",
  "T\xE0i B\u1EA1ch": "T\xE0i ch\xEDnh & D\xF2ng ti\u1EC1n",
  "T\u1EED T\u1EE9c": "Con c\xE1i & S\xE1ng t\u1EA1o",
  "Phu Th\xEA": "T\xECnh c\u1EA3m & Gia \u0111\u1EA1o",
  "Huynh \u0110\u1EC7": "Anh em & B\u1EA1n b\xE8"
};
var ROTATED_ROLE_HUMAN = {
  "LNg.M\u1EC7nh": "cung ch\u1EE7 th\xE1ng",
  "LNg.Ph\u1EE5": "cung Ph\u1EE5 M\u1EABu th\xE1ng",
  "LNg.Ph\xFAc": "cung Ph\xFAc \u0110\u1EE9c th\xE1ng",
  "LNg.\u0110i\u1EC1n": "cung \u0110i\u1EC1n Tr\u1EA1ch th\xE1ng",
  "LNg.Quan": "cung Quan L\u1ED9c th\xE1ng",
  "LNg.N\xF4": "cung N\xF4 B\u1ED9c th\xE1ng",
  "LNg.Di": "cung Thi\xEAn Di th\xE1ng",
  "LNg.T\u1EADt": "cung T\u1EADt \xC1ch th\xE1ng",
  "LNg.T\xE0i": "cung T\xE0i B\u1EA1ch th\xE1ng",
  "LNg.T\u1EED": "cung T\u1EED T\u1EE9c th\xE1ng",
  "LNg.Ph\u1ED1i": "cung Phu Th\xEA th\xE1ng",
  "LNg.Huynh": "cung Huynh \u0110\u1EC7 th\xE1ng"
};
function humanizeRotatedRole(role) {
  return ROTATED_ROLE_HUMAN[role] || String(role || "").replace(/^LNg\./, "");
}
function getHumanFocusDomain(palaceRole) {
  const clean = cleanPalaceName4(palaceRole);
  return PALACE_TO_HUMAN_DOMAIN[clean] || clean || "T\u1ED5ng quan v\u1EADn tr\xECnh";
}
function pad2(n) {
  return String(Math.trunc(Number(n) || 0)).padStart(2, "0");
}
function stripStarName(s) {
  return String(s || "").split("(")[0].trim();
}
function formatSolarDdMm(solarObj) {
  if (!solarObj) return "";
  return `${pad2(solarObj.getDay())}/${pad2(solarObj.getMonth())}`;
}
function formatSolarDdMmYyyy(solarObj) {
  if (!solarObj) return "";
  return `${pad2(solarObj.getDay())}/${pad2(solarObj.getMonth())}/${solarObj.getYear()}`;
}
function normalizeBirthInputForAnnual(rawInput = {}) {
  if (!rawInput || typeof rawInput !== "object") {
    throw new Error("Thi\u1EBFu th\xF4ng tin ng\xE0y gi\u1EDD sinh.");
  }
  const gender = rawInput.gender === 0 || rawInput.gender === "0" || rawInput.gender === "N\u1EEF" || rawInput.gender === "nu" ? 0 : 1;
  const lunarHourIndex = (Math.trunc(Number(rawInput.lunarHourIndex ?? rawInput.hourIndex ?? rawInput.hourValue ?? 0)) % 12 + 12) % 12;
  const schoolConfig = rawInput.schoolConfig && typeof rawInput.schoolConfig === "object" ? rawInput.schoolConfig : void 0;
  if (Number.isInteger(rawInput.lunarYear) && Number.isInteger(rawInput.lunarMonth) && Number.isInteger(rawInput.lunarDay)) {
    const lYear = rawInput.lunarYear;
    const lMonth = rawInput.lunarMonth;
    const lDay = rawInput.lunarDay;
    const isLeap = Boolean(rawInput.isLeap || rawInput.isLeapMonth);
    const yearCanIndex = Number.isInteger(rawInput.yearCanIndex) ? rawInput.yearCanIndex : ((lYear - 4) % 10 + 10) % 10;
    const yearChiIndex = Number.isInteger(rawInput.yearChiIndex) ? rawInput.yearChiIndex : ((lYear - 4) % 12 + 12) % 12;
    return {
      ...rawInput,
      name: String(rawInput.name || "\u0110\u01B0\u01A1ng s\u1ED1").trim() || "\u0110\u01B0\u01A1ng s\u1ED1",
      gender,
      lunarYear: lYear,
      lunarMonth: lMonth,
      lunarDay: lDay,
      isLeap,
      isLeapMonth: isLeap,
      lunarHourIndex,
      yearCanIndex,
      yearChiIndex,
      ...schoolConfig ? { schoolConfig } : {}
    };
  }
  const isLunar = rawInput.calendarType === "lunar" || rawInput.isLunar === true;
  const day = Math.trunc(Number(rawInput.solarInput?.day ?? rawInput.day));
  const month = Math.trunc(Number(rawInput.solarInput?.month ?? rawInput.month));
  const year = Math.trunc(Number(rawInput.solarInput?.year ?? rawInput.year));
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    throw new Error("Ng\xE0y th\xE1ng n\u0103m sinh kh\xF4ng h\u1EE3p l\u1EC7.");
  }
  if (isLunar) {
    const isLeap = Boolean(rawInput.isLeap || rawInput.isLeapMonth);
    if (!isLeap && !validateLunarDate(year, month, day)) {
      throw new Error("Ng\xE0y sinh \xE2m l\u1ECBch kh\xF4ng h\u1EE3p l\u1EC7.");
    }
    const yearCanIndex = ((year - 4) % 10 + 10) % 10;
    const yearChiIndex = ((year - 4) % 12 + 12) % 12;
    return {
      ...rawInput,
      name: String(rawInput.name || "\u0110\u01B0\u01A1ng s\u1ED1").trim() || "\u0110\u01B0\u01A1ng s\u1ED1",
      gender,
      calendarType: "lunar",
      isLunar: true,
      lunarYear: year,
      lunarMonth: month,
      lunarDay: day,
      isLeap,
      isLeapMonth: isLeap,
      lunarHourIndex,
      yearCanIndex,
      yearChiIndex,
      ...schoolConfig ? { schoolConfig } : {}
    };
  }
  if (!validateSolarDate(year, month, day)) {
    throw new Error("Ng\xE0y sinh d\u01B0\u01A1ng l\u1ECBch kh\xF4ng h\u1EE3p l\u1EC7.");
  }
  const converted = solarToLunar(year, month, day);
  return {
    ...rawInput,
    name: String(rawInput.name || "\u0110\u01B0\u01A1ng s\u1ED1").trim() || "\u0110\u01B0\u01A1ng s\u1ED1",
    calendarType: "solar",
    isLunar: false,
    solarInput: { day, month, year },
    ...converted,
    isLeap: Boolean(converted.isLeap),
    isLeapMonth: Boolean(converted.isLeap),
    lunarHourIndex,
    gender,
    ...schoolConfig ? { schoolConfig } : {}
  };
}
function buildChartKey(rawInput = {}) {
  const norm = normalizeBirthInputForAnnual(rawInput);
  const leapFlag = norm.isLeap || norm.isLeapMonth ? "L" : "";
  const schoolVariant = norm.schoolConfig?.gengYearSihua || "v11";
  const anchorCode = norm.schoolConfig?.liuYueAnchor === "tieu-han" ? "th" : "ltt";
  const schoolCode = anchorCode === "ltt" ? schoolVariant : `${schoolVariant}_${anchorCode}`;
  return `tv1:${norm.lunarYear}-${pad2(norm.lunarMonth)}-${pad2(norm.lunarDay)}${leapFlag}:h${pad2(norm.lunarHourIndex)}:g${norm.gender}:${schoolCode}`;
}
function getLunarMonthSolarRange(lunarYear, lunarMonth) {
  const safeYear = Math.trunc(Number(lunarYear));
  const safeMonth = Math.max(1, Math.min(12, Math.trunc(Number(lunarMonth))));
  try {
    const leapMonthOfYear = import_lunar_javascript5.LunarYear.fromYear(safeYear).getLeapMonth();
    const monthObj = import_lunar_javascript5.LunarMonth.fromYm(safeYear, safeMonth);
    const dayCount = monthObj?.getDayCount?.() || 29;
    const startSolar = import_lunar_javascript5.Lunar.fromYmd(safeYear, safeMonth, 1).getSolar();
    const endSolar = import_lunar_javascript5.Lunar.fromYmd(safeYear, safeMonth, dayCount).getSolar();
    let leapSolarRangeLabel = null;
    const hasLeapVariant = leapMonthOfYear === safeMonth;
    if (hasLeapVariant) {
      try {
        const leapObj = import_lunar_javascript5.LunarMonth.fromYm(safeYear, -safeMonth);
        const leapDays = leapObj?.getDayCount?.() || 29;
        const lStart = import_lunar_javascript5.Lunar.fromYmd(safeYear, -safeMonth, 1).getSolar();
        const lEnd = import_lunar_javascript5.Lunar.fromYmd(safeYear, -safeMonth, leapDays).getSolar();
        leapSolarRangeLabel = `${formatSolarDdMm(lStart)} \u2013 ${formatSolarDdMmYyyy(lEnd)}`;
      } catch {
        leapSolarRangeLabel = null;
      }
    }
    return {
      dayCount,
      solarStartIso: `${startSolar.getYear()}-${pad2(startSolar.getMonth())}-${pad2(startSolar.getDay())}`,
      solarEndIso: `${endSolar.getYear()}-${pad2(endSolar.getMonth())}-${pad2(endSolar.getDay())}`,
      solarRangeLabel: `${formatSolarDdMm(startSolar)} \u2013 ${formatSolarDdMmYyyy(endSolar)}`,
      hasLeapVariant,
      leapSolarRangeLabel,
      leapMonthOfYear: leapMonthOfYear || 0
    };
  } catch {
    return {
      dayCount: 29,
      solarStartIso: null,
      solarEndIso: null,
      solarRangeLabel: `Th\xE1ng ${safeMonth} \xC2L/${safeYear}`,
      hasLeapVariant: false,
      leapSolarRangeLabel: null,
      leapMonthOfYear: 0
    };
  }
}
function palaceHasCleanStar(palace, starName) {
  if (!palace || !starName) return false;
  const all = [...palace.chinhTinh || [], ...palace.phuTinh || []];
  return all.some((s) => stripStarName(s) === starName);
}
function palaceHasAnyStar(palace, names = []) {
  return names.some((name) => palaceHasCleanStar(palace, name));
}
var DOMAIN_META = [
  { id: "overall", icon: "\u{1F9ED}", label: "T\u1ED5ng Th\u1EC3 & \u0110\u1ECBnh H\u01B0\u1EDBng N\u0103m", shortLabel: "T\u1ED5ng th\u1EC3" },
  { id: "career", icon: "\u{1F4BC}", label: "C\xF4ng Vi\u1EC7c & S\u1EF1 Nghi\u1EC7p", shortLabel: "C\xF4ng vi\u1EC7c" },
  { id: "wealth", icon: "\u{1F4B0}", label: "T\xE0i Ch\xEDnh & T\xEDch S\u1EA3n", shortLabel: "T\xE0i ch\xEDnh" },
  { id: "love", icon: "\u{1F495}", label: "T\xECnh Duy\xEAn & Gia \u0110\u1EA1o", shortLabel: "T\xECnh duy\xEAn" },
  { id: "health", icon: "\u{1F33F}", label: "S\u1EE9c Kh\u1ECFe & Tinh Th\u1EA7n", shortLabel: "S\u1EE9c kh\u1ECFe" },
  { id: "social", icon: "\u{1F91D}", label: "Qu\xFD Nh\xE2n & M\u1ED1i Quan H\u1EC7", shortLabel: "Qu\xFD nh\xE2n" }
];
var STAR_DOMAIN_ARCHETYPES = {
  "T\u1EED Vi": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 v\u1ECB th\u1EBF, t\u1EF1 ch\u1EE7 v\xE0 gi\u1EEF v\u1EEFng tr\u1ECDng t\xE2m d\xE0i h\u1EA1n",
      doTitle: "\u0110\u1ECBnh v\u1ECB vai tr\xF2 d\u1EABn d\u1EAFt & ch\u1ECDn m\u1EE5c ti\xEAu c\u1ED1t l\xF5i trong n\u0103m",
      doDetail: "T\u1EED Vi t\u1ECDa tr\u1EE5c gi\xFAp b\u1EA1n c\xF3 uy t\xEDn t\u1EF1 nhi\xEAn; n\xEAn \u01B0u ti\xEAn 1\u20132 d\u1EF1 \xE1n ch\u1EE7 l\u1EF1c thay v\xEC d\xE0n tr\u1EA3i nhi\u1EC1u vi\u1EC7c nh\u1ECF.",
      avoidTitle: "Tr\xE1nh t\u1EF1 quy\u1EBFt c\u1EF1c \u0111oan ho\u1EB7c thi\u1EBFu l\u1EAFng nghe \u0111\u1ED9i ng\u0169",
      avoidDetail: "\u0110\u1EBF tinh d\u1EC5 mang t\xEDnh \u0111\u1ED9c l\u1EADp cao; tham kh\u1EA3o th\xEAm \xFD ki\u1EBFn ng\u01B0\u1EDDi c\xF3 kinh nghi\u1EC7m s\u1EBD tr\xE1nh sai s\u1ED1 ch\u1EE7 quan."
    },
    career: {
      doTitle: "Nh\u1EADn vai tr\xF2 \u0111i\u1EC1u ph\u1ED1i, qu\u1EA3n tr\u1ECB ho\u1EB7c x\xE2y th\u01B0\u01A1ng hi\u1EC7u c\xE1 nh\xE2n",
      doDetail: "T\u1EED Vi h\u1EE3p m\xF4i tr\u01B0\u1EDDng c\xF3 chu\u1EA9n m\u1EF1c cao, th\xEDch h\u1EE3p \u0111\u1EE9ng m\u0169i ch\u1ECBu s\xE0o v\xE0 chu\u1EA9n h\xF3a quy tr\xECnh l\xE0m vi\u1EC7c.",
      avoidTitle: "Kh\xF4ng n\xEAn tranh ch\u1EA5p quy\u1EC1n h\u1EA1n tr\u1EF1c di\u1EC7n khi ch\u01B0a \u0111\u1EE7 th\u1EF1c l\u1EF1c h\u1ED7 tr\u1EE3"
    },
    wealth: {
      doTitle: "T\xEDch l\u0169y t\xE0i s\u1EA3n b\u1EC1n v\u1EEFng & \u01B0u ti\xEAn k\xEAnh \u0111\u1EA7u t\u01B0 gi\xE1 tr\u1ECB th\u1EADt",
      doDetail: "L\u1ED9c c\u1EE7a T\u1EED Vi \u0111i theo uy t\xEDn v\xE0 v\u1ECB th\u1EBF d\xE0i h\u1EA1n h\u01A1n l\xE0 c\xE1c k\xE8o l\u01B0\u1EDBt s\xF3ng ng\u1EAFn ng\xE0y.",
      avoidTitle: "Tr\xE1nh vung tay chi ti\xEAu v\xEC s\u0129 di\u1EC7n ho\u1EB7c h\xECnh th\u1EE9c b\xEAn ngo\xE0i"
    },
    love: {
      doTitle: "Gi\u1EEF s\u1EF1 t\xF4n tr\u1ECDng, b\xECnh \u0111\u1EB3ng & chia s\u1EBB tr\xE1ch nhi\u1EC7m gia \u0111\xECnh",
      doDetail: "\u0110\u1ED9c th\xE2n d\u1EC5 thu h\xFAt ng\u01B0\u1EDDi ch\u1EEFng ch\u1EA1c; c\xF3 \u0111\xF4i n\xEAn b\u1EDBt nguy\xEAn t\u1EAFc c\u1EE9ng nh\u1EAFc \u0111\u1EC3 t\u0103ng s\u1EF1 \u1EA5m \xE1p.",
      avoidTitle: "Tr\xE1nh im l\u1EB7ng gi\u1EEF c\xE1i t\xF4i khi\u1EBFn kho\u1EA3ng c\xE1ch c\u1EA3m x\xFAc l\u1EDBn d\u1EA7n"
    },
    health: {
      doTitle: "\u0110i\u1EC1u \u0111\u1ED9 ti\xEAu h\xF3a (T\u1EF3 V\u1ECB), \u0103n \u0111\xFAng gi\u1EDD & gi\u1EA3i t\u1ECFa \xE1p l\u1EF1c g\xE1nh v\xE1c",
      doDetail: "T\u1EED Vi thu\u1ED9c Th\u1ED5: gi\u1EEF nh\u1ECBp \u0103n ng\u1EE7 \u1ED5n \u0111\u1ECBnh gi\xFAp tinh th\u1EA7n minh m\u1EABn v\xE0 h\u1EC7 ti\xEAu h\xF3a kh\u1ECFe."
    },
    social: {
      doTitle: "Ch\u1EE7 \u0111\u1ED9ng k\u1EBFt n\u1ED1i b\u1EADc ti\u1EC1n b\u1ED1i, qu\u1EA3n l\xFD c\u1EA5p cao ho\u1EB7c ng\u01B0\u1EDDi chung t\u1EA7m nh\xECn",
      doDetail: "T\u1EED Vi c\u1EA7n T\u1EA3 H\u1EEFu/c\u1ED9ng s\u1EF1 tin c\u1EADy; x\xE2y d\u1EF1ng v\xF2ng k\u1EBFt n\u1ED1i ch\u1EA5t l\u01B0\u1EE3ng quan tr\u1ECDng h\u01A1n s\u1ED1 l\u01B0\u1EE3ng."
    }
  },
  "Thi\xEAn C\u01A1": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 tr\xED tu\u1EC7 linh ho\u1EA1t, \u0111\u1ED5i m\u1EDBi ph\u01B0\u01A1ng ph\xE1p v\xE0 chuy\u1EC3n \u0111\u1ED9ng k\u1EBF ho\u1EA1ch",
      doTitle: "N\xE2ng c\u1EA5p k\u1EF9 n\u0103ng chuy\xEAn m\xF4n, t\u1ED1i \u01B0u h\u1EC7 th\u1ED1ng & \u1EE9ng d\u1EE5ng c\xF4ng ngh\u1EC7",
      doDetail: "Thi\xEAn C\u01A1 nh\u1EA1y b\xE9n v\u1EDBi tri th\u1EE9c m\u1EDBi; \u0111\u1EA7u t\u01B0 cho h\u1ECDc thu\u1EADt, nghi\xEAn c\u1EE9u v\xE0 ho\u1EA1ch \u0111\u1ECBnh chi\u1EBFn l\u01B0\u1EE3c sinh hi\u1EC7u qu\u1EA3 r\xF5.",
      avoidTitle: "Tr\xE1nh suy ngh\u0129 qu\xE1 nhi\u1EC1u d\u1EABn \u0111\u1EBFn ch\u1EA7n ch\u1EEB l\u1EE1 nh\u1ECBp c\u01A1 h\u1ED9i",
      avoidDetail: "Thi\xEAn C\u01A1 d\u1EC5 \u0111\u1ED5i \xFD gi\u1EEFa ch\u1EEBng; n\xEAn \u0111\u1EB7t h\u1EA1n ch\xF3t r\xF5 r\xE0ng cho t\u1EEBng \u0111\u1EA7u vi\u1EC7c."
    },
    career: {
      doTitle: "Ph\xE1t tri\u1EC3n vai tr\xF2 tham m\u01B0u, ph\xE2n t\xEDch, c\xF4ng ngh\u1EC7 ho\u1EB7c thi\u1EBFt k\u1EBF gi\u1EA3i ph\xE1p",
      doDetail: "Kh\u1EA3 n\u0103ng xoay chuy\u1EC3n t\xECnh th\u1EBF v\xE0 t\u1ED1i \u01B0u quy tr\xECnh gi\xFAp b\u1EA1n ghi \u0111i\u1EC3m v\u1EDBi c\u1EA5p tr\xEAn ho\u1EB7c kh\xE1ch h\xE0ng.",
      avoidTitle: "Kh\xF4ng \xF4m qu\xE1 nhi\u1EC1u \u0111\u1EA7u vi\u1EC7c song song l\xE0m ph\xE2n t\xE1n n\u0103ng l\u01B0\u1EE3ng"
    },
    wealth: {
      doTitle: "Ki\u1EBFm ti\u1EC1n b\u1EB1ng ch\u1EA5t x\xE1m, d\u1ECBch v\u1EE5 t\u01B0 v\u1EA5n & lu\xE2n chuy\u1EC3n v\u1ED1n linh ho\u1EA1t",
      doDetail: "Chia nh\u1ECF danh m\u1EE5c t\xE0i ch\xEDnh v\xE0 c\u1EADp nh\u1EADt th\xF4ng tin th\u1ECB tr\u01B0\u1EDDng gi\xFAp t\u1ED1i \u01B0u d\xF2ng ti\u1EC1n th\xF4ng minh.",
      avoidTitle: "Tr\xE1nh l\u01B0\u1EDBt s\xF3ng theo tin \u0111\u1ED3n khi t\xE2m l\xFD c\xF2n b\u0103n kho\u0103n"
    },
    love: {
      doTitle: "\u0110\u1ED1i tho\u1EA1i tinh t\u1EBF, c\xF9ng b\u1EA1n \u0111\u1EDDi chia s\u1EBB k\u1EBF ho\u1EA1ch h\u1ECDc h\u1ECFi ho\u1EB7c du l\u1ECBch ng\u1EAFn",
      doDetail: "Thi\xEAn C\u01A1 h\u1EE3p ng\u01B0\u1EDDi \u0111\u1ED3ng \u0111i\u1EC7u tr\xED tu\u1EC7; \u0111\u1ED9c th\xE2n d\u1EC5 g\u1EB7p nh\xE2n duy\xEAn qua l\u1EDBp h\u1ECDc, h\u1ED9i th\u1EA3o ho\u1EB7c m\u1EA1ng l\u01B0\u1EDBi chuy\xEAn m\xF4n.",
      avoidTitle: "Tr\xE1nh suy di\u1EC5n \xFD ngh\u0129 \u0111\u1ED1i ph\u01B0\u01A1ng khi ch\u01B0a trao \u0111\u1ED5i th\u1EB3ng th\u1EAFn"
    },
    health: {
      doTitle: "Ch\u0103m s\xF3c gi\u1EA5c ng\u1EE7, h\u1EC7 th\u1EA7n kinh & gan m\u1EADt (h\xE0nh M\u1ED9c) b\u1EB1ng v\u1EADn \u0111\u1ED9ng nh\u1EB9",
      doDetail: "Gi\u1EA3m th\u1EDDi gian m\xE0n h\xECnh bu\u1ED5i t\u1ED1i, t\u1EADp th\u1EDF s\xE2u ho\u1EB7c \u0111i b\u1ED9 gi\xFAp h\u1EA1 t\u1EA3i c\u0103ng th\u1EB3ng tr\xED n\xE3o."
    },
    social: {
      doTitle: "M\u1EDF r\u1ED9ng k\u1EBFt n\u1ED1i v\u1EDBi gi\u1EDBi chuy\xEAn gia, c\u1ED1 v\u1EA5n & b\u1EA1n h\u1EEFu c\xF9ng ch\xED h\u01B0\u1EDBng",
      doDetail: "\xDD t\u01B0\u1EDFng hay c\u1EE7a b\u1EA1n d\u1EC5 \u0111\u01B0\u1EE3c ch\u1EAFp c\xE1nh khi g\u1EB7p \u0111\xFAng ng\u01B0\u1EDDi c\xF3 kh\u1EA3 n\u0103ng th\u1EF1c thi."
    }
  },
  "Th\xE1i D\u01B0\u01A1ng": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 s\u1EF1 minh b\u1EA1ch, danh ti\u1EBFng, c\u1ED1ng hi\u1EBFn v\xE0 m\u1EDF r\u1ED9ng t\u1EA7m \u1EA3nh h\u01B0\u1EDFng",
      doTitle: "Xu\u1EA5t hi\u1EC7n nhi\u1EC1u h\u01A1n tr\u01B0\u1EDBc c\xF4ng ch\xFAng, chia s\u1EBB gi\xE1 tr\u1ECB & x\xE2y d\u1EF1ng uy t\xEDn",
      doDetail: "Th\xE1i D\u01B0\u01A1ng chi\u1EBFu r\u1ECDi gi\xFAp c\xF4ng s\u1EE9c d\u1EC5 \u0111\u01B0\u1EE3c ghi nh\u1EADn; c\xE0ng minh b\u1EA1ch v\xE0 h\xE0o s\u1EA3ng c\xE0ng h\xFAt qu\xFD nh\xE2n.",
      avoidTitle: "Tr\xE1nh l\xE0m vi\u1EC7c qu\xE1 s\u1EE9c v\xEC mu\u1ED1n g\xE1nh h\u1EBFt ph\u1EA7n ng\u01B0\u1EDDi kh\xE1c",
      avoidDetail: "M\u1EB7t tr\u1EDDi t\u1ECFa s\xE1ng li\xEAn t\u1EE5c d\u1EC5 hao t\u1ED5n n\u0103ng l\u01B0\u1EE3ng; c\u1EA7n bi\u1EBFt ph\xE2n quy\u1EC1n h\u1EE3p l\xFD."
    },
    career: {
      doTitle: "\u0110\u1EA3m nh\u1EADn m\u1EA3ng \u0111\u1ED1i ngo\u1EA1i, truy\u1EC1n th\xF4ng, \u0111\xE0o t\u1EA1o ho\u1EB7c qu\u1EA3n l\xFD \u0111\u1ED9i nh\xF3m",
      doDetail: "L\u1EE3i th\u1EBF truy\u1EC1n c\u1EA3m h\u1EE9ng v\xE0 gi\u1EA3i tr\xECnh thuy\u1EBFt ph\u1EE5c gi\xFAp th\xFAc \u0111\u1EA9y th\u0103ng ti\u1EBFn ho\u1EB7c k\xFD k\u1EBFt thu\u1EADn l\u1EE3i.",
      avoidTitle: "Tr\xE1nh h\u1EE9a h\u1EB9n v\u01B0\u1EE3t qu\xE1 ngu\u1ED3n l\u1EF1c th\u1EDDi gian th\u1EF1c t\u1EBF"
    },
    wealth: {
      doTitle: "L\u1EA5y uy t\xEDn v\xE0 th\u01B0\u01A1ng hi\u1EC7u l\xE0m \u0111\xF2n b\u1EA9y thu nh\u1EADp ch\xEDnh quy",
      doDetail: "T\xE0i l\u1ED9c \u0111\u1EBFn sau khi kh\u1EB3ng \u0111\u1ECBnh gi\xE1 tr\u1ECB cho kh\xE1ch h\xE0ng ho\u1EB7c t\u1ED5 ch\u1EE9c; minh b\u1EA1ch s\u1ED5 s\xE1ch c\xE0ng v\u01B0\u1EE3ng.",
      avoidTitle: "Tr\xE1nh chi ti\u1EC1n h\xE0o ph\xF3ng qu\xE1 m\u1EE9c cho x\xE3 giao ho\u1EB7c cho vay theo c\u1EA3m t\xECnh"
    },
    love: {
      doTitle: "Ch\u1EE7 \u0111\u1ED9ng th\u1EC3 hi\u1EC7n s\u1EF1 quan t\xE2m \u1EA5m \xE1p, r\xF5 r\xE0ng trong d\u1EF1 \u0111\u1ECBnh chung",
      doDetail: "\u0110\u1ED9c th\xE2n n\xEAn b\u01B0\u1EDBc ra c\xE1c ho\u1EA1t \u0111\u1ED9ng c\u1ED9ng \u0111\u1ED3ng; gia \u0111\u1EA1o c\u1EA7n d\xE0nh th\u1EDDi gian ch\u1EA5t l\u01B0\u1EE3ng ban ng\xE0y/cu\u1ED1i tu\u1EA7n.",
      avoidTitle: "Tr\xE1nh \xE1p \u0111\u1EB7t quan \u0111i\u1EC3m c\xE1 nh\xE2n khi\u1EBFn ng\u01B0\u1EDDi th\u01B0\u01A1ng c\u1EA3m th\u1EA5y b\u1ECB l\u1EA5n \xE1t"
    },
    health: {
      doTitle: "Theo d\xF5i huy\u1EBFt \xE1p, tim m\u1EA1ch & b\u1EA3o v\u1EC7 th\u1ECB l\u1EF1c (h\xE0nh D\u01B0\u01A1ng H\u1ECFa)",
      doDetail: "B\u1ED5 sung n\u01B0\u1EDBc, ng\u1EE7 \u0111\u1EE7 gi\u1EA5c v\xE0 h\u1EA1n ch\u1EBF th\u1EE9c khuya gi\xFAp gi\u1EA3m n\xF3ng trong v\xE0 m\u1ECFi m\u1EAFt."
    },
    social: {
      doTitle: "T\xEDch c\u1EF1c tham gia s\u1EF1 ki\u1EC7n c\u1ED9ng \u0111\u1ED3ng, hi\u1EC7p h\u1ED9i ho\u1EB7c h\u1ED7 tr\u1EE3 ng\u01B0\u1EDDi m\u1EDBi",
      doDetail: "Th\xE1i D\u01B0\u01A1ng mang kh\xED cho \u0111i: gi\xFAp \u0111\u1EE1 ng\u01B0\u1EDDi xung quanh \u0111\xFAng c\xE1ch s\u1EBD t\u1EA1o m\u1EA1ng l\u01B0\u1EDBi \u1EE7ng h\u1ED9 b\u1EC1n l\xE2u."
    }
  },
  "V\u0169 Kh\xFAc": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 th\u1EF1c chi\u1EBFn, k\u1EF7 lu\u1EADt t\xE0i ch\xEDnh v\xE0 h\xE0nh \u0111\u1ED9ng d\u1EE9t kho\xE1t",
      doTitle: "Bi\u1EBFn k\u1EBF ho\u1EA1ch th\xE0nh k\u1EBFt qu\u1EA3 \u0111o l\u01B0\u1EDDng \u0111\u01B0\u1EE3c & si\u1EBFt ch\u1EB7t k\u1EF7 lu\u1EADt th\u1EF1c thi",
      doDetail: "V\u0169 Kh\xFAc l\xE0 ch\xEDnh t\xE0i tinh chu\u1ED9ng h\xE0nh \u0111\u1ED9ng th\u1EF1c t\u1EBF; n\u0103m nay l\xE0m th\u1EADt \u0103n th\u1EADt s\u1EBD t\xEDch l\u0169y r\xF5 r\u1EC7t.",
      avoidTitle: "Tr\xE1nh c\u1EE9ng nh\u1EAFc, kh\xF4 khan khi\u1EBFn m\u1ED1i quan h\u1EC7 xung quanh c\u0103ng th\u1EB3ng",
      avoidDetail: "T\xEDnh Kim th\u1EB3ng th\u1EAFn \u0111\xF4i l\xFAc d\u1EC5 l\xE0m ng\u01B0\u1EDDi nghe ch\u1EA1nh l\xF2ng n\u1EBFu thi\u1EBFu s\u1EF1 m\u1EC1m d\u1EBBo."
    },
    career: {
      doTitle: "T\u1EADp trung m\u1EE5c ti\xEAu doanh s\u1ED1, v\u1EADn h\xE0nh, t\xE0i ch\xEDnh ho\u1EB7c d\u1EF1 \xE1n k\u1EF9 thu\u1EADt c\u1ED1t l\xF5i",
      doDetail: "S\u1EE9c b\u1EC1n v\xE0 kh\u1EA3 n\u0103ng quy\u1EBFt \u0111o\xE1n gi\xFAp b\u1EA1n x\u1EED l\xFD d\u1EE9t \u0111i\u1EC3m nh\u1EEFng n\xFAt th\u1EAFt t\u1ED3n \u0111\u1ECDng l\xE2u ng\xE0y.",
      avoidTitle: "Kh\xF4ng x\u1EED l\xFD m\xE2u thu\u1EABn c\xF4ng s\u1EDF b\u1EB1ng th\xE1i \u0111\u1ED9 n\xF3ng n\u1EA3y m\u1ED9t m\u1EA5t m\u1ED9t c\xF2n"
    },
    wealth: {
      doTitle: "T\xE1i c\u1EA5u tr\xFAc d\xF2ng ti\u1EC1n, c\u1EAFt kho\u1EA3n chi l\xE3ng ph\xED & t\u0103ng qu\u1EF9 \u0111\u1EA7u t\u01B0 sinh l\u1EDDi",
      doDetail: "V\u0169 Kh\xFAc r\u1EA5t c\xF3 duy\xEAn v\u1EDBi th\u1EF1c nghi\u1EC7p v\xE0 t\xE0i s\u1EA3n h\u1EEFu h\xECnh khi qu\u1EA3n l\xFD ng\xE2n s\xE1ch ch\u1EB7t ch\u1EBD.",
      avoidTitle: "Tr\xE1nh g\xF3p v\u1ED1n thi\u1EBFu \u0111i\u1EC1u kho\u1EA3n tho\xE1i lui ho\u1EB7c \u0111\u1ED3ng ti\u1EC1n chung thi\u1EBFu minh b\u1EA1ch"
    },
    love: {
      doTitle: "Th\u1EC3 hi\u1EC7n t\xECnh c\u1EA3m b\u1EB1ng h\xE0nh \u0111\u1ED9ng ch\u0103m s\xF3c thi\u1EBFt th\u1EF1c & l\u1EDDi n\xF3i d\u1ECBu d\xE0ng h\u01A1n",
      doDetail: "\u0110\u1ED9c th\xE2n d\u1EC5 c\xF3 duy\xEAn qua m\xF4i tr\u01B0\u1EDDng c\xF4ng vi\u1EC7c/t\xE0i ch\xEDnh; ng\u01B0\u1EDDi c\xF3 \u0111\xF4i n\xEAn h\u1EB9n h\xF2 ri\xEAng \u0111\u1EC3 h\xE2m n\xF3ng c\u1EA3m x\xFAc.",
      avoidTitle: "Tr\xE1nh bi\u1EBFn chuy\u1EC7n ti\u1EC1n b\u1EA1c hay \u0111\xFAng\u2013sai th\xE0nh l\xFD do tranh c\xE3i trong nh\xE0"
    },
    health: {
      doTitle: "Ch\xFA \xFD h\u1EC7 h\xF4 h\u1EA5p, ph\u1EBF (ph\u1ED5i) & x\u01B0\u01A1ng kh\u1EDBp (h\xE0nh Kim)",
      doDetail: "T\u1EADp th\u1EC3 d\u1EE5c t\u0103ng dung t\xEDch ph\u1ED5i, gi\u1EEF \u1EA5m c\u1ED5 h\u1ECDng v\xE0 gi\xE3n c\u01A1 sau gi\u1EDD l\xE0m vi\u1EC7c c\u01B0\u1EDDng \u0111\u1ED9 cao."
    },
    social: {
      doTitle: "H\u1EE3p t\xE1c v\u1EDBi ng\u01B0\u1EDDi tr\u1ECDng ch\u1EEF t\xEDn, gi\u1EEF l\u1EDDi h\u1EE9a & r\xF5 r\xE0ng quy\u1EC1n l\u1EE3i ngay t\u1EEB \u0111\u1EA7u",
      doDetail: "V\u0169 Kh\xFAc h\u1EE3p c\u1ED9ng s\u1EF1 th\u1EF1c t\u1EBF, \xEDt n\xF3i nhi\u1EC1u l\xE0m v\xE0 t\xF4n tr\u1ECDng nguy\xEAn t\u1EAFc chuy\xEAn nghi\u1EC7p."
    }
  },
  "Thi\xEAn \u0110\u1ED3ng": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 ph\xFAc kh\xED \xF4n h\xF2a, ngh\u1EC7 thu\u1EADt, s\xE1ng t\u1EA1o v\xE0 h\u1ED3i ph\u1EE5c tinh th\u1EA7n",
      doTitle: "C\xE2n b\u1EB1ng gi\u1EEFa c\xF4ng vi\u1EC7c v\xE0 t\u1EADn h\u01B0\u1EDFng cu\u1ED9c s\u1ED1ng, nu\xF4i d\u01B0\u1EE1ng s\xE1ng t\u1EA1o m\u1EDBi",
      doDetail: "Thi\xEAn \u0110\u1ED3ng l\xE0 ph\xFAc tinh mang l\u1EA1i s\u1EF1 d\u1EC5 ch\u1ECBu v\xE0 qu\xFD nh\xE2n ng\u1EA7m; gi\u1EEF t\xE2m th\u01B0 th\xE1i gi\xFAp v\u1EADn m\u1EDF t\u1EF1 nhi\xEAn.",
      avoidTitle: "Tr\xE1nh \u1EF7 l\u1EA1i s\u1EF1 thu\u1EADn l\u1EE3i m\xE0 tr\xEC ho\xE3n m\u1EE5c ti\xEAu d\xE0i h\u1EA1n",
      avoidDetail: "Thi\xEAn \u0110\u1ED3ng c\u1EA7n t\u1EF1 t\u1EA1o k\u1EF7 lu\u1EADt nh\u1ECF h\u1EB1ng tu\u1EA7n \u0111\u1EC3 bi\u1EBFn \xFD t\u01B0\u1EDFng hay th\xE0nh th\xE0nh qu\u1EA3."
    },
    career: {
      doTitle: "Ph\xE1t tri\u1EC3n m\u1EA3ng d\u1ECBch v\u1EE5, gi\xE1o d\u1EE5c, ngh\u1EC7 thu\u1EADt, truy\u1EC1n th\xF4ng ho\u1EB7c ch\u0103m s\xF3c kh\xE1ch h\xE0ng",
      doDetail: "S\u1EF1 kh\xE9o l\xE9o v\xE0 th\xE1i \u0111\u1ED9 \xF4n h\xF2a gi\xFAp h\xF2a gi\u1EA3i b\u1EA5t \u0111\u1ED3ng v\xE0 gi\u1EEF ch\xE2n \u0111\u1ED1i t\xE1c d\xE0i l\xE2u.",
      avoidTitle: "Tr\xE1nh n\u1EC3 nang nh\u1EADn th\xEAm vi\u1EC7c v\u1EB7t khi\u1EBFn ti\u1EBFn \u0111\u1ED9 vi\u1EC7c ch\xEDnh ch\u1EADm l\u1EA1i"
    },
    wealth: {
      doTitle: "\u01AFu ti\xEAn ngu\u1ED3n thu \u0111\u1EC1u \u0111\u1EB7n, s\u1EA3n ph\u1EA9m/d\u1ECBch v\u1EE5 tr\u1EA3i nghi\u1EC7m & qu\u1EF9 ti\u1EBFt ki\u1EC7m t\u1EF1 \u0111\u1ED9ng",
      doDetail: "Ti\u1EC1n b\u1EA1c \u0111\u1EBFn theo h\u01B0\u1EDBng thu\u1EADn d\xF2ng khi b\u1EA1n kh\xF4ng \u0111\u1EB7t \xE1p l\u1EF1c \u0103n thua ng\u1EAFn h\u1EA1n.",
      avoidTitle: "Tr\xE1nh chi ti\xEAu mua s\u1EAFm gi\u1EA3i t\u1ECFa c\u1EA3m x\xFAc v\u01B0\u1EE3t ng\xE2n s\xE1ch th\xE1ng"
    },
    love: {
      doTitle: "T\u1EA1o kh\xF4ng gian l\xE3ng m\u1EA1n nh\u1EB9 nh\xE0ng, l\u1EAFng nghe c\u1EA3m x\xFAc v\xE0 g\u1EAFn k\u1EBFt gia \u0111\xECnh",
      doDetail: "Thi\xEAn \u0110\u1ED3ng gi\xE0u c\u1EA3m x\xFAc, r\u1EA5t thu\u1EADn h\xF2a kh\xED h\xF4n nh\xE2n ho\u1EB7c thu h\xFAt nh\xE2n duy\xEAn ch\xE2n th\xE0nh.",
      avoidTitle: "Tr\xE1nh gi\u1EADn d\u1ED7i \xE2m th\u1EA7m ho\u1EB7c n\xE9 tr\xE1nh nh\u1EEFng cu\u1ED9c trao \u0111\u1ED5i nghi\xEAm t\xFAc c\u1EA7n thi\u1EBFt"
    },
    health: {
      doTitle: "Ch\u0103m s\xF3c th\u1EADn, \u0111\u01B0\u1EDDng ti\u1EBFt ni\u1EC7u, n\u1ED9i ti\u1EBFt & c\xE2n b\u1EB1ng \u1EA9m th\u1EF1c (h\xE0nh Th\u1EE7y)",
      doDetail: "U\u1ED1ng \u0111\u1EE7 n\u01B0\u1EDBc, h\u1EA1n ch\u1EBF \u0111\u1ED3 ng\u1ECDt/m\u1EB7n qu\xE1 m\u1EE9c v\xE0 duy tr\xEC v\u1EADn \u0111\u1ED9ng v\u1EEBa s\u1EE9c."
    },
    social: {
      doTitle: "K\u1EBFt giao r\u1ED9ng m\u1EDF qua s\u1EDF th\xEDch, ngh\u1EC7 thu\u1EADt, thi\u1EC7n nguy\u1EC7n & b\u1EA1n b\xE8 l\xE2u n\u0103m",
      doDetail: "N\u0103ng l\u01B0\u1EE3ng d\u1EC5 g\u1EA7n gi\xFAp b\u1EA1n nh\u1EADn \u0111\u01B0\u1EE3c s\u1EF1 gi\xFAp \u0111\u1EE1 t\u1EF1 nhi\xEAn khi c\u1EA7n k\u1EBFt n\u1ED1i m\u1EDBi."
    }
  },
  "Li\xEAm Trinh": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 k\u1EF7 lu\u1EADt, nguy\xEAn t\u1EAFc, giao t\u1EBF chi\u1EBFn l\u01B0\u1EE3c v\xE0 \u0111\u1ED9t ph\xE1 c\xF3 ki\u1EC3m so\xE1t",
      doTitle: "Chu\u1EA9n h\xF3a quy tr\xECnh, gi\u1EEF v\u1EEFng nguy\xEAn t\u1EAFc ph\xE1p l\xFD & b\u1EE9t ph\xE1 \u0111\xFAng th\u1EDDi \u0111i\u1EC3m",
      doDetail: "Li\xEAm Trinh gi\xFAp tinh th\u1EA7n s\u1EAFc s\u1EA3o v\xE0 gi\xE0u kh\xE1t v\u1ECDng; k\u1EBFt h\u1EE3p l\xFD tr\xED v\u1EDBi th\xE1i \u0111\u1ED9 m\u1EC1m m\u1ECFng s\u1EBD sinh th\xE0nh t\u1EF1u l\u1EDBn.",
      avoidTitle: "Tr\xE1nh n\xF3ng n\u1EA3y, c\u1ED1 ch\u1EA5p ho\u1EB7c v\u01B0\u1EDBng v\xE0o r\u1EAFc r\u1ED1i gi\u1EA5y t\u1EDD/t\xECnh c\u1EA3m ph\u1EE9c t\u1EA1p",
      avoidDetail: "C\u1EA9n tr\u1ECDng m\u1ECDi ch\u1EEF k\xFD v\xE0 gi\u1EEF ranh gi\u1EDBi r\xF5 r\xE0ng trong quan h\u1EC7 c\xF4ng \u2013 t\u01B0."
    },
    career: {
      doTitle: "T\u1EADp trung ki\u1EC3m so\xE1t ch\u1EA5t l\u01B0\u1EE3ng, ph\xE1p ch\u1EBF, th\u01B0\u01A1ng m\u1EA1i, thi\u1EBFt k\u1EBF ho\u1EB7c \u0111i\u1EC1u h\xE0nh",
      doDetail: "S\u1EF1 quy\u1EBFt li\u1EC7t v\xE0 kh\u1EA3 n\u0103ng \u0111\u1ECDc t\xECnh hu\u1ED1ng gi\xFAp b\u1EA1n gi\u1EA3i quy\u1EBFt t\u1ED1t nhi\u1EC7m v\u1EE5 \u0111\xF2i h\u1ECFi chu\u1EA9n cao.",
      avoidTitle: "Kh\xF4ng ph\u1EA3n \u1EE9ng gay g\u1EAFt khi b\u1ECB g\xF3p \xFD; t\xE1ch b\u1EA1ch vi\u1EC7c c\xF4ng v\u1EDBi c\u1EA3m x\xFAc c\xE1 nh\xE2n"
    },
    wealth: {
      doTitle: "Ki\u1EC3m tra k\u1EF9 h\u1EE3p \u0111\u1ED3ng, thu\u1EBF ph\xED & \u01B0u ti\xEAn k\xEAnh \u0111\u1EA7u t\u01B0 minh b\u1EA1ch ph\xE1p l\xFD",
      doDetail: "Qu\u1EA3n tr\u1ECB r\u1EE7i ro ch\u1EB7t gi\xFAp b\u1EA3o v\u1EC7 th\xE0nh qu\u1EA3 v\xE0 n\u1EAFm b\u1EAFt c\u01A1 h\u1ED9i th\u01B0\u01A1ng m\u1EA1i gi\xE1 tr\u1ECB cao.",
      avoidTitle: "Tr\xE1nh \u0111\u1EA7u t\u01B0 theo ki\u1EC3u li\u1EC1u l\u0129nh, v\xF9ng x\xE1m ho\u1EB7c tin l\u1EDDi h\u1EE9a mi\u1EC7ng"
    },
    love: {
      doTitle: "Gi\u1EEF s\u1EF1 chung th\u1EE7y, r\xF5 r\xE0ng ranh gi\u1EDBi & tr\xF2 chuy\u1EC7n th\u1EB3ng th\u1EAFn nh\u01B0ng t\xF4n tr\u1ECDng",
      doDetail: "Li\xEAm Trinh mang s\u1EE9c h\xFAt m\u1EA1nh (th\u1EE9 \u0111\xE0o hoa); bi\u1EBFt ti\u1EBFt ch\u1EBF c\xE1i t\xF4i gi\xFAp t\xECnh c\u1EA3m s\xE2u s\u1EAFc b\u1EC1n ch\u1EB7t.",
      avoidTitle: "Tr\xE1nh ghen tu\xF4ng suy di\u1EC5n ho\u1EB7c gi\u1EEF quan h\u1EC7 m\u1EADp m\u1EDD ngo\xE0i lu\u1ED3ng"
    },
    health: {
      doTitle: "Gi\u1EEF m\xE1t gan, l\u01B0u th\xF4ng kh\xED huy\u1EBFt & h\u1EA1 h\u1ECFa tinh th\u1EA7n (h\xE0nh \xC2m H\u1ECFa)",
      doDetail: "H\u1EA1n ch\u1EBF ch\u1EA5t k\xEDch th\xEDch, ng\u1EE7 s\u1EDBm tr\u01B0\u1EDBc 23h v\xE0 t\u1EADp th\u1EC3 thao ra m\u1ED3 h\xF4i \u0111\u1EC1u \u0111\u1EB7n."
    },
    social: {
      doTitle: "X\xE2y d\u1EF1ng quan h\u1EC7 chuy\xEAn nghi\u1EC7p, s\xF2ng ph\u1EB3ng & ch\u1ECDn b\u1EA1n \u0111\u1ED3ng h\xE0nh c\xF3 nguy\xEAn t\u1EAFc",
      doDetail: "S\u1EF1 tin c\u1EADy \u0111\u1EBFn t\u1EEB vi\u1EC7c n\xF3i \u0111i \u0111\xF4i v\u1EDBi l\xE0m v\xE0 t\xF4n tr\u1ECDng ranh gi\u1EDBi \u0111\xF4i b\xEAn."
    }
  },
  "Thi\xEAn Ph\u1EE7": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 kho t\xE0ng t\xEDch l\u0169y, s\u1EF1 \u0111i\u1EC1m t\u0129nh v\xE0 b\u1EA3o to\xE0n th\xE0nh qu\u1EA3",
      doTitle: "C\u1EE7ng c\u1ED1 n\u1EC1n t\u1EA3ng v\u1EEFng ch\u1EAFc, chu\u1EA9n b\u1ECB d\u1EF1 ph\xF2ng & m\u1EDF r\u1ED9ng c\xF3 b\u1EA3o ch\u1EE9ng",
      doDetail: "Thi\xEAn Ph\u1EE7 l\xE0 sao Thi\xEAn Kh\u1ED1: v\u1EADn tr\xECnh thi\xEAn v\u1EC1 \u1ED5n \u0111\u1ECBnh, c\xE0ng chu\u1EA9n b\u1ECB k\u1EF9 h\u1EADu ph\u01B0\u01A1ng c\xE0ng th\u1EAFng ch\u1EAFc.",
      avoidTitle: "Tr\xE1nh t\xE2m l\xFD qu\xE1 an to\xE0n m\xE0 b\u1ECF l\u1EE1 b\u01B0\u1EDBc chuy\u1EC3n m\xECnh c\u1EA7n thi\u1EBFt",
      avoidDetail: "Gi\u1EEF qu\u1EF9 d\u1EF1 ph\xF2ng nh\u01B0ng v\u1EABn n\xEAn d\xE0nh m\u1ED9t ph\u1EA7n h\u1EE3p l\xFD cho h\u1ECDc h\u1ECFi v\xE0 n\xE2ng c\u1EA5p."
    },
    career: {
      doTitle: "X\xE2y d\u1EF1ng h\u1EC7 th\u1ED1ng v\u1EADn h\xE0nh b\u1EC1n v\u1EEFng, qu\u1EA3n l\xFD ngu\u1ED3n l\u1EF1c & ch\u0103m s\xF3c kh\xE1ch c\u0169",
      doDetail: "Vai tr\xF2 qu\u1EA3n tr\u1ECB, t\xE0i ch\xEDnh, b\u1EA5t \u0111\u1ED9ng s\u1EA3n ho\u1EB7c c\u1ED1 v\u1EA5n gi\u1EEF nh\u1ECBp gi\xFAp uy t\xEDn t\u0103ng \u0111\u1EC1u.",
      avoidTitle: "Tr\xE1nh tr\xEC tr\u1EC7 theo l\u1ED1i m\xF2n khi m\xF4i tr\u01B0\u1EDDng c\xF4ng vi\u1EC7c \u0111\xE3 thay \u0111\u1ED5i"
    },
    wealth: {
      doTitle: "T\u0103ng t\u1EF7 tr\u1ECDng t\xE0i s\u1EA3n t\xEDch tr\u1EEF an to\xE0n, b\u1EA5t \u0111\u1ED9ng s\u1EA3n ho\u1EB7c qu\u1EF9 d\u1EF1 ph\xF2ng",
      doDetail: "Thi\xEAn Ph\u1EE7 gi\u1EEF c\u1EE7a r\u1EA5t kh\xE9o; ph\xF9 h\u1EE3p t\xE1i \u0111\u1EA7u t\u01B0 v\xE0o t\xE0i s\u1EA3n t\u1EA1o d\xF2ng ti\u1EC1n \u1ED5n \u0111\u1ECBnh.",
      avoidTitle: "Tr\xE1nh b\u1EA3o l\xE3nh n\u1EE3 ho\u1EB7c \u0111\u1EC3 t\xE0i s\u1EA3n n\u1EB1m im m\xE0 kh\xF4ng theo d\xF5i hi\u1EC7u su\u1EA5t"
    },
    love: {
      doTitle: "Vun \u0111\u1EAFp m\xE1i \u1EA5m, ch\u0103m lo \u0111\u1EDDi s\u1ED1ng v\u1EADt ch\u1EA5t\u2013tinh th\u1EA7n v\xE0 k\u1EBFt n\u1ED1i gia \u0111\xECnh hai b\xEAn",
      doDetail: "Thi\xEAn Ph\u1EE7 \u01B0a s\u1EF1 v\u1EEFng v\xE0ng, \u1EA5m c\xFAng; c\xE1c bu\u1ED5i sum h\u1ECDp hay k\u1EBF ho\u1EA1ch nh\xE0 c\u1EEDa g\u1EAFn k\u1EBFt t\xECnh c\u1EA3m r\u1EA5t t\u1ED1t.",
      avoidTitle: "Tr\xE1nh ki\u1EC3m so\xE1t ng\u01B0\u1EDDi th\xE2n qu\xE1 k\u1EF9 khi\u1EBFn \u0111\u1ED1i ph\u01B0\u01A1ng thi\u1EBFu kh\xF4ng gian th\u1EDF"
    },
    health: {
      doTitle: "D\u01B0\u1EE1ng T\u1EF3 V\u1ECB, ki\u1EC3m so\xE1t c\xE2n n\u1EB7ng & duy tr\xEC ch\u1EBF \u0111\u1ED9 \u0103n thanh \u0111\u1EA1m (h\xE0nh D\u01B0\u01A1ng Th\u1ED5)",
      doDetail: "\u0102n ch\u1EADm nhai k\u1EF9, h\u1EA1n ch\u1EBF ti\u1EC7c t\xF9ng nhi\u1EC1u d\u1EA7u m\u1EE1 \u0111\u1EC3 b\u1EA3o v\u1EC7 d\u1EA1 d\xE0y v\xE0 chuy\u1EC3n h\xF3a."
    },
    social: {
      doTitle: "Gi\u1EEF m\u1ED1i quan h\u1EC7 \xE2n t\xECnh v\u1EDBi ng\u01B0\u1EDDi \u0111\xE1ng tin, c\u1ED9ng t\xE1c vi\xEAn l\xE2u n\u0103m",
      doDetail: "S\u1EF1 \u0111i\u1EC1m \u0111\u1EA1m v\xE0 bi\u1EBFt gi\u1EEF b\xED m\u1EADt gi\xFAp b\u1EA1n tr\u1EDF th\xE0nh ch\u1ED7 d\u1EF1a \u0111\xE1ng tin trong t\u1EADp th\u1EC3."
    }
  },
  "Th\xE1i \xC2m": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 t\xEDch l\u0169y th\u1EA7m l\u1EB7ng, \u0111i\u1EC1n s\u1EA3n, th\u1EA9m m\u1EF9 v\xE0 \u0111\u1EDDi s\u1ED1ng n\u1ED9i t\xE2m s\xE2u s\u1EAFc",
      doTitle: "\xC2m th\u1EA7m t\xEDch l\u0169y th\u1EF1c l\u1EF1c, ch\u0103m ch\xFAt nh\xE0 c\u1EEDa & \u0111\u1EA7u t\u01B0 cho chi\u1EC1u s\xE2u",
      doDetail: "Th\xE1i \xC2m l\xE0 sao T\xE0i Ph\xFA \u0111i\u1EC1n s\u1EA3n mang n\xE9t tinh t\u1EBF; ti\u1EBFn ch\u1EAFc t\u1EEBng b\u01B0\u1EDBc trong th\u1EA7m l\u1EB7ng l\u1EA1i g\u1EB7t h\xE1i b\u1EC1n.",
      avoidTitle: "Tr\xE1nh lo \xE2u th\xE1i qu\xE1 ho\u1EB7c kh\xE9p m\xECnh khi g\u1EB7p \xE1p l\u1EF1c t\xE2m l\xFD",
      avoidDetail: "Th\xE1i \xC2m nh\u1EA1y c\u1EA3m; chia s\u1EBB v\u1EDBi ng\u01B0\u1EDDi tin c\u1EADy ho\u1EB7c vi\u1EBFt nh\u1EADt k\xFD gi\xFAp t\xE2m tr\xED s\xE1ng t\u1ECF."
    },
    career: {
      doTitle: "Ph\xE1t tri\u1EC3n m\u1EA3ng t\xE0i ch\xEDnh, b\u1EA5t \u0111\u1ED9ng s\u1EA3n, thi\u1EBFt k\u1EBF, n\u1ED9i dung, gi\xE1o d\u1EE5c ho\u1EB7c ch\u0103m s\xF3c",
      doDetail: "Kh\u1EA3 n\u0103ng l\u1EAFng nghe, t\u1ED5 ch\u1EE9c h\u1EADu c\u1EA7n v\xE0 tinh t\u1EBF gi\xFAp b\u1EA1n t\u1EA1o gi\xE1 tr\u1ECB kh\xE1c bi\u1EC7t b\u1EC1n v\u1EEFng.",
      avoidTitle: "Tr\xE1nh \xF4m bu\u1ED3n phi\u1EC1n t\u1EEB chuy\u1EC7n c\xF4ng s\u1EDF v\u1EC1 nh\xE0 g\xE2y m\u1EC7t m\u1ECFi k\xE9o d\xE0i"
    },
    wealth: {
      doTitle: "T\xEDch s\u1EA3n d\xE0i h\u1EA1n, ch\u0103m ch\xFAt b\u1EA5t \u0111\u1ED9ng s\u1EA3n/n\u01A1i \u1EDF & \u0111a d\u1EA1ng thu nh\u1EADp th\u1EE5 \u0111\u1ED9ng",
      doDetail: "Th\xE1i \xC2m v\u01B0\u1EE3ng v\u1EC1 t\xE0i s\u1EA3n t\xEDch c\xF3p \u0111\u1EC1u \u0111\u1EB7n; h\u1EE3p k\u1EBF ho\u1EA1ch ti\u1EBFt ki\u1EC7m v\xE0 \u0111\u1EA7u t\u01B0 c\xF3 k\u1EF3 h\u1EA1n.",
      avoidTitle: "Tr\xE1nh \u0111\u1EA7u t\u01B0 m\u1EA1o hi\u1EC3m thi\u1EBFu d\u1EEF li\u1EC7u ho\u1EB7c chi v\xEC m\u1EC1m l\xF2ng tr\u01B0\u1EDBc l\u1EDDi n\u0103n n\u1EC9"
    },
    love: {
      doTitle: "Nu\xF4i d\u01B0\u1EE1ng s\u1EF1 d\u1ECBu d\xE0ng, th\u1EA5u hi\u1EC3u n\u1ED9i t\xE2m & t\u1EA1o kh\xF4ng gian s\u1ED1ng \u1EA5m \xE1p",
      doDetail: "R\u1EA5t thu\u1EADn vun \u0111\u1EAFp t\xECnh c\u1EA3m s\xE2u l\u1EAFng, ch\u0103m lo gia \u0111\xECnh v\xE0 ch\u1EEFa l\xE0nh hi\u1EC3u l\u1EA7m c\u0169.",
      avoidTitle: "Tr\xE1nh gi\u1EEF \u1EA5m \u1EE9c trong l\xF2ng kh\xF4ng n\xF3i khi\u1EBFn \u0111\u1ED1i ph\u01B0\u01A1ng kh\xF4ng hi\u1EC3u \u0111\u1EC3 \u0111i\u1EC1u ch\u1EC9nh"
    },
    health: {
      doTitle: "\u01AFu ti\xEAn gi\u1EA5c ng\u1EE7 s\xE2u, d\u01B0\u1EE1ng Th\u1EADn Th\u1EE7y, n\u1ED9i ti\u1EBFt & s\u1EE9c kh\u1ECFe m\u1EAFt",
      doDetail: "Gi\u1EEF ph\xF2ng ng\u1EE7 y\xEAn t\u0129nh, u\u1ED1ng tr\xE0 th\u1EA3o m\u1ED9c nh\u1EB9 bu\u1ED5i t\u1ED1i v\xE0 tr\xE1nh th\u1EE9c \u0111\xEAm k\xE9o d\xE0i."
    },
    social: {
      doTitle: "K\u1EBFt n\u1ED1i s\xE2u v\u1EDBi \xEDt ng\u01B0\u1EDDi ch\u1EA5t l\u01B0\u1EE3ng, \u0111\u1EB7c bi\u1EC7t qu\xFD nh\xE2n n\u1EEF ho\u1EB7c b\u1EA1n t\xE2m giao",
      doDetail: "S\u1EF1 tinh t\u1EBF v\xE0 ch\xE2n th\xE0nh gi\xFAp b\u1EA1n x\xE2y d\u1EF1ng m\u1EA1ng l\u01B0\u1EDBi h\u1ED7 tr\u1EE3 r\u1EA5t b\u1EC1n b\u1EC9."
    }
  },
  "Tham Lang": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 giao t\u1EBF r\u1ED9ng, \u0111a t\xE0i, kh\xE1t v\u1ECDng tr\u1EA3i nghi\u1EC7m v\xE0 n\u1EAFm b\u1EAFt xu h\u01B0\u1EDBng m\u1EDBi",
      doTitle: "Khai th\xE1c kh\u1EA3 n\u0103ng giao ti\u1EBFp, h\u1ECDc k\u1EF9 n\u0103ng m\u1EDBi & m\u1EDF r\u1ED9ng m\u1EA1ng l\u01B0\u1EDBi c\u01A1 h\u1ED9i",
      doDetail: "Tham Lang l\xE0 \u0111\u1EC7 nh\u1EA5t \u0111\xE0o hoa ki\xEAm t\xE0i ngh\u1EC7; n\u0103m nay n\u0103ng \u0111\u1ED9ng k\u1EBFt n\u1ED1i \u0111\xFAng h\u01B0\u1EDBng s\u1EBD m\u1EDF nhi\u1EC1u c\u1EEDa m\u1EDBi.",
      avoidTitle: "Tr\xE1nh ch\u1EA1y theo qu\xE1 nhi\u1EC1u th\xFA vui ho\u1EB7c ham mu\u1ED1n ng\u1EAFn h\u1EA1n l\xE0m ph\xE2n t\xE2m",
      avoidDetail: "\u0110\u1EB7t \u01B0u ti\xEAn r\xF5: vi\u1EC7c n\xE0o t\u1EA1o gi\xE1 tr\u1ECB l\xE2u d\xE0i l\xE0m tr\u01B0\u1EDBc, gi\u1EA3i tr\xED ch\u1EEBng m\u1EF1c."
    },
    career: {
      doTitle: "\u0110\u1EA9y m\u1EA1nh kinh doanh, marketing, ngo\u1EA1i giao, ngh\u1EC7 thu\u1EADt ho\u1EB7c l\u0129nh v\u1EF1c m\u1EDBi m\u1EBB",
      doDetail: "S\u1EF1 linh ho\u1EA1t v\xE0 nh\u1EA1y b\xE9n xu h\u01B0\u1EDBng gi\xFAp b\u1EA1n d\u1EC5 t\u1EA1o \u0111\u1ED9t ph\xE1 n\u1EBFu gi\u1EEF \u0111\u01B0\u1EE3c s\u1EF1 ki\xEAn tr\xEC \u0111\u1EBFn c\xF9ng.",
      avoidTitle: "Tr\xE1nh c\u1EA3 th\xE8m ch\xF3ng ch\xE1n, b\u1ECF d\u1EDF k\u1EBF ho\u1EA1ch khi s\u1EAFp t\u1EDBi giai \u0111o\u1EA1n g\u1EB7t h\xE1i"
    },
    wealth: {
      doTitle: "M\u1EDF r\u1ED9ng k\xEAnh thu t\u1EEB k\u1EF9 n\u0103ng ph\u1EE5, giao th\u01B0\u01A1ng & h\u1EE3p t\xE1c th\u01B0\u01A1ng m\u1EA1i",
      doDetail: "Ti\u1EC1n \u0111\u1EBFn t\u1EEB quan h\u1EC7 v\xE0 c\u01A1 h\u1ED9i th\u1ECB tr\u01B0\u1EDDng; c\u1EA7n t\xE1ch r\u1EA1ch r\xF2i ng\xE2n s\xE1ch \u0111\u1EA7u t\u01B0 v\u1EDBi chi ti\xEAu giao l\u01B0u.",
      avoidTitle: "Tr\xE1nh mua s\u1EAFm b\u1ED1c \u0111\u1ED3ng, ti\u1EC7c t\xF9ng qu\xE1 \u0111\xE0 ho\u1EB7c th\u1EED v\u1EADn may r\u1EE7i ro cao"
    },
    love: {
      doTitle: "\u0110\u1ED9c th\xE2n d\u1EC5 g\u1EB7p nh\xE2n duy\xEAn thu h\xFAt; c\xF3 \u0111\xF4i n\xEAn l\xE0m m\u1EDBi l\u1ECBch h\u1EB9n & gi\u1EEF l\xF2ng th\u1EE7y chung",
      doDetail: "S\u1EE9c h\u1EA5p d\u1EABn c\xE1 nh\xE2n t\u0103ng cao; h\xE3y d\xF9ng s\u1EF1 ch\xE2n th\xE0nh v\xE0 minh b\u1EA1ch \u0111\u1EC3 nu\xF4i d\u01B0\u1EE1ng m\u1ED1i quan h\u1EC7 b\u1EC1n l\xE2u.",
      avoidTitle: "Tr\xE1nh say n\u1EAFng c\u1EA3m x\xFAc nh\u1EA5t th\u1EDDi ho\u1EB7c x\xE3 giao m\u1EADp m\u1EDD g\xE2y hi\u1EC3u l\u1EA7m cho b\u1EA1n \u0111\u1EDDi"
    },
    health: {
      doTitle: "\u0110i\u1EC1u ti\u1EBFt \u0103n u\u1ED1ng ti\u1EC7c t\xF9ng, ch\u0103m s\xF3c gan (M\u1ED9c) & th\u1EADn (Th\u1EE7y)",
      doDetail: "H\u1EA1n ch\u1EBF r\u01B0\u1EE3u bia, \u0111\u1ED3 cay n\xF3ng v\xE0 gi\u1EEF l\u1ECBch v\u1EADn \u0111\u1ED9ng gi\u1EA3i ph\xF3ng n\u0103ng l\u01B0\u1EE3ng d\u01B0 th\u1EEBa."
    },
    social: {
      doTitle: "Tham gia c\u1ED9ng \u0111\u1ED3ng ngh\u1EC1 nghi\u1EC7p, s\u1EF1 ki\u1EC7n k\u1EBFt n\u1ED1i & x\xE2y d\u1EF1ng nh\xE2n hi\u1EC7u cu\u1ED1n h\xFAt",
      doDetail: "L\u1EE3i th\u1EBF \u0103n n\xF3i v\xE0 n\u1EAFm b\u1EAFt t\xE2m l\xFD ng\u01B0\u1EDDi \u0111\u1ED1i di\u1EC7n gi\xFAp b\u1EA1n k\u1EBFt b\u1EA1n nhanh \u1EDF nhi\u1EC1u t\u1EA7ng l\u1EDBp."
    }
  },
  "C\u1EF1 M\xF4n": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 kh\u1EA9u t\xE0i, nghi\xEAn c\u1EE9u chuy\xEAn s\xE2u, minh b\u1EA1ch ch\u1EE9ng c\u1EE9 v\xE0 h\xF3a gi\u1EA3i th\u1ECB phi",
      doTitle: "D\xF9ng l\u1EDDi n\xF3i thuy\u1EBFt ph\u1EE5c c\xF3 c\u0103n c\u1EE9, \u0111\xE0o s\xE2u chuy\xEAn m\xF4n & ki\u1EC3m ch\u1EE9ng th\xF4ng tin",
      doDetail: "C\u1EF1 M\xF4n bi\u1EBFn \xE1p l\u1EF1c th\xE0nh s\u1EE9c b\u1EADt khi b\u1EA1n chu\u1EA9n b\u1ECB d\u1EEF li\u1EC7u k\u1EF9 c\xE0ng v\xE0 giao ti\u1EBFp \u0111i\u1EC1m t\u0129nh.",
      avoidTitle: "Tr\xE1nh tranh lu\u1EADn th\u1EAFng thua b\u1EB1ng l\u1EDDi ho\u1EB7c tin l\u1EDDi \u0111\u1ED3n ch\u01B0a x\xE1c th\u1EF1c",
      avoidDetail: "M\u1ECDi th\u1ECFa thu\u1EADn quan tr\u1ECDng n\xEAn ghi nh\u1EADn b\u1EB1ng v\u0103n b\u1EA3n/email r\xF5 r\xE0ng."
    },
    career: {
      doTitle: "Ph\xE1t huy th\u1EBF m\u1EA1nh gi\u1EA3ng d\u1EA1y, lu\u1EADt, t\u01B0 v\u1EA5n, ph\xE2n t\xEDch, vi\u1EBFt l\xE1ch ho\u1EB7c th\u01B0\u01A1ng l\u01B0\u1EE3ng",
      doDetail: "Kh\u1EA3 n\u0103ng nh\xECn ra k\u1EBD h\u1EDF v\u1EA5n \u0111\u1EC1 gi\xFAp b\u1EA1n x\u1EED l\xFD xu\u1EA5t s\u1EAFc c\xE1c c\xF4ng vi\u1EC7c \u0111\xF2i h\u1ECFi s\u1EF1 ch\u1EB7t ch\u1EBD.",
      avoidTitle: "Kh\xF4ng tham gia b\xE0n t\xE1n chuy\u1EC7n n\u1ED9i b\u1ED9 c\xF4ng s\u1EDF hay n\xF3i l\u1EDDi thi\u1EBFu c\xE2n nh\u1EAFc"
    },
    wealth: {
      doTitle: "Ki\u1EBFm ti\u1EC1n t\u1EEB tri th\u1EE9c, \u0111\xE0m ph\xE1n gi\xE1 tr\u1ECB & ki\u1EC3m tra k\u1EF9 \u0111i\u1EC1u kho\u1EA3n t\xE0i ch\xEDnh",
      doDetail: "S\u1EF1 c\u1EA9n tr\u1ECDng t\u1EEBng con s\u1ED1 gi\xFAp tr\xE1nh th\u1EA5t tho\xE1t v\xE0 n\xE2ng hi\u1EC7u qu\u1EA3 h\u1EE3p \u0111\u1ED3ng.",
      avoidTitle: "Tr\xE1nh k\xFD gi\u1EA5y b\u1EA3o l\xE3nh, h\u1EE3p \u0111\u1ED3ng m\u1EDD m\u1ECBt ho\u1EB7c tranh ch\u1EA5p ti\u1EC1n b\u1EA1c qua mi\u1EC7ng"
    },
    love: {
      doTitle: "L\u1EAFng nghe tr\u1ECDn v\u1EB9n tr\u01B0\u1EDBc khi ph\u1EA3n h\u1ED3i, n\xF3i l\u1EDDi ghi nh\u1EADn thay v\xEC soi x\xE9t l\u1ED7i nh\u1ECF",
      doDetail: "Giao ti\u1EBFp ch\xE2n th\xE0nh x\xF3a tan nghi ng\u1EDD; chia s\u1EBB s\xE2u gi\xFAp hai ng\u01B0\u1EDDi hi\u1EC3u suy ngh\u0129 th\u1EADt c\u1EE7a nhau.",
      avoidTitle: "Tr\xE1nh nh\u1EAFc l\u1EA1i chuy\u1EC7n c\u0169 hay d\xF9ng l\u1EDDi s\u1EAFc b\xE9n l\xE0m t\u1ED5n th\u01B0\u01A1ng nhau khi n\xF3ng gi\u1EADn"
    },
    health: {
      doTitle: "Ch\xFA \xFD ti\xEAu h\xF3a (D\u1EA1 d\xE0y), h\xF4 h\u1EA5p\u2013h\u1ECDng & gi\u1EA3i t\u1ECFa \xE2u lo n\u1ED9i t\xE2m",
      doDetail: "Tr\xE1nh suy ngh\u0129 mi\xEAn man tr\u01B0\u1EDBc gi\u1EDD ng\u1EE7; gi\u1EEF ch\u1EBF \u0111\u1ED9 \u0103n \u1EA5m, nh\u1EB9 v\xE0 \u0111\u1EC1u b\u1EEFa."
    },
    social: {
      doTitle: "Ch\u1ECDn b\u1EA1n hi\u1EC3u chuy\u1EC7n, giao ti\u1EBFp r\xF5 r\xE0ng k\u1EF3 v\u1ECDng & gi\u1EEF ch\u1EEF t\xEDn l\u1EDDi n\xF3i",
      doDetail: "N\xF3i \xEDt h\u01A1n m\u1ED9t nh\u1ECBp v\xE0 h\u1ECFi r\xF5 ng\u1EEF c\u1EA3nh gi\xFAp gi\u1EA3m 90% hi\u1EC3u l\u1EA7m kh\xF4ng \u0111\xE1ng c\xF3."
    }
  },
  "Thi\xEAn T\u01B0\u1EDBng": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 \u1EA5n t\xEDn, \u0111i\u1EC1u h\xF2a l\u1EE3i \xEDch, uy t\xEDn ph\u1EE5ng s\u1EF1 v\xE0 b\u1EA3o ch\u1EE9ng tr\xE1ch nhi\u1EC7m",
      doTitle: "Gi\u1EEF chu\u1EA9n m\u1EF1c \u1EE9ng x\u1EED, l\xE0m c\u1EA7u n\u1ED1i tin c\u1EADy & ho\xE0n thi\u1EC7n th\u1EE7 t\u1EE5c chuy\xEAn nghi\u1EC7p",
      doDetail: "Thi\xEAn T\u01B0\u1EDBng mang phong th\xE1i c\xF4ng b\u1EB1ng v\xE0 \u0111\xE1ng tin c\u1EADy; \u0111\u1EE9ng \u1EDF v\u1ECB tr\xED \u0111i\u1EC1u ph\u1ED1i s\u1EBD g\u1EB7t uy t\xEDn cao.",
      avoidTitle: "Tr\xE1nh \xF4m gi\xF9m tr\xE1ch nhi\u1EC7m ph\xE1p l\xFD hay b\u1EA3o l\xE3nh h\u1ED9 ng\u01B0\u1EDDi kh\xE1c",
      avoidDetail: "Thi\u1EC7n t\xE2m gi\xFAp ng\u01B0\u1EDDi nh\u01B0ng v\u1EABn ph\u1EA3i gi\u1EEF ranh gi\u1EDBi quy tr\xECnh v\xE0 gi\u1EA5y t\u1EDD."
    },
    career: {
      doTitle: "Ph\xE1t tri\u1EC3n vai tr\xF2 qu\u1EA3n l\xFD trung c\u1EA5p/c\u1EA5p cao, nh\xE2n s\u1EF1, \u0111i\u1EC1u ph\u1ED1i ho\u1EB7c \u0111\u1ED1i t\xE1c tin c\u1EADy",
      doDetail: "S\u1EF1 \u0111i\u1EC1m \u0111\u1EA1m, l\u1ECBch thi\u1EC7p v\xE0 t\u1ED5 ch\u1EE9c b\xE0i b\u1EA3n gi\xFAp b\u1EA1n \u0111\u01B0\u1EE3c giao vi\u1EC7c quan tr\u1ECDng.",
      avoidTitle: "Tr\xE1nh thi\u1EBFu quy\u1EBFt \u0111o\xE1n v\xEC mu\u1ED1n l\xE0m h\xE0i l\xF2ng t\u1EA5t c\u1EA3 m\u1ECDi ph\xEDa c\xF9ng l\xFAc"
    },
    wealth: {
      doTitle: "T\xE0i l\u1ED9c g\u1EAFn v\u1EDBi l\u01B0\u01A1ng th\u01B0\u1EDFng \u1ED5n \u0111\u1ECBnh, h\u1EE3p \u0111\u1ED3ng chu\u1EA9n ch\u1EC9nh & t\xEDch l\u0169y b\u1EC1n",
      doDetail: "Qu\u1EA3n l\xFD h\xF3a \u0111\u01A1n, thu\u1EBF v\xE0 t\xE0i s\u1EA3n c\xF3 gi\u1EA5y t\u1EDD r\xF5 r\xE0ng gi\xFAp d\xF2ng ti\u1EC1n an to\xE0n.",
      avoidTitle: "Tuy\u1EC7t \u0111\u1ED1i tr\xE1nh \u0111\u1EE9ng t\xEAn vay m\u01B0\u1EE3n ho\u1EB7c k\xFD b\u1EA3o l\xE3nh t\xE0i ch\xEDnh cho ng\u01B0\u1EDDi kh\xE1c"
    },
    love: {
      doTitle: "Gi\u1EEF t\xE1c phong quan t\xE2m chu \u0111\xE1o, \u0111\u1ED3ng h\xE0nh b\xECnh \u0111\u1EB3ng & t\xF4n tr\u1ECDng gia \u0111\xECnh hai b\xEAn",
      doDetail: "Thi\xEAn T\u01B0\u1EDBng r\u1EA5t coi tr\u1ECDng h\xECnh \u1EA3nh v\xE0 s\u1EF1 \u1ED5n \u0111\u1ECBnh; ch\u0103m ch\xFAt nh\u1EEFng nghi th\u1EE9c nh\u1ECF gi\xFAp t\xECnh c\u1EA3m b\u1EC1n l\xE2u.",
      avoidTitle: "Tr\xE1nh v\xEC gi\u1EEF th\u1EC3 di\u1EC7n b\xEAn ngo\xE0i m\xE0 n\xE9n b\u1EA5t \u1ED5n th\u1EADt trong m\u1ED1i quan h\u1EC7"
    },
    health: {
      doTitle: "Ch\u0103m s\xF3c da li\u1EC5u, th\u1EADn\u2013b\xE0i ti\u1EBFt (h\xE0nh D\u01B0\u01A1ng Th\u1EE7y) & gi\u1EEF m\xF4i tr\u01B0\u1EDDng s\u1ED1ng s\u1EA1ch g\u1ECDn",
      doDetail: "U\u1ED1ng \u0111\u1EE7 n\u01B0\u1EDBc, gi\u1EEF v\u1EC7 sinh h\xF4 h\u1EA5p v\xE0 c\xE2n b\u1EB1ng gi\u1EDD ngh\u1EC9 tr\u01B0a."
    },
    social: {
      doTitle: "L\xE0m c\u1EA7u n\u1ED1i uy t\xEDn gi\u1EEFa c\xE1c nh\xF3m b\u1EA1n h\u1EEFu, \u0111\u1ED3ng nghi\u1EC7p & \u0111\u1ED1i t\xE1c",
      doDetail: "Phong th\xE1i l\u1ECBch s\u1EF1 v\xE0 bi\u1EBFt gi\u1EEF l\u1EDDi h\u1EE9a gi\xFAp b\u1EA1n \u0111\u01B0\u1EE3c nhi\u1EC1u ng\u01B0\u1EDDi k\xEDnh tr\u1ECDng."
    }
  },
  "Thi\xEAn L\u01B0\u01A1ng": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 \u1EA5m tinh che ch\u1EDF, gi\u1EA3i \xE1ch, chu\u1EA9n m\u1EF1c \u0111\u1EA1o l\xFD v\xE0 s\u1EF1 th\xF4ng tu\u1EC7 t\u1EEBng tr\u1EA3i",
      doTitle: "L\xE0m vi\u1EC7c t\u1EED t\u1EBF b\u1EC1n b\u1EC9, t\xECm ki\u1EBFm c\u1ED1 v\u1EA5n gi\xE0u kinh nghi\u1EC7m & gi\u1EEF t\xE2m an nhi\xEAn",
      doDetail: "Thi\xEAn L\u01B0\u01A1ng l\xE0 sao che ch\u1EDF h\xF3a gi\u1EA3i; \u0111i \u0111\xFAng chu\u1EA9n m\u1EF1c \u0111\u1EA1o \u0111\u1EE9c v\xE0 gi\u1EEF t\u1EA7m nh\xECn d\xE0i h\u1EA1n s\u1EBD h\xF3a d\u1EEF th\xE0nh l\xE0nh.",
      avoidTitle: "Tr\xE1nh t\u1ECF ra gi\u1EA3ng gi\u1EA3i qu\xE1 nhi\u1EC1u ho\u1EB7c lo l\u1EAFng h\u1ED9 chuy\u1EC7n ngo\xE0i t\u1EA7m ki\u1EC3m so\xE1t",
      avoidDetail: "Gi\xFAp ng\u01B0\u1EDDi b\u1EB1ng g\u1EE3i \xFD ch\xE2n th\xE0nh thay v\xEC \xE1p \u0111\u1EB7t chu\u1EA9n m\u1EF1c c\u1EE7a m\xECnh."
    },
    career: {
      doTitle: "H\u1EE3p ng\xE0nh gi\xE1o d\u1EE5c, y t\u1EBF, ki\u1EC3m to\xE1n, gi\xE1m s\xE1t, t\u01B0 v\u1EA5n ho\u1EB7c chuy\xEAn gia l\xE2u n\u0103m",
      doDetail: "Th\u1EBF m\u1EA1nh chi\u1EC1u s\xE2u kinh nghi\u1EC7m v\xE0 s\u1EF1 \u0111i\u1EC1m t\u0129nh gi\xFAp b\u1EA1n x\u1EED l\xFD kh\u1EE7ng ho\u1EA3ng r\u1EA5t t\u1ED1t.",
      avoidTitle: "Tr\xE1nh qu\xE1 b\u1EA3o th\u1EE7 tr\u01B0\u1EDBc ph\u01B0\u01A1ng ph\xE1p m\u1EDBi c\u1EE7a \u0111\u1ED3ng nghi\u1EC7p tr\u1EBB"
    },
    wealth: {
      doTitle: "T\xEDch l\u0169y ch\u1EAFc ch\u1EAFn, ch\xFA tr\u1ECDng b\u1EA3o hi\u1EC3m/d\u1EF1 ph\xF2ng & t\xE0i s\u1EA3n ph\u1EE5c v\u1EE5 an c\u01B0",
      doDetail: "Kh\xF4ng ham l\u1EE3i nhu\u1EADn b\u1EA5t th\u01B0\u1EDDng; thu nh\u1EADp v\u1EEFng t\u1EEB chuy\xEAn m\xF4n v\xE0 ph\xFAc h\u1EADu t\u1EA1o ngu\u1ED3n l\u1ED9c b\u1EC1n.",
      avoidTitle: "Tr\xE1nh tham gia k\xE8o \u0111\u1EA7u c\u01A1 nhanh ho\u1EB7c m\u1EA1o hi\u1EC3m v\u1ED1n d\u01B0\u1EE1ng l\xE3o/d\u1EF1 ph\xF2ng"
    },
    love: {
      doTitle: "Bao dung, n\xE2ng \u0111\u1EE1 tinh th\u1EA7n l\u1EABn nhau & ch\u0103m lo n\u1EBFp nh\xE0 \u1EA5m \xEAm",
      doDetail: "\u0110\u1ED9c th\xE2n d\u1EC5 g\u1EB7p ng\u01B0\u1EDDi ch\xEDn ch\u1EAFn, bi\u1EBFt quan t\xE2m; c\xF3 \u0111\xF4i t\u0103ng s\u1EF1 th\u1EA5u hi\u1EC3u qua ch\u0103m s\xF3c s\u1EE9c kh\u1ECFe c\xF9ng nhau.",
      avoidTitle: "Tr\xE1nh n\xF3i chuy\u1EC7n v\u1EDBi b\u1EA1n \u0111\u1EDDi theo t\xF4ng gi\xE1o hu\u1EA5n hay nh\u1EAFc l\u1ED7i qu\xE1 kh\u1EE9"
    },
    health: {
      doTitle: "Ch\u0103m s\xF3c T\u1EF3 V\u1ECB (h\u1EC7 ti\xEAu h\xF3a), c\u1ED9t s\u1ED1ng & duy tr\xEC th\xF3i quen d\u01B0\u1EE1ng sinh",
      doDetail: "Thi\xEAn L\u01B0\u01A1ng r\u1EA5t h\u1EE3p thi\u1EC1n nh\u1EB9, kh\xED c\xF4ng, \u0111i b\u1ED9 s\xE1ng v\xE0 ki\u1EC3m tra s\u1EE9c kh\u1ECFe \u0111\u1ECBnh k\u1EF3."
    },
    social: {
      doTitle: "G\u1EA7n g\u0169i b\u1EADc tr\u01B0\u1EDFng b\u1ED1i, th\u1EA7y c\xF4, mentor & tham gia vi\u1EC7c thi\u1EC7n l\xE0nh",
      doDetail: "Qu\xFD nh\xE2n c\u1EE7a Thi\xEAn L\u01B0\u01A1ng th\u01B0\u1EDDng l\xE0 ng\u01B0\u1EDDi l\u1EDBn tu\u1ED5i h\u01A1n ho\u1EB7c gi\xE0u tr\u1EA3i nghi\u1EC7m s\u1ED1ng."
    }
  },
  "Th\u1EA5t S\xE1t": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 b\u1EA3n l\u0129nh ti\xEAn phong, c\u1EA3i c\xE1ch m\u1EA1nh m\u1EBD v\xE0 t\u1EF1 l\u1EF1c v\u01B0\u1EE3t ng\u01B0\u1EE1ng",
      doTitle: "D\xE1m c\u1EAFt b\u1ECF vi\u1EC7c k\xE9m hi\u1EC7u qu\u1EA3, d\u1ED3n l\u1EF1c v\xE0o m\u1EE5c ti\xEAu m\u0169i nh\u1ECDn & r\xE8n th\u1EC3 l\u1EF1c",
      doDetail: "Th\u1EA5t S\xE1t mang kh\xED ph\xE1ch \u0111\u1ED9t ph\xE1; khi c\xF3 m\u1EE5c ti\xEAu r\xF5 v\xE0 k\u1EF7 lu\u1EADt th\xE9p, b\u1EA1n v\u01B0\u1EE3t th\u1EED th\xE1ch r\u1EA5t nhanh.",
      avoidTitle: "Tr\xE1nh quy\u1EBFt \u0111\u1ECBnh n\xF3ng v\u1ED9i trong c\u01A1n b\u1EE9c x\xFAc ho\u1EB7c \u0111i \u0111\u01B0\u1EDDng t\u1EAFt r\u1EE7i ro",
      avoidDetail: "Lu\xF4n ki\u1EC3m tra ph\u01B0\u01A1ng \xE1n d\u1EF1 ph\xF2ng tr\u01B0\u1EDBc khi xoay tr\u1EE5c l\u1EDBn."
    },
    career: {
      doTitle: "Nh\u1EADn d\u1EF1 \xE1n kh\xF3, m\u1EDF th\u1ECB tr\u01B0\u1EDDng m\u1EDBi, t\xE1i c\u1EA5u tr\xFAc ho\u1EB7c n\xE2ng c\u1EA5p quy tr\xECnh",
      doDetail: "Kh\u1EA3 n\u0103ng ch\u1ECBu \xE1p l\u1EF1c cao gi\xFAp b\u1EA1n t\u1ECFa s\xE1ng \u1EDF nh\u1EEFng b\xE0i to\xE1n c\u1EA7n ng\u01B0\u1EDDi d\xE1m l\xE0m th\u1EADt.",
      avoidTitle: "Tr\xE1nh xung \u0111\u1ED9t tr\u1EF1c di\u1EC7n v\u1EDBi c\u1EA5p tr\xEAn/\u0111\u1ED3ng nghi\u1EC7p khi b\u1EA5t \u0111\u1ED3ng c\xE1ch l\xE0m"
    },
    wealth: {
      doTitle: "Qu\u1EA3n tr\u1ECB ti\u1EC1n theo t\u1EEBng chi\u1EBFn d\u1ECBch r\xF5 r\xE0ng, tr\xEDch l\u1EADp qu\u1EF9 ph\xF2ng r\u1EE7i ro tr\u01B0\u1EDBc",
      doDetail: "D\xF2ng ti\u1EC1n Th\u1EA5t S\xE1t hay l\xEAn xu\u1ED1ng theo nh\u1ECBp d\u1EF1 \xE1n; bi\u1EBFt ch\u1ED1t l\u1EDDi \u0111\xFAng l\xFAc gi\xFAp gi\u1EEF tr\u1ECDn th\xE0nh qu\u1EA3.",
      avoidTitle: "Kh\xF4ng t\u1EA5t tay to\xE0n b\u1ED9 v\u1ED1n v\xE0o m\u1ED9t th\u01B0\u01A1ng v\u1EE5 \u0111\u01A1n l\u1EBB ho\u1EB7c vay n\xF3ng"
    },
    love: {
      doTitle: "H\u1ECDc c\xE1ch h\u1EA1 gi\u1ECDng m\u1EC1m m\u1ECFng, chia s\u1EBB \xE1p l\u1EF1c th\u1EADt thay v\xEC g\u1ED3ng m\xECnh m\u1ED9t m\xECnh",
      doDetail: "S\u1EF1 ch\xE2n th\xE0nh v\xE0 chung th\u1EE7y sau v\u1EBB ngo\xE0i m\u1EA1nh m\u1EBD s\u1EBD khi\u1EBFn \u0111\u1ED1i ph\u01B0\u01A1ng tin c\u1EADy s\xE2u s\u1EAFc.",
      avoidTitle: "Tr\xE1nh n\xF3i l\u1EDDi chia tay hay bu\xF4ng c\xE2u d\u1EE9t kho\xE1t l\xFAc \u0111ang n\xF3ng \u0111\u1EA7u"
    },
    health: {
      doTitle: "B\u1EA3o v\u1EC7 h\xF4 h\u1EA5p, ph\u1ED5i (Kim), x\u01B0\u01A1ng kh\u1EDBp & ch\xFA \xFD an to\xE0n khi \u0111i l\u1EA1i/v\u1EADn \u0111\u1ED9ng m\u1EA1nh",
      doDetail: "Kh\u1EDFi \u0111\u1ED9ng k\u1EF9 tr\u01B0\u1EDBc khi t\u1EADp th\u1EC3 thao v\xE0 gi\u1EEF t\xE2m b\xECnh t\u0129nh khi l\xE1i xe."
    },
    social: {
      doTitle: "K\u1EBFt giao ng\u01B0\u1EDDi th\u1EB3ng th\u1EAFn, tr\u1ECDng ngh\u0129a kh\xED & s\u1EB5n s\xE0ng h\xE0nh \u0111\u1ED9ng c\xF9ng nhau",
      doDetail: "Tr\xE1nh m\xF4i tr\u01B0\u1EDDng nhi\u1EC1u l\u1EDDi b\xE0n t\xE1n; m\xF4i tr\u01B0\u1EDDng th\u1EF1c chi\u1EBFn s\u1EBD cho b\u1EA1n \u0111\u1ED3ng \u0111\u1ED9i ch\u1EA5t l\u01B0\u1EE3ng."
    }
  },
  "Ph\xE1 Qu\xE2n": {
    overall: {
      tone: "ch\u1EE7 v\u1EC1 \u0111\u1ED5i m\u1EDBi tri\u1EC7t \u0111\u1EC3, ph\xE1 c\u0169 l\u1EADp m\u1EDBi v\xE0 s\xE1ng t\u1EA1o ti\xEAn phong",
      doTitle: "Ch\u1EE7 \u0111\u1ED9ng l\xE0m m\u1EDBi b\u1EA3n th\xE2n, c\u1EA3i t\u1ED5 th\xF3i quen c\u0169 & th\u1EED nghi\u1EC7m h\u01B0\u1EDBng \u0111i kh\u1EA3 thi",
      doDetail: "Ph\xE1 Qu\xE2n th\xFAc \u0111\u1EA9y thay \u0111\u1ED5i; ch\u1EE7 \u0111\u1ED9ng \u0111\u1ED5i m\u1EDBi c\xF3 l\u1ED9 tr\xECnh t\u1ED1t h\u01A1n nhi\u1EC1u so v\u1EDBi b\u1ECB ho\xE0n c\u1EA3nh \xE9p \u0111\u1ED5i.",
      avoidTitle: "Tr\xE1nh \u0111\u1EADp b\u1ECF n\u1EC1n t\u1EA3ng c\u0169 khi ph\u01B0\u01A1ng \xE1n thay th\u1EBF ch\u01B0a v\u1EADn h\xE0nh th\u1EED",
      avoidDetail: "M\u1ECDi thay \u0111\u1ED5i l\u1EDBn n\xEAn th\u1EF1c hi\u1EC7n theo t\u1EEBng giai \u0111o\u1EA1n ki\u1EC3m ch\u1EE9ng \u0111\u01B0\u1EE3c."
    },
    career: {
      doTitle: "Kh\u1EDFi \u0111\u1ED9ng s\u1EA3n ph\u1EA9m m\u1EDBi, chuy\u1EC3n \u0111\u1ED5i m\xF4 h\xECnh, s\xE1ng t\u1EA1o n\u1ED9i dung ho\u1EB7c k\u1EF9 thu\u1EADt",
      doDetail: "Ph\xE1 Qu\xE2n r\u1EA5t gi\u1ECFi khai ph\xE1 t\u1EEB s\u1ED1 0 v\xE0 t\u1EA1o d\u1EA5u \u1EA5n ri\xEAng kh\xE1c bi\u1EC7t v\u1EDBi s\u1ED1 \u0111\xF4ng.",
      avoidTitle: "Tr\xE1nh ngh\u1EC9 vi\u1EC7c \u0111\u1ED9t ng\u1ED9t hay thay \u0111\u1ED5i h\u01B0\u1EDBng \u0111i li\xEAn t\u1EE5c l\xE0m hao m\xF2n uy t\xEDn"
    },
    wealth: {
      doTitle: "Lu\xE2n chuy\u1EC3n v\u1ED1n c\xF3 m\u1EE5c \u0111\xEDch, \u0111\u1EA7u t\u01B0 v\xE0o c\xF4ng c\u1EE5/k\u1EF9 n\u0103ng t\u1EA1o thu nh\u1EADp m\u1EDBi",
      doDetail: "Chi ti\xEAu theo ng\xE2n s\xE1ch \u0111\u1ED5i m\u1EDBi c\xF3 tr\u1EA7n c\u1EE5 th\u1EC3 gi\xFAp bi\u1EBFn kho\u1EA3n chi th\xE0nh \u0111\xF2n b\u1EA9y sinh l\u1EDDi.",
      avoidTitle: "Tr\xE1nh mua s\u1EAFm theo h\u1EE9ng th\xFA m\u1EDBi m\u1EBB ho\u1EB7c th\xE1o v\u1ED1n d\u1EF1 ph\xF2ng cho \xFD t\u01B0\u1EDFng ch\u01B0a test"
    },
    love: {
      doTitle: "C\xF9ng nhau l\xE0m m\u1EDBi tr\u1EA3i nghi\u1EC7m s\u1ED1ng, chuy\u1EC3n h\xF3a th\xF3i quen g\xE2y nh\xE0m ch\xE1n",
      doDetail: "\u0110\u1ED9c th\xE2n d\u1EC5 c\xF3 cu\u1ED9c g\u1EB7p g\u1EE1 b\u1EA5t ng\u1EDD; ng\u01B0\u1EDDi c\xF3 \u0111\xF4i n\xEAn c\xF9ng l\xEAn d\u1EF1 \u0111\u1ECBnh c\u1EA3i thi\u1EC7n kh\xF4ng gian s\u1ED1ng.",
      avoidTitle: "Tr\xE1nh h\xE0nh x\u1EED b\u1ED1c \u0111\u1ED3ng, th\xEDch th\xEC nhi\u1EC7t t\xECnh qu\xE1 m\u1EE9c c\xF2n ch\xE1n l\u1EA1i l\u1EA1nh nh\u1EA1t"
    },
    health: {
      doTitle: "Ch\xFA \xFD th\u1EADn\u2013b\xE0i ti\u1EBFt (h\xE0nh Th\u1EE7y), r\u0103ng x\u01B0\u01A1ng & \u0111i\u1EC1u ti\u1EBFt nh\u1ECBp sinh h\u1ECDc th\u1EA5t th\u01B0\u1EDDng",
      doDetail: "Gi\u1EEF gi\u1EDD ng\u1EE7 c\u1ED1 \u0111\u1ECBnh h\u01A1n v\xE0 c\u1EA9n tr\u1ECDng khi s\u1EEDa ch\u1EEFa, di chuy\u1EC3n nhi\u1EC1u."
    },
    social: {
      doTitle: "M\u1EDF l\xF2ng v\u1EDBi nh\u1EEFng nh\xF3m b\u1EA1n m\u1EDBi \u1EDF l\u0129nh v\u1EF1c s\xE1ng t\u1EA1o ho\u1EB7c ti\xEAn phong",
      doDetail: "G\xF3c nh\xECn m\u1EDBi t\u1EEB ng\u01B0\u1EDDi ngo\xE0i ng\xE0nh c\xF3 th\u1EC3 g\u1EE3i cho b\u1EA1n gi\u1EA3i ph\xE1p \u0111\u1ED9t ph\xE1."
    }
  }
};
var PALACE_MONTHLY_BLUEPRINTS = {
  M\u1EC7nh: {
    doDomain: "\u0110\u1ECBnh h\u01B0\u1EDBng b\u1EA3n th\xE2n",
    doTitle: "T\u1EF1 ch\u1EE7 s\u1EAFp x\u1EBFp l\u1EA1i m\u1EE5c ti\xEAu c\xE1 nh\xE2n & t\u1EADp trung v\xE0o vi\u1EC7c quan tr\u1ECDng nh\u1EA5t",
    doDetail: "Th\xE1ng quay v\u1EC1 cung M\u1EC7nh n\xEAn \u01B0u ti\xEAn l\xE0m ch\u1EE7 l\u1ECBch tr\xECnh, r\xE0 so\xE1t n\u0103ng l\u1EF1c c\u1ED1t l\xF5i v\xE0 gi\u1EEF nh\u1ECBp k\u1EF7 lu\u1EADt.",
    avoidDomain: "T\xE2m l\xFD & Quy\u1EBFt \u0111\u1ECBnh",
    avoidTitle: "Tr\xE1nh dao \u0111\u1ED9ng tr\u01B0\u1EDBc l\u1EDDi nh\u1EADn x\xE9t tr\xE1i chi\u1EC1u ho\u1EB7c t\u1EF1 t\u1EA1o \xE1p l\u1EF1c qu\xE1 m\u1EE9c",
    avoidDetail: "Gi\u1EEF v\u1EEFng ti\xEAu chu\u1EA9n c\xE1 nh\xE2n nh\u01B0ng linh ho\u1EA1t \u0111i\u1EC1u ch\u1EC9nh c\xE1ch l\xE0m."
  },
  "Ph\u1EE5 M\u1EABu": {
    doDomain: "Gia \u0111\xECnh & Gi\u1EA5y t\u1EDD",
    doTitle: "Quan t\xE2m b\u1EADc tr\u01B0\u1EDFng b\u1ED1i, ho\xE0n t\u1EA5t h\u1ED3 s\u01A1 h\xE0nh ch\xEDnh & h\u1ECFi \xFD ki\u1EBFn c\u1ED1 v\u1EA5n",
    doDetail: "Tr\u1EE5c Ph\u1EE5 M\u1EABu s\xE1ng cho vi\u1EC7c h\u1ECDc h\u1ECFi ng\u01B0\u1EDDi \u0111i tr\u01B0\u1EDBc, c\u1EE7ng c\u1ED1 h\u1EADu ph\u01B0\u01A1ng gia \u0111\xECnh v\xE0 x\u1EED l\xFD th\u1EE7 t\u1EE5c chu\u1EA9n ch\u1EC9nh.",
    avoidDomain: "Th\u1EE7 t\u1EE5c & Ph\u1EA3n \u1EE9ng",
    avoidTitle: "Tr\xE1nh k\xFD gi\u1EA5y t\u1EDD v\u1ED9i v\xE0ng ho\u1EB7c c\xE3i l\xFD gay g\u1EAFt v\u1EDBi ng\u01B0\u1EDDi l\u1EDBn / c\u1EA5p tr\xEAn",
    avoidDetail: "Ki\u1EC3m tra k\u1EF9 \u0111i\u1EC1u kho\u1EA3n v\xE0 gi\u1EEF th\xE1i \u0111\u1ED9 c\u1EA7u th\u1ECB khi trao \u0111\u1ED5i."
  },
  "Ph\xFAc \u0110\u1EE9c": {
    doDomain: "Tinh th\u1EA7n & Chi\u1EC1u s\xE2u",
    doTitle: "D\xE0nh th\u1EDDi gian t\xE1i t\u1EA1o n\u1ED9i l\u1EF1c, \u0111\u1ECDc s\xE1ch, tri \xE2n ngu\u1ED3n c\u1ED9i & nu\xF4i d\u01B0\u1EE1ng b\xECnh an",
    doDetail: "Cung Ph\xFAc \u0110\u1EE9c v\u01B0\u1EE3ng khi b\u1EA1n ch\u1EADm l\u1EA1i m\u1ED9t nh\u1ECBp \u0111\u1EC3 l\u1ECDc nhi\u1EC5u t\xE2m tr\xED v\xE0 l\u1EADp k\u1EBF ho\u1EA1ch qu\xFD k\u1EBF ti\u1EBFp.",
    avoidDomain: "T\xE2m tr\xED & Suy t\u01B0",
    avoidTitle: "H\u1EA1n ch\u1EBF lo xa qu\xE1 m\u1EE9c hay gi\u1EEF suy ngh\u0129 ti\xEAu c\u1EF1c k\xE9o d\xE0i m\u1ED9t m\xECnh",
    avoidDetail: "N\xEAn \u0111i b\u1ED9 ngo\xE0i tr\u1EDDi ho\u1EB7c tr\xF2 chuy\u1EC7n v\u1EDBi ng\u01B0\u1EDDi \u0111\xE1ng tin."
  },
  "\u0110i\u1EC1n Tr\u1EA1ch": {
    doDomain: "Nh\xE0 c\u1EEDa & T\xEDch s\u1EA3n",
    doTitle: "S\u1EAFp x\u1EBFp kh\xF4ng gian s\u1ED1ng g\u1ECDn g\xE0ng, ki\u1EC3m tra thi\u1EBFt b\u1ECB nh\xE0 c\u1EEDa & ho\u1EA1ch \u0111\u1ECBnh t\xEDch l\u0169y",
    doDetail: "Th\xE1ng \u0110i\u1EC1n Tr\u1EA1ch r\u1EA5t h\u1EE3p t\u1ED1i \u01B0u m\xF4i tr\u01B0\u1EDDng l\xE0m vi\u1EC7c t\u1EA1i nh\xE0, b\u1EA3o tr\xEC t\xE0i s\u1EA3n ho\u1EB7c xem x\xE9t k\u1EBF ho\u1EA1ch an c\u01B0.",
    avoidDomain: "T\xE0i s\u1EA3n & Giao d\u1ECBch nh\xE0 \u0111\u1EA5t",
    avoidTitle: "Tr\xE1nh xu\u1ED1ng ti\u1EC1n mua t\xE0i s\u1EA3n gi\xE1 tr\u1ECB l\u1EDBn khi ch\u01B0a ki\u1EC3m ch\u1EE9ng \u0111\u1EE7 ph\xE1p l\xFD",
    avoidDetail: "\u0110\u1ECDc k\u1EF9 hi\u1EC7n tr\u1EA1ng v\xE0 c\xE2n \u0111\u1ED1i qu\u1EF9 d\u1EF1 ph\xF2ng tr\u01B0\u1EDBc m\u1ECDi kho\u1EA3n chi c\u1ED1 \u0111\u1ECBnh."
  },
  "Quan L\u1ED9c": {
    doDomain: "C\xF4ng vi\u1EC7c & S\u1EF1 nghi\u1EC7p",
    doTitle: "\u0110\u1EA9y m\u1EA1nh hi\u1EC7u su\u1EA5t chuy\xEAn m\xF4n, ch\u1EE7 \u0111\u1ED9ng b\xE1o c\xE1o ti\u1EBFn \u0111\u1ED9 & nh\u1EADn vi\u1EC7c tr\u1ECDng t\xE2m",
    doDetail: "Cung Quan L\u1ED9c k\xEDch ho\u1EA1t tr\u1EF1c ti\u1EBFp nh\u1ECBp s\u1EF1 nghi\u1EC7p: l\xE0m b\xE0i b\u1EA3n, r\xF5 KPI s\u1EBD t\u1EA1o d\u1EA5u \u1EA5n n\u1ED5i b\u1EADt.",
    avoidDomain: "M\xF4i tr\u01B0\u1EDDng c\xF4ng s\u1EDF",
    avoidTitle: "Tr\xE1nh \xF4m \u0111\u1ED3m vi\u1EC7c ngo\xE0i ph\u1EA1m vi ho\u1EB7c nh\u1EA3y vi\u1EC7c thi\u1EBFu ph\u01B0\u01A1ng \xE1n d\u1EF1 ph\xF2ng",
    avoidDetail: "T\u1EADp trung ho\xE0n th\xE0nh cam k\u1EBFt hi\u1EC7n c\xF3 tr\u01B0\u1EDBc khi m\u1EDF th\xEAm nh\xE1nh m\u1EDBi."
  },
  "N\xF4 B\u1ED9c": {
    doDomain: "C\u1ED9ng s\u1EF1 & M\u1EA1ng l\u01B0\u1EDBi",
    doTitle: "Ph\u1ED1i h\u1EE3p nh\u1ECBp nh\xE0ng v\u1EDBi \u0111\u1ED3ng nghi\u1EC7p, ch\u0103m s\xF3c kh\xE1ch h\xE0ng c\u0169 & m\u1EDF r\u1ED9ng b\u1EA1n h\u1EEFu",
    doDetail: "Th\xE1ng N\xF4 B\u1ED9c c\u1EA7n s\u1EE9c m\u1EA1nh t\u1EADp th\u1EC3: chia s\u1EBB th\xF4ng tin r\xF5 r\xE0ng gi\xFAp t\u0103ng hi\u1EC7u qu\u1EA3 g\u1EA5p \u0111\xF4i.",
    avoidDomain: "H\u1EE3p t\xE1c & Cho vay",
    avoidTitle: "Tr\xE1nh h\xF9n h\u1EA1p ti\u1EC1n b\u1EA1c theo n\u1EC3 nang ho\u1EB7c chia s\u1EBB b\xED m\u1EADt ri\xEAng t\u01B0 b\u1EEBa b\xE3i",
    avoidDetail: "Gi\u1EEF ranh gi\u1EDBi quy\u1EC1n l\u1EE3i minh b\u1EA1ch ngay c\u1EA3 v\u1EDBi b\u1EA1n th\xE2n."
  },
  "Thi\xEAn Di": {
    doDomain: "M\u1EDF r\u1ED9ng & Di chuy\u1EC3n",
    doTitle: "B\u01B0\u1EDBc ra kh\u1ECFi v\xF9ng quen thu\u1ED9c, \u0111i c\xF4ng t\xE1c, g\u1EB7p \u0111\u1ED1i t\xE1c m\u1EDBi & h\u1ECDc h\u1ECFi b\xEAn ngo\xE0i",
    doDetail: "Cung Thi\xEAn Di mang v\u1EADn kh\xED d\u1ECBch chuy\u1EC3n v\xE0 m\u1EDF r\u1ED9ng t\u1EA7m nh\xECn: ra ngo\xE0i giao l\u01B0u d\u1EC5 g\u1EB7p c\u01A1 h\u1ED9i t\u01B0\u01A1i m\u1EDBi.",
    avoidDomain: "\u0110i l\u1EA1i & Giao ti\u1EBFp xa",
    avoidTitle: "H\u1EA1n ch\u1EBF di chuy\u1EC3n khi m\u1EC7t m\u1ECFi ho\u1EB7c \u0111\u1EB7t ni\u1EC1m tin v\u1ED9i v\xE0o ng\u01B0\u1EDDi m\u1EDBi quen",
    avoidDetail: "Chu\u1EA9n b\u1ECB k\u1EF9 l\u1ECBch tr\xECnh, ph\u01B0\u01A1ng ti\u1EC7n v\xE0 ki\u1EC3m ch\u1EE9ng th\xF4ng tin \u0111\u1ED1i t\xE1c."
  },
  "T\u1EADt \xC1ch": {
    doDomain: "S\u1EE9c kh\u1ECFe & Ph\u1EE5c h\u1ED3i",
    doTitle: "\u01AFu ti\xEAn ng\u1EE7 \u0111\u1EE7, kh\xE1m s\u1EE9c kh\u1ECFe \u0111\u1ECBnh k\u1EF3 & d\u1ECDn s\u1EA1ch \xE1p l\u1EF1c t\u1ED3n \u0111\u1ECDng nh\u1EB9 nh\xE0ng",
    doDetail: "Th\xE1ng c\u01B0 T\u1EADt \xC1ch l\xE0 tr\u1EA1m b\u1EA3o d\u01B0\u1EE1ng t\u1EF1 nhi\xEAn gi\xFAp c\u01A1 th\u1EC3 v\xE0 tinh th\u1EA7n n\u1EA1p l\u1EA1i n\u0103ng l\u01B0\u1EE3ng s\u1EA1ch.",
    avoidDomain: "Th\u1EC3 l\u1EF1c & Nh\u1ECBp sinh ho\u1EA1t",
    avoidTitle: "Kh\xF4ng th\u1EE9c khuya li\xEAn t\u1EE5c, b\u1ECF b\u1EEFa hay th\u1EED s\u1EE9c c\xE1c ho\u1EA1t \u0111\u1ED9ng m\u1EA1o hi\u1EC3m th\u1EC3 ch\u1EA5t",
    avoidDetail: "L\u1EAFng nghe t\xEDn hi\u1EC7u m\u1EC7t m\u1ECFi s\u1EDBm c\u1EE7a c\u01A1 th\u1EC3 \u0111\u1EC3 \u0111i\u1EC1u ch\u1EC9nh k\u1ECBp th\u1EDDi."
  },
  "T\xE0i B\u1EA1ch": {
    doDomain: "T\xE0i ch\xEDnh & D\xF2ng ti\u1EC1n",
    doTitle: "R\xE0 so\xE1t thu\u2013chi, th\xFAc \u0111\u1EA9y ngu\u1ED3n thu ch\xEDnh, thu h\u1ED3i c\xF4ng n\u1EE3 & t\u1ED1i \u01B0u ng\xE2n s\xE1ch",
    doDetail: "Cung T\xE0i B\u1EA1ch \u0111\u1EB7t ti\xEAu \u0111i\u1EC3m tr\u1EF1c ti\u1EBFp v\xE0o d\xF2ng ti\u1EC1n th\u1EF1c: qu\u1EA3n ch\u1EB7t \u0111\u1EA7u ra s\u1EBD gi\u1EEF l\u1ED9c \u0111\u1EA7u v\xE0o.",
    avoidDomain: "Chi ti\xEAu & R\u1EE7i ro v\u1ED1n",
    avoidTitle: "Tr\xE1nh \u0111\u1EA7u t\u01B0 l\u01B0\u1EDBt s\xF3ng, d\xF9ng \u0111\xF2n b\u1EA9y cao hay chi mua s\u1EAFm theo c\u1EA3m h\u1EE9ng",
    avoidDetail: "Gi\u1EEF nguy\xEAn t\u1EAFc d\u1EF1 ph\xF2ng 3\u20136 th\xE1ng chi ti\xEAu thi\u1EBFt y\u1EBFu."
  },
  "T\u1EED T\u1EE9c": {
    doDomain: "S\xE1ng t\u1EA1o & H\u1EADu du\u1EC7",
    doTitle: "Tri\u1EC3n khai \xFD t\u01B0\u1EDFng s\xE1ng t\u1EA1o, \u0111\xE0o t\u1EA1o \u0111\xE0n em ho\u1EB7c d\xE0nh th\u1EDDi gian cho con c\xE1i/gia \u0111\xECnh",
    doDetail: "Th\xE1ng T\u1EED T\u1EE9c thu\u1EADn gieo h\u1EA1t d\u1EF1 \xE1n m\u1EDBi, chia s\u1EBB ki\u1EBFn th\u1EE9c v\xE0 g\u1EAFn k\u1EBFt th\u1EBF h\u1EC7 tr\u1EBB.",
    avoidDomain: "C\u1EA3m x\xFAc & Tr\xE1ch nhi\u1EC7m",
    avoidTitle: "Tr\xE1nh thi\u1EBFu ki\xEAn nh\u1EABn v\u1EDBi ng\u01B0\u1EDDi \xEDt kinh nghi\u1EC7m ho\u1EB7c ch\u1EA1y theo d\u1EF1 \xE1n ng\u1EABu h\u1EE9ng",
    avoidDetail: "L\u1EADp ti\xEAu ch\xED \u0111\xE1nh gi\xE1 th\u1EF1c t\u1EBF tr\u01B0\u1EDBc khi \u0111\u1EA7u t\u01B0 c\xF4ng s\u1EE9c l\xE2u d\xE0i."
  },
  "Phu Th\xEA": {
    doDomain: "T\xECnh c\u1EA3m & \u0110\u1ED1i t\xE1c 1-1",
    doTitle: "D\xE0nh th\u1EDDi gian ch\u1EA5t l\u01B0\u1EE3ng cho ng\u01B0\u1EDDi th\u01B0\u01A1ng, l\u1EAFng nghe v\xE0 th\u1ED1ng nh\u1EA5t k\u1EBF ho\u1EA1ch chung",
    doDetail: "Th\xE1ng Phu Th\xEA l\xE0m n\u1ED5i b\u1EADt c\xE1c k\u1EBFt n\u1ED1i 1\u20131 (b\u1EA1n \u0111\u1EDDi, ng\u01B0\u1EDDi y\xEAu ho\u1EB7c \u0111\u1ED1i t\xE1c song h\xE0nh tin c\u1EADy).",
    avoidDomain: "\u1EE8ng x\u1EED t\xECnh c\u1EA3m",
    avoidTitle: "Tr\xE1nh n\xF3i l\u1EDDi n\xF3ng n\u1EA3y v\xEC t\u1EF1 \xE1i ho\u1EB7c so s\xE1nh ng\u01B0\u1EDDi th\u01B0\u01A1ng v\u1EDBi ng\u01B0\u1EDDi ngo\xE0i",
    avoidDetail: "\u01AFu ti\xEAn gi\u1EA3i quy\u1EBFt b\u1EA5t \u0111\u1ED3ng trong ng\xE0y thay v\xEC im l\u1EB7ng k\xE9o d\xE0i."
  },
  "Huynh \u0110\u1EC7": {
    doDomain: "Anh em & \u0110\u1ED3ng h\xE0nh",
    doTitle: "K\u1EBFt n\u1ED1i anh ch\u1ECB em, b\u1EA1n \u0111\u1ED3ng trang l\u1EE9a & c\u1EE7ng c\u1ED1 li\xEAn minh h\u1ED7 tr\u1EE3 l\u1EABn nhau",
    doDetail: "Cung Huynh \u0110\u1EC7 mang l\u1EA1i c\u01A1 h\u1ED9i trao \u0111\u1ED5i kinh nghi\u1EC7m th\u1EF1c t\u1EBF v\xE0 chia s\u1EBB ngu\u1ED3n l\u1EF1c c\xF9ng b\u1EA1n b\xE8 ngang h\xE0ng.",
    avoidDomain: "Ti\u1EC1n b\u1EA1c & So b\xEC",
    avoidTitle: "Tr\xE1nh \u0111\u1EC3 chuy\u1EC7n ti\u1EC1n b\u1EA1c, h\u01A1n thua nh\u1ECF l\xE0m s\u1EE9t m\u1EBB t\xECnh th\xE2n v\xE0 b\u1EA1n h\u1EEFu",
    avoidDetail: "R\xF5 r\xE0ng khi h\u1EE3p t\xE1c v\xE0 ch\xE2n th\xE0nh khi h\u1ECFi th\u0103m nhau."
  }
};
function resolvePalaceStarProfile(chart, palace) {
  if (!palace) {
    return {
      palaceName: "M\u1EC7nh",
      chiName: "",
      majorNames: [],
      majorRawLabel: "ch\xEDnh tinh trung h\xF2a",
      isBorrowed: false,
      starsText: "c\xE2n b\u1EB1ng"
    };
  }
  const cleanName = cleanPalaceName4(palace.chucNang);
  const directMajors = Array.isArray(palace.chinhTinh) ? palace.chinhTinh : [];
  if (directMajors.length > 0) {
    const cleanMajors = directMajors.map(stripStarName).filter(Boolean);
    return {
      palaceName: cleanName,
      chiName: palace.chiName || DIA_CHI[palace.chiIndex] || "",
      majorNames: cleanMajors,
      majorRawLabel: directMajors.map((s) => String(s).trim()).join(", "),
      isBorrowed: false,
      starsText: cleanMajors.join(" \xB7 ")
    };
  }
  const borrowed = Number.isInteger(palace.chiIndex) ? getBorrowedStarsForPalace(chart, palace.chiIndex) : null;
  const borrowedNames = (borrowed?.borrowedMajorNames || []).filter(Boolean);
  return {
    palaceName: cleanName,
    chiName: palace.chiName || DIA_CHI[palace.chiIndex] || "",
    majorNames: borrowedNames,
    majorRawLabel: borrowedNames.length ? `V\xF4 Ch\xEDnh Di\u1EC7u (m\u01B0\u1EE3n ${borrowedNames.join(", ")} t\u1EEB \u0111\u1ED1i cung)` : "V\xF4 Ch\xEDnh Di\u1EC7u",
    isBorrowed: borrowedNames.length > 0,
    starsText: borrowedNames.length ? `${borrowedNames.join(" \xB7 ")} (m\u01B0\u1EE3n \u0111\u1ED1i cung)` : "V\xF4 Ch\xEDnh Di\u1EC7u"
  };
}
function getStarAdvice(starName, domainId) {
  const entry = STAR_DOMAIN_ARCHETYPES[starName];
  if (!entry) return null;
  return entry[domainId] || entry.overall || null;
}
function buildMonthlyActionGuidance({
  chart,
  month,
  rotatedPalaces,
  starToPalace,
  liuYueSiHua,
  liuNianSiHua,
  extraStars,
  overlaps,
  overallScore100
}) {
  const shouldDo = [];
  const avoid = [];
  const seenDo = /* @__PURE__ */ new Set();
  const seenAvoid = /* @__PURE__ */ new Set();
  const pushDo = (item) => {
    if (!item || seenDo.has(item.key) || shouldDo.length >= 5) return;
    seenDo.add(item.key);
    shouldDo.push({
      domain: item.domain,
      title: item.title,
      detail: item.detail,
      severity: item.severity || "normal",
      evidence: item.evidence
    });
  };
  const pushAvoid = (item) => {
    if (!item || seenAvoid.has(item.key) || avoid.length >= 4) return;
    seenAvoid.add(item.key);
    avoid.push({
      domain: item.domain,
      title: item.title,
      detail: item.detail,
      severity: item.severity || "medium",
      evidence: item.evidence
    });
  };
  const lgnMenh = rotatedPalaces["LNg.M\u1EC7nh"];
  const lgnTai = rotatedPalaces["LNg.T\xE0i"];
  const lgnQuan = rotatedPalaces["LNg.Quan"];
  const lgnPhuThe = rotatedPalaces["LNg.Ph\u1ED1i"];
  const lgnPhuc = rotatedPalaces["LNg.Ph\xFAc"];
  const lgnDien = rotatedPalaces["LNg.\u0110i\u1EC1n"];
  const lgnNo = rotatedPalaces["LNg.N\xF4"];
  const lgnPhuMau = rotatedPalaces["LNg.Ph\u1EE5"];
  const roleOfChi = (chiIdx) => {
    const match = Object.entries(rotatedPalaces).find(([, p]) => p.chiIndex === chiIdx);
    return match ? match[0] : "";
  };
  const lgnLocInfo = starToPalace.get(liuYueSiHua.transforms.Loc);
  const lgnQuyenInfo = starToPalace.get(liuYueSiHua.transforms.Quyen);
  const lgnKhoaInfo = starToPalace.get(liuYueSiHua.transforms.Khoa);
  const lgnKyInfo = starToPalace.get(liuYueSiHua.transforms.Ky);
  const lgnLocRole = lgnLocInfo ? roleOfChi(lgnLocInfo.chiIndex) : "";
  const lgnQuyenRole = lgnQuyenInfo ? roleOfChi(lgnQuyenInfo.chiIndex) : "";
  const lgnKhoaRole = lgnKhoaInfo ? roleOfChi(lgnKhoaInfo.chiIndex) : "";
  const lgnKyRole = lgnKyInfo ? roleOfChi(lgnKyInfo.chiIndex) : "";
  const locTonRole = roleOfChi(extraStars.locTonChi);
  const thienMaRole = roleOfChi(extraStars.thienMaChi);
  const kinhRole = roleOfChi(extraStars.kinhDuongChi);
  const daRole = roleOfChi(extraStars.daLaChi);
  const lgnMenhClean = cleanPalaceName4(lgnMenh?.chucNang);
  const menhProfile = resolvePalaceStarProfile(chart, lgnMenh);
  const quanProfile = resolvePalaceStarProfile(chart, lgnQuan);
  const taiProfile = resolvePalaceStarProfile(chart, lgnTai);
  const phoiProfile = resolvePalaceStarProfile(chart, lgnPhuThe);
  const palaceBp = PALACE_MONTHLY_BLUEPRINTS[lgnMenhClean] || PALACE_MONTHLY_BLUEPRINTS["M\u1EC7nh"];
  if (overlaps.songLoc) {
    pushDo({
      key: "song-loc",
      domain: "T\xE0i ch\xEDnh",
      title: "\u0110\u1EA9y m\u1EA1nh kinh doanh, \u0111\xE0m ph\xE1n thu nh\u1EADp & ch\u1ED1t giao d\u1ECBch",
      detail: "C\xE1t kh\xED Song L\u1ED9c h\u1ED9i t\u1EE5 gi\xFAp d\xF2ng ti\u1EC1n v\xE0 c\u01A1 h\u1ED9i th\u01B0\u01A1ng m\u1EA1i hanh th\xF4ng h\u01A1n b\xECnh th\u01B0\u1EDDng.",
      severity: "high",
      evidence: `Song L\u1ED9c h\u1ED9i chi\u1EBFu (H\xF3a L\u1ED9c th\xE1ng t\u1EA1i sao ${liuYueSiHua.transforms.Loc} c\xF9ng L\u1ED9c T\u1ED3n)`
    });
  } else if (["LNg.T\xE0i", "LNg.\u0110i\u1EC1n", "LNg.M\u1EC7nh", "LNg.Quan"].includes(lgnLocRole)) {
    const locHuman = humanizeRotatedRole(lgnLocRole);
    pushDo({
      key: "lng-loc-tai-quan",
      domain: "T\xE0i ch\xEDnh",
      title: "Ch\u1EE7 \u0111\u1ED9ng x\xFAc ti\u1EBFn ngu\u1ED3n thu, k\xFD k\u1EBFt ho\u1EB7c m\u1EDF r\u1ED9ng kh\xE1ch h\xE0ng",
      detail: `Sao H\xF3a L\u1ED9c th\xE1ng chi\u1EBFu v\xE0o ${locHuman} (${lgnLocInfo?.palaceName}), d\u1EC5 c\xF3 l\u1ED9c t\u1EEB c\xF4ng vi\u1EC7c v\xE0 giao d\u1ECBch.`,
      severity: "high",
      evidence: `H\xF3a L\u1ED9c th\xE1ng (${liuYueSiHua.transforms.Loc}) t\u1EA1i ${locHuman}`
    });
  } else if (["LNg.T\xE0i", "LNg.M\u1EC7nh", "LNg.\u0110i\u1EC1n"].includes(locTonRole)) {
    const ltHuman = humanizeRotatedRole(locTonRole);
    pushDo({
      key: "lng-locton",
      domain: "T\xE0i ch\xEDnh",
      title: "T\xEDch l\u0169y t\xE0i s\u1EA3n, thu h\u1ED3i c\xF4ng n\u1EE3 & t\u1ED1i \u01B0u d\xF2ng ti\u1EC1n",
      detail: `Sao L\u1ED9c T\u1ED3n th\xE1ng \u0111\xF3ng t\u1EA1i ${ltHuman} mang l\u1EA1i l\u1ED9c gi\u1EEF c\u1EE7a v\xE0 ngu\u1ED3n thu \u1ED5n \u0111\u1ECBnh.`,
      severity: "normal",
      evidence: `L\u1ED9c T\u1ED3n th\xE1ng t\u1EA1i ${ltHuman} (${DIA_CHI[extraStars.locTonChi]})`
    });
  } else if (lgnLocInfo) {
    const locHuman = humanizeRotatedRole(lgnLocRole) || `cung ${lgnLocInfo.palaceName}`;
    pushDo({
      key: "lng-loc-other",
      domain: lgnLocRole === "LNg.Ph\u1ED1i" ? "T\xECnh duy\xEAn" : lgnLocRole === "LNg.Ph\xFAc" ? "S\u1EE9c kh\u1ECFe" : "Qu\xFD nh\xE2n",
      title: `M\u1EDF kh\xF3a c\u01A1 h\u1ED9i & l\u1ED9c kh\xED t\u1EEB ${locHuman}`,
      detail: `H\xF3a L\u1ED9c th\xE1ng (${liuYueSiHua.transforms.Loc}) \u0111\xF3ng t\u1EA1i ${locHuman}, thu\u1EADn l\u1EE3i c\u1EA3i thi\u1EC7n k\u1EBFt n\u1ED1i v\xE0 t\u1EA1o ngu\u1ED3n thu gi\xE1n ti\u1EBFp qua m\u1EA3ng n\xE0y.`,
      severity: "normal",
      evidence: `H\xF3a L\u1ED9c th\xE1ng (${liuYueSiHua.transforms.Loc}) t\u1EA1i ${locHuman}`
    });
  }
  if (["LNg.Quan", "LNg.M\u1EC7nh", "LNg.Di", "LNg.T\xE0i"].includes(lgnQuyenRole)) {
    const qHuman = humanizeRotatedRole(lgnQuyenRole);
    pushDo({
      key: "lng-quyen",
      domain: "C\xF4ng vi\u1EC7c",
      title: "Nh\u1EADn tr\u1ECDng tr\xE1ch, tr\xECnh b\xE0y \u0111\u1EC1 xu\u1EA5t & kh\u1EB3ng \u0111\u1ECBnh v\u1ECB th\u1EBF",
      detail: `Sao H\xF3a Quy\u1EC1n th\xE1ng nh\u1EADp ${qHuman}, thu\u1EADn l\u1EE3i d\u1EABn d\u1EAFt \u0111\u1ED9i nh\xF3m v\xE0 th\xFAc \u0111\u1EA9y ti\u1EBFn \u0111\u1ED9 c\xF4ng vi\u1EC7c.`,
      severity: "high",
      evidence: `H\xF3a Quy\u1EC1n th\xE1ng (${liuYueSiHua.transforms.Quyen}) t\u1EA1i ${qHuman}`
    });
  }
  if (["LNg.M\u1EC7nh", "LNg.Quan", "LNg.Ph\xFAc", "LNg.Ph\u1EE5", "LNg.Di"].includes(lgnKhoaRole)) {
    const kHuman = humanizeRotatedRole(lgnKhoaRole);
    pushDo({
      key: "lng-khoa",
      domain: "C\xF4ng vi\u1EC7c",
      title: "Thi c\u1EED, h\u1ECDc n\xE2ng cao chuy\xEAn m\xF4n, ho\xE0n t\u1EA5t h\u1ED3 s\u01A1 & g\u1EB7p qu\xFD nh\xE2n",
      detail: `Sao H\xF3a Khoa th\xE1ng t\u1EA1i ${kHuman} tr\u1EE3 l\u1EF1c minh m\u1EABn, x\u1EED l\xFD \xEAm xu\xF4i gi\u1EA5y t\u1EDD v\xE0 d\u1EC5 g\u1EB7p ng\u01B0\u1EDDi ch\u1EC9 d\u1EABn.`,
      severity: "normal",
      evidence: `H\xF3a Khoa th\xE1ng (${liuYueSiHua.transforms.Khoa}) t\u1EA1i ${kHuman}`
    });
  }
  if (["LNg.Di", "LNg.M\u1EC7nh", "LNg.Quan", "LNg.T\xE0i"].includes(thienMaRole)) {
    const maHuman = humanizeRotatedRole(thienMaRole);
    pushDo({
      key: "lng-thien-ma",
      domain: "Qu\xFD nh\xE2n",
      title: "C\xF4ng t\xE1c, m\u1EDF r\u1ED9ng th\u1ECB tr\u01B0\u1EDDng ngo\xE0i \u0111\u1ECBa b\xE0n ho\u1EB7c thay \u0111\u1ED5i c\xE1ch l\xE0m",
      detail: `Thi\xEAn M\xE3 th\xE1ng k\xEDch ho\u1EA1t ${maHuman}: \u0111i l\u1EA1i, g\u1EB7p g\u1EE1 \u0111\u1ED1i t\xE1c b\xEAn ngo\xE0i s\u1EBD sinh c\u01A1 h\u1ED9i m\u1EDBi.`,
      severity: "normal",
      evidence: `Thi\xEAn M\xE3 th\xE1ng t\u1EA1i ${maHuman} (${DIA_CHI[extraStars.thienMaChi]})`
    });
  }
  const loveStars = ["H\u1ED3ng Loan", "Thi\xEAn H\u1EF7", "\u0110\xE0o Hoa", "L.H\u1ED3ng Loan", "L.Thi\xEAn H\u1EF7"];
  if (loveStars.some((st) => palaceHasCleanStar(lgnPhuThe, st) || palaceHasCleanStar(lgnMenh, st))) {
    pushDo({
      key: "love-cat",
      domain: "T\xECnh duy\xEAn",
      title: "H\xE2m n\xF3ng t\xECnh c\u1EA3m, k\u1EBFt n\u1ED1i \u0111\u1ED1i t\xE1c tin c\u1EADy & tham gia giao l\u01B0u",
      detail: "C\xE1t tinh h\u1EF7 s\u1EF1 chi\u1EBFu tr\u1EE5c M\u1EC7nh\u2013Phu Th\xEA th\xE1ng n\xE0y, thu\u1EADn l\u1EE3i chia s\u1EBB v\xE0 g\u1EAFn k\u1EBFt c\xE1c m\u1ED1i quan h\u1EC7.",
      severity: "normal",
      evidence: "H\u1ED3ng Loan / Thi\xEAn H\u1EF7 / \u0110\xE0o Hoa chi\u1EBFu tr\u1EE5c M\u1EC7nh\u2013Phu Th\xEA th\xE1ng"
    });
  }
  if (menhProfile.majorNames[0]) {
    const menhStarAdv = getStarAdvice(menhProfile.majorNames[0], "overall");
    if (menhStarAdv) {
      pushDo({
        key: `star-menh-${menhProfile.majorNames[0]}`,
        domain: "T\u1ED5ng th\u1EC3",
        title: menhStarAdv.doTitle,
        detail: `${menhStarAdv.doDetail} (\u1EE8ng t\u1EA1i cung ${menhProfile.palaceName} \xB7 ${menhProfile.majorRawLabel}).`,
        severity: "normal",
        evidence: `Ch\xEDnh tinh cung ch\u1EE7 th\xE1ng: ${menhProfile.majorRawLabel}`
      });
    }
  }
  if (quanProfile.majorNames[0] && shouldDo.length < 4) {
    const quanAdv = getStarAdvice(quanProfile.majorNames[0], "career");
    if (quanAdv) {
      pushDo({
        key: `star-quan-${quanProfile.majorNames[0]}`,
        domain: "C\xF4ng vi\u1EC7c",
        title: quanAdv.doTitle,
        detail: quanAdv.doDetail,
        severity: "normal",
        evidence: `Sao ch\u1EE7 c\xF4ng vi\u1EC7c th\xE1ng: ${quanProfile.majorRawLabel}`
      });
    }
  }
  if (phoiProfile.majorNames[0] && shouldDo.length < 5) {
    const phoiAdv = getStarAdvice(phoiProfile.majorNames[0], "love");
    if (phoiAdv) {
      pushDo({
        key: `star-phoi-${phoiProfile.majorNames[0]}`,
        domain: "T\xECnh duy\xEAn",
        title: phoiAdv.doTitle,
        detail: phoiAdv.doDetail,
        severity: "normal",
        evidence: `Sao cung Phu Th\xEA th\xE1ng: ${phoiProfile.majorRawLabel}`
      });
    }
  }
  pushDo({
    key: `palace-bp-do-${lgnMenhClean}-${month}`,
    domain: palaceBp.doDomain,
    title: palaceBp.doTitle,
    detail: `${palaceBp.doDetail} (Th\xE1ng ${month} tr\u1ECDng t\xE2m ${lgnMenhClean} t\u1EA1i ${lgnMenh?.chiName || ""}).`,
    severity: overallScore100 >= 76 ? "high" : "normal",
    evidence: `Cung ch\u1EE7 th\xE1ng t\u1EA1i ${lgnMenh?.chiName || "\u2014"} (${lgnMenhClean})`
  });
  if (overlaps.kyTrungKy) {
    const kyHuman = humanizeRotatedRole(lgnKyRole) || "cung tr\u1ECDng t\xE2m";
    pushAvoid({
      key: "ky-trung-ky",
      domain: "C\u1EA3nh b\xE1o tr\u1ECDng \u0111i\u1EC3m",
      title: "Tr\xE1nh quy\u1EBFt \u0111\u1ECBnh \u0111\u1ED9t ng\u1ED9t, \u0111\u1EA7u t\u01B0 t\u1EA5t tay ho\u1EB7c tranh ch\u1EA5p th\u1EB3ng m\u1EB7t",
      detail: `Hai t\u1EA7ng H\xF3a K\u1EF5 giao xung t\u1EA1i ${kyHuman} d\u1EC5 g\xE2y hi\u1EC3u l\u1EA7m, tr\xEC tr\u1EC7 ho\u1EB7c hao t\u1ED5n ngo\xE0i d\u1EF1 ki\u1EBFn.`,
      severity: "high",
      evidence: `H\xF3a K\u1EF5 th\xE1ng (${liuYueSiHua.transforms.Ky}) g\u1EB7p H\xF3a K\u1EF5 n\u0103m (${liuNianSiHua.transforms.Ky})`
    });
  }
  const kyRoleHuman = humanizeRotatedRole(lgnKyRole);
  if (lgnKyRole === "LNg.T\xE0i" || lgnKyRole === "LNg.\u0110i\u1EC1n") {
    pushAvoid({
      key: "ky-tai-dien",
      domain: "T\xE0i ch\xEDnh",
      title: "H\u1EA1n ch\u1EBF cho vay m\u01B0\u1EE3n, \u0111\u1EA7u t\u01B0 l\u01B0\u1EDBt s\xF3ng ho\u1EB7c mua s\u1EAFm kho\u1EA3n l\u1EDBn",
      detail: `Sao H\xF3a K\u1EF5 th\xE1ng nh\u1EADp ${kyRoleHuman} c\u1EA3nh b\xE1o \xE1p l\u1EF1c d\xF2ng ti\u1EC1n ho\u1EB7c k\u1EB9t v\u1ED1n khi chi ti\xEAu thi\u1EBFu ki\u1EC3m tra.`,
      severity: "high",
      evidence: `H\xF3a K\u1EF5 th\xE1ng (${liuYueSiHua.transforms.Ky}) t\u1EA1i ${kyRoleHuman}`
    });
  } else if (lgnKyRole === "LNg.Quan" || lgnKyRole === "LNg.Ph\u1EE5") {
    pushAvoid({
      key: "ky-quan-phu",
      domain: "C\xF4ng vi\u1EC7c",
      title: "Tr\xE1nh nh\u1EA3y vi\u1EC7c c\u1EA3m t\xEDnh, c\xE3i v\xE3 c\u1EA5p tr\xEAn ho\u1EB7c k\xFD gi\u1EA5y t\u1EDD khi ch\u01B0a \u0111\u1ECDc k\u1EF9",
      detail: `Sao H\xF3a K\u1EF5 th\xE1ng \u0111\xF3ng t\u1EA1i ${kyRoleHuman} d\u1EC5 ph\xE1t sinh v\u01B0\u1EDBng m\u1EAFc th\u1EE7 t\u1EE5c, sai s\xF3t v\u0103n b\u1EA3n ho\u1EB7c \xE1p l\u1EF1c c\xF4ng vi\u1EC7c.`,
      severity: "high",
      evidence: `H\xF3a K\u1EF5 th\xE1ng (${liuYueSiHua.transforms.Ky}) t\u1EA1i ${kyRoleHuman}`
    });
  } else if (lgnKyRole === "LNg.T\u1EADt" || lgnKyRole === "LNg.M\u1EC7nh") {
    pushAvoid({
      key: "ky-tat-menh",
      domain: "S\u1EE9c kh\u1ECFe",
      title: "Kh\xF4ng n\xEAn th\u1EE9c khuya, l\xE0m vi\u1EC7c qu\xE1 s\u1EE9c ho\u1EB7c \xF4m \u0111\u1ED3m nhi\u1EC1u vi\u1EC7c c\xF9ng l\xFAc",
      detail: `Sao H\xF3a K\u1EF5 th\xE1ng chi\u1EBFu ${kyRoleHuman} l\xE0m d\u1EC5 suy nh\u01B0\u1EE3c, m\u1EA5t ng\u1EE7 ho\u1EB7c t\u1EF1 t\u1EA1o \xE1p l\u1EF1c tinh th\u1EA7n.`,
      severity: "high",
      evidence: `H\xF3a K\u1EF5 th\xE1ng (${liuYueSiHua.transforms.Ky}) t\u1EA1i ${kyRoleHuman}`
    });
  } else if (lgnKyRole === "LNg.Ph\u1ED1i" || lgnKyRole === "LNg.N\xF4" || lgnKyRole === "LNg.Huynh") {
    pushAvoid({
      key: "ky-phoi-no",
      domain: "T\xECnh duy\xEAn",
      title: "Tr\xE1nh l\u1EDDi n\xF3i n\xF3ng v\u1ED9i g\xE2y r\u1EA1n n\u1EE9t t\xECnh c\u1EA3m; th\u1EADn tr\u1ECDng khi h\xF9n h\u1EA1p l\xE0m \u0103n",
      detail: `Sao H\xF3a K\u1EF5 th\xE1ng t\u1EA1i ${kyRoleHuman} d\u1EC5 g\xE2y nghi k\u1EF5, b\u1EA5t \u0111\u1ED3ng quan \u0111i\u1EC3m v\u1EDBi b\u1EA1n \u0111\u1EDDi ho\u1EB7c c\u1ED9ng s\u1EF1.`,
      severity: "medium",
      evidence: `H\xF3a K\u1EF5 th\xE1ng (${liuYueSiHua.transforms.Ky}) t\u1EA1i ${kyRoleHuman}`
    });
  } else if (lgnKyRole === "LNg.Di" || lgnKyRole === "LNg.Ph\xFAc") {
    pushAvoid({
      key: "ky-di-phuc",
      domain: "Qu\xFD nh\xE2n",
      title: "H\u1EA1n ch\u1EBF \u0111i xa thi\u1EBFu chu\u1EA9n b\u1ECB v\xE0 tr\xE1nh suy ngh\u0129 ti\xEAu c\u1EF1c k\xE9o d\xE0i",
      detail: `Sao H\xF3a K\u1EF5 th\xE1ng t\u1EA1i ${kyRoleHuman} nh\u1EAFc gi\u1EEF h\xF2a kh\xED n\u01A1i \u0111\xF4ng ng\u01B0\u1EDDi v\xE0 ki\u1EC3m tra k\u1EF9 l\u1ECBch tr\xECnh di chuy\u1EC3n.`,
      severity: "medium",
      evidence: `H\xF3a K\u1EF5 th\xE1ng (${liuYueSiHua.transforms.Ky}) t\u1EA1i ${kyRoleHuman}`
    });
  }
  if (["LNg.M\u1EC7nh", "LNg.T\u1EADt", "LNg.Di", "LNg.Quan"].includes(kinhRole) || ["LNg.M\u1EC7nh", "LNg.T\u1EADt", "LNg.Quan"].includes(daRole)) {
    const satTarget = ["LNg.M\u1EC7nh", "LNg.T\u1EADt", "LNg.Di", "LNg.Quan"].includes(kinhRole) ? `K\xECnh D\u01B0\u01A1ng th\xE1ng t\u1EA1i ${humanizeRotatedRole(kinhRole)}` : `\u0110\xE0 La th\xE1ng t\u1EA1i ${humanizeRotatedRole(daRole)}`;
    pushAvoid({
      key: "lng-kinh-da",
      domain: "S\u1EE9c kh\u1ECFe",
      title: "Tr\xE1nh n\xF3ng v\u1ED9i va ch\u1EA1m, ch\xFA \xFD an to\xE0n giao th\xF4ng v\xE0 ki\u1EC3m tra k\u1EF9 v\u1EADt s\u1EAFc nh\u1ECDn/m\xE1y m\xF3c",
      detail: "K\xECnh/\u0110\xE0 th\xE1ng k\xEDch ho\u1EA1t d\u1EC5 t\u1EA1o xung \u0111\u1ED9t b\u1EA5t ng\u1EDD ho\u1EB7c tr\xEC ho\xE3n k\u1EBF ho\u1EA1ch n\u1EBFu x\u1EED l\xFD h\u1EA5p t\u1EA5p.",
      severity: "medium",
      evidence: satTarget
    });
  }
  if (overlaps.thaiTueTangHoClash) {
    pushAvoid({
      key: "tang-ho-clash",
      domain: "S\u1EE9c kh\u1ECFe",
      title: "H\u1EA1n ch\u1EBF m\u1EA1o hi\u1EC3m th\u1EC3 ch\u1EA5t, tr\xE1nh b\u1ECF qua d\u1EA5u hi\u1EC7u m\u1EC7t m\u1ECFi c\u1EE7a c\u01A1 th\u1EC3",
      detail: "Tr\u1EE5c th\xE1ng g\u1EB7p Tang M\xF4n / B\u1EA1ch H\u1ED5: n\xEAn \u01B0u ti\xEAn ngh\u1EC9 ng\u01A1i, kh\xE1m \u0111\u1ECBnh k\u1EF3 v\xE0 gi\u1EEF b\xECnh t\u0129nh.",
      severity: "medium",
      evidence: "Cung ch\u1EE7 th\xE1ng tr\xF9ng/xung Tang M\xF4n ho\u1EB7c B\u1EA1ch H\u1ED5"
    });
  }
  const khongKiepPresent = [lgnMenh, lgnTai, lgnQuan].some(
    (p) => palaceHasCleanStar(p, "\u0110\u1ECBa Kh\xF4ng") || palaceHasCleanStar(p, "\u0110\u1ECBa Ki\u1EBFp")
  );
  if (khongKiepPresent) {
    pushAvoid({
      key: "khong-kiep",
      domain: "T\xE0i ch\xEDnh",
      title: "Kh\xF4ng n\xEAn vay m\u01B0\u1EE3n \u0111\xF2n b\u1EA9y cao hay \u0111\u1EB7t c\u01B0\u1EE3c v\xE0o d\u1EF1 \xE1n thi\u1EBFu ph\xE1p l\xFD r\xF5 r\xE0ng",
      detail: "\u0110\u1ECBa Kh\xF4ng / \u0110\u1ECBa Ki\u1EBFp \u0111\xF3ng trong tr\u1EE5c M\u1EC7nh\u2013T\xE0i\u2013Quan th\xE1ng n\xE0y d\u1EC5 g\xE2y bi\u1EBFn \u0111\u1ED9ng nhanh.",
      severity: "medium",
      evidence: "\u0110\u1ECBa Kh\xF4ng / \u0110\u1ECBa Ki\u1EBFp hi\u1EC7n di\u1EC7n t\u1EA1i tr\u1EE5c M\u1EC7nh\u2013T\xE0i\u2013Quan th\xE1ng"
    });
  }
  if (menhProfile.majorNames[0] && avoid.length < 3) {
    const mAdv = getStarAdvice(menhProfile.majorNames[0], "overall");
    if (mAdv?.avoidTitle) {
      pushAvoid({
        key: `star-avoid-menh-${menhProfile.majorNames[0]}`,
        domain: "T\u1ED5ng th\u1EC3",
        title: mAdv.avoidTitle,
        detail: mAdv.avoidDetail,
        severity: "normal",
        evidence: `Ch\xEDnh tinh cung ch\u1EE7 th\xE1ng: ${menhProfile.majorRawLabel}`
      });
    }
  }
  if (taiProfile.majorNames[0] && avoid.length < 4) {
    const tAdv = getStarAdvice(taiProfile.majorNames[0], "wealth");
    if (tAdv?.avoidTitle) {
      pushAvoid({
        key: `star-avoid-tai-${taiProfile.majorNames[0]}`,
        domain: "T\xE0i ch\xEDnh",
        title: tAdv.avoidTitle,
        detail: `Cung T\xE0i B\u1EA1ch th\xE1ng c\xF3 ${taiProfile.majorRawLabel}, c\u1EA7n qu\u1EA3n tr\u1ECB ch\u1EB7t ng\xE2n s\xE1ch.`,
        severity: "normal",
        evidence: `Sao T\xE0i B\u1EA1ch th\xE1ng: ${taiProfile.majorRawLabel}`
      });
    }
  }
  pushAvoid({
    key: `palace-bp-avoid-${lgnMenhClean}-${month}`,
    domain: palaceBp.avoidDomain,
    title: palaceBp.avoidTitle,
    detail: palaceBp.avoidDetail,
    severity: "normal",
    evidence: `Cung ch\u1EE7 th\xE1ng t\u1EA1i ${lgnMenh?.chiName || "\u2014"} (${lgnMenhClean})`
  });
  if (shouldDo.length < 3) {
    pushDo({
      key: `fallback-balance-${lgnMenhClean}`,
      domain: "S\u1EE9c kh\u1ECFe",
      title: `Gi\u1EEF nh\u1ECBp sinh ho\u1EA1t \u0111i\u1EC1u \u0111\u1ED9 & b\u1ED3i \u0111\u1EAFp h\u1EADu ph\u01B0\u01A1ng trong th\xE1ng ${month}`,
      detail: `C\xE2n b\u1EB1ng th\u1EDDi gian ngh\u1EC9 ng\u01A1i t\u1EA1i tr\u1EE5c Ph\xFAc \u0110\u1EE9c (${lgnPhuc?.chiName || "\u2014"}) \u2013 \u0110i\u1EC1n Tr\u1EA1ch (${lgnDien?.chiName || "\u2014"}) gi\xFAp duy tr\xEC s\u1EE9c b\u1EC1n.`,
      severity: "normal",
      evidence: `Tr\u1EE5c Ph\xFAc \u0110\u1EE9c (${lgnPhuc?.chiName || "\u2014"}) & \u0110i\u1EC1n Tr\u1EA1ch (${lgnDien?.chiName || "\u2014"}) th\xE1ng`
    });
  }
  if (avoid.length < 2) {
    pushAvoid({
      key: `fallback-social-${lgnMenhClean}`,
      domain: "Qu\xFD nh\xE2n",
      title: "H\u1EA1n ch\u1EBF chia s\u1EBB k\u1EBF ho\u1EA1ch ch\u01B0a ch\xEDn mu\u1ED3i ho\u1EB7c tranh lu\u1EADn chuy\u1EC7n nh\u1ECF nh\u1EB7t",
      detail: "Gi\u1EEF k\xEDn chi\u1EBFn l\u01B0\u1EE3c v\xE0 ki\u1EC3m ch\u1EE9ng th\xF4ng tin k\u1EF9 tr\u01B0\u1EDBc khi ph\u1ED1i h\u1EE3p.",
      severity: "normal",
      evidence: `Tr\u1EE5c N\xF4 B\u1ED9c (${lgnNo?.chiName || "\u2014"}) \u2013 Ph\u1EE5 M\u1EABu (${lgnPhuMau?.chiName || "\u2014"}) th\xE1ng`
    });
  }
  return { shouldDo, avoid };
}
function buildMonthlyDomainTips({
  chart,
  rotatedPalaces,
  liuYueSiHua,
  extraStars,
  overlaps,
  scores100,
  starToPalace
}) {
  const roleOfChi = (chiIdx) => {
    const match = Object.entries(rotatedPalaces).find(([, p]) => p.chiIndex === chiIdx);
    return match ? match[0] : "";
  };
  const lgnLocRole = roleOfChi(starToPalace.get(liuYueSiHua.transforms.Loc)?.chiIndex);
  const lgnQuyenRole = roleOfChi(starToPalace.get(liuYueSiHua.transforms.Quyen)?.chiIndex);
  const lgnKhoaRole = roleOfChi(starToPalace.get(liuYueSiHua.transforms.Khoa)?.chiIndex);
  const lgnKyRole = roleOfChi(starToPalace.get(liuYueSiHua.transforms.Ky)?.chiIndex);
  const configs = [
    {
      id: "career",
      icon: "\u{1F4BC}",
      label: "C\xF4ng vi\u1EC7c",
      palaceRole: "LNg.Quan",
      palaceLabel: "Cung Quan L\u1ED9c th\xE1ng",
      hitRoles: ["LNg.Quan", "LNg.M\u1EC7nh"],
      defaultDo: "Ho\xE0n th\xE0nh d\u1EE9t \u0111i\u1EC3m \u0111\u1EA7u vi\u1EC7c tr\u1ECDng t\xE2m v\xE0 c\u1EADp nh\u1EADt ti\u1EBFn \u0111\u1ED9 minh b\u1EA1ch.",
      defaultAvoid: "Tr\xE1nh nh\u1EADn qu\xE1 nhi\u1EC1u vi\u1EC7c v\u1EB7t ngo\xE0i k\u1EBF ho\u1EA1ch l\xE0m gi\u1EA3m ch\u1EA5t l\u01B0\u1EE3ng vi\u1EC7c ch\xEDnh."
    },
    {
      id: "wealth",
      icon: "\u{1F4B0}",
      label: "T\xE0i ch\xEDnh",
      palaceRole: "LNg.T\xE0i",
      palaceLabel: "Cung T\xE0i B\u1EA1ch th\xE1ng",
      hitRoles: ["LNg.T\xE0i", "LNg.\u0110i\u1EC1n"],
      defaultDo: "Ki\u1EC3m so\xE1t d\xF2ng ti\u1EC1n thu\u2013chi h\xE0ng tu\u1EA7n v\xE0 \u01B0u ti\xEAn t\xEDch l\u0169y ph\u1EA7n d\u01B0.",
      defaultAvoid: "Tr\xE1nh chi ti\xEAu theo c\u1EA3m h\u1EE9ng ho\u1EB7c \u0111\u1EB7t c\u1ECDc giao d\u1ECBch thi\u1EBFu gi\u1EA5y t\u1EDD."
    },
    {
      id: "love",
      icon: "\u{1F495}",
      label: "T\xECnh duy\xEAn",
      palaceRole: "LNg.Ph\u1ED1i",
      palaceLabel: "Cung Phu Th\xEA th\xE1ng",
      hitRoles: ["LNg.Ph\u1ED1i", "LNg.T\u1EED", "LNg.Ph\xFAc"],
      defaultDo: "Ch\u1EE7 \u0111\u1ED9ng l\u1EAFng nghe, gi\u1EEF th\xE1i \u0111\u1ED9 d\u1ECBu d\xE0ng v\xE0 t\u1EA1o bu\u1ED5i h\u1EB9n tr\xF2 chuy\u1EC7n ri\xEAng.",
      defaultAvoid: "Tr\xE1nh mang b\u1EF1c d\u1ECDc b\xEAn ngo\xE0i v\u1EC1 tr\xFAt l\xEAn ng\u01B0\u1EDDi th\xE2n ho\u1EB7c n\xF3i l\u1EDDi t\u1EF1 \xE1i."
    },
    {
      id: "health",
      icon: "\u{1F33F}",
      label: "S\u1EE9c kh\u1ECFe",
      palaceRole: "LNg.T\u1EADt",
      palaceLabel: "Cung T\u1EADt \xC1ch th\xE1ng",
      hitRoles: ["LNg.T\u1EADt", "LNg.M\u1EC7nh"],
      defaultDo: "Ng\u1EE7 \u0111\u1EE7 gi\u1EA5c, duy tr\xEC v\u1EADn \u0111\u1ED9ng nh\u1EB9 v\xE0 ki\u1EC3m tra s\u1EE9c kh\u1ECFe khi c\xF3 d\u1EA5u hi\u1EC7u m\u1ECFi.",
      defaultAvoid: "Tr\xE1nh th\u1EE9c \u0111\xEAm k\xE9o d\xE0i, b\u1ECF b\u1EEFa ho\u1EB7c c\u1ED1 l\xE0m qu\xE1 ng\u01B0\u1EE1ng h\u1ED3i ph\u1EE5c."
    },
    {
      id: "social",
      icon: "\u{1F91D}",
      label: "Qu\xFD nh\xE2n",
      palaceRole: "LNg.Di",
      palaceLabel: "Cung Thi\xEAn Di th\xE1ng",
      hitRoles: ["LNg.Di", "LNg.N\xF4", "LNg.Huynh"],
      defaultDo: "Ch\u1EE7 \u0111\u1ED9ng gi\u1EEF li\xEAn l\u1EA1c v\u1EDBi ng\u01B0\u1EDDi \u0111\xE1ng tin v\xE0 c\u1EDFi m\u1EDF chia s\u1EBB gi\xE1 tr\u1ECB c\xF9ng c\xF3 l\u1EE3i.",
      defaultAvoid: "Tr\xE1nh tin v\u1ED9i l\u1EDDi h\u1EE9a ch\u01B0a ki\u1EC3m ch\u1EE9ng ho\u1EB7c b\xE0n chuy\u1EC7n n\u1ED9i b\u1ED9 n\u01A1i \u0111\xF4ng ng\u01B0\u1EDDi."
    }
  ];
  return configs.map((cfg) => {
    const pObj = rotatedPalaces[cfg.palaceRole];
    const prof = resolvePalaceStarProfile(chart, pObj);
    const primaryStar = prof.majorNames[0];
    const starAdv = primaryStar ? getStarAdvice(primaryStar, cfg.id) : null;
    let doText = starAdv?.doTitle ? `${starAdv.doTitle}.` : cfg.defaultDo;
    let avoidText = starAdv?.avoidTitle ? `${starAdv.avoidTitle}.` : cfg.defaultAvoid;
    const basisTags = [];
    if (cfg.hitRoles.includes(lgnLocRole)) {
      basisTags.push("H\u1ED9i H\xF3a L\u1ED9c th\xE1ng");
      if (cfg.id === "wealth") {
        doText = "T\xE0i kh\xED v\u01B0\u1EE3ng: ch\u1EE7 \u0111\u1ED9ng m\u1EDF r\u1ED9ng doanh thu, thu h\u1ED3i c\xF4ng n\u1EE3 ho\u1EB7c ch\u1ED1t giao d\u1ECBch t\u1ED1t.";
      } else if (cfg.id === "love") {
        doText = "Duy\xEAn kh\xED c\u1EDFi m\u1EDF: thu\u1EADn l\u1EE3i t\u1ECF b\xE0y, k\u1EBFt n\u1ED1i ng\u01B0\u1EDDi m\u1EDBi ho\u1EB7c t\u1EA1o ni\u1EC1m vui chung.";
      }
    }
    if (cfg.hitRoles.includes(lgnQuyenRole)) {
      basisTags.push("H\u1ED9i H\xF3a Quy\u1EC1n th\xE1ng");
      if (cfg.id === "career") {
        doText = "C\xF3 l\u1EF1c n\u1EAFm quy\u1EC1n ch\u1EE7 \u0111\u1ED9ng: m\u1EA1nh d\u1EA1n \u0111\u1EC1 xu\u1EA5t ph\u01B0\u01A1ng \xE1n v\xE0 d\u1EABn d\u1EAFt ti\u1EBFn \u0111\u1ED9.";
      }
    }
    if (cfg.hitRoles.includes(lgnKhoaRole)) {
      basisTags.push("H\u1ED9i H\xF3a Khoa th\xE1ng");
      if (cfg.id === "career" || cfg.id === "social") {
        doText = "Qu\xFD nh\xE2n v\xE0 tri th\u1EE9c tr\u1EE3 l\u1EF1c: thu\u1EADn l\u1EE3i thi c\u1EED, h\u1ECDc h\u1ECFi, gi\u1EA3i quy\u1EBFt gi\u1EA5y t\u1EDD \xEAm \u0111\u1EB9p.";
      }
    }
    if (cfg.hitRoles.includes(lgnKyRole)) {
      basisTags.push("G\u1EB7p H\xF3a K\u1EF5 th\xE1ng");
      if (cfg.id === "career") {
        avoidText = "D\u1EC5 v\u01B0\u1EDBng th\u1EE7 t\u1EE5c ho\u1EB7c hi\u1EC3u l\u1EA7m s\u1EBFp/\u0111\u1ED3ng nghi\u1EC7p: \u0111\u1ECDc k\u1EF9 v\u0103n b\u1EA3n v\xE0 gi\u1EEF b\xECnh t\u0129nh.";
      } else if (cfg.id === "wealth") {
        avoidText = "Tr\xE1nh cho vay, b\u1EA3o l\xE3nh ho\u1EB7c \u0111\u1EA7u t\u01B0 l\u01B0\u1EDBt s\xF3ng v\xEC d\u1EC5 k\u1EB9t v\u1ED1n b\u1EA5t ng\u1EDD.";
      } else if (cfg.id === "love") {
        avoidText = "D\u1EC5 n\u1EA3y sinh nghi k\u1EF5 chuy\u1EC7n nh\u1ECF: n\xEAn h\u1ECFi r\xF5 thay v\xEC im l\u1EB7ng suy di\u1EC5n.";
      } else if (cfg.id === "health") {
        avoidText = "Gi\u1EA3m th\u1EE9c khuya v\xE0 c\u0103ng th\u1EB3ng; \u01B0u ti\xEAn ngh\u1EC9 ng\u01A1i \u0111\xFAng gi\u1EDD.";
      } else if (cfg.id === "social") {
        avoidText = "Th\u1EADn tr\u1ECDng l\u1EDDi \u0103n ti\u1EBFng n\xF3i v\xE0 r\xE0 so\xE1t k\u1EF9 cam k\u1EBFt tr\u01B0\u1EDBc khi h\u1EE3p t\xE1c.";
      }
    }
    if (cfg.id === "wealth" && overlaps.songLoc) {
      basisTags.push("Song L\u1ED9c h\u1ED9i chi\u1EBFu");
      doText = "Song L\u1ED9c n\xE2ng \u0111\u1EE1: r\u1EA5t h\u1EE3p \u0111\xE0m ph\xE1n gi\xE1 tr\u1ECB h\u1EE3p \u0111\u1ED3ng, kinh doanh v\xE0 m\u1EDF r\u1ED9ng ngu\u1ED3n thu.";
    } else if (cfg.id === "wealth" && extraStars.locTonChi === pObj?.chiIndex) {
      basisTags.push("L\u1ED9c T\u1ED3n th\xE1ng");
    }
    if (cfg.id === "health" && overlaps.thaiTueTangHoClash) {
      basisTags.push("Tang M\xF4n / B\u1EA1ch H\u1ED5");
      avoidText = "Ch\xFA \xFD \u0111i l\u1EA1i an to\xE0n, ngh\u1EC9 ng\u01A1i s\u1EDBm v\xE0 kh\xF4ng l\xE0m vi\u1EC7c qu\xE1 s\u1EE9c.";
    }
    if (cfg.id === "love" && palaceHasAnyStar(pObj, ["H\u1ED3ng Loan", "Thi\xEAn H\u1EF7", "\u0110\xE0o Hoa", "L.H\u1ED3ng Loan", "L.Thi\xEAn H\u1EF7"])) {
      basisTags.push("\u0110\xE0o H\u1ED3ng H\u1EF7 chi\u1EBFu");
      doText = "\u0110\xE0o H\u1ED3ng H\u1EF7 chi\u1EBFu: r\u1EA5t \u0111\u1EB9p cho h\u1EB9n h\xF2, k\u1EBFt giao v\xE0 h\xE2m n\xF3ng t\xECnh c\u1EA3m.";
    } else if (cfg.id === "love" && palaceHasAnyStar(pObj, ["C\xF4 Th\u1EA7n", "Qu\u1EA3 T\xFA"])) {
      basisTags.push("C\xF4 Qu\u1EA3 \u0111\u1ED3ng \u0111\u1ED9");
      doText = "Ch\u1EE7 \u0111\u1ED9ng nh\u1EAFn tin, chia s\u1EBB suy ngh\u0129 nhi\u1EC1u h\u01A1n \u0111\u1EC3 tr\xE1nh c\u1EA3m gi\xE1c xa c\xE1ch.";
    }
    const scoreVal = Number(scores100?.[cfg.id] ?? scores100?.overall ?? 66);
    const posture = scoreVal >= 76 ? "expand" : scoreVal < 66 ? "defend" : "steady";
    const basisParts = [
      `${cfg.palaceLabel} t\u1EA1i ${prof.chiName || "\u2014"} (${prof.majorRawLabel})`,
      ...basisTags
    ];
    return {
      id: cfg.id,
      icon: cfg.icon,
      label: cfg.label,
      score100: scoreVal,
      posture,
      doText,
      avoidText,
      basis: basisParts.join(" \xB7 ")
    };
  });
}
function buildAnnualDomainGuidance({
  chart,
  yearNum,
  yearCanChi,
  annualEval,
  activeDaXian,
  tieuHanCung,
  liuNianSihua,
  months,
  norm
}) {
  const palates = chart?.palates || [];
  const lnOverlay = buildYunxianOverlay(chart, {
    mode: "liunian",
    viewYear: yearNum,
    birthLunarMonth: norm.lunarMonth,
    birthHourIndex: norm.lunarHourIndex,
    schoolConfig: norm.schoolConfig,
    birthYear: norm.lunarYear
  });
  const lnRotated = {};
  for (const [chiIdxStr, roleName] of Object.entries(lnOverlay?.luuNienPalaceMap || {})) {
    const pObj = palates.find((p) => p.chiIndex === Number(chiIdxStr));
    if (pObj) lnRotated[roleName] = pObj;
  }
  const aspectMap = Object.fromEntries((annualEval?.aspects || []).map((a) => [a.id, a]));
  const starMap = buildStarLookupMap(chart);
  const roleOfLnChi = (chiIdx) => {
    const found = Object.entries(lnRotated).find(([, p]) => p.chiIndex === chiIdx);
    return found ? found[0] : "";
  };
  const lnLocRole = roleOfLnChi(starMap.get(liuNianSihua.transforms.Loc)?.chiIndex);
  const lnQuyenRole = roleOfLnChi(starMap.get(liuNianSihua.transforms.Quyen)?.chiIndex);
  const lnKhoaRole = roleOfLnChi(starMap.get(liuNianSihua.transforms.Khoa)?.chiIndex);
  const lnKyRole = roleOfLnChi(starMap.get(liuNianSihua.transforms.Ky)?.chiIndex);
  const lnRoleHumanMap = {
    "LN.M\u1EC7nh": "cung L\u01B0u Th\xE1i Tu\u1EBF (M\u1EC7nh n\u0103m)",
    "LN.Ph\u1EE5": "cung Ph\u1EE5 M\u1EABu n\u0103m",
    "LN.Ph\xFAc": "cung Ph\xFAc \u0110\u1EE9c n\u0103m",
    "LN.\u0110i\u1EC1n": "cung \u0110i\u1EC1n Tr\u1EA1ch n\u0103m",
    "LN.Quan": "cung Quan L\u1ED9c n\u0103m",
    "LN.N\xF4": "cung N\xF4 B\u1ED9c n\u0103m",
    "LN.Di": "cung Thi\xEAn Di n\u0103m",
    "LN.T\u1EADt": "cung T\u1EADt \xC1ch n\u0103m",
    "LN.T\xE0i": "cung T\xE0i B\u1EA1ch n\u0103m",
    "LN.T\u1EED": "cung T\u1EED T\u1EE9c n\u0103m",
    "LN.Ph\u1ED1i": "cung Phu Th\xEA n\u0103m",
    "LN.Huynh": "cung Huynh \u0110\u1EC7 n\u0103m"
  };
  const domainSpecs = {
    overall: {
      roles: ["LN.M\u1EC7nh", "LN.Ph\xFAc"],
      primaryRole: "LN.M\u1EC7nh",
      palaceTitle: "Cung L\u01B0u Th\xE1i Tu\u1EBF n\u0103m",
      expandHeadline: `N\u0103m ${yearNum} thu\u1EADn m\u1EDF r\u1ED9ng \u0111\u1ECBnh h\u01B0\u1EDBng c\xE1 nh\xE2n & t\u1EADn d\u1EE5ng cao \u0111i\u1EC3m qu\xFD nh\xE2n.`,
      steadyHeadline: `N\u0103m ${yearNum} c\xE2n b\u1EB1ng \u1ED5n \u0111\u1ECBnh: v\u1EEBa c\u1EE7ng c\u1ED1 n\u1ED9i l\u1EF1c v\u1EEBa ti\u1EBFn b\u01B0\u1EDBc c\xF3 ch\u1ECDn l\u1ECDc.`,
      defendHeadline: `N\u0103m ${yearNum} \u01B0u ti\xEAn \u0111i ch\u1EADm ch\u1EAFc, gi\u1EEF s\u1EE9c b\u1EC1n v\xE0 b\u1EA3o to\xE0n th\xE0nh qu\u1EA3 c\u1ED1t l\xF5i.`
    },
    career: {
      roles: ["LN.Quan", "LN.M\u1EC7nh", "LN.Ph\u1EE5"],
      primaryRole: "LN.Quan",
      palaceTitle: "Cung Quan L\u1ED9c n\u0103m",
      expandHeadline: "S\u1EF1 nghi\u1EC7p r\u1ED9ng c\u1EEDa b\u1EE9t ph\xE1, thu\u1EADn th\u0103ng ti\u1EBFn, \u0111\u1EA3m nh\u1EADn tr\u1ECDng tr\xE1ch ho\u1EB7c m\u1EDF d\u1EF1 \xE1n.",
      steadyHeadline: "C\xF4ng vi\u1EC7c duy tr\xEC nh\u1ECBp \u1ED5n \u0111\u1ECBnh; ph\xF9 h\u1EE3p chu\u1EA9n h\xF3a n\u0103ng l\u1EF1c v\xE0 n\xE2ng c\u1EA5p chuy\xEAn m\xF4n.",
      defendHeadline: "S\u1EF1 nghi\u1EC7p c\u1EA7n th\u1EADn tr\u1ECDng trong thay \u0111\u1ED5i l\u1EDBn; \u01B0u ti\xEAn gi\u1EEF \u1ED5n \u0111\u1ECBnh v\xE0 r\xE0 so\xE1t quy tr\xECnh."
    },
    wealth: {
      roles: ["LN.T\xE0i", "LN.\u0110i\u1EC1n"],
      primaryRole: "LN.T\xE0i",
      palaceTitle: "Cung T\xE0i B\u1EA1ch n\u0103m",
      expandHeadline: "T\xE0i ch\xEDnh s\xE1ng r\xF5 v\u1EDBi c\u01A1 h\u1ED9i t\u0103ng thu nh\u1EADp ch\xEDnh, k\xFD k\u1EBFt sinh l\u1EDDi v\xE0 t\xEDch l\u0169y t\xE0i s\u1EA3n.",
      steadyHeadline: "D\xF2ng ti\u1EC1n \u1ED5n \u0111\u1ECBnh v\u1EEBa t\u1EA7m; l\u1EA5y ti\u1EBFt ki\u1EC7m k\u1EF7 lu\u1EADt v\xE0 t\xEDch s\u1EA3n an to\xE0n l\xE0m g\u1ED1c.",
      defendHeadline: "Qu\u1EA3n tr\u1ECB ch\u1EB7t chi ti\xEAu, gi\u1EEF qu\u1EF9 d\u1EF1 ph\xF2ng ti\u1EC1n m\u1EB7t v\xE0 h\u1EA1n ch\u1EBF \u0111\u1EA7u t\u01B0 m\u1EA1o hi\u1EC3m."
    },
    love: {
      roles: ["LN.Ph\u1ED1i", "LN.T\u1EED", "LN.Ph\xFAc"],
      primaryRole: "LN.Ph\u1ED1i",
      palaceTitle: "Cung Phu Th\xEA n\u0103m",
      expandHeadline: "Nh\xE2n duy\xEAn c\u1EDFi m\u1EDF, gia \u0111\u1EA1o h\xE0i h\xF2a; thu\u1EADn k\u1EBFt n\u1ED1i ng\u01B0\u1EDDi t\xE2m \u0111\u1EA7u \xFD h\u1EE3p ho\u1EB7c tin vui nh\xE0 c\u1EEDa.",
      steadyHeadline: "T\xECnh c\u1EA3m b\xECnh h\xF2a \xEAm \u1EA5m; s\u1EF1 quan t\xE2m nh\u1ECF h\u1EB1ng ng\xE0y gi\u1EEF l\u1EEDa g\u1EAFn k\u1EBFt b\u1EC1n ch\u1EB7t.",
      defendHeadline: "Chuy\u1EC7n t\xECnh c\u1EA3m c\u1EA7n ki\xEAn nh\u1EABn l\u1EAFng nghe, gi\u1EA3m c\xE1i t\xF4i \u0111\u1EC3 tr\xE1nh hi\u1EC3u l\u1EA7m t\xEDch t\u1EE5."
    },
    health: {
      roles: ["LN.T\u1EADt", "LN.Ph\xFAc"],
      primaryRole: "LN.T\u1EADt",
      palaceTitle: "Cung T\u1EADt \xC1ch n\u0103m",
      expandHeadline: "Th\u1EC3 tr\u1EA1ng v\xE0 tinh th\u1EA7n v\u1EEFng v\xE0ng, kh\u1EA3 n\u0103ng h\u1ED3i ph\u1EE5c t\u1ED1t \u0111\u1EC3 \u0111\xE1p \u1EE9ng m\u1EE5c ti\xEAu l\u1EDBn.",
      steadyHeadline: "S\u1EE9c kh\u1ECFe \u1EDF m\u1EE9c \u1ED5n \u0111\u1ECBnh; duy tr\xEC nh\u1ECBp \u0103n ng\u1EE7 \u0111\u1EC1u v\xE0 v\u1EADn \u0111\u1ED9ng v\u1EEBa ph\u1EA3i s\u1EBD r\u1EA5t d\u1EBBo dai.",
      defendHeadline: "C\u1EA7n \u0111\u1EB7t ch\u1EBF \u0111\u1ED9 ngh\u1EC9 ng\u01A1i v\xE0 kh\xE1m \u0111\u1ECBnh k\u1EF3 l\xEAn h\xE0ng \u0111\u1EA7u, tr\xE1nh v\u1EAFt ki\u1EC7t s\u1EE9c l\u1EF1c."
    },
    social: {
      roles: ["LN.Di", "LN.N\xF4", "LN.Huynh"],
      primaryRole: "LN.Di",
      palaceTitle: "Cung Thi\xEAn Di \u2013 N\xF4 B\u1ED9c n\u0103m",
      expandHeadline: "Qu\xFD nh\xE2n v\xE0 \u0111\u1ED1i t\xE1c tr\u1EE3 l\u1EF1c \u0111\u1EAFc l\u1EF1c; ra ngo\xE0i giao th\u01B0\u01A1ng d\u1EC5 g\u1EB7p ng\u01B0\u1EDDi n\xE2ng \u0111\u1EE1.",
      steadyHeadline: "M\u1EA1ng l\u01B0\u1EDBi quan h\u1EC7 h\xE0i h\xF2a; ch\u1ECDn l\u1ECDc ng\u01B0\u1EDDi c\xF9ng ch\xED h\u01B0\u1EDBng \u0111\u1EC3 h\u1EE3p t\xE1c d\xE0i l\xE2u.",
      defendHeadline: "Gi\u1EEF giao ti\u1EBFp ch\u1EEBng m\u1EF1c, minh b\u1EA1ch quy\u1EC1n l\u1EE3i v\xE0 tr\xE1nh tin cam k\u1EBFt mi\u1EC7ng v\u1ED9i v\xE0ng."
    }
  };
  return DOMAIN_META.map((meta) => {
    const spec = domainSpecs[meta.id];
    const score100 = meta.id === "overall" ? annualEval.overall.score100 : aspectMap[meta.id]?.score100 ?? annualEval.overall.score100;
    const stars = Math.round(score100 / 20 * 10) / 10;
    const tier = getRatingTier(stars);
    const posture = postureFromScore100(score100);
    const postureLabel = posture === "expand" ? "\u{1F680} Thu\u1EADn l\u1EE3i m\u1EDF r\u1ED9ng" : posture === "defend" ? "\u{1F33F} Ch\u1EADm nh\u1ECBp \xB7 Gi\u1EEF v\u1EEFng" : "\u2696\uFE0F B\xECnh h\xF2a \xB7 T\xEDch l\u0169y";
    const primaryPalace = lnRotated[spec.primaryRole];
    const primaryProf = resolvePalaceStarProfile(chart, primaryPalace);
    const secondaryPalace = spec.roles[1] ? lnRotated[spec.roles[1]] : null;
    const secondaryProf = secondaryPalace ? resolvePalaceStarProfile(chart, secondaryPalace) : null;
    const primaryStar = primaryProf.majorNames[0] || secondaryProf?.majorNames[0] || "Thi\xEAn Ph\u1EE7";
    const starAdv = getStarAdvice(primaryStar, meta.id) || getStarAdvice(primaryStar, "overall");
    const rankedMonths = [...months].sort(
      (a, b) => (b.scores100?.[meta.id] ?? b.scores100.overall) - (a.scores100?.[meta.id] ?? a.scores100.overall) || a.month - b.month
    );
    const bestMonths = rankedMonths.slice(0, 2).map((m) => ({
      month: m.month,
      canChiMonth: m.canChiMonth,
      score100: m.scores100?.[meta.id] ?? m.scores100.overall,
      note: m.focusDomainLabel
    }));
    const watchMonths = [...rankedMonths].reverse().slice(0, 2).map((m) => ({
      month: m.month,
      canChiMonth: m.canChiMonth,
      score100: m.scores100?.[meta.id] ?? m.scores100.overall,
      note: m.focusDomainLabel
    }));
    const sihuaNotes = [];
    if (spec.roles.includes(lnLocRole)) {
      sihuaNotes.push(`H\xF3a L\u1ED9c n\u0103m (${liuNianSihua.transforms.Loc}) nh\u1EADp ${lnRoleHumanMap[lnLocRole]}`);
    }
    if (spec.roles.includes(lnQuyenRole)) {
      sihuaNotes.push(`H\xF3a Quy\u1EC1n n\u0103m (${liuNianSihua.transforms.Quyen}) k\xEDch ho\u1EA1t ${lnRoleHumanMap[lnQuyenRole]}`);
    }
    if (spec.roles.includes(lnKhoaRole)) {
      sihuaNotes.push(`H\xF3a Khoa n\u0103m (${liuNianSihua.transforms.Khoa}) tr\u1EE3 l\u1EF1c ${lnRoleHumanMap[lnKhoaRole]}`);
    }
    if (spec.roles.includes(lnKyRole)) {
      sihuaNotes.push(`H\xF3a K\u1EF5 n\u0103m (${liuNianSihua.transforms.Ky}) l\u01B0u t\xE2m t\u1EA1i ${lnRoleHumanMap[lnKyRole]}`);
    }
    const activeAuxiliary = [];
    const checkAux = (name) => spec.roles.some((r) => palaceHasAnyStar(lnRotated[r], [name, `L.${name}`]));
    if (checkAux("L\u1ED9c T\u1ED3n")) activeAuxiliary.push("L\u1ED9c T\u1ED3n");
    if (checkAux("Thi\xEAn M\xE3")) activeAuxiliary.push("Thi\xEAn M\xE3");
    if (checkAux("Thi\xEAn Kh\xF4i") || checkAux("Thi\xEAn Vi\u1EC7t")) activeAuxiliary.push("Kh\xF4i Vi\u1EC7t");
    if (checkAux("T\u1EA3 Ph\u1EE5") || checkAux("H\u1EEFu B\u1EADt")) activeAuxiliary.push("T\u1EA3 H\u1EEFu");
    if (checkAux("V\u0103n X\u01B0\u01A1ng") || checkAux("V\u0103n Kh\xFAc")) activeAuxiliary.push("X\u01B0\u01A1ng Kh\xFAc");
    if (checkAux("H\u1ED3ng Loan") || checkAux("Thi\xEAn H\u1EF7") || checkAux("\u0110\xE0o Hoa")) activeAuxiliary.push("\u0110\xE0o H\u1ED3ng H\u1EF7");
    if (checkAux("\u0110\u1ECBa Kh\xF4ng") || checkAux("\u0110\u1ECBa Ki\u1EBFp")) activeAuxiliary.push("Kh\xF4ng Ki\u1EBFp");
    if (checkAux("K\xECnh D\u01B0\u01A1ng") || checkAux("\u0110\xE0 La")) activeAuxiliary.push("K\xECnh \u0110\xE0");
    if (checkAux("Tang M\xF4n") || checkAux("B\u1EA1ch H\u1ED5")) activeAuxiliary.push("Tang H\u1ED5");
    if (checkAux("\u0110\u1EA1i Hao") || checkAux("Ti\u1EC3u Hao")) activeAuxiliary.push("Song Hao");
    const headline = posture === "expand" ? spec.expandHeadline : posture === "defend" ? spec.defendHeadline : spec.steadyHeadline;
    const summaryParts = [
      `Trong n\u0103m ${yearNum} (${yearCanChi}), ${spec.palaceTitle} \u0111\xF3ng t\u1EA1i ${primaryProf.chiName || "\u2014"} v\u1EDBi t\u1ED5 h\u1EE3p ${primaryProf.majorRawLabel}, \u0111\u1EA1t ${score100}/100 (${tier.tierLabel}).`
    ];
    if (sihuaNotes.length > 0) {
      summaryParts.push(`\u0110i\u1EC3m nh\u1EA5n T\u1EE9 H\xF3a n\u0103m: ${sihuaNotes.join("; ")}.`);
    } else if (activeDaXian?.natalChucNang && meta.id === "overall") {
      summaryParts.push(`N\u1EC1n \u0110\u1EA1i H\u1EA1n ${activeDaXian.startAge}\u2013${activeDaXian.endAge} tu\u1ED5i t\u1EA1i cung ${activeDaXian.natalChucNang}${tieuHanCung ? ` c\xF9ng Ti\u1EC3u H\u1EA1n ${tieuHanCung}` : ""} \u0111\u1ECBnh h\xECnh nh\u1ECBp v\u1EADn t\u1ED5ng th\u1EC3 c\u1EA3 n\u0103m.`);
    } else {
      summaryParts.push(`Nh\u1ECBp thu\u1EADn nh\u1EA5t r\u01A1i v\xE0o Th\xE1ng ${bestMonths.map((b) => b.month).join(" & Th\xE1ng ")}, trong khi Th\xE1ng ${watchMonths.map((w) => w.month).join(" & Th\xE1ng ")} n\xEAn \u0111i ch\u1EADm r\xE0 so\xE1t k\u1EF9.`);
    }
    const shouldDoList = [];
    const seenTitle = /* @__PURE__ */ new Set();
    const addDo = (title, detail) => {
      if (!title || seenTitle.has(title) || shouldDoList.length >= 4) return;
      seenTitle.add(title);
      shouldDoList.push({ title, detail });
    };
    if (starAdv?.doTitle) {
      addDo(starAdv.doTitle, starAdv.doDetail);
    }
    if ((spec.roles.includes(lnLocRole) || checkAux("L\u1ED9c T\u1ED3n")) && ["overall", "wealth", "career"].includes(meta.id)) {
      addDo(
        `T\u1EADn d\u1EE5ng c\xE1t kh\xED t\xE0i l\u1ED9c t\u1EA1i ${primaryProf.palaceName}`,
        "N\u0103m c\xF3 H\xF3a L\u1ED9c / L\u1ED9c T\u1ED3n tr\u1EE3 l\u1EF1c tr\u1EF1c ti\u1EBFp; n\xEAn m\u1EA1nh d\u1EA1n th\u01B0\u01A1ng l\u01B0\u1EE3ng quy\u1EC1n l\u1EE3i, tri\u1EC3n khai ngu\u1ED3n thu m\u1EDBi ho\u1EB7c t\xEDch s\u1EA3n c\xF3 ch\u1ECDn l\u1ECDc."
      );
    }
    if ((spec.roles.includes(lnQuyenRole) || spec.roles.includes(lnKhoaRole)) && ["overall", "career", "wealth"].includes(meta.id)) {
      addDo(
        "Kh\u1EB3ng \u0111\u1ECBnh n\u0103ng l\u1EF1c chuy\xEAn m\xF4n & chu\u1EA9n h\xF3a gi\u1EA5y t\u1EDD, ch\u1EE9ng ch\u1EC9",
        "H\xF3a Quy\u1EC1n / H\xF3a Khoa gi\xFAp ph\xE1t ng\xF4n c\xF3 tr\u1ECDng l\u01B0\u1EE3ng, thu\u1EADn l\u1EE3i thi c\u1EED, th\u0103ng c\u1EA5p v\xE0 gi\u1EA3i quy\u1EBFt th\u1EE7 t\u1EE5c quan tr\u1ECDng."
      );
    }
    if ((meta.id === "social" || checkAux("Thi\xEAn M\xE3") || checkAux("Kh\xF4i Vi\u1EC7t")) && ["overall", "career", "social"].includes(meta.id)) {
      addDo(
        "Ch\u1EE7 \u0111\u1ED9ng m\u1EDF r\u1ED9ng h\u1EE3p t\xE1c, k\u1EBFt n\u1ED1i mentor v\xE0 \u0111i c\xF4ng t\xE1c ngo\xE0i \u0111\u1ECBa b\xE0n",
        "Qu\xFD nh\xE2n & sao d\u1ECBch chuy\u1EC3n k\xEDch ho\u1EA1t: c\u01A1 h\u1ED9i t\u1ED1t th\u01B0\u1EDDng \u0111\u1EBFn qua gi\u1EDBi thi\u1EC7u ho\u1EB7c b\u1ED1i c\u1EA3nh l\xE0m vi\u1EC7c m\u1EDBi."
      );
    }
    if (meta.id === "love" && (spec.roles.includes(lnLocRole) || checkAux("\u0110\xE0o H\u1ED3ng H\u1EF7"))) {
      addDo(
        "Ch\u1EE7 \u0111\u1ED9ng m\u1EDF l\xF2ng, h\u1EB9n h\xF2 ho\u1EB7c t\u1ED5 ch\u1EE9c d\u1ECBp sum h\u1ECDp \u1EA5m \xE1p c\xF9ng ng\u01B0\u1EDDi th\u01B0\u01A1ng",
        "C\xE1t tinh duy\xEAn kh\xED h\u1ED9i t\u1EE5 gi\xFAp d\u1EC5 h\xF3a gi\u1EA3i hi\u1EC3u l\u1EA7m c\u0169 v\xE0 thu h\xFAt k\u1EBFt n\u1ED1i ch\xE2n th\xE0nh."
      );
    }
    if (meta.id === "health" && spec.roles.includes(lnKhoaRole)) {
      addDo(
        "\u01AFu ti\xEAn ph\u01B0\u01A1ng ph\xE1p ch\u0103m s\xF3c s\u1EE9c kh\u1ECFe khoa h\u1ECDc & tham v\u1EA5n b\xE1c s\u0129 uy t\xEDn",
        "H\xF3a Khoa tr\u1EE3 gi\u1EA3i \xE1ch: t\u1EA7m so\xE1t \u0111\u1ECBnh k\u1EF3 v\xE0 \u0111i\u1EC1u ch\u1EC9nh l\u1ED1i s\u1ED1ng s\u1EDBm mang l\u1EA1i hi\u1EC7u qu\u1EA3 h\u1ED3i ph\u1EE5c r\u1EA5t t\u1ED1t."
      );
    }
    const domainDoTemplates = {
      overall: [
        {
          title: `D\u1ED3n tr\u1ECDng t\xE2m cho m\u1EA3ng ${primaryProf.palaceName} trong Th\xE1ng ${bestMonths[0]?.month || 2} & Th\xE1ng ${bestMonths[1]?.month || 8}`,
          detail: "L\u1EADp k\u1EBF ho\u1EA1ch 2\u20133 c\u1ED9t m\u1ED1c l\u1EDBn cho c\u1EA3 n\u0103m theo nh\u1ECBp th\xE1ng s\xE1ng \u0111\u1EC3 t\u1EADp trung ngu\u1ED3n l\u1EF1c \u0111\xFAng \u0111i\u1EC3m r\u01A1i."
        },
        {
          title: "Gi\u1EEF k\u1EF7 lu\u1EADt \u0111\xE1nh gi\xE1 l\u1EA1i m\u1EE5c ti\xEAu v\xE0o cu\u1ED1i m\u1ED7i qu\xFD \xC2m l\u1ECBch",
          detail: "\u0110i\u1EC1u ch\u1EC9nh k\u1ECBp th\u1EDDi \u1EDF c\xE1c th\xE1ng b\xECnh h\xF2a gi\xFAp b\u1EA1n \u0111\xF3n s\xF3ng t\u0103ng tr\u01B0\u1EDFng cu\u1ED1i n\u0103m nh\u1EB9 nh\xE0ng."
        },
        {
          title: "X\xE2y qu\u1EF9 d\u1EF1 ph\xF2ng th\u1EDDi gian & t\xE0i ch\xEDnh t\u1ED1i thi\u1EC3u tr\u01B0\u1EDBc khi m\u1EDF h\u01B0\u1EDBng m\u1EDBi",
          detail: "Ch\u1EE7 \u0111\u1ED9ng chu\u1EA9n b\u1ECB h\u1EADu ph\u01B0\u01A1ng gi\xFAp t\xE2m l\xFD v\u1EEFng v\xE0ng tr\u01B0\u1EDBc m\u1ECDi bi\u1EBFn \u0111\u1ED9ng ng\u1EAFn h\u1EA1n."
        }
      ],
      career: [
        {
          title: `\u0110\u1EA9y m\u1EA1nh \u0111\u1EC1 xu\u1EA5t, k\xFD k\u1EBFt ho\u1EB7c n\xE2ng c\u1EA5p v\u1ECB th\u1EBF v\xE0o Th\xE1ng ${bestMonths[0]?.month || 2} & Th\xE1ng ${bestMonths[1]?.month || 8}`,
          detail: "\u0110\xE2y l\xE0 2 th\xE1ng \u0111i\u1EC3m S\u1EF1 nghi\u1EC7p cao nh\u1EA5t trong n\u0103m; n\xEAn chu\u1EA9n b\u1ECB h\u1ED3 s\u01A1/s\u1EA3n ph\u1EA9m s\u1EDBm \u0111\u1EC3 ch\u1ED1t \u0111\xFAng nh\u1ECBp."
        },
        {
          title: "Chu\u1EA9n h\xF3a quy tr\xECnh l\xE0m vi\u1EC7c & \u0111o l\u01B0\u1EDDng hi\u1EC7u qu\u1EA3 \u0111\u1ECBnh l\u01B0\u1EE3ng h\u1EB1ng th\xE1ng",
          detail: "C\xF3 s\u1ED1 li\u1EC7u th\xE0nh t\xEDch r\xF5 r\xE0ng gi\xFAp vi\u1EC7c \u0111\xE0m ph\xE1n thu nh\u1EADp ho\u1EB7c th\u0103ng ti\u1EBFn thuy\u1EBFt ph\u1EE5c h\u01A1n."
        },
        {
          title: "\u0110\u1EA7u t\u01B0 1 k\u1EF9 n\u0103ng l\xF5i c\xF3 t\xEDnh chuy\u1EC3n \u0111\u1ED5i cao cho giai \u0111o\u1EA1n 2\u20133 n\u0103m t\u1EDBi",
          detail: "H\u1ECDc c\xF3 m\u1EE5c ti\xEAu gi\xFAp b\u1EA1n \u0111i tr\u01B0\u1EDBc xu h\u01B0\u1EDBng ng\xE0nh v\xE0 t\u0103ng \u0111\u1ED9 an to\xE0n ngh\u1EC1 nghi\u1EC7p."
        }
      ],
      wealth: [
        {
          title: "Ph\xE2n b\u1ED5 ti\u1EC1n theo nguy\xEAn t\u1EAFc: d\u1EF1 ph\xF2ng an to\xE0n \u2013 t\xEDch l\u0169y d\xE0i h\u1EA1n \u2013 m\u1EDF r\u1ED9ng c\xF3 h\u1EA1n m\u1EE9c",
          detail: `T\u1EADp trung c\u01A1 h\u1ED9i t\u0103ng thu v\xE0o Th\xE1ng ${bestMonths[0]?.month || 2} & Th\xE1ng ${bestMonths[1]?.month || 8}, gi\u1EEF ch\u1EAFc ti\u1EC1n m\u1EB7t \u1EDF c\xE1c th\xE1ng tr\u1EA7m.`
        },
        {
          title: "R\xE0 so\xE1t c\xF4ng n\u1EE3, chi ph\xED \u0111\u1ECBnh k\u1EF3 & t\u1ED1i \u01B0u hi\u1EC7u su\u1EA5t t\xE0i s\u1EA3n \u0111ang n\u1EAFm gi\u1EEF",
          detail: "C\u1EAFt c\xE1c kho\u1EA3n chi r\xF2 r\u1EC9 nh\u1ECF h\u1EB1ng th\xE1ng t\u1EA1o ra kho\u1EA3n d\u01B0 t\xEDch l\u0169y \u0111\xE1ng k\u1EC3 cu\u1ED1i n\u0103m."
        },
        {
          title: "\u0110a d\u1EA1ng h\xF3a ngu\u1ED3n thu d\u1EF1a tr\xEAn chuy\xEAn m\xF4n ho\u1EB7c t\xE0i s\u1EA3n th\u1EADt",
          detail: "Tr\xE1nh ph\u1EE5 thu\u1ED9c 100% v\xE0o m\u1ED9t ngu\u1ED3n \u0111\u01A1n l\u1EBB khi th\u1ECB tr\u01B0\u1EDDng bi\u1EBFn \u0111\u1ED9ng."
        }
      ],
      love: [
        {
          title: "D\xE0nh l\u1ECBch h\u1EB9n \u0111\u1ECBnh k\u1EF3 \u0111\u1EC3 tr\xF2 chuy\u1EC7n s\xE2u & \u0111\u1ED3ng b\u1ED9 k\u1EF3 v\u1ECDng s\u1ED1ng",
          detail: "V\u1EDBi ng\u01B0\u1EDDi \u0111\xE3 c\xF3 \u0111\xF4i: l\u1EAFng nghe v\xE0 chia s\u1EBB vi\u1EC7c nh\xE0 gi\xFAp gi\u1EA3i t\u1ECFa hi\u1EC3u l\u1EA7m nh\u1ECF tr\u01B0\u1EDBc khi t\xEDch t\u1EE5."
        },
        {
          title: `Ng\u01B0\u1EDDi \u0111\u1ED9c th\xE2n n\xEAn m\u1EDF r\u1ED9ng giao l\u01B0u l\xE0nh m\u1EA1nh nh\u1EA5t v\xE0o Th\xE1ng ${bestMonths[0]?.month || 2} & Th\xE1ng ${bestMonths[1]?.month || 8}`,
          detail: "Tham gia c\u1ED9ng \u0111\u1ED3ng chuy\xEAn m\xF4n, th\u1EC3 thao ho\u1EB7c thi\u1EC7n nguy\u1EC7n d\u1EC5 g\u1EB7p ng\u01B0\u1EDDi \u0111\u1ED3ng \u0111i\u1EC7u gi\xE1 tr\u1ECB."
        },
        {
          title: "X\xE2y d\u1EF1ng quy t\u1EAFc t\xF4n tr\u1ECDng gia \u0111\xECnh hai b\xEAn & minh b\u1EA1ch t\xE0i ch\xEDnh chung",
          detail: "R\xF5 r\xE0ng tr\xE1ch nhi\u1EC7m gi\xFAp \u0111\u1EDDi s\u1ED1ng h\xF4n nh\xE2n nh\u1EB9 nh\xE0ng v\xE0 tin c\u1EADy d\xE0i l\xE2u."
        }
      ],
      health: [
        {
          title: "Duy tr\xEC l\u1ECBch ng\u1EE7 c\u1ED1 \u0111\u1ECBnh tr\u01B0\u1EDBc 23h & v\u1EADn \u0111\u1ED9ng 3\u20134 bu\u1ED5i/tu\u1EA7n",
          detail: "Nh\u1ECBp sinh ho\u1EA1t \u1ED5n \u0111\u1ECBnh gi\xFAp n\u1ED9i ti\u1EBFt, h\u1EC7 th\u1EA7n kinh v\xE0 kh\u1EA3 n\u0103ng t\u1EF1 ph\u1EE5c h\u1ED3i lu\xF4n \u1EDF m\u1EE9c cao."
        },
        {
          title: `Kh\xE1m s\u1EE9c kh\u1ECFe t\u1ED5ng qu\xE1t & gi\u1EA3m t\u1EA3i c\xF4ng vi\u1EC7c tr\u01B0\u1EDBc Th\xE1ng ${watchMonths[0]?.month || 6}`,
          detail: "Ph\xF2ng ng\u1EEBa s\u1EDBm t\u1EA1i c\xE1c th\xE1ng \u0111i\u1EC3m s\u1EE9c kh\u1ECFe th\u1EA5p gi\xFAp tr\xE1nh suy nh\u01B0\u1EE3c d\xE2y chuy\u1EC1n."
        },
        {
          title: "Th\u1EF1c h\xE0nh gi\u1EA3i t\u1ECFa stress h\u1EB1ng ng\xE0y (\u0111i b\u1ED9, th\u1EDF s\xE2u, vi\u1EBFt xu\u1ED1ng m\u1ED1i lo)",
          detail: "Ch\u0103m s\xF3c s\u1EE9c kh\u1ECFe tinh th\u1EA7n gi\xFAp gi\u1EA5c ng\u1EE7 s\xE2u v\xE0 h\u1EA1n ch\u1EBF m\u1EC7t m\u1ECFi k\xE9o d\xE0i."
        }
      ],
      social: [
        {
          title: "Ch\u1EE7 \u0111\u1ED9ng ch\u0103m s\xF3c l\u1EA1i 5\u201310 m\u1ED1i quan h\u1EC7 qu\xFD nh\xE2n & \u0111\u1ED3ng nghi\u1EC7p ch\u1EA5t l\u01B0\u1EE3ng nh\u1EA5t",
          detail: "M\u1ED9t l\u1EDDi h\u1ECFi th\u0103m ch\xE2n th\xE0nh ho\u1EB7c chia s\u1EBB th\xF4ng tin h\u1EEFu \xEDch gi\xFAp m\u1EDF l\u1EA1i nhi\u1EC1u c\u01A1 h\u1ED9i h\u1EE3p t\xE1c."
        },
        {
          title: "T\xECm ki\u1EBFm mentor ho\u1EB7c nh\xF3m c\u1ED1 v\u1EA5n c\xF3 kinh nghi\u1EC7m th\u1EF1c chi\u1EBFn trong ng\xE0nh",
          detail: "H\u1ECDc t\u1EEB tr\u1EA3i nghi\u1EC7m ng\u01B0\u1EDDi \u0111i tr\u01B0\u1EDBc gi\xFAp r\xFAt ng\u1EAFn th\u1EDDi gian th\u1EED sai trong n\u0103m."
        },
        {
          title: "X\xE2y d\u1EF1ng uy t\xEDn qua vi\u1EC7c giao h\u1EB9n \u0111\xFAng h\u1EA1n v\xE0 gi\u1EEF l\u1EDDi cam k\u1EBFt",
          detail: "Uy t\xEDn c\xE1 nh\xE2n ch\xEDnh l\xE0 b\u1ED9 l\u1ECDc t\u1EF1 nhi\xEAn thu h\xFAt c\u1ED9ng s\u1EF1 t\u1EED t\u1EBF."
        }
      ]
    };
    for (const item of domainDoTemplates[meta.id] || []) {
      addDo(item.title, item.detail);
    }
    const avoidList = [];
    const seenAvoidTitle = /* @__PURE__ */ new Set();
    const addAvoid = (title, detail) => {
      if (!title || seenAvoidTitle.has(title) || avoidList.length >= 3) return;
      seenAvoidTitle.add(title);
      avoidList.push({ title, detail });
    };
    if (starAdv?.avoidTitle) {
      addAvoid(
        starAdv.avoidTitle,
        starAdv.avoidDetail || `Sao ${primaryStar} l\u01B0u \xFD c\u1EA7n gi\u1EEF c\xE2n b\u1EB1ng khi x\u1EED l\xFD t\xECnh hu\u1ED1ng li\xEAn quan \u0111\u1EBFn ${meta.shortLabel.toLowerCase()}.`
      );
    }
    if (spec.roles.includes(lnKyRole)) {
      addAvoid(
        `Th\u1EADn tr\u1ECDng v\u1EDBi \xE1p l\u1EF1c t\u1EEB H\xF3a K\u1EF5 n\u0103m (${liuNianSihua.transforms.Ky}) t\u1EA1i ${lnRoleHumanMap[lnKyRole]}`,
        `Tr\xE1nh quy\u1EBFt \u0111\u1ECBnh n\xF3ng v\u1ED9i ho\u1EB7c k\xFD cam k\u1EBFt thi\u1EBFu ki\u1EC3m tra k\u1EF9, nh\u1EA5t l\xE0 v\xE0o Th\xE1ng ${watchMonths.map((w) => w.month).join(" & Th\xE1ng ")}.`
      );
    }
    if (checkAux("Kh\xF4ng Ki\u1EBFp") || checkAux("Song Hao")) {
      addAvoid(
        "Tr\xE1nh d\xF9ng \u0111\xF2n b\u1EA9y n\u1EE3 qu\xE1 s\u1EE9c ho\u1EB7c chi ti\xEAu theo phong tr\xE0o thi\u1EBFu ki\u1EC3m so\xE1t",
        "Kh\xF4ng Ki\u1EBFp / Song Hao d\u1EC5 t\u1EA1o bi\u1EBFn \u0111\u1ED9ng b\u1EA5t ng\u1EDD; lu\xF4n ki\u1EC3m tra bi\xEAn \u0111\u1ED9 an to\xE0n tr\u01B0\u1EDBc khi xu\u1ED1ng ti\u1EC1n."
      );
    }
    if (checkAux("K\xECnh \u0110\xE0") || checkAux("Tang H\u1ED5")) {
      addAvoid(
        "H\u1EA1n ch\u1EBF tranh ch\u1EA5p tr\u1EF1c di\u1EC7n, l\xE1i xe v\u1ED9i ho\u1EB7c b\u1ECF qua d\u1EA5u hi\u1EC7u qu\xE1 t\u1EA3i th\u1EC3 l\u1EF1c",
        "K\xECnh \u0110\xE0 / Tang H\u1ED5 nh\u1EAFc \u01B0u ti\xEAn an to\xE0n, b\xECnh t\u0129nh v\xE0 ki\u1EC3m tra k\u1EF9 tr\u01B0\u1EDBc m\u1ECDi thao t\xE1c r\u1EE7i ro."
      );
    }
    const domainAvoidTemplates = {
      overall: [
        {
          title: `Kh\xF4ng tri\u1EC3n khai thay \u0111\u1ED5i l\u1EDBn v\xE0o Th\xE1ng ${watchMonths[0]?.month || 6} khi ch\u01B0a c\xF3 ph\u01B0\u01A1ng \xE1n B`,
          detail: "C\xE1c th\xE1ng \u0111i\u1EC3m th\u1EA5p ph\xF9 h\u1EE3p r\xE0 so\xE1t n\u1ED9i b\u1ED9 h\u01A1n l\xE0 m\u1EA1o hi\u1EC3m m\u1EDF r\u1ED9ng \u1ED3 \u1EA1t."
        },
        {
          title: "Tr\xE1nh \xF4m \u0111\u1ED3m nhi\u1EC1u m\u1EE5c ti\xEAu tr\xE1i ng\u01B0\u1EE3c nhau c\xF9ng l\xFAc",
          detail: "Ph\xE2n t\xE1n ngu\u1ED3n l\u1EF1c khi\u1EBFn c\u1EA3 n\u0103m b\u1EADn r\u1ED9n nh\u01B0ng k\u1EBFt qu\u1EA3 cu\u1ED1i n\u0103m kh\xF4ng r\xF5 n\xE9t."
        }
      ],
      career: [
        {
          title: "Tr\xE1nh ngh\u1EC9 vi\u1EC7c ho\u1EB7c chuy\u1EC3n h\u01B0\u1EDBng \u0111\u1ED9t ng\u1ED9t theo c\u1EA3m x\xFAc nh\u1EA5t th\u1EDDi",
          detail: "Chu\u1EA9n b\u1ECB k\u1EF9 ngu\u1ED3n t\xE0i ch\xEDnh \u0111\u1EC7m v\xE0 c\u01A1 h\u1ED9i k\u1EBF ti\u1EBFp tr\u01B0\u1EDBc khi r\u1EDDi v\u1ECB tr\xED hi\u1EC7n t\u1EA1i."
        },
        {
          title: "Kh\xF4ng k\xFD k\u1EBFt h\u1EE3p \u0111\u1ED3ng, cam k\u1EBFt KPI hay bi\xEAn b\u1EA3n mi\u1EC7ng thi\u1EBFu x\xE1c nh\u1EADn r\xF5 r\xE0ng",
          detail: "M\u1ECDi th\u1ECFa thu\u1EADn ph\u1EA1m vi c\xF4ng vi\u1EC7c n\xEAn l\u01B0u v\u1EBFt b\u1EB1ng v\u0103n b\u1EA3n."
        }
      ],
      wealth: [
        {
          title: "Tuy\u1EC7t \u0111\u1ED1i tr\xE1nh \u0111\u1EA7u t\u01B0 theo t\xE2m l\xFD \u0111\xE1m \u0111\xF4ng, vay n\u1EE3 \u0111\xF2n b\u1EA9y cao ho\u1EB7c b\u1EA3o l\xE3nh h\u1ED9",
          detail: `\u0110\u1EB7c bi\u1EC7t th\u1EADn tr\u1ECDng d\xF2ng ti\u1EC1n v\xE0o Th\xE1ng ${watchMonths.map((w) => w.month).join(" & Th\xE1ng ")}.`
        },
        {
          title: "Kh\xF4ng chi ti\xEAu v\u01B0\u1EE3t d\xF2ng ti\u1EC1n th\u1EF1c \u0111\u1EC3 ch\u1EA1y theo h\xECnh th\u1EE9c",
          detail: "Gi\u1EEF k\u1EF7 lu\u1EADt chi ti\xEAu gi\xFAp b\u1EA1n ch\u1EE7 \u0111\u1ED9ng ch\u1EDBp c\u01A1 h\u1ED9i th\u1EADt khi th\u1ECB tr\u01B0\u1EDDng \u0111i\u1EC1u ch\u1EC9nh."
        }
      ],
      love: [
        {
          title: "Tr\xE1nh im l\u1EB7ng chi\u1EBFn tranh l\u1EA1nh ho\u1EB7c n\xF3i l\u1EDDi t\u1ED5n th\u01B0\u01A1ng l\xFAc \u0111ang c\u0103ng th\u1EB3ng c\xF4ng vi\u1EC7c",
          detail: "T\xE1ch b\u1EA1ch \xE1p l\u1EF1c ngo\xE0i x\xE3 h\u1ED9i kh\u1ECFi kh\xF4ng gian gia \u0111\xECnh."
        },
        {
          title: "H\u1EA1n ch\u1EBF \u0111\u01B0a ng\u01B0\u1EDDi th\u1EE9 ba v\xE0o can thi\u1EC7p qu\xE1 s\xE2u chuy\u1EC7n ri\xEAng t\u01B0 \u0111\xF4i l\u1EE9a",
          detail: "Hai ng\u01B0\u1EDDi \u0111\u1ED1i tho\u1EA1i th\u1EB3ng th\u1EAFn lu\xF4n hi\u1EC7u qu\u1EA3 h\u01A1n nghe \u0111\u1ED3n \u0111o\xE1n b\xEAn ngo\xE0i."
        }
      ],
      health: [
        {
          title: "Kh\xF4ng ch\u1EE7 quan b\u1ECF qua tri\u1EC7u ch\u1EE9ng l\u1EB7p l\u1EA1i (m\u1EA5t ng\u1EE7, \u0111au d\u1EA1 d\xE0y, huy\u1EBFt \xE1p, \u0111au m\u1ECFi)",
          detail: "\u0110i\u1EC1u ch\u1EC9nh s\u1EDBm ngay khi m\u1EDBi ch\u1EDBm gi\xFAp h\u1ED3i ph\u1EE5c r\u1EA5t nhanh."
        },
        {
          title: "H\u1EA1n ch\u1EBF ch\u1EA5t k\xEDch th\xEDch, th\u1EE9c khuya v\xE0 l\u1EA1m d\u1EE5ng c\xE0 ph\xEA thay cho ngh\u1EC9 ng\u01A1i",
          detail: "Gi\u1EEF nh\u1ECBp ph\u1EE5c h\u1ED3i t\u1EF1 nhi\xEAn quan tr\u1ECDng h\u01A1n ch\u1EA1y n\u01B0\u1EDBc r\xFAt ng\u1EAFn h\u1EA1n."
        },
        {
          title: `Tr\xE1nh v\u1EAFt ki\u1EC7t s\u1EE9c l\u1EF1c ho\u1EB7c m\u1EA1o hi\u1EC3m th\u1EC3 ch\u1EA5t v\xE0o Th\xE1ng ${watchMonths[0]?.month || 6} & Th\xE1ng ${watchMonths[1]?.month || 12}`,
          detail: "Hai th\xE1ng s\u1EE9c kh\u1ECFe tr\u1EA7m nh\u1EA5t trong n\u0103m n\xEAn gi\u1EA3m nh\u1ECBp di chuy\u1EC3n d\xE0y \u0111\u1EB7c v\xE0 \u01B0u ti\xEAn ng\u1EE7 \u0111\u1EE7."
        }
      ],
      social: [
        {
          title: "Tr\xE1nh chia s\u1EBB b\xED m\u1EADt c\xF4ng vi\u1EC7c, thu nh\u1EADp ho\u1EB7c k\u1EBF ho\u1EA1ch ch\u01B0a xong v\u1EDBi ng\u01B0\u1EDDi x\xE3 giao",
          detail: "Gi\u1EA3m t\u1ED1i \u0111a th\u1ECB phi v\xE0 s\u1EF1 c\u1EA1nh tranh ng\u1EA7m kh\xF4ng \u0111\xE1ng c\xF3."
        },
        {
          title: "Kh\xF4ng h\xF9n h\u1EA1p kinh doanh khi ch\u01B0a th\u1ED1ng nh\u1EA5t v\u0103n b\u1EA3n ph\xE2n chia tr\xE1ch nhi\u1EC7m & r\u1EE7i ro",
          detail: "R\xF5 r\xE0ng t\u1EEB \u0111\u1EA7u gi\xFAp gi\u1EEF \u0111\u01B0\u1EE3c c\u1EA3 c\xF4ng vi\u1EC7c l\u1EABn t\xECnh b\u1EA1n l\xE2u d\xE0i."
        },
        {
          title: `Th\u1EADn tr\u1ECDng khi m\u1EDF r\u1ED9ng quan h\u1EC7 m\u1EDBi ho\u1EB7c k\xFD h\u1EE3p \u0111\u1ED3ng mi\u1EC7ng v\xE0o Th\xE1ng ${watchMonths[0]?.month || 6}`,
          detail: "Ki\u1EC3m ch\u1EE9ng uy t\xEDn \u0111\u1ED1i t\xE1c qua nhi\u1EC1u k\xEAnh tr\u01B0\u1EDBc khi trao ni\u1EC1m tin l\u1EDBn."
        }
      ]
    };
    for (const item of domainAvoidTemplates[meta.id] || []) {
      addAvoid(item.title, item.detail);
    }
    const basisParts = [
      `${spec.palaceTitle} t\u1EA1i ${primaryProf.chiName || "\u2014"} (${primaryProf.majorRawLabel})`
    ];
    if (sihuaNotes.length > 0) basisParts.push(...sihuaNotes);
    if (activeAuxiliary.length > 0) basisParts.push(`Ph\u1EE5 tinh h\u1ED9i: ${activeAuxiliary.join(", ")}`);
    const palaceContext = spec.roles.map((roleKey) => {
      const rolePalace = lnRotated[roleKey];
      if (!rolePalace) return null;
      const prof = resolvePalaceStarProfile(chart, rolePalace);
      const auxNames = (rolePalace.phuTinh || []).map(stripStarName).filter(Boolean).slice(0, 8);
      return {
        role: roleKey,
        roleLabel: lnRoleHumanMap[roleKey] || roleKey,
        chiName: prof.chiName || "\u2014",
        natalPalace: prof.palaceName || "\u2014",
        majorStars: prof.majorRawLabel || "V\xF4 Ch\xEDnh Di\u1EC7u",
        auxStars: auxNames
      };
    }).filter(Boolean);
    return {
      id: meta.id,
      icon: meta.icon,
      label: meta.label,
      shortLabel: meta.shortLabel,
      score100,
      stars,
      tierLabel: tier.tierLabel,
      posture,
      postureLabel,
      headline,
      summary: summaryParts.join(" "),
      shouldDo: shouldDoList,
      avoid: avoidList,
      bestMonths,
      watchMonths,
      classicalBasis: basisParts.join(" \xB7 "),
      palaceContext
    };
  });
}
function postureFromScore100(score100) {
  if (score100 >= 76) return "expand";
  if (score100 < 66) return "defend";
  return "steady";
}
function buildStarLookupMap(chart) {
  const map = /* @__PURE__ */ new Map();
  for (const p of chart?.palates || []) {
    const cleanRole = cleanPalaceName4(p.chucNang);
    const allStars = [...p.chinhTinh || [], ...p.phuTinh || []].map(stripStarName);
    const entry = {
      chiIndex: p.chiIndex,
      chiName: p.chiName || DIA_CHI[p.chiIndex],
      palaceName: cleanRole,
      stars: allStars
    };
    for (const s of allStars) {
      if (!s.startsWith("L.") && !s.startsWith("H\xF3a ")) {
        map.set(s, entry);
      }
    }
  }
  return map;
}
function buildAnnual12MonthForecast(rawInput, targetYear, options = {}) {
  const norm = normalizeBirthInputForAnnual(rawInput);
  const yearNum = Math.trunc(Number(targetYear));
  if (!Number.isInteger(yearNum) || yearNum < norm.lunarYear || yearNum > 2150) {
    throw new Error(`N\u0103m xem (${targetYear}) ph\u1EA3i t\u1EEB n\u0103m sinh \xE2m l\u1ECBch (${norm.lunarYear}) tr\u1EDF \u0111i.`);
  }
  const chartKey = buildChartKey(norm);
  const viewYearCanIndex = ((yearNum - 4) % 10 + 10) % 10;
  const viewYearChiIndex = ((yearNum - 4) % 12 + 12) % 12;
  const yearCanChi = `${THIEN_CAN[viewYearCanIndex]} ${DIA_CHI[viewYearChiIndex]}`;
  const age = yearNum - norm.lunarYear + 1;
  const annualChart = anLaSoTuVi3({
    ...norm,
    viewYear: yearNum,
    namXem: yearNum,
    viewYearCanIndex,
    viewYearChiIndex
  });
  const palates = annualChart.palates || [];
  const starToPalace = buildStarLookupMap(annualChart);
  const daXianList = getChartDaXianList(annualChart);
  const activeDaXian = getActiveDaXianForAge(annualChart, age) || daXianList[0] || null;
  const liuNianSiHua = getLiuNianSiHua(yearNum, norm.schoolConfig);
  const douJunChi = getLuuNienDauQuanChi({
    yearBranchIndex: viewYearChiIndex,
    birthLunarMonth: norm.lunarMonth,
    birthHourIndex: norm.lunarHourIndex
  });
  const annualEval = buildChartStarEvaluation(annualChart, norm, {
    mode: "liunian",
    viewYear: yearNum
  });
  const annualScore100 = annualEval.overall.score100;
  const annualScore = annualEval.overall.score;
  const annualHalfStars = annualEval.overall.stars;
  const annualPosture = postureFromScore100(annualScore100);
  const annualTier = {
    tierKey: annualEval.overall.tierKey,
    tierLabel: annualEval.overall.tierLabel,
    color: annualEval.overall.tierColor,
    badgeClass: annualEval.overall.badgeClass,
    posture: annualPosture
  };
  let leapMonthNumber = 0;
  try {
    leapMonthNumber = import_lunar_javascript5.LunarYear.fromYear(yearNum).getLeapMonth() || 0;
  } catch {
    leapMonthNumber = 0;
  }
  const draftMonths = [];
  for (let m = 1; m <= 12; m++) {
    const monthEval = buildChartStarEvaluation(annualChart, norm, {
      mode: "liuyue",
      viewYear: yearNum,
      lunarMonth: m
    });
    const monthOverlay = buildYunxianOverlay(annualChart, {
      mode: "liuyue",
      viewYear: yearNum,
      lunarMonth: m,
      birthLunarMonth: norm.lunarMonth,
      birthHourIndex: norm.lunarHourIndex,
      schoolConfig: norm.schoolConfig,
      birthYear: norm.lunarYear
    });
    const liuYueSiHua = monthOverlay.sihuaLayers.liuYue;
    const monthPalaceChi = liuYueSiHua.branchIndex;
    const extraStars = getLiuYueExtraStars(liuYueSiHua.stemIndex, liuYueSiHua.nguyetKienBranchIndex);
    const rotatedPalaces = {};
    for (const [chiIdxStr, roleName] of Object.entries(monthOverlay.luuNguyetPalaceMap || {})) {
      const pObj = palates.find((p) => p.chiIndex === Number(chiIdxStr));
      if (pObj) rotatedPalaces[roleName] = pObj;
    }
    const sanFangSet = /* @__PURE__ */ new Set([
      monthPalaceChi,
      (monthPalaceChi + 4) % 12,
      (monthPalaceChi + 8) % 12,
      (monthPalaceChi + 6) % 12
    ]);
    const lgnLocInfo = starToPalace.get(liuYueSiHua.transforms.Loc);
    const lgnKyInfo = starToPalace.get(liuYueSiHua.transforms.Ky);
    const lnLocInfoMonth = starToPalace.get(liuNianSiHua.transforms.Loc);
    const lnKyInfoMonth = starToPalace.get(liuNianSiHua.transforms.Ky);
    const natalLocTonChi = starToPalace.get("L\u1ED9c T\u1ED3n")?.chiIndex ?? -1;
    const songLoc = Boolean(
      lgnLocInfo && sanFangSet.has(lgnLocInfo.chiIndex) && (lnLocInfoMonth && sanFangSet.has(lnLocInfoMonth.chiIndex) || sanFangSet.has(extraStars.locTonChi) || natalLocTonChi >= 0 && sanFangSet.has(natalLocTonChi))
    );
    const roleByChi = new Map(Object.entries(rotatedPalaces).map(([r, p]) => [p.chiIndex, r]));
    const lgnKyRole = lgnKyInfo ? roleByChi.get(lgnKyInfo.chiIndex) || "" : "";
    const kyTrungKy = Boolean(
      lgnKyInfo && (lnKyInfoMonth && lgnKyInfo.chiIndex === lnKyInfoMonth.chiIndex || ["LNg.M\u1EC7nh", "LNg.T\xE0i", "LNg.Quan", "LNg.T\u1EADt"].includes(lgnKyRole) && sanFangSet.has(lgnKyInfo.chiIndex) && (palaceHasCleanStar(palates[lgnKyInfo.chiIndex], "H\xF3a K\u1EF5") || lnKyInfoMonth && sanFangSet.has(lnKyInfoMonth.chiIndex)))
    );
    const lgnMenhPalace = palates.find((p) => p.chiIndex === monthPalaceChi);
    const oppPalace = palates.find((p) => p.chiIndex === (monthPalaceChi + 6) % 12);
    const thaiTueTangHoClash = Boolean(
      [lgnMenhPalace, oppPalace].some(
        (p) => palaceHasCleanStar(p, "Tang M\xF4n") || palaceHasCleanStar(p, "B\u1EA1ch H\u1ED5") || palaceHasCleanStar(p, "L.Tang M\xF4n") || palaceHasCleanStar(p, "L.B\u1EA1ch H\u1ED5")
      )
    );
    const overlaps = { songLoc, kyTrungKy, thaiTueTangHoClash };
    let directMonthScore100 = Math.max(
      60,
      Math.min(96, Number(monthEval.overall?.score100 ?? 66))
    );
    if (kyTrungKy && directMonthScore100 >= 74) {
      directMonthScore100 = 66;
    }
    draftMonths.push({
      m,
      monthPalaceChi,
      monthEval,
      liuYueSiHua,
      extraStars,
      rotatedPalaces,
      lgnMenhPalace,
      lgnLocInfo,
      lgnKyInfo,
      overlaps,
      overallScore100: directMonthScore100
    });
  }
  const months = [];
  for (const entry of draftMonths) {
    const {
      m,
      monthPalaceChi,
      monthEval,
      liuYueSiHua,
      extraStars,
      rotatedPalaces,
      lgnMenhPalace,
      lgnLocInfo,
      lgnKyInfo,
      overlaps,
      overallScore100
    } = entry;
    const monthScore = Math.round(overallScore100 / 20 * 10) / 10;
    const monthVisualStars = Math.round(overallScore100 / 20 * 2) / 2;
    const baseTier = getRatingTier(monthScore);
    const posture = postureFromScore100(overallScore100);
    const tier = { ...baseTier, posture };
    const aspectMap = Object.fromEntries((monthEval.aspects || []).map((a) => [a.id, a]));
    const axisScoreFromEval = (aspectObj, bonus = 0) => {
      const base100 = aspectObj?.score100 ?? overallScore100;
      return Math.max(60, Math.min(96, Math.round(base100 + bonus)));
    };
    const careerScore = axisScoreFromEval(aspectMap.career);
    const wealthScore = axisScoreFromEval(
      aspectMap.wealth,
      (overlaps.songLoc ? 3 : 0) - (overlaps.kyTrungKy ? 4 : 0)
    );
    const loveScore = axisScoreFromEval(aspectMap.love);
    const healthScore = axisScoreFromEval(
      aspectMap.health,
      -(overlaps.thaiTueTangHoClash ? 3 : 0) - (overlaps.kyTrungKy ? 3 : 0)
    );
    const socialScore = axisScoreFromEval(aspectMap.social);
    let postureLabel = "\u2696\uFE0F B\xECnh h\xF2a \xB7 Gi\u1EEF nh\u1ECBp";
    if (posture === "expand") {
      postureLabel = "\u{1F680} C\xE1t \xB7 Thu\u1EADn l\u1EE3i m\u1EDF r\u1ED9ng";
    } else if (posture === "defend") {
      postureLabel = "\u{1F33F} Ch\u1EADm nh\u1ECBp \xB7 C\u1EA9n tr\u1ECDng gi\u1EEF s\u1EE9c";
    }
    const guidance = buildMonthlyActionGuidance({
      chart: annualChart,
      month: m,
      rotatedPalaces,
      starToPalace,
      liuYueSiHua,
      liuNianSiHua,
      extraStars,
      overlaps,
      overallScore100
    });
    const solarInfo = getLunarMonthSolarRange(yearNum, m);
    const monthCanChi = `${liuYueSiHua.stemName} ${DIA_CHI[liuYueSiHua.nguyetKienBranchIndex]}`;
    const natalPalaceRole = cleanPalaceName4(lgnMenhPalace?.chucNang);
    const focusDomainLabel = getHumanFocusDomain(natalPalaceRole);
    const monthScores100 = {
      overall: overallScore100,
      career: careerScore,
      wealth: wealthScore,
      love: loveScore,
      health: healthScore,
      social: socialScore
    };
    const domainTips = buildMonthlyDomainTips({
      chart: annualChart,
      rotatedPalaces,
      liuYueSiHua,
      extraStars,
      overlaps,
      scores100: monthScores100,
      starToPalace
    });
    months.push({
      month: m,
      label: `Th\xE1ng ${m}`,
      lunarLabel: `Th\xE1ng ${m} \xC2m l\u1ECBch`,
      canChiMonth: monthCanChi,
      palaceChiIndex: monthPalaceChi,
      palaceChiName: DIA_CHI[monthPalaceChi],
      natalPalaceRole,
      focusDomainLabel,
      solarRangeLabel: solarInfo.solarRangeLabel,
      solarStartIso: solarInfo.solarStartIso,
      solarEndIso: solarInfo.solarEndIso,
      hasLeapVariant: solarInfo.hasLeapVariant,
      leapSolarRangeLabel: solarInfo.leapSolarRangeLabel,
      scores100: monthScores100,
      ratings: {
        overall: monthScore,
        career: Math.round(careerScore / 20 * 10) / 10,
        wealth: Math.round(wealthScore / 20 * 10) / 10,
        love: Math.round(loveScore / 20 * 10) / 10,
        health: Math.round(healthScore / 20 * 10) / 10,
        social: Math.round(socialScore / 20 * 10) / 10
      },
      starsText: renderStarsText(monthVisualStars),
      tierKey: tier.tierKey,
      tierLabel: tier.tierLabel,
      tierColor: tier.color,
      badgeClass: tier.badgeClass,
      posture,
      postureLabel,
      methodologyReasons: monthEval.overall.methodologyReasons || [],
      scoreBreakdown: monthEval.overall.scoreBreakdown || [],
      activeSihua: {
        Loc: {
          star: liuYueSiHua.transforms.Loc,
          palaceChiName: lgnLocInfo?.chiName || "\u2014",
          natalPalace: lgnLocInfo?.palaceName || "\u2014"
        },
        Quyen: {
          star: liuYueSiHua.transforms.Quyen,
          palaceChiName: starToPalace.get(liuYueSiHua.transforms.Quyen)?.chiName || "\u2014",
          natalPalace: starToPalace.get(liuYueSiHua.transforms.Quyen)?.palaceName || "\u2014"
        },
        Khoa: {
          star: liuYueSiHua.transforms.Khoa,
          palaceChiName: starToPalace.get(liuYueSiHua.transforms.Khoa)?.chiName || "\u2014",
          natalPalace: starToPalace.get(liuYueSiHua.transforms.Khoa)?.palaceName || "\u2014"
        },
        Ky: {
          star: liuYueSiHua.transforms.Ky,
          palaceChiName: lgnKyInfo?.chiName || "\u2014",
          natalPalace: lgnKyInfo?.palaceName || "\u2014"
        }
      },
      extraStars: {
        locTonChiName: DIA_CHI[extraStars.locTonChi],
        kinhDuongChiName: DIA_CHI[extraStars.kinhDuongChi],
        daLaChiName: DIA_CHI[extraStars.daLaChi],
        thienMaChiName: DIA_CHI[extraStars.thienMaChi]
      },
      overlaps,
      domainTips,
      shouldDo: guidance.shouldDo,
      avoid: guidance.avoid
    });
  }
  let annualPostureLabel = "\u2696\uFE0F N\u0103m B\xECnh H\xF2a & T\xEDch L\u0169y";
  if (annualPosture === "expand") {
    annualPostureLabel = `\u{1F680} N\u0103m C\xE1t (${annualTier.tierLabel}) \xB7 Thu\u1EADn L\u1EE3i M\u1EDF R\u1ED9ng`;
  } else if (annualPosture === "defend") {
    annualPostureLabel = `\u{1F33F} N\u0103m T\xEDch L\u0169y (${annualTier.tierLabel}) \xB7 Ch\u1EADm Nh\u1ECBp Gi\u1EEF S\u1EE9c`;
  }
  const rankedByScore = [...months].sort((a, b) => b.scores100.overall - a.scores100.overall || a.month - b.month);
  const topMonths = rankedByScore.slice(0, 3);
  const cautionMonths = [...rankedByScore].reverse().slice(0, 3);
  const luuThaiTuePalace = palates.find((p) => p.chiIndex === viewYearChiIndex);
  const lnLocInfo = starToPalace.get(liuNianSiHua.transforms.Loc);
  const lnKyInfo = starToPalace.get(liuNianSiHua.transforms.Ky);
  const focusDomainYear = getHumanFocusDomain(luuThaiTuePalace?.chucNang);
  const topMonthNums = topMonths.map((item) => `Th\xE1ng ${item.month}`).join(", ");
  const cautionMonthNums = cautionMonths.map((item) => `Th\xE1ng ${item.month}`).join(", ");
  const yearHumanSummary = {
    focusDomain: focusDomainYear,
    overviewText: annualPosture === "expand" ? `N\u0103m ${yearNum} (${yearCanChi}) \u0111\u1EA1t ${annualScore100}/100 \u0111i\u1EC3m (${annualTier.tierLabel}), v\u1EADn kh\xED thi\xEAn v\u1EC1 thu\u1EADn l\u1EE3i v\xE0 m\u1EDF r\u1ED9ng, \u0111\u1EB7c bi\u1EC7t \u1EDF m\u1EA3ng ${focusDomainYear.toLowerCase()}.` : annualPosture === "defend" ? `N\u0103m ${yearNum} (${yearCanChi}) \u0111\u1EA1t ${annualScore100}/100 \u0111i\u1EC3m (${annualTier.tierLabel}), n\xEAn \u0111i ch\u1EADm ch\u1EAFc, \u01B0u ti\xEAn b\u1EA3o to\xE0n s\u1EE9c kh\u1ECFe v\xE0 d\xF2ng ti\u1EC1n trong c\xE1c v\u1EA5n \u0111\u1EC1 ${focusDomainYear.toLowerCase()}.` : `N\u0103m ${yearNum} (${yearCanChi}) \u0111\u1EA1t ${annualScore100}/100 \u0111i\u1EC3m (${annualTier.tierLabel}), nh\u1ECBp v\u1EADn c\xE2n b\u1EB1ng \u1ED5n \u0111\u1ECBnh; t\u1EADp trung t\xEDch l\u0169y th\u1EF1c l\u1EF1c \u1EDF ${focusDomainYear.toLowerCase()}.`,
    opportunityText: `C\xE1c th\xE1ng s\xE1ng nh\u1EA5t trong n\u0103m l\xE0 ${topMonthNums}; thu\u1EADn l\u1EE3i tri\u1EC3n khai vi\u1EC7c quan tr\u1ECDng, m\u1EDF r\u1ED9ng thu nh\u1EADp ho\u1EB7c ch\u1ED1t k\u1EBF ho\u1EA1ch l\u1EDBn.`,
    cautionText: `C\xE1c th\xE1ng c\u1EA7n \u0111i ch\u1EADm gi\u1EEF nh\u1ECBp l\xE0 ${cautionMonthNums}; n\xEAn ki\u1EC3m tra k\u1EF9 cam k\u1EBFt t\xE0i ch\xEDnh, gi\u1EA5y t\u1EDD v\xE0 ngh\u1EC9 ng\u01A1i \u0111i\u1EC1u \u0111\u1ED9.`
  };
  const annualDomainGuidance = buildAnnualDomainGuidance({
    chart: annualChart,
    yearNum,
    yearCanChi,
    annualEval,
    activeDaXian,
    tieuHanCung: annualChart.tieuHanCung || "",
    liuNianSihua: liuNianSiHua,
    months,
    norm
  });
  return {
    formulaVersion: ANNUAL_FORMULA_VERSION,
    chartKey,
    targetYear: yearNum,
    yearCanChi,
    age,
    birthProfile: {
      name: norm.name,
      gender: norm.gender,
      calendarType: norm.calendarType || (norm.isLunar ? "lunar" : "solar"),
      lunarYear: norm.lunarYear,
      lunarMonth: norm.lunarMonth,
      lunarDay: norm.lunarDay,
      isLeapMonth: Boolean(norm.isLeap || norm.isLeapMonth),
      lunarHourIndex: norm.lunarHourIndex,
      hourBranch: DIA_CHI[norm.lunarHourIndex],
      solarInput: norm.solarInput || null,
      schoolConfig: norm.schoolConfig || null
    },
    tieuHanCung: annualChart.tieuHanCung || "",
    luuThaiTueCung: `${DIA_CHI[viewYearChiIndex]} (${cleanPalaceName4(luuThaiTuePalace?.chucNang)})`,
    natalInfo: {
      canChiNam: annualChart.canChiNam || "",
      amDuongNamNu: annualChart.amDuongNamNu || "",
      banMenhNapAm: annualChart.banMenhNapAm || "",
      cucName: annualChart.cucName || "",
      menhCung: annualChart.menhCung || "",
      thanCung: annualChart.thanCung || "",
      menhChu: annualChart.menhChu || "",
      thanChu: annualChart.thanChu || ""
    },
    focusDomainLabel: focusDomainYear,
    douJunChiIndex: douJunChi,
    douJunChiName: DIA_CHI[douJunChi],
    activeDaXian: activeDaXian ? {
      label: activeDaXian.label,
      chiName: activeDaXian.chiName,
      natalChucNang: activeDaXian.natalChucNang,
      startAge: activeDaXian.startAge,
      endAge: activeDaXian.endAge
    } : null,
    liuNianSihua: {
      Loc: { star: liuNianSiHua.transforms.Loc, palace: lnLocInfo?.palaceName || "\u2014", chiName: lnLocInfo?.chiName || "" },
      Quyen: { star: liuNianSiHua.transforms.Quyen, palace: starToPalace.get(liuNianSiHua.transforms.Quyen)?.palaceName || "\u2014" },
      Khoa: { star: liuNianSiHua.transforms.Khoa, palace: starToPalace.get(liuNianSiHua.transforms.Khoa)?.palaceName || "\u2014" },
      Ky: { star: liuNianSiHua.transforms.Ky, palace: lnKyInfo?.palaceName || "\u2014", chiName: lnKyInfo?.chiName || "" }
    },
    annualBaselineScore100: annualScore100,
    annualOverallScore100: annualScore100,
    annualOverallStars: annualScore,
    annualStarsText: renderStarsText(annualHalfStars),
    annualTier,
    annualPosture,
    annualPostureLabel,
    yearHumanSummary,
    annualDomainGuidance,
    methodologyReasons: annualEval.overall.methodologyReasons || [],
    scoreBreakdown: annualEval.overall.scoreBreakdown || [],
    leapMonthNumber,
    topMonths,
    cautionMonths,
    months,
    generatedAt: options.generatedAt || (/* @__PURE__ */ new Date()).toISOString()
  };
}

// ../IChingNow/tuvinow/src/utils/historyDedup.js
function normalizeHistoryName(name) {
  if (typeof name !== "string") return "";
  return name.trim().replace(/\s+/g, " ").toLowerCase();
}
function normalizeHistoryGender(gender) {
  if (gender === 0 || gender === "0") return "0";
  if (gender === 1 || gender === "1") return "1";
  if (typeof gender === "string") {
    const clean = gender.trim().toLowerCase();
    if (clean === "n\u1EEF" || clean === "nu" || clean === "female" || clean === "f") return "0";
    if (clean === "nam" || clean === "male" || clean === "m") return "1";
  }
  return "";
}
function resolveBirthDateKey(inputData) {
  const ly = Number(inputData.lunarYear);
  const lm = Number(inputData.lunarMonth);
  const ld = Number(inputData.lunarDay);
  if (Number.isInteger(ly) && ly > 0 && Number.isInteger(lm) && lm >= 1 && lm <= 12 && Number.isInteger(ld) && ld >= 1 && ld <= 31) {
    const leap = inputData.isLeap || inputData.isLeapMonth ? 1 : 0;
    return `L:${ly}-${lm}-${ld}-${leap}`;
  }
  const isExplicitLunar = inputData.calendarType === "lunar" || Boolean(inputData.isLunar);
  if (isExplicitLunar) {
    const y = Number(inputData.year);
    const m = Number(inputData.month);
    const d = Number(inputData.day);
    if (Number.isInteger(y) && y > 0 && Number.isInteger(m) && m >= 1 && m <= 12 && Number.isInteger(d) && d >= 1 && d <= 31) {
      const leap = inputData.isLeap || inputData.isLeapMonth ? 1 : 0;
      return `L:${y}-${m}-${d}-${leap}`;
    }
  }
  const sy = Number(inputData.solarInput?.year ?? inputData.birthYear ?? (!isExplicitLunar ? inputData.year : NaN));
  const sm = Number(inputData.solarInput?.month ?? inputData.birthMonth ?? (!isExplicitLunar ? inputData.month : NaN));
  const sd = Number(inputData.solarInput?.day ?? inputData.birthDay ?? (!isExplicitLunar ? inputData.day : NaN));
  if (Number.isInteger(sy) && sy > 0 && Number.isInteger(sm) && sm >= 1 && sm <= 12 && Number.isInteger(sd) && sd >= 1 && sd <= 31) {
    return `S:${sy}-${sm}-${sd}`;
  }
  return null;
}
function resolveBirthHourKey(inputData) {
  const rawHourIdx = inputData.lunarHourIndex ?? inputData.hourIndex ?? inputData.hourValue;
  if (rawHourIdx !== void 0 && rawHourIdx !== null && rawHourIdx !== "") {
    const idx = Number(rawHourIdx);
    if (Number.isInteger(idx) && idx >= 0 && idx <= 11) {
      return `H:${idx}`;
    }
  }
  if (typeof inputData.birthHour === "string" && inputData.birthHour.trim()) {
    return `HB:${inputData.birthHour.trim().replace(/\s+/g, " ").toLowerCase()}`;
  }
  return null;
}
function getTuviReadingIdentityKey(inputData) {
  if (!inputData || typeof inputData !== "object") return null;
  const dateKey = resolveBirthDateKey(inputData);
  const hourKey = resolveBirthHourKey(inputData);
  if (!dateKey || !hourKey) return null;
  const nameKey = normalizeHistoryName(inputData.name);
  const genderKey = normalizeHistoryGender(inputData.gender);
  return `${nameKey}|${dateKey}|${hourKey}|${genderKey}`;
}
function getReadingTimestampMs(item) {
  if (!item || typeof item !== "object") return 0;
  const raw = item.data?.updatedAt || item.updatedAt || item.createdAt;
  if (!raw) return 0;
  const ms = Date.parse(raw);
  return Number.isFinite(ms) ? ms : 0;
}
function compareReadingsNewestFirst(a, b) {
  const tsDiff = getReadingTimestampMs(b) - getReadingTimestampMs(a);
  if (tsDiff !== 0) return tsDiff;
  const aiDiff = (b?.data?.aiConversation ? 1 : 0) - (a?.data?.aiConversation ? 1 : 0);
  if (aiDiff !== 0) return aiDiff;
  return (b?.data?.favorite ? 1 : 0) - (a?.data?.favorite ? 1 : 0);
}
function dedupeTuviHistoryRows(history) {
  if (!Array.isArray(history) || history.length === 0) return [];
  const sorted = [...history].sort(compareReadingsNewestFirst);
  const groupedIndex = /* @__PURE__ */ new Map();
  const output = [];
  for (const row of sorted) {
    if (!row || row._decryptionError || row.type && row.type !== "tuvi-laso") {
      output.push(row);
      continue;
    }
    const identityKey = getTuviReadingIdentityKey(row.data?.inputData);
    if (!identityKey) {
      output.push(row);
      continue;
    }
    if (!groupedIndex.has(identityKey)) {
      groupedIndex.set(identityKey, output.length);
      output.push({
        ...row,
        _duplicateIds: row.id ? [row.id] : []
      });
    } else {
      const idx = groupedIndex.get(identityKey);
      const rep = output[idx];
      const nextDupIds = rep._duplicateIds ? [...rep._duplicateIds] : [];
      if (row.id && !nextDupIds.includes(row.id)) {
        nextDupIds.push(row.id);
      }
      const needsFavorite = row.data?.favorite === true && rep.data?.favorite !== true;
      output[idx] = {
        ...rep,
        ...needsFavorite ? { data: { ...rep.data, favorite: true } } : {},
        _duplicateIds: nextDupIds
      };
    }
  }
  return output;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  GIO_SINH_OPTIONS,
  anLaSoTuVi,
  buildAnnual12MonthForecast,
  dedupeTuviHistoryRows,
  normalizeBirthInputForAnnual,
  solarToLunar
});
