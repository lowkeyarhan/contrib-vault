import { fresh } from "../src/models/contributions.js";
import data from "../src/models/data.json" with { type: "json" };
import { DAY, day } from "../src/models/dates.js";
import { streaks, totals } from "../src/models/stats.js";
import { activity } from "../src/views/activity.js";
import { graph } from "../src/views/graph.js";
import { hero } from "../src/views/hero.js";
import { streak } from "../src/views/streak.js";
import { svgResponse } from "../src/views/theme.js";

const { windows } = data;

// Reusable factory: fetch contribution rows -> totals -> render.
const withTotals = (days, render) => async () =>
  svgResponse(render(totals(await fresh(day(Date.now() - days * DAY)))));

export const cards = {
  hero: withTotals(windows.heroDays, hero),
  activity: withTotals(windows.activityDays, activity),
  graph: async () =>
    svgResponse(graph(await fresh(day(Date.now() - windows.graphDays * DAY)))),
  streak: async () =>
    svgResponse(streak(streaks(totals(await fresh(windows.streakSince))))),
};

export const routes = {
  "/api/hero": cards.hero,
  "/api/graph": cards.graph,
  "/api/streak": cards.streak,
  "/api/activity": cards.activity,
};

// Vercel rewrites /api/<card> here as ?card=<card> (see vercel.json).
export const GET = async (req) => {
  const handler = cards[new URL(req.url).searchParams.get("card")];
  return handler ? handler(req) : new Response("Not found", { status: 404 });
};
