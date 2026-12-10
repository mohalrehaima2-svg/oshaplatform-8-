import * as link from "../functions/api/link.js";
import * as sync from "../functions/api/sync.js";
import * as restore from "../functions/api/restore.js";
import * as tclass from "../functions/api/teacher/class.js";
import * as tdata from "../functions/api/teacher/data.js";

const routes = {
  "/api/link": link,
  "/api/sync": sync,
  "/api/restore": restore,
  "/api/teacher/class": tclass,
  "/api/teacher/data": tdata,
};
const J = (o, s) => new Response(JSON.stringify(o), { status: s, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname.replace(/\/+$/, "");
    const m = routes[path];
    if (!m) return J({ error: "not found" }, 404);
    const h = m["onRequest" + request.method.charAt(0) + request.method.slice(1).toLowerCase()];
    if (!h) return J({ error: "method" }, 405);
    try { return await h({ request, env }); }
    catch (e) { return J({ error: "server" }, 500); }
  },
};
