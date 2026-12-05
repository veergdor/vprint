//#region src/index.ts
/**
* Lunar phase calculator — pure math, zero dependencies.
*
* Ported from lunarphase-calculator (blocklet/aistro).
*/
/** Mean synodic month in days (new moon → new moon). */
const SYNODIC_MONTH = 29.53058770576;
/** JDN of a known new-moon reference epoch (2000-01-06 18:14 UTC). */
const START_JDN = 2451550.1;
/** Phase boundary thresholds (in lunar days 0–29.53). */
const BOUNDARIES = {
	WAXING_CRESCENT: 1,
	FIRST_QUARTER: 6.382647,
	WAXING_GIBBOUS: 8.382647,
	FULL_MOON: 13.765294,
	WANING_GIBBOUS: 15.765294,
	LAST_QUARTER: 21.147941,
	WANING_CRESCENT: 23.147941,
	NEW_MOON_UPPER: 28.530588,
	NEW_MOON_UPPER_END: 29.530588
};
const PHASES = [
	"NEW_MOON",
	"WAXING_CRESCENT",
	"FIRST_QUARTER",
	"WAXING_GIBBOUS",
	"FULL_MOON",
	"WANING_GIBBOUS",
	"LAST_QUARTER",
	"WANING_CRESCENT"
];
/** Convert a Gregorian Date to Julian Day Number. */
function toJDN(date) {
	const day = date.getUTCDate();
	const month = date.getUTCMonth() + 1;
	const year = date.getFullYear();
	const a = Math.trunc((14 - month) / 12);
	const y = year + 4800 - a;
	const m = month + 12 * a - 3;
	return day + Math.trunc((153 * m + 2) / 5) + 365 * y + Math.trunc(y / 4) - Math.trunc(y / 100) + Math.trunc(y / 400) - 32045;
}
/** Convert a Julian Day Number back to [year, month, day]. */
function fromJDN(jdn) {
	const a = jdn + 32044;
	const b = Math.trunc((4 * a + 3) / 146097);
	const c = a - Math.trunc(146097 * b / 4);
	const d = Math.trunc((4 * c + 3) / 1461);
	const e = c - Math.trunc(1461 * d / 4);
	const mo = Math.trunc((5 * e + 2) / 153);
	const day = e - Math.trunc((153 * mo + 2) / 5) + 1;
	const month = mo + 3 - 12 * Math.trunc(mo / 10);
	return [
		100 * b + d - 4800 + Math.trunc(mo / 10),
		month,
		day
	];
}
/**
* Fractional lunar day (0 = new moon, ~14.77 = full moon, ~29.53 = next new moon).
*/
function getLunarDay(date = /* @__PURE__ */ new Date()) {
	const raw = (toJDN(date) - START_JDN) / SYNODIC_MONTH;
	const frac = raw - Math.floor(raw);
	return (frac < 0 ? frac + 1 : frac) * SYNODIC_MONTH;
}
/** Map a lunar day to its named phase. */
function getLunarPhase(lunarDay = getLunarDay()) {
	if (lunarDay < BOUNDARIES.WAXING_CRESCENT) return "NEW_MOON";
	if (lunarDay < BOUNDARIES.FIRST_QUARTER) return "WAXING_CRESCENT";
	if (lunarDay < BOUNDARIES.WAXING_GIBBOUS) return "FIRST_QUARTER";
	if (lunarDay < BOUNDARIES.FULL_MOON) return "WAXING_GIBBOUS";
	if (lunarDay < BOUNDARIES.WANING_GIBBOUS) return "FULL_MOON";
	if (lunarDay < BOUNDARIES.LAST_QUARTER) return "WANING_GIBBOUS";
	if (lunarDay < BOUNDARIES.WANING_CRESCENT) return "LAST_QUARTER";
	if (lunarDay < BOUNDARIES.NEW_MOON_UPPER) return "WANING_CRESCENT";
	if (lunarDay < BOUNDARIES.NEW_MOON_UPPER_END) return "NEW_MOON";
	throw new RangeError(`Lunar day ${lunarDay} is out of range [0, ${SYNODIC_MONTH})`);
}
/** Illumination fraction (0 = new moon, 1 = full moon). */
function getIllumination(lunarDay = getLunarDay()) {
	return (1 - Math.cos(lunarDay / SYNODIC_MONTH * 2 * Math.PI)) / 2;
}
/** Full phase info for a given date. */
function getPhaseInfo(date = /* @__PURE__ */ new Date()) {
	const lunarDay = getLunarDay(date);
	return {
		date: date.toISOString().slice(0, 10),
		lunarDay: +lunarDay.toFixed(4),
		phase: getLunarPhase(lunarDay),
		illumination: +getIllumination(lunarDay).toFixed(4)
	};
}
/** Phase for each day of the given month. */
function getMonthPhases(year, month) {
	const results = [];
	const daysInMonth = new Date(year, month, 0).getDate();
	for (let day = 1; day <= daysInMonth; day++) results.push(getPhaseInfo(new Date(year, month - 1, day)));
	return results;
}
const PHASE_EMOJI = {
	NEW_MOON: "🌑",
	WAXING_CRESCENT: "🌒",
	FIRST_QUARTER: "🌓",
	WAXING_GIBBOUS: "🌔",
	FULL_MOON: "🌕",
	WANING_GIBBOUS: "🌖",
	LAST_QUARTER: "🌗",
	WANING_CRESCENT: "🌘"
};
function getPhaseEmoji(phase) {
	return PHASE_EMOJI[phase];
}

//#endregion
export { PHASES, SYNODIC_MONTH, fromJDN, getIllumination, getLunarDay, getLunarPhase, getMonthPhases, getPhaseEmoji, getPhaseInfo, toJDN };
//# sourceMappingURL=index.mjs.map