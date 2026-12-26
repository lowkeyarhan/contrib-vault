import { DAY, day, local } from "./dates.js";
import { gh } from "./github.js";
import { load, save } from "./database.js";

const KINDS = ["commit", "issue", "pullRequest", "pullRequestReview"];
export const RESTRICTED = "(restricted)";

const QUERY = `query($from: DateTime!, $to: DateTime!) {
  viewer {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
      repositoryContributions(first: 100) { nodes { occurredAt repository { nameWithOwner isPrivate } } }
      ${KINDS.map(
        (k) => `${k}: ${k}ContributionsByRepository(maxRepositories: 100) {
        repository { nameWithOwner isPrivate }
        contributions(first: 100) { nodes { occurredAt${k === "commit" ? " commitCount" : ""} } }
      }`,
      ).join("\n")}
    }
  }
}`;

export function toRows(c, from, to) {
  const rows = {};
  const add = (date, repo, isPrivate, n) => {
    if (date < from || date >= to) return;
    rows[date + "|" + repo] ??= { date, repo, private: isPrivate, count: 0 };
    rows[date + "|" + repo].count += n;
  };
  for (const n of c.repositoryContributions.nodes)
    add(
      local(n.occurredAt),
      n.repository.nameWithOwner,
      n.repository.isPrivate,
      1,
    );
  for (const k of KINDS)
    for (const { repository, contributions } of c[k])
      for (const n of contributions.nodes)
        add(
          k === "commit" ? day(n.occurredAt) : local(n.occurredAt),
          repository.nameWithOwner,
          repository.isPrivate,
          n.commitCount ?? 1,
        );
  const seen = {};
  for (const r of Object.values(rows))
    seen[r.date] = (seen[r.date] ?? 0) + r.count;
  for (const w of c.contributionCalendar.weeks)
    for (const d of w.contributionDays)
      if (d.contributionCount > (seen[d.date] ?? 0))
        add(
          d.date,
          RESTRICTED,
          true,
          d.contributionCount - (seen[d.date] ?? 0),
        );
  return Object.values(rows);
}

export async function sync(since) {
  let total = 0;
  for (let t = Date.parse(day(since)); t < Date.now(); t += 7 * DAY) {
    const to = Math.min(t + 8 * DAY, Date.now());
    const { viewer } = await gh(QUERY, {
      from: new Date(t - DAY).toISOString(),
      to: new Date(to).toISOString(),
    });
    const rows = toRows(
      viewer.contributionsCollection,
      day(t),
      day(t + 7 * DAY),
    );
    if (rows.length) await save(rows);
    console.log(day(t), rows.length);
    total += rows.length;
  }
  return total;
}

export async function fresh(since) {
  await Promise.race([
    sync(Date.now() - 7 * DAY).catch((e) =>
      console.error("sync failed:", e.message),
    ),
    new Promise((r) => setTimeout(r, 3000)),
  ]);
  return load(since);
}
