import data from "../models/data.json" with { type: "json" };
import { DAY, day, local } from "../models/dates.js";
import { ACCENT, BG, L, R, W, card, num } from "./theme.js";
const { hero: profile } = data;

export function hero(t, now = Date.now()) {
  const today = Date.parse(local(now));
  const weeks = Array.from({ length: 52 }, (_, w) => {
    let n = 0;
    for (let d = 0; d < 7; d++)
      n += t[day(today - ((51 - w) * 7 + d) * DAY)] ?? 0;
    return n;
  });
  const sum = weeks.reduce((a, b) => a + b, 0);
  const max = Math.max(...weeks) || 1;
  const X = (i) => L + (i * (R - L)) / 51;
  const Y = (n) => 262 - (n / (max * 1.1)) * 68;
  const curve = weeks
    .map((n, i) => {
      if (!i) return `M${X(0)},${Y(n)}`;
      const mid = (X(i - 1) + X(i)) / 2;
      return `C${mid},${Y(weeks[i - 1])} ${mid},${Y(n)} ${X(i)},${Y(n)}`;
    })
    .join("");

  return card(
    304,
    `<text x="${L}" y="46">${profile.handle}</text>
<text x="${R}" y="46" text-anchor="end">${profile.location}</text>
<text x="${L - 3}" y="124" class="t" style="font-size:60px;letter-spacing:-2.6px;font-weight:450">${profile.name}</text>
<text x="${L}" y="160" style="font-size:19px;letter-spacing:-0.2px">${profile.tagline} <tspan style="fill:#FFAD74">${profile.taglineAccent}</tspan></text>
<path d="${curve}L${X(51)},262L${X(0)},262Z" fill="url(#heat)" opacity="0.14"/>
<path d="${curve}" fill="none" stroke="url(#heat)" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="${X(51)}" cy="${Y(weeks[51])}" r="3.5" fill="#FFAD74" stroke="${BG}" stroke-width="2"/>
<text x="${L}" y="286">Past 12 months</text>
<text x="${R}" y="286" text-anchor="end"><tspan class="t">${num(sum)}</tspan> contributions</text>
<rect y="292" width="${W}" height="12" fill="${BG}"/>`,
    `<linearGradient id="heat" x1="${L}" x2="${R}" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#71351C"/><stop offset="0.6" stop-color="${ACCENT}"/><stop offset="1" stop-color="#FFAD74"/></linearGradient>`,
  );
}
