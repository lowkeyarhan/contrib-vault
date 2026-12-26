import { sync } from "../src/models/contributions.js";
import { gh } from "../src/models/github.js";

const { viewer } = await gh("{ viewer { createdAt } }");
console.log("rows upserted:", await sync(viewer.createdAt));
