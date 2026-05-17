const STANDARD_PAR = [4, 4, 5, 4, 3, 4, 5, 3, 4];
const STANDARD_INDEX = [1, 3, 5, 7, 9, 2, 4, 6, 8];

function course(name, club, country, state, par = STANDARD_PAR, index = STANDARD_INDEX) {
  return { name, club, country, state, par: par.slice(0, 9), index: index.slice(0, 9) };
}

const CORE_COURSES = [
  course("Pines", "Nilai Spring", "Malaysia", "Negeri Sembilan", [4, 5, 3, 4, 5, 4, 4, 3, 4], [10, 8, 16, 4, 14, 12, 2, 18, 6]),
  course("Mango", "Nilai Spring", "Malaysia", "Negeri Sembilan", [5, 4, 3, 4, 4, 3, 5, 4, 4], [3, 13, 7, 5, 11, 15, 9, 17, 1]),
  course("Island", "Nilai Spring", "Malaysia", "Negeri Sembilan", [5, 4, 4, 3, 4, 4, 3, 5, 4], [2, 16, 8, 10, 4, 18, 12, 14, 6]),
  course("South", "Staffield", "Malaysia", "Negeri Sembilan", [5, 3, 4, 4, 4, 5, 4, 3, 4], [6, 18, 10, 14, 16, 8, 12, 4, 2]),
  course("West", "Staffield", "Malaysia", "Negeri Sembilan", [5, 4, 4, 4, 5, 3, 4, 3, 4], [13, 15, 7, 1, 5, 9, 11, 17, 3]),
  course("North", "Staffield", "Malaysia", "Negeri Sembilan", [4, 4, 5, 3, 4, 4, 3, 4, 5], [10, 4, 12, 16, 6, 2, 14, 8, 18]),
  course("Rusa 1", "PDGCC", "Malaysia", "Negeri Sembilan", [4, 4, 4, 3, 4, 3, 5, 4, 5], [9, 1, 11, 15, 13, 17, 5, 3, 7]),
  course("Rusa 2", "PDGCC", "Malaysia", "Negeri Sembilan", [5, 4, 5, 3, 4, 4, 4, 3, 4], [6, 18, 2, 14, 12, 8, 4, 16, 10]),
  course("KS1", "Kota Seriemas", "Malaysia", "Negeri Sembilan", [5, 4, 4, 4, 4, 3, 5, 3, 4], [11, 1, 3, 13, 9, 17, 5, 15, 7]),
  course("KS2", "Kota Seriemas", "Malaysia", "Negeri Sembilan", [5, 4, 4, 4, 3, 5, 3, 4, 4], [12, 6, 4, 14, 18, 16, 10, 8, 2]),
  course("TPC Kuala Lumpur West", "TPC Kuala Lumpur", "Malaysia", "Kuala Lumpur"),
  course("TPC Kuala Lumpur East", "TPC Kuala Lumpur", "Malaysia", "Kuala Lumpur"),
  course("The Mines", "The Mines Resort & Golf Club", "Malaysia", "Selangor"),
  course("Saujana Palm", "Saujana Golf & Country Club", "Malaysia", "Selangor"),
  course("Saujana Bunga Raya", "Saujana Golf & Country Club", "Malaysia", "Selangor"),
  course("Kota Permai", "Kota Permai Golf & Country Club", "Malaysia", "Selangor"),
  course("Horizon Hills", "Horizon Hills Golf & Country Club", "Malaysia", "Johor"),
  course("Serapong", "Sentosa Golf Club", "Singapore", "Sentosa"),
  course("Tanjong", "Sentosa Golf Club", "Singapore", "Sentosa"),
  course("Laguna Classic", "Laguna National Golf Resort Club", "Singapore", "East Region"),
  course("Laguna Masters", "Laguna National Golf Resort Club", "Singapore", "East Region"),
  course("Tanah Merah Tampines", "Tanah Merah Country Club", "Singapore", "East Region"),
  course("Tanah Merah Garden", "Tanah Merah Country Club", "Singapore", "East Region"),
  course("Black Mountain", "Black Mountain Golf Club", "Thailand", "Hua Hin"),
  course("Banyan", "Banyan Golf Club", "Thailand", "Hua Hin"),
  course("Siam Old Course", "Siam Country Club", "Thailand", "Chonburi"),
  course("Plantation", "Siam Country Club", "Thailand", "Chonburi"),
  course("Thai Country Club", "Thai Country Club", "Thailand", "Chachoengsao"),
  course("Alpine", "Alpine Golf Club", "Thailand", "Pathum Thani"),
  course("Blue Canyon Canyon", "Blue Canyon Country Club", "Thailand", "Phuket"),
  course("Red Mountain", "Red Mountain Golf Club", "Thailand", "Phuket"),
  course("Hoiana Shores", "Hoiana Shores Golf Club", "Vietnam", "Quang Nam"),
  course("Ba Na Hills", "Ba Na Hills Golf Club", "Vietnam", "Da Nang"),
  course("BRG Da Nang Nicklaus", "BRG Da Nang Golf Resort", "Vietnam", "Da Nang"),
  course("BRG Da Nang Norman", "BRG Da Nang Golf Resort", "Vietnam", "Da Nang"),
  course("Laguna Lang Co", "Laguna Golf Lang Co", "Vietnam", "Thua Thien Hue"),
  course("The Bluffs", "The Bluffs Grand Ho Tram Strip", "Vietnam", "Ba Ria-Vung Tau"),
  course("Montgomerie Links", "Montgomerie Links Vietnam", "Vietnam", "Quang Nam"),
  course("Bali National", "Bali National Golf Club", "Indonesia", "Bali"),
  course("New Kuta", "New Kuta Golf", "Indonesia", "Bali"),
  course("Ria Bintan Ocean", "Ria Bintan Golf Club", "Indonesia", "Bintan"),
  course("Ria Bintan Forest", "Ria Bintan Golf Club", "Indonesia", "Bintan"),
  course("Royale Jakarta", "Royale Jakarta Golf Club", "Indonesia", "Jakarta"),
  course("Pondok Indah", "Pondok Indah Golf Course", "Indonesia", "Jakarta"),
  course("Damai Indah BSD", "Damai Indah Golf", "Indonesia", "Banten"),
  course("Anvaya Cove", "Anvaya Cove Golf & Sports Club", "Philippines", "Bataan"),
  course("Manila Southwoods Masters", "Manila Southwoods Golf & Country Club", "Philippines", "Cavite"),
  course("Manila Southwoods Legends", "Manila Southwoods Golf & Country Club", "Philippines", "Cavite"),
  course("The Country Club", "The Country Club", "Philippines", "Laguna"),
  course("Wack Wack East", "Wack Wack Golf & Country Club", "Philippines", "Metro Manila"),
  course("Orchard Palmer", "The Orchard Golf & Country Club", "Philippines", "Cavite"),
  course("Hirono", "Hirono Golf Club", "Japan", "Kansai"),
  course("Kawana Fuji", "Kawana Hotel Golf Course", "Japan", "Shizuoka"),
  course("Naruo", "Naruo Golf Club", "Japan", "Kansai"),
  course("Abiko", "Abiko Golf Club", "Japan", "Chiba"),
  course("Yokohama West", "Yokohama Country Club", "Japan", "Kanagawa"),
  course("Tokyo Golf Club", "Tokyo Golf Club", "Japan", "Saitama"),
  course("Kasumigaseki East", "Kasumigaseki Country Club", "Japan", "Saitama"),
  course("Nine Bridges", "The Club at Nine Bridges", "South Korea", "Jeju"),
  course("South Cape", "South Cape Owners Club", "South Korea", "Gyeongsangnam-do"),
  course("Jack Nicklaus Korea", "Jack Nicklaus Golf Club Korea", "South Korea", "Incheon"),
  course("Anyang", "Anyang Country Club", "South Korea", "Gyeonggi-do"),
  course("Woo Jeong Hills", "Woo Jeong Hills Country Club", "South Korea", "Chungcheongnam-do"),
  course("Shanqin Bay", "Shanqin Bay Golf Club", "China", "Hainan"),
  course("Blackstone", "Mission Hills Haikou", "China", "Hainan"),
  course("Yangtze Dunes", "PGA Golf Club An Ying", "China", "Jiangsu"),
  course("Sheshan", "Sheshan International Golf Club", "China", "Shanghai"),
  course("Spring City Mountain", "Spring City Golf & Lake Resort", "China", "Yunnan"),
  course("Spring City Lake", "Spring City Golf & Lake Resort", "China", "Yunnan"),
  course("Clearwater Bay", "Clearwater Bay Golf & Country Club", "Hong Kong", "New Territories"),
  course("Hong Kong GC New", "Hong Kong Golf Club", "Hong Kong", "Fanling"),
  course("Hong Kong GC Old", "Hong Kong Golf Club", "Hong Kong", "Fanling"),
  course("Macau Golf", "Macau Golf & Country Club", "Macau", "Coloane"),
  course("Sunrise", "Sunrise Golf & Country Club", "Taiwan", "Taoyuan"),
  course("Ta Shee", "Ta Shee Golf & Country Club", "Taiwan", "Taoyuan"),
  course("DLF Golf", "DLF Golf & Country Club", "India", "Gurugram"),
  course("Delhi Golf", "Delhi Golf Club", "India", "Delhi"),
  course("KGA", "Karnataka Golf Association", "India", "Bengaluru"),
  course("Oxford", "Oxford Golf Resort", "India", "Pune"),
  course("Royal Colombo", "Royal Colombo Golf Club", "Sri Lanka", "Colombo"),
  course("Victoria", "Victoria Golf Resort", "Sri Lanka", "Kandy"),
  course("Angkor", "Angkor Golf Resort", "Cambodia", "Siem Reap"),
  course("Vattanac East", "Vattanac Golf Resort", "Cambodia", "Phnom Penh"),
  course("Vattanac West", "Vattanac Golf Resort", "Cambodia", "Phnom Penh"),
  course("Pun Hlaing", "Pun Hlaing Golf Club", "Myanmar", "Yangon")
];

const DEFAULT_COURSES = mergeCourseCatalog(
  CORE_COURSES,
  typeof OSM_ASIA_GOLF_COURSES !== "undefined" ? OSM_ASIA_GOLF_COURSES : []
);
const DEFAULT_FRONT_COURSE = courseKey(CORE_COURSES.find((item) => item.club === "Staffield" && item.name === "North") || DEFAULT_COURSES[0]);
const DEFAULT_BACK_COURSE = courseKey(CORE_COURSES.find((item) => item.club === "Staffield" && item.name === "West") || DEFAULT_COURSES[1] || DEFAULT_COURSES[0]);
const DEFAULT_COURSE_MAP = new Map(DEFAULT_COURSES.map((item) => [courseKey(item), item]));

const PLAYER_CODES = ["A", "B", "C", "D", "E", "F"];
const STORAGE_KEY = "golf-gaming-round-v1";
const MAX_COURSE_OPTIONS = 150;
const MAX_CLUB_DETAIL_GROUPS = 80;
const COURSE_FILTER_IDS = {
  country: ["courseCountryFilter", "courseCountryFilterEdit"],
  state: ["courseStateFilter", "courseStateFilterEdit"],
  letter: ["courseLetterFilter", "courseLetterFilterEdit"],
  search: ["courseSearchFilter", "courseSearchFilterEdit"]
};
const state = loadState();
let activeTab = "setup";
let activeHole = 0;
let activeNine = "front";
let activeCourseName = state.frontCourse;
let activeCountryFilter = "All";
let activeStateFilter = "All";
let activeLetterFilter = "All";
let activeCourseSearch = "";
let courseStorageCache = null;

const $ = (id) => document.getElementById(id);

function defaultState() {
  const players = PLAYER_CODES.map((code, idx) => ({
    code,
    name: ["Tan", "Darren", "Alvin", "Eric", "", ""][idx] || "",
    active: idx < 3
  }));
  return {
    roundName: "Weekend game",
    playerCount: 3,
    frontCourse: DEFAULT_FRONT_COURSE,
    backCourse: DEFAULT_BACK_COURSE,
    courses: DEFAULT_COURSES.map(copyCourse),
    deletedCourseKeys: [],
    players,
    manualPoints: Object.fromEntries(PLAYER_CODES.map((code) => [code, ""])),
    handicapTakers: { front: {}, back: {} },
    handicaps: { front: {}, back: {} },
    holes: Array.from({ length: 18 }, (_, hole) => ({
      scores: Object.fromEntries(PLAYER_CODES.map((code) => [code, ""])),
      ups: Object.fromEntries(PLAYER_CODES.map((code) => [code, true])),
      fringes: Object.fromEntries(PLAYER_CODES.map((code) => [code, ""]))
    }))
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? migrateState(saved) : defaultState();
  } catch {
    return defaultState();
  }
}

function migrateState(saved) {
  const base = defaultState();
  const deletedCourseKeys = Array.isArray(saved.deletedCourseKeys) ? saved.deletedCourseKeys : [];
  const savedCourses = Array.isArray(saved.courses) ? saved.courses : [];
  const courses = normalizeCourses(savedCourses, deletedCourseKeys);
  return {
    ...base,
    ...saved,
    courses,
    deletedCourseKeys,
    frontCourse: normalizeCourseSelection(saved.frontCourse || base.frontCourse, courses),
    backCourse: normalizeCourseSelection(saved.backCourse || base.backCourse, courses),
    players: PLAYER_CODES.map((code, idx) => ({ ...base.players[idx], ...(saved.players?.[idx] || {}) })),
    manualPoints: { ...base.manualPoints, ...(saved.manualPoints || {}) },
    handicapTakers: { ...base.handicapTakers, ...(saved.handicapTakers || {}) },
    handicaps: { ...base.handicaps, ...(saved.handicaps || {}) },
    holes: base.holes.map((hole, idx) => ({
      scores: { ...hole.scores, ...(saved.holes?.[idx]?.scores || {}) },
      ups: { ...hole.ups, ...(saved.holes?.[idx]?.ups || {}) },
      fringes: { ...hole.fringes, ...(saved.holes?.[idx]?.fringes || {}) }
    }))
  };
}

function saveState() {
  try {
    const saved = {
      ...state,
      courses: coursesForStorage()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    setSaveStatus("Saved", false);
  } catch {
    setSaveStatus("Save failed", true);
  }
}

function setSaveStatus(text, isError = false) {
  const node = $("saveStatus");
  if (!node) return;
  node.textContent = text;
  node.classList.toggle("lose", isError);
}

function activePlayers() {
  return state.players.slice(0, Number(state.playerCount));
}

function copyCourse(course) {
  return {
    name: course.name,
    club: course.club,
    country: course.country || "Custom",
    state: course.state || "Custom",
    par: course.par.slice(0, 9),
    index: course.index.slice(0, 9)
  };
}

function normalizeCourses(courses, deletedCourseKeys = []) {
  const deleted = new Set(deletedCourseKeys);
  const valid = courses
    .filter((course) => course?.name)
    .map((course) => ({
      name: String(course.name).trim(),
      club: String(course.club || "Custom").trim(),
      country: String(course.country || "Custom").trim(),
      state: String(course.state || "Custom").trim(),
      par: normalizeNine(course.par, 4),
      index: normalizeNine(course.index, 1)
    }));
  const merged = new Map(DEFAULT_COURSES
    .filter((item) => !deleted.has(courseKey(item)))
    .map((item) => [courseKey(item), copyCourse(item)]));
  valid.forEach((item) => merged.set(courseKey(item), item));
  return Array.from(merged.values()).sort(courseSort);
}

function coursesForStorage() {
  if (courseStorageCache) return courseStorageCache.map(copyCourse);
  courseStorageCache = state.courses
    .filter((item) => {
      const original = DEFAULT_COURSE_MAP.get(courseKey(item));
      return !original || !sameCourse(item, original);
    })
    .map(copyCourse);
  return courseStorageCache.map(copyCourse);
}

function invalidateCourseStorageCache() {
  courseStorageCache = null;
}

function markDefaultCourseDeleted(key) {
  if (!DEFAULT_COURSE_MAP.has(key) || state.deletedCourseKeys.includes(key)) return;
  state.deletedCourseKeys.push(key);
  invalidateCourseStorageCache();
}

function sameCourse(a, b) {
  return a.name === b.name
    && a.club === b.club
    && a.country === b.country
    && a.state === b.state
    && sameNine(a.par, b.par)
    && sameNine(a.index, b.index);
}

function sameNine(a, b) {
  return Array.from({ length: 9 }, (_, idx) => Number(a?.[idx]) === Number(b?.[idx])).every(Boolean);
}

function mergeCourseCatalog(...catalogs) {
  const merged = new Map();
  catalogs.flat().filter(Boolean).forEach((item) => {
    const course = {
      name: String(item.name || "").trim(),
      club: String(item.club || item.name || "Custom").trim(),
      country: String(item.country || "Custom").trim(),
      state: String(item.state || "Custom").trim(),
      par: normalizeNine(item.par, 4),
      index: normalizeNine(item.index, 1)
    };
    if (!course.name) return;
    const key = courseKey(course);
    if (!merged.has(key)) merged.set(key, course);
  });
  return Array.from(merged.values()).sort(courseSort);
}

function courseSort(a, b) {
  return `${a.country}|${a.state}|${a.club}|${a.name}`.localeCompare(`${b.country}|${b.state}|${b.club}|${b.name}`);
}

function courseKey(course) {
  return `${course.country}|${course.state}|${course.club}|${course.name}`.toLowerCase();
}

function clubKey(course) {
  return `${course.country}|${course.state}|${course.club}`.toLowerCase();
}

function normalizeCourseSelection(value, courses = state.courses) {
  const selected = findCourse(value, courses);
  return selected ? courseKey(selected) : courseKey(courses[0]);
}

function normalizeNine(values, fallback) {
  return Array.from({ length: 9 }, (_, idx) => {
    const value = Number(values?.[idx]);
    return Number.isFinite(value) && value > 0 ? value : fallback;
  });
}

function findCourse(value, courses = state.courses) {
  return courses.find((course) => courseKey(course) === value) || courses.find((course) => course.name === value);
}

function courseByName(value) {
  return findCourse(value) || state.courses[0];
}

function holeCourse(holeIndex) {
  return holeIndex < 9 ? courseByName(state.frontCourse) : courseByName(state.backCourse);
}

function holeInfo(holeIndex) {
  const course = holeCourse(holeIndex);
  const local = holeIndex % 9;
  return {
    number: holeIndex + 1,
    course,
    par: course.par[local],
    index: course.index[local],
    nine: holeIndex < 9 ? "front" : "back"
  };
}

function pairKey(a, b) {
  return `${a}-${b}`;
}

function getHandicap(nine, a, b) {
  const key = pairKey(a, b);
  if (state.handicaps[nine]?.[key] !== undefined) return Number(state.handicaps[nine][key]) || 0;
  const reverse = pairKey(b, a);
  if (state.handicaps[nine]?.[reverse] !== undefined) return -(Number(state.handicaps[nine][reverse]) || 0);
  return 0;
}

function getHandicapTaker(nine, a, b) {
  const key = pairKey(a, b);
  const saved = state.handicapTakers?.[nine]?.[key];
  if (saved === a || saved === b) return saved;
  return getHandicap(nine, a, b) < 0 ? b : a;
}

function setHandicapAmount(nine, a, b, value) {
  const amount = Math.abs(Number(value) || 0);
  const taker = getHandicapTaker(nine, a, b);
  state.handicapTakers[nine][pairKey(a, b)] = taker;
  state.handicaps[nine][pairKey(a, b)] = taker === a ? amount : -amount;
}

function switchHandicapTaker(nine, a, b) {
  const current = getHandicapTaker(nine, a, b);
  const next = current === a ? b : a;
  const amount = Math.abs(getHandicap(nine, a, b));
  state.handicapTakers[nine][pairKey(a, b)] = next;
  state.handicaps[nine][pairKey(a, b)] = next === a ? amount : -amount;
  saveAndRender();
}

function bonusStroke(index, diff) {
  const absDiff = Math.abs(Number(diff) || 0);
  if (absDiff === 0) return 0;
  const cappedDiff = Math.min(absDiff, 18);
  const strokeRank = index % 2 === 0 ? index / 2 : (index + 1) / 2;
  return Math.floor(cappedDiff / 9) + (strokeRank <= cappedDiff % 9 ? 1 : 0);
}

function strokeAdjustment(nine, a, b, index) {
  const diff = getHandicap(nine, a, b);
  if (diff === 0) return 0;
  const stroke = bonusStroke(index, Math.abs(diff));
  return stroke * (diff / -Math.abs(diff));
}

function scoreValue(raw) {
  const value = Number(raw);
  return Number.isFinite(value) ? value : 0;
}

function negativeWinMultiplier(score) {
  if (score === -1) return 2;
  if (score <= -2) return 4;
  return 1;
}

function pairHoleResult(a, b, holeIndex) {
  const info = holeInfo(holeIndex);
  const hole = state.holes[holeIndex];
  const scoreA = scoreValue(hole.scores[a]);
  const scoreB = scoreValue(hole.scores[b]);
  const adjustment = strokeAdjustment(info.nine, a, b, info.index);
  const adjustedA = scoreA + adjustment;
  const bet = adjustedA !== scoreB
    ? (hole.ups[a] ? (hole.ups[b] ? 4 : 2) : (hole.ups[b] ? 2 : 1))
    : 0;
  let value = 0;
  if (adjustedA < scoreB) value = bet * negativeWinMultiplier(scoreA);
  if (scoreB < adjustedA) value = -(bet * negativeWinMultiplier(scoreB));
  return { value, bet, adjustment, adjustedA, scoreA, scoreB };
}

function allPairs() {
  const players = activePlayers();
  const pairs = [];
  for (let i = 0; i < players.length; i += 1) {
    for (let j = i + 1; j < players.length; j += 1) {
      pairs.push([players[i], players[j]]);
    }
  }
  return pairs;
}

function pairSummary(a, b) {
  const front = Array.from({ length: 9 }, (_, idx) => pairHoleResult(a, b, idx).value).reduce((sum, v) => sum + v, 0);
  const back = Array.from({ length: 9 }, (_, idx) => pairHoleResult(a, b, idx + 9).value).reduce((sum, v) => sum + v, 0);
  return { front, back, total: front + back };
}

function pairHoleWin(result) {
  if (result.value > 0) return 1;
  if (result.value < 0) return -1;
  return 0;
}

function pairHoleSummary(a, b) {
  const front = Array.from({ length: 9 }, (_, idx) => pairHoleWin(pairHoleResult(a, b, idx))).reduce((sum, v) => sum + v, 0);
  const back = Array.from({ length: 9 }, (_, idx) => pairHoleWin(pairHoleResult(a, b, idx + 9))).reduce((sum, v) => sum + v, 0);
  return { front, back, total: front + back };
}

function totalsByPlayer() {
  const totals = pairTotalsByPlayer();
  activePlayers().forEach((player) => {
    totals[player.code] += manualPointValue(player.code);
  });
  return totals;
}

function pairTotalsByPlayer() {
  const totals = Object.fromEntries(activePlayers().map((player) => [player.code, 0]));
  allPairs().forEach(([a, b]) => {
    const total = pairSummary(a.code, b.code).total;
    totals[a.code] += total;
    totals[b.code] -= total;
  });
  return totals;
}

function fringeCount(value) {
  const count = Number(value);
  return Number.isFinite(count) ? count : 0;
}

function fringePoints(code, holeIndex) {
  return fringeCount(state.holes[holeIndex].fringes?.[code]) * 2;
}

function fringePointsByPlayer() {
  return Object.fromEntries(activePlayers().map((player) => [
    player.code,
    state.holes.reduce((sum, hole, idx) => sum + fringePoints(player.code, idx), 0)
  ]));
}

function fringeCountsByPlayer() {
  return Object.fromEntries(activePlayers().map((player) => [
    player.code,
    state.holes.reduce((sum, hole) => sum + fringeCount(hole.fringes?.[player.code]), 0)
  ]));
}

function playerBadges(code) {
  const badges = [];
  state.holes.forEach((hole, idx) => {
    const raw = hole.scores?.[code];
    if (raw === "" || raw === undefined) return;
    const score = scoreValue(raw);
    if (score === -1) addBadge(badges, "birdie");
    if (score <= -2) {
      addBadge(badges, holeInfo(idx).par === 3 ? "hio" : "eagle");
    }
  });
  return badges;
}

function addBadge(badges, type) {
  if (!badges.includes(type)) badges.push(type);
}

function playerNameHtml(player) {
  const badges = playerBadges(player.code).map(badgeHtml).join("");
  return `${escapeHtml(displayName(player))}${badges}`;
}

function badgeHtml(type) {
  if (type === "birdie") return `<span class="achievement-badge" title="Birdie">★</span>`;
  if (type === "eagle") return `<span class="achievement-badge" title="Eagle">💨</span>`;
  if (type === "hio") return `<span class="achievement-badge hio" title="Hole in one">HIO</span>`;
  return "";
}

function manualPointValue(code) {
  const value = Number(state.manualPoints?.[code]);
  return Number.isFinite(value) ? value : 0;
}

function holeNetTotals(holeIndex) {
  const totals = Object.fromEntries(activePlayers().map((player) => [player.code, 0]));
  allPairs().forEach(([a, b]) => {
    const value = pairHoleResult(a.code, b.code, holeIndex).value;
    totals[a.code] += value;
    totals[b.code] -= value;
  });
  return totals;
}

function runningTotalsThrough(holeIndex) {
  const totals = Object.fromEntries(activePlayers().map((player) => [player.code, 0]));
  for (let idx = 0; idx <= holeIndex; idx += 1) {
    const holeTotals = holeNetTotals(idx);
    Object.entries(holeTotals).forEach(([code, value]) => {
      totals[code] += value;
    });
  }
  return totals;
}

function honorCodesForHole(holeIndex) {
  for (let idx = holeIndex - 1; idx >= 0; idx -= 1) {
    const totals = holeNetTotals(idx);
    const high = Math.max(...Object.values(totals));
    if (high > 0) {
      return Object.entries(totals)
        .filter(([, value]) => value === high)
        .map(([code]) => code);
    }
  }
  return [];
}

function saveAndRender() {
  saveState();
  render();
}

function renderCourseSelectionControls() {
  if (activeTab === "setup") {
    renderCourseFilters();
    renderCourseOptions();
  }
  if (activeTab === "courses") {
    renderCourseFilters();
    renderCourseEditor();
    renderCourseLibrary();
  }
}

function uniqueSorted(values) {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) => a.localeCompare(b));
}

function stateFilterOptions() {
  return uniqueSorted(state.courses
    .filter((course) => activeCountryFilter === "All" || course.country === activeCountryFilter)
    .map((course) => course.state));
}

function filteredCourses() {
  const search = activeCourseSearch.trim().toLowerCase();
  return state.courses.filter((course) => {
    const countryMatch = activeCountryFilter === "All" || course.country === activeCountryFilter;
    const stateMatch = activeStateFilter === "All" || course.state === activeStateFilter;
    const letterMatch = activeLetterFilter === "All"
      || course.club.toUpperCase().startsWith(activeLetterFilter)
      || course.name.toUpperCase().startsWith(activeLetterFilter);
    const searchText = `${course.country} ${course.state} ${course.club} ${course.name}`.toLowerCase();
    const searchMatch = !search || searchText.includes(search);
    return countryMatch && stateMatch && letterMatch && searchMatch;
  });
}

function filteredCoursesWithSelected(selectedNames = [], limit = MAX_COURSE_OPTIONS) {
  const filtered = filteredCourses();
  const selected = selectedNames
    .map((value) => findCourse(value))
    .filter(Boolean);
  const merged = new Map();
  selected.forEach((course) => merged.set(courseKey(course), course));
  filtered.slice(0, limit).forEach((course) => merged.set(courseKey(course), course));
  return {
    courses: Array.from(merged.values()).sort(courseSort),
    total: filtered.length,
    limited: filtered.length > limit
  };
}

function clubGroupsFromCourses(courses) {
  const groups = new Map();
  courses.forEach((course) => {
    const key = clubKey(course);
    if (!groups.has(key)) {
      groups.set(key, {
        key,
        country: course.country,
        state: course.state,
        club: course.club,
        courses: []
      });
    }
    groups.get(key).courses.push(course);
  });
  return Array.from(groups.values())
    .map((group) => ({ ...group, courses: group.courses.sort(courseSort) }))
    .sort((a, b) => `${a.country}|${a.state}|${a.club}`.localeCompare(`${b.country}|${b.state}|${b.club}`));
}

function courseLabel(course) {
  return `${course.country} - ${course.state} - ${course.club} - ${course.name}`;
}

function shortCourseLabel(course) {
  return `${course.name} (${course.club})`;
}

function courseOptionsHtml(courses, result) {
  const groups = clubGroupsFromCourses(courses);
  return groups.map((group) => `
    <optgroup label="${escapeHtml(group.country)} - ${escapeHtml(group.state)} - ${escapeHtml(group.club)}">
      ${group.courses.map((course) => `<option value="${escapeHtml(courseKey(course))}">${escapeHtml(shortCourseLabel(course))}</option>`).join("")}
    </optgroup>
  `).join("") + limitOption(result);
}

function renderCourseFilters() {
  const countries = uniqueSorted(state.courses.map((course) => course.country));
  if (activeCountryFilter !== "All" && !countries.includes(activeCountryFilter)) activeCountryFilter = "All";
  const states = stateFilterOptions();
  if (activeStateFilter !== "All" && !states.includes(activeStateFilter)) activeStateFilter = "All";
  const letters = uniqueSorted(state.courses.flatMap((course) => [
    course.club.charAt(0).toUpperCase(),
    course.name.charAt(0).toUpperCase()
  ]));
  if (activeLetterFilter !== "All" && !letters.includes(activeLetterFilter)) activeLetterFilter = "All";

  setFilterOptions(COURSE_FILTER_IDS.country, `<option value="All">All countries</option>${countries.map((country) => `<option value="${escapeHtml(country)}">${escapeHtml(country)}</option>`).join("")}`, activeCountryFilter);
  setFilterOptions(COURSE_FILTER_IDS.state, `<option value="All">All states</option>${states.map((stateName) => `<option value="${escapeHtml(stateName)}">${escapeHtml(stateName)}</option>`).join("")}`, activeStateFilter);
  setFilterOptions(COURSE_FILTER_IDS.letter, `<option value="All">A-Z</option>${letters.map((letter) => `<option value="${letter}">${letter}</option>`).join("")}`, activeLetterFilter);
  COURSE_FILTER_IDS.search.forEach((id) => {
    const node = $(id);
    if (node) node.value = activeCourseSearch;
  });

  const filtered = filteredCourses();
  const groups = clubGroupsFromCourses(filtered);
  const text = `${groups.length} clubs / ${filtered.length} nines${filtered.length > MAX_COURSE_OPTIONS ? `, showing ${MAX_COURSE_OPTIONS}` : ""}`;
  ["courseFilterCount", "courseLibraryStatus"].forEach((id) => {
    const node = $(id);
    if (node) node.textContent = text;
  });
}

function setFilterOptions(ids, html, value) {
  ids.forEach((id) => {
    const node = $(id);
    if (!node) return;
    node.innerHTML = html;
    node.value = value;
  });
}

function renderCourseOptions() {
  const result = filteredCoursesWithSelected([state.frontCourse, state.backCourse]);
  const options = courseOptionsHtml(result.courses, result);
  $("frontCourse").innerHTML = options;
  $("backCourse").innerHTML = options;
  $("frontCourse").value = normalizeCourseSelection(state.frontCourse);
  $("backCourse").value = normalizeCourseSelection(state.backCourse);
}

function renderCourseEditor() {
  if (!findCourse(activeCourseName)) activeCourseName = state.frontCourse;
  const course = copyCourse(courseByName(activeCourseName));
  const result = filteredCoursesWithSelected([activeCourseName]);
  $("courseEditSelect").innerHTML = courseOptionsHtml(result.courses, result);
  $("courseEditSelect").value = courseKey(course);
  $("courseCountry").value = course.country;
  $("courseState").value = course.state;
  $("courseClub").value = course.club;
  $("courseName").value = course.name;
  $("courseHoleEditor").innerHTML = course.par.map((par, idx) => `
    <div class="course-hole-row">
      <strong>${idx + 1}</strong>
      <label>
        <span>Par</span>
        <input data-course-par="${idx}" type="number" inputmode="numeric" min="1" value="${par}">
      </label>
      <label>
        <span>Index</span>
        <input data-course-index="${idx}" type="number" inputmode="numeric" min="1" max="18" value="${course.index[idx]}">
      </label>
    </div>
  `).join("");
  $("deleteCourseBtn").disabled = state.courses.length <= 1;
}

function limitOption(result) {
  if (!result.limited) return "";
  const remaining = Math.max(0, result.total - MAX_COURSE_OPTIONS);
  return `<option disabled value="">Type search to show ${remaining} more</option>`;
}

function renderCourseLibrary() {
  const filtered = filteredCourses();
  const groups = clubGroupsFromCourses(filtered);
  const shown = groups.slice(0, MAX_CLUB_DETAIL_GROUPS);
  $("clubDetailList").innerHTML = shown.map((group) => `
    <article class="club-detail-card">
      <div class="club-detail-head">
        <div>
          <strong>${escapeHtml(group.club)}</strong>
          <span>${escapeHtml(group.country)} - ${escapeHtml(group.state)}</span>
        </div>
        <span>${group.courses.length} ${group.courses.length === 1 ? "nine" : "nines"}</span>
      </div>
      <div class="nine-list">
        ${group.courses.map((course) => `
          <div class="nine-chip">
            <div>
              <strong>${escapeHtml(course.name)}</strong>
              <span>Par ${courseParTotal(course)} / Index ${escapeHtml(course.index.join("-"))}</span>
            </div>
            <button data-edit-course="${escapeHtml(courseKey(course))}" type="button">Edit</button>
          </div>
        `).join("")}
      </div>
    </article>
  `).join("") + libraryLimitNote(groups.length);
}

function libraryLimitNote(totalGroups) {
  if (totalGroups <= MAX_CLUB_DETAIL_GROUPS) return "";
  return `<div class="limit-note">Showing ${MAX_CLUB_DETAIL_GROUPS} of ${totalGroups} clubs. Use country, state, alphabet, or search to narrow the full list.</div>`;
}

function courseParTotal(course) {
  return course.par.reduce((sum, par) => sum + Number(par || 0), 0);
}

function renderPlayers() {
  $("playerCount").value = state.playerCount;
  $("setupStatus").textContent = `${state.playerCount} players`;
  $("playerCards").innerHTML = activePlayers().map((player, idx) => `
    <article class="player-card">
      <div class="badge">${player.code}</div>
      <label class="field">
        <span>Player ${idx + 1}</span>
        <input data-player-name="${idx}" type="text" value="${escapeHtml(player.name)}" placeholder="Name">
      </label>
    </article>
  `).join("");
}

function renderHandicaps() {
  $("handicapMatrix").innerHTML = allPairs().map(([a, b]) => {
    const taker = getHandicapTaker(activeNine, a.code, b.code);
    const takerName = taker === a.code ? displayName(a) : displayName(b);
    return `
      <div class="matrix-row">
        <strong>${displayName(a)} vs ${displayName(b)}</strong>
        <input data-hcap="${a.code}:${b.code}" type="number" inputmode="numeric" min="0" value="${Math.abs(getHandicap(activeNine, a.code, b.code))}" aria-label="${displayName(a)} vs ${displayName(b)} strokes">
        <button class="taker-button" data-hcap-switch="${a.code}:${b.code}" type="button">${takerName} take</button>
      </div>
    `;
  }).join("");
}

function renderHoleStepper() {
  $("holeStepper").innerHTML = Array.from({ length: 18 }, (_, idx) => `
    <button class="hole-btn ${idx === activeHole ? "active" : ""}" data-hole="${idx}" type="button">${idx + 1}</button>
  `).join("");
}

function renderScores() {
  const info = holeInfo(activeHole);
  const honors = honorCodesForHole(activeHole);
  const runningTotals = runningTotalsThrough(activeHole);
  $("holeMeta").textContent = `${info.course.name} - Par ${info.par} - Index ${info.index}`;
  $("scoreCards").innerHTML = activePlayers().map((player) => {
    const hole = state.holes[activeHole];
    const score = hole.scores[player.code];
    const up = hole.ups[player.code];
    const fringe = hole.fringes[player.code];
    const isHonor = honors.includes(player.code);
    return `
      <article class="score-card">
        <div class="score-head">
          <span class="score-name ${isHonor ? "honor-name" : ""}">${displayName(player)}</span>
          <span class="score-total ${amountClass(runningTotals[player.code])}">Total ${formatAmount(runningTotals[player.code])}</span>
        </div>
        <div class="score-controls">
          <div class="field">
            <span>Score</span>
            <div class="score-input-row">
              <input data-score="${player.code}" type="text" inputmode="text" pattern="-?[0-9]*" value="${score}" placeholder="0">
              <button class="sign-button ${scoreValue(score) < 0 ? "active" : ""}" data-score-sign="${player.code}" type="button" aria-label="Toggle negative score for ${escapeHtml(displayName(player))}">+/-</button>
            </div>
          </div>
          <label class="field">
            <span>Fringe</span>
            <input data-fringe="${player.code}" type="number" inputmode="numeric" min="0" value="${fringe}" placeholder="0">
          </label>
          <div class="toggle" aria-label="${displayName(player)} up status">
            <button data-up="${player.code}:true" class="${up ? "active" : ""}" type="button">Y</button>
            <button data-up="${player.code}:false" class="${!up ? "active" : ""}" type="button">No</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  renderScoreSummary();
}

function renderScoreSummary() {
  const players = activePlayers();
  const fringeTotals = fringePointsByPlayer();
  const fringeCounts = fringeCountsByPlayer();
  const finalRunningTotals = runningTotalsThrough(17);
  $("scoreSummary").innerHTML = `
    <div class="table-scroll">
      <table class="live-score-table">
        <thead>
          <tr>
            <th>Hole</th>
            <th>Par</th>
            ${players.map((player) => `<th>${escapeHtml(displayName(player))}<br>Score</th><th>Run</th><th>Fringe</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${Array.from({ length: 18 }, (_, idx) => {
            const info = holeInfo(idx);
            const runningTotals = runningTotalsThrough(idx);
            return `
              <tr class="${idx === activeHole ? "active-row" : ""}">
                <td><button data-hole="${idx}" type="button">${idx + 1}</button></td>
                <td>${info.par}</td>
                ${players.map((player) => `<td class="${negativeScoreClass(state.holes[idx].scores[player.code])}">${displayScore(state.holes[idx].scores[player.code])}</td><td class="${amountClass(runningTotals[player.code])}">${formatAmount(runningTotals[player.code])}</td><td>${displayScore(state.holes[idx].fringes[player.code])}</td>`).join("")}
              </tr>
            `;
          }).join("")}
        </tbody>
        <tfoot>
          <tr>
            <th>Total</th>
            <th>${Array.from({ length: 18 }, (_, idx) => holeInfo(idx).par).reduce((sum, par) => sum + par, 0)}</th>
            ${players.map((player) => `<th>${playerGrossTotal(player.code)}</th><th class="${amountClass(finalRunningTotals[player.code])}">${formatAmount(finalRunningTotals[player.code])}</th><th>${fringeCounts[player.code]} (${formatAmount(fringeTotals[player.code])})</th>`).join("")}
          </tr>
        </tfoot>
      </table>
    </div>
  `;
}

function playerGrossTotal(code) {
  return state.holes.reduce((sum, hole) => sum + scoreValue(hole.scores[code]), 0);
}

function renderResults() {
  const totals = totalsByPlayer();
  const pairTotals = pairTotalsByPlayer();
  const fringeTotals = fringePointsByPlayer();
  const fringeCounts = fringeCountsByPlayer();
  const sorted = activePlayers().slice().sort((a, b) => totals[b.code] - totals[a.code]);
  $("resultStatus").textContent = `${allPairs().length} matches`;
  $("leaderboard").innerHTML = sorted.map((player) => `
    <article class="leader-card">
      <div>
        <strong>${playerNameHtml(player)}</strong>
        <span>Match ${formatAmount(pairTotals[player.code])} / Fringe record ${fringeCounts[player.code]} (${formatAmount(fringeTotals[player.code])})</span>
        <label class="manual-field">
          <span>Manual points</span>
          <input data-manual-point="${player.code}" type="number" inputmode="numeric" value="${state.manualPoints[player.code]}" placeholder="0">
        </label>
        <span>Final points</span>
      </div>
      <span data-final-total="${player.code}" class="amount ${amountClass(totals[player.code])}">${formatAmount(totals[player.code])}</span>
    </article>
  `).join("");
  $("pairResults").innerHTML = allPairs().map(([a, b]) => {
    const pointResult = pairSummary(a.code, b.code);
    const holeResult = pairHoleSummary(a.code, b.code);
    return `
      <article class="pair-card">
        <div class="pair-head">
          <strong>${playerNameHtml(a)} vs ${playerNameHtml(b)}</strong>
          <span class="amount ${amountClass(holeResult.total)}">${formatHoleCount(holeResult.total)}</span>
        </div>
        <div class="pair-grid">
          <div class="mini-stat"><span>1st 9 holes</span><strong>${formatHoleCount(holeResult.front)}</strong></div>
          <div class="mini-stat"><span>2nd 9 holes</span><strong>${formatHoleCount(holeResult.back)}</strong></div>
          <div class="mini-stat"><span>Points</span><strong>${formatAmount(pointResult.total)}</strong></div>
          <div class="mini-stat"><span>Status</span><strong>${holeResult.total === 0 ? "square" : holeResult.total > 0 ? "up" : "down"}</strong></div>
        </div>
      </article>
    `;
  }).join("");
  $("printReport").innerHTML = buildReportHtml(totals);
}

function updateFinalDisplays() {
  const totals = totalsByPlayer();
  activePlayers().forEach((player) => {
    const node = document.querySelector(`[data-final-total="${player.code}"]`);
    if (!node) return;
    node.textContent = formatAmount(totals[player.code]);
    node.className = `amount ${amountClass(totals[player.code])}`;
  });
  $("printReport").innerHTML = buildReportHtml(totals);
}

function buildReportHtml(totals) {
  const players = activePlayers();
  const pairTotals = pairTotalsByPlayer();
  const fringeTotals = fringePointsByPlayer();
  const fringeCounts = fringeCountsByPlayer();
  const pairSections = allPairs().map(([a, b]) => buildPairReport(a, b)).join("");
  return `
    <article class="report-doc">
      <div class="report-title">
        <div>
          <p class="eyebrow">Full detail report</p>
          <h2>${escapeHtml(state.roundName || "Golf round")}</h2>
        </div>
        <span>${escapeHtml(courseByName(state.frontCourse).name)} / ${escapeHtml(courseByName(state.backCourse).name)}</span>
      </div>
      <div class="report-split report-summary">
        <span>${players.length} players</span>
        <span>${allPairs().length} matches</span>
        <span>Front ${escapeHtml(courseByName(state.frontCourse).name)}</span>
        <span>Back ${escapeHtml(courseByName(state.backCourse).name)}</span>
      </div>
      <table class="report-table compact">
        <thead>
          <tr>${players.map((player) => `<th>${playerNameHtml(player)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          <tr>${players.map((player) => `<td>Match ${formatAmount(pairTotals[player.code])}</td>`).join("")}</tr>
          <tr>${players.map((player) => `<td>Fringe record ${fringeCounts[player.code]} (${formatAmount(fringeTotals[player.code])})</td>`).join("")}</tr>
          <tr>${players.map((player) => `<td>Manual ${formatAmount(manualPointValue(player.code))}</td>`).join("")}</tr>
          <tr>${players.map((player) => `<td class="${amountClass(totals[player.code])}">Final ${formatAmount(totals[player.code])}</td>`).join("")}</tr>
        </tbody>
      </table>

      <h3>Individual score by hole</h3>
      <div class="table-scroll">
        <table class="report-table">
          <thead>
            <tr>
              <th>Hole</th>
              <th>Par</th>
              <th>Index</th>
              ${players.map((player) => `<th>${playerNameHtml(player)}<br>Score</th><th>Up</th><th>Fringe</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${Array.from({ length: 18 }, (_, idx) => {
              const info = holeInfo(idx);
              return `
                <tr>
                  <td>${idx + 1}</td>
                  <td>${info.par}</td>
                  <td>${info.index}</td>
                  ${players.map((player) => `
                    <td class="${negativeScoreClass(state.holes[idx].scores[player.code])}">${displayScore(state.holes[idx].scores[player.code])}</td>
                    <td>${state.holes[idx].ups[player.code] ? "Y" : "No"}</td>
                    <td>${displayScore(state.holes[idx].fringes[player.code])}</td>
                  `).join("")}
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>

      <h3>Pair matches</h3>
      ${buildPairMatchesReport()}

      <h3>Player vs player hole-by-hole</h3>
      ${pairSections}
    </article>
  `;
}

function buildPairMatchesReport() {
  return `
    <div class="table-scroll">
      <table class="report-table compact">
        <thead>
          <tr>
            <th>Pair</th>
            <th>1st 9 holes</th>
            <th>2nd 9 holes</th>
            <th>Total holes</th>
            <th>Points</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${allPairs().map(([a, b]) => {
            const pointResult = pairSummary(a.code, b.code);
            const holeResult = pairHoleSummary(a.code, b.code);
            return `
              <tr>
                <td>${playerNameHtml(a)} vs ${playerNameHtml(b)}</td>
                <td>${formatHoleCount(holeResult.front)}</td>
                <td>${formatHoleCount(holeResult.back)}</td>
                <td class="${amountClass(holeResult.total)}">${formatHoleCount(holeResult.total)}</td>
                <td class="${amountClass(pointResult.total)}">${formatAmount(pointResult.total)}</td>
                <td>${holeResult.total === 0 ? "square" : holeResult.total > 0 ? "up" : "down"}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function buildPairReport(a, b) {
  let runningHoles = 0;
  const pointSummary = pairSummary(a.code, b.code);
  const holeSummary = pairHoleSummary(a.code, b.code);
  return `
    <section class="pair-report">
      <h4>${playerNameHtml(a)} vs ${playerNameHtml(b)} (${formatHoleCount(holeSummary.total)}, points ${formatAmount(pointSummary.total)})</h4>
      <div class="table-scroll">
        <table class="report-table compact">
          <thead>
            <tr>
              <th>Hole</th>
              <th>Par</th>
              <th>Index</th>
              <th>${playerNameHtml(a)}</th>
              <th>Adj</th>
              <th>${playerNameHtml(b)}</th>
              <th>Bet</th>
              <th>Winner</th>
              <th>Hole win</th>
              <th>Points</th>
              <th>Run holes</th>
            </tr>
          </thead>
          <tbody>
            ${Array.from({ length: 18 }, (_, idx) => {
              const info = holeInfo(idx);
              const result = pairHoleResult(a.code, b.code, idx);
              const holeWin = pairHoleWin(result);
              runningHoles += holeWin;
              return `
                <tr>
                  <td>${idx + 1}</td>
                  <td>${info.par}</td>
                  <td>${info.index}</td>
                  <td class="${negativeScoreClass(state.holes[idx].scores[a.code])}">${displayScore(state.holes[idx].scores[a.code])}</td>
                  <td>${formatAdjustment(result.adjustment)}</td>
                  <td class="${negativeScoreClass(state.holes[idx].scores[b.code])}">${displayScore(state.holes[idx].scores[b.code])}</td>
                  <td>${result.bet}</td>
                  <td>${pointWinner(result.value, a, b)}</td>
                  <td class="${amountClass(holeWin)}">${formatHoleWin(holeWin)}</td>
                  <td class="${amountClass(result.value)}">${formatAmount(result.value)}</td>
                  <td class="${amountClass(runningHoles)}">${formatHoleCount(runningHoles)}</td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
      <div class="report-split">
        <span>1st 9 ${formatHoleCount(holeSummary.front)}</span>
        <span>2nd 9 ${formatHoleCount(holeSummary.back)}</span>
        <span>Total ${formatHoleCount(holeSummary.total)}</span>
        <span>Points ${formatAmount(pointSummary.total)}</span>
      </div>
    </section>
  `;
}

async function openPrintReport() {
  const html = buildStandaloneReportHtml(buildReportHtml(totalsByPlayer()));
  const fileName = reportFileName();
  const blob = new Blob([html], { type: "text/html" });
  if (isMobileDevice() && await shareReportBlob(blob, fileName)) return;
  if (openReportWindow(blob)) return;
  if (await shareReportBlob(blob, fileName)) return;
  downloadReportBlob(blob, fileName);
}

function buildStandaloneReportHtml(reportHtml) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(state.roundName || "Golf report")}</title>
  <style>${standaloneReportStyles()}</style>
</head>
<body>
  <div class="print-toolbar">
    <button type="button" onclick="window.print()">Print</button>
  </div>
  ${reportHtml}
</body>
</html>`;
}

function standaloneReportStyles() {
  return `
    body {
      margin: 0;
      padding: 18px;
      background: #fff;
      color: #17211d;
      font-family: Arial, Helvetica, sans-serif;
    }

    .print-toolbar {
      position: sticky;
      top: 0;
      z-index: 2;
      display: flex;
      justify-content: flex-end;
      padding: 8px 0 14px;
      background: #fff;
    }

    .print-toolbar button {
      min-height: 44px;
      border: 0;
      border-radius: 8px;
      padding: 0 18px;
      background: #1f6f5b;
      color: #fff;
      font-weight: 900;
    }

    .report-doc {
      max-width: 1180px;
      margin: 0 auto;
    }

    .report-title,
    .report-split {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 12px;
    }

    .eyebrow,
    .report-summary,
    .report-split {
      color: #596963;
      font-size: 12px;
      font-weight: 800;
    }

    h2,
    h3,
    h4,
    p {
      margin: 0 0 8px;
    }

    .table-scroll {
      overflow-x: auto;
      margin-bottom: 14px;
    }

    .report-table {
      width: 100%;
      min-width: 760px;
      border-collapse: collapse;
      font-size: 12px;
    }

    .report-table.compact {
      min-width: 560px;
    }

    .report-table th,
    .report-table td {
      border: 1px solid #d9e2dc;
      padding: 6px;
      text-align: center;
      vertical-align: top;
    }

    .report-table th {
      background: #eef5f1;
      color: #1f6f5b;
      font-weight: 900;
    }

    .report-table td:first-child,
    .report-table th:first-child {
      text-align: left;
    }

    .win {
      color: #168454;
      font-weight: 950;
    }

    .lose {
      color: #c24437;
      font-weight: 950;
    }

    .negative-score {
      background: #fff1a8 !important;
      color: #4d3400;
      font-weight: 950;
    }

    .achievement-badge {
      display: inline-block;
      margin-left: 3px;
      font-size: 10px;
      font-weight: 950;
      vertical-align: top;
    }

    .achievement-badge.hio {
      border: 1px solid #1f6f5b;
      border-radius: 4px;
      padding: 1px 3px;
      color: #1f6f5b;
    }

    .pair-report {
      margin-top: 14px;
      break-inside: avoid;
    }

    @media print {
      @page {
        margin: 12mm;
      }

      body {
        padding: 0;
      }

      .print-toolbar {
        display: none;
      }

      .table-scroll {
        overflow: visible;
      }

      .report-table,
      .report-table.compact {
        min-width: 0;
        font-size: 9px;
      }

      .report-table th,
      .report-table td {
        padding: 4px;
      }
    }
  `;
}

function reportFileName() {
  const name = String(state.roundName || "golf-report")
    .trim()
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase() || "golf-report";
  return `${name}-${new Date().toISOString().slice(0, 10)}.html`;
}

function isMobileDevice() {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "")
    || window.matchMedia?.("(pointer: coarse)")?.matches;
}

async function shareReportBlob(blob, fileName) {
  if (!navigator.share || typeof File === "undefined") return false;
  const file = new File([blob], fileName, { type: "text/html" });
  if (navigator.canShare && !navigator.canShare({ files: [file] })) return false;
  try {
    await navigator.share({
      title: state.roundName || "Golf report",
      text: "Golf gaming full detail report",
      files: [file]
    });
    setSaveStatus("Report shared", false);
    return true;
  } catch {
    return false;
  }
}

function openReportWindow(blob) {
  const url = URL.createObjectURL(blob);
  const reportWindow = window.open(url, "_blank");
  if (!reportWindow) {
    URL.revokeObjectURL(url);
    return false;
  }
  setSaveStatus("Report opened", false);
  window.setTimeout(() => {
    try {
      reportWindow.focus();
      reportWindow.print();
    } catch {
      // Some mobile WebViews block direct print; the report page still has its own Print button.
    }
  }, 800);
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}

function downloadReportBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  setSaveStatus("Report saved", false);
}

function displayScore(value) {
  return value === "" || value === undefined ? "-" : escapeHtml(value);
}

function negativeScoreClass(value) {
  return scoreValue(value) < 0 ? "negative-score" : "";
}

function toggleScoreSign(code) {
  const raw = String(state.holes[activeHole].scores[code] ?? "").trim();
  const value = Number(raw);
  if (!raw || !Number.isFinite(value) || value === 0) {
    state.holes[activeHole].scores[code] = "-1";
    return;
  }
  state.holes[activeHole].scores[code] = String(value > 0 ? -value : Math.abs(value));
}

function pointWinner(value, a, b) {
  if (value > 0) return playerNameHtml(a);
  if (value < 0) return playerNameHtml(b);
  return "Square";
}

function formatAdjustment(value) {
  if (value > 0) return `+${value}`;
  if (value < 0) return `${value}`;
  return "0";
}

function collectCourseFromForm() {
  return {
    country: $("courseCountry").value.trim() || "Custom",
    state: $("courseState").value.trim() || "Custom",
    club: $("courseClub").value.trim() || "Custom",
    name: $("courseName").value.trim() || uniqueCourseName("New course"),
    par: Array.from({ length: 9 }, (_, idx) => positiveNumber(document.querySelector(`[data-course-par="${idx}"]`)?.value, 4)),
    index: Array.from({ length: 9 }, (_, idx) => positiveNumber(document.querySelector(`[data-course-index="${idx}"]`)?.value, idx + 1))
  };
}

function positiveNumber(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

function uniqueCourseName(baseName) {
  let name = baseName;
  let suffix = 2;
  while (state.courses.some((course) => course.country === "Custom" && course.state === "Custom" && course.club === "Custom" && course.name === name)) {
    name = `${baseName} ${suffix}`;
    suffix += 1;
  }
  return name;
}

function uniqueCourseNameForClub(baseName, baseCourse) {
  let name = baseName;
  let suffix = 2;
  while (state.courses.some((course) => (
    course.country === baseCourse.country
    && course.state === baseCourse.state
    && course.club === baseCourse.club
    && course.name === name
  ))) {
    name = `${baseName} ${suffix}`;
    suffix += 1;
  }
  return name;
}

function ordinal(value) {
  const suffix = value % 10 === 1 && value % 100 !== 11 ? "st"
    : value % 10 === 2 && value % 100 !== 12 ? "nd"
      : value % 10 === 3 && value % 100 !== 13 ? "rd"
        : "th";
  return `${value}${suffix}`;
}

function addCourse() {
  const name = uniqueCourseName("1st 9");
  const newCourse = {
    name,
    club: "New club",
    country: activeCountryFilter === "All" ? "Custom" : activeCountryFilter,
    state: activeStateFilter === "All" ? "Custom" : activeStateFilter,
    par: Array(9).fill(4),
    index: [1, 2, 3, 4, 5, 6, 7, 8, 9]
  };
  state.courses.push(newCourse);
  activeCourseName = courseKey(newCourse);
  invalidateCourseStorageCache();
  saveAndRender();
}

function addNineToClub() {
  const baseCourse = courseByName(activeCourseName || state.frontCourse);
  const existing = state.courses.filter((course) => clubKey(course) === clubKey(baseCourse));
  const newCourse = {
    name: uniqueCourseNameForClub(`${ordinal(existing.length + 1)} 9`, baseCourse),
    club: baseCourse.club,
    country: baseCourse.country,
    state: baseCourse.state,
    par: Array(9).fill(4),
    index: [1, 2, 3, 4, 5, 6, 7, 8, 9]
  };
  state.courses.push(newCourse);
  activeCourseName = courseKey(newCourse);
  invalidateCourseStorageCache();
  saveAndRender();
}

function saveCourse() {
  const oldCourse = courseByName(activeCourseName);
  const oldKey = oldCourse ? courseKey(oldCourse) : activeCourseName;
  const course = collectCourseFromForm();
  const newKey = courseKey(course);
  const conflict = state.courses.some((item) => courseKey(item) === newKey && courseKey(item) !== oldKey);
  if (conflict) {
    alert("This course already exists. Please adjust country, state, club, or course name.");
    return;
  }
  const idx = state.courses.findIndex((item) => courseKey(item) === oldKey);
  if (idx >= 0) state.courses[idx] = course;
  state.courses.sort(courseSort);
  if (newKey !== oldKey) markDefaultCourseDeleted(oldKey);
  invalidateCourseStorageCache();
  if (normalizeCourseSelection(state.frontCourse) === oldKey) state.frontCourse = newKey;
  if (normalizeCourseSelection(state.backCourse) === oldKey) state.backCourse = newKey;
  activeCourseName = newKey;
  saveAndRender();
}

function deleteCourse() {
  if (state.courses.length <= 1) return;
  const activeCourse = courseByName(activeCourseName);
  const activeKey = courseKey(activeCourse);
  if (!confirm(`Delete ${activeCourse.name}?`)) return;
  state.courses = state.courses.filter((course) => courseKey(course) !== activeKey);
  markDefaultCourseDeleted(activeKey);
  invalidateCourseStorageCache();
  const replacement = courseKey(state.courses[0]);
  if (normalizeCourseSelection(state.frontCourse) === activeKey) state.frontCourse = replacement;
  if (normalizeCourseSelection(state.backCourse) === activeKey) state.backCourse = replacement;
  activeCourseName = replacement;
  saveAndRender();
}

function render() {
  document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === activeTab));
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.tab === activeTab));
  document.querySelectorAll(".mini-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.nine === activeNine));
  $("roundTitle").textContent = state.roundName || "New round";
  $("roundName").value = state.roundName;
  if (activeTab === "setup") {
    renderCourseFilters();
    renderCourseOptions();
    renderPlayers();
    renderHandicaps();
  }
  if (activeTab === "score") {
    renderHoleStepper();
    renderScores();
  }
  if (activeTab === "results") {
    renderResults();
  }
  if (activeTab === "courses") {
    renderCourseFilters();
    renderCourseEditor();
    renderCourseLibrary();
  }
}

function displayName(player) {
  return player.name?.trim() || player.code;
}

function formatAmount(value) {
  if (value > 0) return `+${value}`;
  return `${value}`;
}

function formatHoleWin(value) {
  if (value > 0) return "+1";
  if (value < 0) return "-1";
  return "0";
}

function formatHoleCount(value) {
  if (value === 0) return "square";
  return `${value > 0 ? "+" : ""}${value} ${Math.abs(value) === 1 ? "hole" : "holes"}`;
}

function amountClass(value) {
  if (value > 0) return "win";
  if (value < 0) return "lose";
  return "";
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function courseFilterKind(id) {
  return Object.entries(COURSE_FILTER_IDS).find(([, ids]) => ids.includes(id))?.[0];
}

function handleCourseFilterInput(target) {
  const kind = courseFilterKind(target.id);
  if (!kind) return false;
  if (kind === "country") {
    activeCountryFilter = target.value;
    activeStateFilter = "All";
  }
  if (kind === "state") activeStateFilter = target.value;
  if (kind === "letter") activeLetterFilter = target.value;
  if (kind === "search") activeCourseSearch = target.value;
  renderCourseSelectionControls();
  return true;
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.tab) activeTab = target.dataset.tab;
  if (target.dataset.nine) activeNine = target.dataset.nine;
  if (target.dataset.hole) activeHole = Number(target.dataset.hole);
  if (target.dataset.editCourse) {
    activeTab = "courses";
    activeCourseName = target.dataset.editCourse;
    render();
    return;
  }
  if (target.dataset.up) {
    const [code, value] = target.dataset.up.split(":");
    state.holes[activeHole].ups[code] = value === "true";
  }
  if (target.dataset.scoreSign) {
    toggleScoreSign(target.dataset.scoreSign);
    saveAndRender();
    return;
  }
  if (target.dataset.hcapSwitch) {
    const [a, b] = target.dataset.hcapSwitch.split(":");
    switchHandicapTaker(activeNine, a, b);
    return;
  }
  if (target.id === "nextHoleBtn") activeHole = Math.min(17, activeHole + 1);
  if (target.id === "prevHoleBtn") activeHole = Math.max(0, activeHole - 1);
  if (target.id === "addCourseBtn") {
    addCourse();
    return;
  }
  if (target.id === "addNineBtn") {
    addNineToClub();
    return;
  }
  if (target.id === "saveCourseBtn") {
    saveCourse();
    return;
  }
  if (target.id === "deleteCourseBtn") {
    deleteCourse();
    return;
  }
  if (target.id === "printReportBtn") {
    openPrintReport();
    return;
  }
  if (target.id === "newRoundBtn" && confirm("Reset this round?")) {
    const courses = state.courses.map(copyCourse);
    const deletedCourseKeys = state.deletedCourseKeys.slice();
    Object.assign(state, defaultState(), { courses, deletedCourseKeys });
    activeTab = "setup";
    activeHole = 0;
    activeCourseName = state.frontCourse;
  }
  saveAndRender();
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (target.id === "roundName") state.roundName = target.value;
  if (target.id === "playerCount") state.playerCount = Number(target.value);
  if (handleCourseFilterInput(target)) return;
  if (target.id === "courseCountryFilter") {
    activeCountryFilter = target.value;
    activeStateFilter = "All";
    renderCourseSelectionControls();
    return;
  }
  if (target.id === "courseStateFilter") {
    activeStateFilter = target.value;
    renderCourseSelectionControls();
    return;
  }
  if (target.id === "courseLetterFilter") {
    activeLetterFilter = target.value;
    renderCourseSelectionControls();
    return;
  }
  if (target.id === "courseSearchFilter") {
    activeCourseSearch = target.value;
    renderCourseSelectionControls();
    return;
  }
  if (target.id === "frontCourse") state.frontCourse = target.value;
  if (target.id === "backCourse") state.backCourse = target.value;
  if (target.id === "courseEditSelect") {
    activeCourseName = target.value;
    renderCourseEditor();
    return;
  }
  if (target.dataset.playerName) {
    state.players[Number(target.dataset.playerName)].name = target.value;
    saveState();
    renderHandicaps();
    return;
  }
  if (target.dataset.score) state.holes[activeHole].scores[target.dataset.score] = target.value;
  if (target.dataset.fringe) state.holes[activeHole].fringes[target.dataset.fringe] = target.value;
  if (target.dataset.manualPoint) {
    state.manualPoints[target.dataset.manualPoint] = target.value;
    saveState();
    updateFinalDisplays();
    return;
  }
  if (target.dataset.hcap) {
    const [a, b] = target.dataset.hcap.split(":");
    setHandicapAmount(activeNine, a, b, target.value);
    saveState();
    return;
  }
  if (target.dataset.score || target.dataset.fringe) {
    saveState();
    renderScoreSummary();
    return;
  }
  if (target.id === "playerCount" || target.id === "frontCourse" || target.id === "backCourse") {
    saveAndRender();
    return;
  }
  if (target.id === "roundName") {
    $("roundTitle").textContent = state.roundName || "New round";
    saveState();
    return;
  }
  saveState();
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (handleCourseFilterInput(target)) return;
  if (target.id === "courseCountryFilter") {
    activeCountryFilter = target.value;
    activeStateFilter = "All";
    renderCourseSelectionControls();
  }
  if (target.id === "courseStateFilter") {
    activeStateFilter = target.value;
    renderCourseSelectionControls();
  }
  if (target.id === "courseLetterFilter") {
    activeLetterFilter = target.value;
    renderCourseSelectionControls();
  }
  if (target.id === "courseSearchFilter") {
    activeCourseSearch = target.value;
    renderCourseSelectionControls();
  }
  if (target.id === "courseEditSelect") {
    activeCourseName = target.value;
    renderCourseEditor();
  }
  if (target.id === "frontCourse" || target.id === "backCourse") {
    state[target.id] = target.value;
    saveAndRender();
  }
});

window.addEventListener("pagehide", () => saveState());
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") saveState();
});

render();
