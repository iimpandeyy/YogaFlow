/**
 * Read-only stand-in for the Supabase REST (PostgREST) endpoint, for end-to-end tests (Issue #21).
 *
 * Serves the 41 practices in supabase/seed/practices.json at /rest/v1/practices on 127.0.0.1.
 * It needs no credentials and has no route to any real Supabase project, so tests in CI can never
 * read or write production data (owner decision 2026-12-15, docs/planning/decision-log.md).
 * Only GET, HEAD, and OPTIONS are answered; every other method is rejected with 405.
 *
 * Supported query features: `select`, `eq.` filters, and `order=<column>.asc|desc` — the subset
 * the data-access layer in lib/content uses.
 *
 *   node tests/e2e/support/postgrest-stand-in.mjs [port]   (default 54390)
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const port = Number(process.argv[2] ?? process.env.E2E_STAND_IN_PORT ?? 54390);
const seed = JSON.parse(fs.readFileSync(path.join(root, "supabase/seed/practices.json"), "utf8"));
const rows = seed.map((row, index) => ({
  id: index + 1,
  created_at: "2026-12-01T00:00:00Z",
  ...row,
}));

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "*",
  "access-control-allow-methods": "GET, HEAD, OPTIONS",
};

function query(url) {
  let out = rows;
  for (const [key, value] of url.searchParams) {
    if (["select", "order", "limit", "offset"].includes(key)) continue;
    const match = /^eq\.(.*)$/.exec(value);
    if (match) out = out.filter((row) => String(row[key]) === match[1]);
  }
  const order = url.searchParams.get("order");
  if (order) {
    const [column, direction] = order.split(".");
    const sign = direction === "desc" ? -1 : 1;
    out = [...out].sort((a, b) => String(a[column]).localeCompare(String(b[column])) * sign);
  }
  const select = url.searchParams.get("select");
  if (select && select !== "*") {
    const columns = select.split(",").map((column) => column.trim());
    out = out.map((row) => Object.fromEntries(columns.map((c) => [c, row[c] ?? null])));
  }
  return out;
}

http
  .createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (req.method === "OPTIONS") {
      res.writeHead(204, CORS);
      return res.end();
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { ...CORS, "content-type": "application/json" });
      return res.end(JSON.stringify({ message: "read-only stand-in" }));
    }
    if (!url.pathname.startsWith("/rest/v1/practices")) {
      res.writeHead(404, { ...CORS, "content-type": "application/json" });
      return res.end("{}");
    }
    const out = query(url);
    const headers = {
      ...CORS,
      "content-type": "application/json",
      "content-range": `0-${Math.max(out.length - 1, 0)}/${out.length}`,
    };
    if ((req.headers.accept ?? "").includes("vnd.pgrst.object")) {
      if (out.length !== 1) {
        res.writeHead(406, headers);
        return res.end(JSON.stringify({ code: "PGRST116", message: "not exactly one row" }));
      }
      res.writeHead(200, headers);
      return res.end(req.method === "HEAD" ? undefined : JSON.stringify(out[0]));
    }
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? undefined : JSON.stringify(out));
  })
  .listen(port, "127.0.0.1", () => {
    console.log(`PostgREST stand-in (read-only, ${rows.length} practices) on 127.0.0.1:${port}`);
  });
