import { DAY, day, local } from "./dates.js";

export function totals(rows) {
  const t = {};
  for (const r of rows) t[r.date] = (t[r.date] ?? 0) + r.count;
  return t;
}

export function streaks(t, now = Date.now()) {
  const today = Date.parse(local(now));
  const active = Object.keys(t)
    .filter((d) => t[d] > 0)
    .sort();
  const total = active.reduce((a, d) => a + t[d], 0);
  let run = null;
  let longest = { start: today, end: today, len: 0 };
  for (
    let x = active.length ? Date.parse(active[0]) : today;
    x <= today;
    x += DAY
  ) {
    if (t[day(x)] > 0) {
      run = run
        ? { ...run, end: x, len: run.len + 1 }
        : { start: x, end: x, len: 1 };
      if (run.len > longest.len) longest = run;
    } else if (x < today) run = null;
  }
  return {
    total,
    first: active.length ? Date.parse(active[0]) : today,
    current: run ?? { start: today, end: today, len: 0 },
    longest,
  };
}
