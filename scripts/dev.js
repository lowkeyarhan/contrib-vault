import http from "node:http";
import { routes as contributionRoutes } from "../api/contributions.js";
import { routes as profileRoutes } from "../api/profile.js";
import { GET as sync } from "../api/sync.js";

const routes = { ...contributionRoutes, ...profileRoutes, "/api/sync": sync };

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, "http://localhost:3000");
    const handler = routes[url.pathname];
    if (!handler) return res.writeHead(404).end("Not found");
    try {
      const r = await handler(new Request(url, { headers: req.headers }));
      res
        .writeHead(r.status, Object.fromEntries(r.headers))
        .end(await r.text());
    } catch (e) {
      console.error(e);
      res.writeHead(500).end(e.message);
    }
  })
  .listen(3000, () => console.log("http://localhost:3000/api/graph"));
