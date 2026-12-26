import data from "../models/data.json" with { type: "json" };
import { DOTS, L, card, esc, headline, wrap } from "./theme.js";

export function skills() {
  let y = 98;
  let body = "";
  for (let i = 0; i < data.skills.length; i += 2) {
    let h = 0;
    data.skills.slice(i, i + 2).forEach(({ label, items }, j) => {
      const x = j ? 428 : L;
      const lines = wrap(items, 54);
      body += `<rect x="${x}" y="${y - 9}" width="8" height="8" rx="2" fill="${DOTS[i / 2 + 1]}"/>
<text x="${x + 18}" y="${y}" class="t b" style="font-size:13.5px">${esc(label)}</text>`;
      lines.forEach((line, k) => {
        body += `<text x="${x + 18}" y="${y + 23 + k * 20}" style="font-size:13px">${esc(line)}</text>`;
      });
      h = Math.max(h, 23 + (lines.length - 1) * 20);
    });
    y += h + 36;
  }
  return card(
    y - 14,
    `${headline("Technical skills", "and the tools I ship with.")}\n${body}`,
  );
}
