import { FONTS } from "./assets/fonts.js";

export const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
export const W = 825;
export const L = 32;
export const R = W - 32;
export const BG = "#0B0B0D";
export const TRACK = "#1C1C1F";
export const TEXT = "#F2F1EC";
export const MUTED = "#8B8B86";
export const ACCENT = "#E2703A";
export const RAMP = ["#161618", "#71351C", "#A94C22", "#DE6D31", "#FFAD74"];
export const DOTS = ["#71351C", "#A94C22", "#DE6D31", ACCENT, "#FFAD74"];

export const esc = (s) =>
  s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
export const num = (n) => n.toLocaleString("en-US");
export const plural = (n) => `${num(n)} contribution${n === 1 ? "" : "s"}`;

export const svgResponse = (svg) =>
  new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control":
        "public, max-age=0, s-maxage=10800, stale-while-revalidate=86400",
    },
  });

export const fmt = (x, now) => {
  const d = new Date(x);
  const year =
    d.getUTCFullYear() === new Date(now).getUTCFullYear()
      ? ""
      : `, ${d.getUTCFullYear()}`;
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}${year}`;
};
export const range = ({ start, end }, now) =>
  start === end ? fmt(start, now) : `${fmt(start, now)} – ${fmt(end, now)}`;

export const wrap = (s, n) =>
  s.split(" ").reduce((lines, w) => {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${w}`.length <= n)
      lines[lines.length - 1] = `${last} ${w}`;
    else lines.push(w);
    return lines;
  }, []);

export const card = (
  h,
  body,
  defs = "",
) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}">
<defs>${defs}</defs>
<style>${FONTS}
text{font-family:Geist,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;fill:${MUTED}}
.t{fill:${TEXT}}
.l{font-size:18px;letter-spacing:-0.2px}
.b{font-weight:500}
.n{font-size:36px;letter-spacing:-1.2px}
.u{font-size:14px}
</style>
<rect width="${W}" height="${h}" rx="10" fill="${BG}"/>
${body}
</svg>`;

export const headline = (value, rest) =>
  `<text x="${L}" y="46" class="l"><tspan class="t b">${value}</tspan> ${rest}</text>`;
