async function db(path, init = {}) {
  const key = process.env.SUPABASE_SECRET_KEY;
  const res = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res;
}

export async function save(rows) {
  await db("contributions?on_conflict=date,repo", {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify(rows),
  });
}

export async function load(since) {
  const rows = [];
  for (;;) {
    const res = await db(
      `contributions?select=date,repo,private,count&date=gte.${since}&order=date,repo&offset=${rows.length}&limit=1000`,
    );
    const page = await res.json();
    rows.push(...page);
    if (page.length < 1000) return rows;
  }
}
