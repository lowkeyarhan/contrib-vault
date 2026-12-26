import data from "../models/data.json" with { type: "json" };
import { BG, DOTS, L, TRACK, card, esc, headline, wrap } from "./theme.js";

export function story() {
  let y = 100;
  let body = "";
  const tops = [];
  data.story.forEach(({ title, role, text }, i) => {
    tops.push(y);
    body += `<circle cx="${L + 4}" cy="${y - 5}" r="4" fill="${DOTS[i]}" stroke="${BG}" stroke-width="3"/>
<text x="${L + 26}" y="${y}" class="t b" style="font-size:16px">${title}</text>
<text x="${L + 26}" y="${y + 21}">${role}</text>`;
    let ty = y;
    for (const line of wrap(text, 76)) {
      body += `<text x="270" y="${ty}" class="t" style="font-size:13.5px;fill:#CFCDC6">${esc(line)}</text>`;
      ty += 21;
    }
    y = Math.max(ty, y + 42) + 26;
  });
  return card(
    y - 2,
    `${headline("Basslines, frames, kernels, backends.", "The long way into engineering.")}
<line x1="${L + 4}" x2="${L + 4}" y1="${tops[0] - 5}" y2="${tops.at(-1) - 5}" stroke="${TRACK}" stroke-width="1.5"/>
${body}`,
  );
}
