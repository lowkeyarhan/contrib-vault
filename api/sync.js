import { sync } from "../src/models/contributions.js";
import data from "../src/models/data.json" with { type: "json" };
import { DAY } from "../src/models/dates.js";

export async function GET(req) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`)
    return new Response("Unauthorized", { status: 401 });
  return Response.json({
    rows: await sync(Date.now() - data.windows.syncDays * DAY),
  });
}
