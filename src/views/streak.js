import { ACCENT, L, MONTHS, TRACK, card, fmt, num, range } from "./theme.js";

export function streak(s, now = Date.now()) {
  const width = 225;
  const done = s.longest.len ? (width * s.current.len) / s.longest.len : 0;
  const first = new Date(s.first);
  const col = (x, value, unit, label, meta) => `
<text x="${x}" y="66"><tspan class="t n">${value}</tspan>${unit ? `<tspan dx="6" class="u">${unit}</tspan>` : ""}</text>
<text x="${x}" y="94" class="t">${label}</text>
<text x="${x}" y="113">${meta}</text>`;
  return card(
    152,
    `${col(L, num(s.current.len), s.current.len === 1 ? "day" : "days", "Current streak", s.current.len ? `Since ${fmt(s.current.start, now)}` : "Starts with the next push")}
<line x1="${L}" x2="${L + width}" y1="130" y2="130" stroke="${TRACK}" stroke-width="2" stroke-linecap="round"/>
${done ? `<line x1="${L}" x2="${(L + done).toFixed(1)}" y1="130" y2="130" stroke="${ACCENT}" stroke-width="2" stroke-linecap="round"><title>${s.current.len} of ${s.longest.len} days</title></line>` : ""}
${col(305, num(s.longest.len), "days", "Longest streak", range(s.longest, now))}
${col(578, num(s.total), "", "Contributions, all time", `Since ${MONTHS[first.getUTCMonth()]} ${first.getUTCFullYear()}`)}`,
  );
}
