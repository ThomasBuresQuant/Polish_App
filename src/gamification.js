const STORAGE_KEY = "polish-app-progress";

function today() {
  return new Date().toISOString().slice(0, 10); // "2026-07-19"
}

function load() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : { points: 0, days: [] };
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function recordCorrectAnswer() {
  const data = load();
  data.points += 1;
  const t = today();
  if (!data.days.includes(t)) data.days.push(t);
  save(data);
}

export function getProgress() {
  return load();
}

export function getStreak() {
  const { days } = load();
  if (days.length === 0) return 0;
  const sorted = [...days].sort().reverse();
  const oneDay = 86400000;
  let streak = 0;
  let cursor = new Date(today());

  for (const day of sorted) {
    const diff = (cursor - new Date(day)) / oneDay;
    if (diff === 0 || diff === 1) {
      streak += 1;
      cursor = new Date(day);
    } else if (diff > 1) {
      break;
    }
  }
  return streak;
}

export const BADGES = [
  { id: "first", label: "Premier pas", check: (p, s) => p.points >= 1 },
  { id: "ten", label: "10 réponses", check: (p, s) => p.points >= 10 },
  { id: "fifty", label: "50 réponses", check: (p, s) => p.points >= 50 },
  { id: "streak3", label: "Série de 3 jours", check: (p, s) => s >= 3 },
  { id: "streak7", label: "Série de 7 jours", check: (p, s) => s >= 7 },
  { id: "hundred", label: "100 points", check: (p, s) => p.points >= 100 },
];

export function getUnlockedBadges() {
  const p = load();
  const s = getStreak();
  return BADGES.filter((b) => b.check(p, s));
}
