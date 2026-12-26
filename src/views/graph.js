import { DAY, day, local } from "../models/dates.js";
import {
  L,
  MONTHS,
  RAMP,
  R,
  card,
  esc,
  fmt,
  headline,
  num,
  plural,
} from "./theme.js";

export function graph(rows, now = Date.now()) {
  const today = Date.parse(local(now));
  const start = today - 364 * DAY;
  const offset = new Date(start).getUTCDay();
  const byDay = {};
  for (const r of rows) {
    const repos = (byDay[r.date] ??= {});
    const name = r.private ? "Private repository" : r.repo;
    repos[name] = (repos[name] ?? 0) + r.count;
  }
  const cells = [];
  for (let t = start; t <= today; t += DAY) {
    const repos = byDay[day(t)] ?? {};
    cells.push({
      t,
      repos,
      n: Object.values(repos).reduce((a, b) => a + b, 0),
    });
  }
  const sorted = cells.map((c) => c.n).sort((a, b) => a - b);
  const cap = sorted[Math.floor(0.99 * sorted.length)];
  const sum = sorted.reduce((a, b) => a + b, 0);
  const best = cells.reduce((a, c) => (c.n > a.n ? c : a), cells[0]);

  const step = (R - L - 11) / 52;
  const top = 72;
  let body = "";
  cells.forEach(({ t, repos, n }, i) => {
    const x = (L + Math.floor((i + offset) / 7) * step).toFixed(1);
    if (new Date(t).getUTCDate() === 1)
      body += `<text x="${x}" y="190">${MONTHS[new Date(t).getUTCMonth()]}</text>`;
    const lines = Object.entries(repos)
      .sort((a, b) => b[1] - a[1])
      .map(([k, v]) => `\n${esc(k)}: ${v}`)
      .join("");
    const level = n && (cap ? Math.min(4, Math.ceil((n / cap) * 4)) : 4);
    body += `<rect x="${x}" y="${(top + ((i + offset) % 7) * step).toFixed(1)}" width="11" height="11" rx="2" fill="${RAMP[level]}"><title>${plural(n)} on ${fmt(t, 0)}${lines}</title></rect>`;
  });

  return card(
    214,
    `${headline(num(sum), "contributions in the last year")}
${best.n ? `<text x="${R}" y="46" text-anchor="end">Best day <tspan class="t">${num(best.n)}</tspan> on ${fmt(best.t, now)}</text>` : ""}
${body}`,
  );
}
