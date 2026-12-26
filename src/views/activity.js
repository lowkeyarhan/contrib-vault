import { DAY, day, local } from "../models/dates.js";
import {
  ACCENT,
  BG,
  L,
  R,
  TRACK,
  card,
  fmt,
  headline,
  num,
  plural,
} from "./theme.js";

export function activity(t, now = Date.now()) {
  const today = Date.parse(local(now));
  const pts = Array.from({ length: 31 }, (_, i) => {
    const x = today - (30 - i) * DAY;
    return { t: x, n: t[day(x)] ?? 0 };
  });
  const sum = pts.reduce((a, p) => a + p.n, 0);
  const max = Math.max(...pts.map((p) => p.n));
  const peak = pts.findIndex((p) => p.n === max);
  const base = 190;
  const X = (i) => L + (i * (R - L)) / 30;
  const Y = (n) => base - (n / (max * 1.15 || 1)) * 104;
  const curve = pts
    .map((p, i) => {
      if (!i) return `M${X(0)},${Y(p.n)}`;
      const mid = (X(i - 1) + X(i)) / 2;
      return `C${mid},${Y(pts[i - 1].n)} ${mid},${Y(p.n)} ${X(i)},${Y(p.n)}`;
    })
    .join("");
  const anchor = (i) => (i < 2 ? "start" : i > 28 ? "end" : "middle");
  const marks = [...new Set([max ? peak : 30, 30])]
    .map(
      (i) =>
        `<circle cx="${X(i)}" cy="${Y(pts[i].n)}" r="3.5" fill="${ACCENT}" stroke="${BG}" stroke-width="2"/><text x="${X(i)}" y="${Y(pts[i].n) - 11}" text-anchor="${anchor(i)}" class="t">${num(pts[i].n)}</text>`,
    )
    .join("");
  const hits = pts
    .map(
      (p, i) =>
        `<circle cx="${X(i)}" cy="${Y(p.n)}" r="10" fill="transparent"><title>${plural(p.n)} on ${fmt(p.t, 0)}</title></circle>`,
    )
    .join("");

  return card(
    234,
    `${headline(num(sum), "contributions in the last 31 days")}
<text x="${R}" y="46" text-anchor="end"><tspan class="t">${num(Math.round(sum / 31))}</tspan> a day on average</text>
<line x1="${L}" x2="${R}" y1="${base + 0.5}" y2="${base + 0.5}" stroke="${TRACK}"/>
<path d="${curve}L${X(30)},${base}L${X(0)},${base}Z" fill="url(#fade)"/>
<path d="${curve}" fill="none" stroke="${ACCENT}" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"/>
${marks}${hits}
<text x="${L}" y="214">${fmt(pts[0].t, now)}</text>
<text x="${R}" y="214" text-anchor="end">Today</text>`,
    `<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ACCENT}" stop-opacity="0.14"/><stop offset="1" stop-color="${ACCENT}" stop-opacity="0"/></linearGradient>`,
  );
}
