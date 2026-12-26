import { languages } from "../src/models/languages.js";
import { languageCard } from "../src/views/languages.js";
import { skills } from "../src/views/skills.js";
import { social } from "../src/views/social.js";
import { story } from "../src/views/story.js";
import { svgResponse } from "../src/views/theme.js";

const staticCard = (render) => async () => svgResponse(render());

export const cards = {
  story: staticCard(story),
  skills: staticCard(skills),
  languages: async () => svgResponse(languageCard(await languages())),
  social: async (req) => {
    const svg = social(new URL(req.url).searchParams.get("p"));
    if (!svg) return new Response("Not found", { status: 404 });
    return new Response(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=86400",
      },
    });
  },
};

export const routes = {
  "/api/story": cards.story,
  "/api/skills": cards.skills,
  "/api/languages": cards.languages,
  "/api/social": cards.social,
};

// Vercel rewrites /api/<card> here as ?card=<card> (see vercel.json).
export const GET = async (req) => {
  const handler = cards[new URL(req.url).searchParams.get("card")];
  return handler ? handler(req) : new Response("Not found", { status: 404 });
};
