import data from "../models/data.json" with { type: "json" };
import { FONTS } from "./assets/fonts.js";
import { BG, L, MUTED, TEXT, W } from "./theme.js";

const CH = 6.6;
const text = data.socials.map(({ domain, handle }) => (domain.length + handle.length) * CH);
const gap = (W - 2 * L - text.reduce((a, b) => a + b, 0)) / (text.length - 1);
const last = data.socials.length - 1;
export const SLOTS = data.socials.map(({ platform }, i) => {
  const w = (i === 0 ? L : gap / 2) + text[i] + (i === last ? L : gap / 2);
  return { platform, i, w, x: i === 0 ? L : gap / 2 };
});

export function social(platform) {
  const s = SLOTS.find((s) => s.platform === platform);
  if (!s) return null;
  const { domain, handle } = data.socials[s.i];
  const h = 60;
  const bg =
    s.i === 0
      ? `x="0" y="-20" width="${s.w + 20}" height="${h + 20}" rx="10"`
      : s.i === last
        ? `x="-20" y="-20" width="${s.w + 20}" height="${h + 20}" rx="10"`
        : `width="${s.w}" height="${h}"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${s.w.toFixed(2)}" height="${h}" viewBox="0 0 ${s.w.toFixed(2)} ${h}">
<style>${FONTS}
text{font-family:Geist,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;font-size:12.5px;fill:${MUTED}}
</style>
<rect ${bg} fill="${BG}"/>
<text x="${s.x.toFixed(2)}" y="35">${domain}<tspan style="fill:${TEXT};font-weight:500">${handle}</tspan></text>
</svg>`;
}
