// Passes one piece of a talk from the center's file server to the website, so a visitor can save it on their device.
// The file server does not let other websites save its files. One setting there (CORS) would make this function unnecessary.
const FILES = "https://18milecdn.myanmarseo.com/file/18mile-cdn/";
const KEY = "sb_publishable__QP_GN7IkJ4qH0PUxlBxLA_thS703s_";
const SITES = ["https://stanley18700.github.io"];
const PIECE = 4194304;

Deno.serve(async (req) => {
  const from = req.headers.get("origin") ?? "";
  const h: Record<string, string> = {
    "access-control-allow-origin": SITES.includes(from) ? from : SITES[0],
    "access-control-allow-headers": "apikey",
    "access-control-max-age": "86400",
    "vary": "origin",
  };
  const no = (status: number, error: string) => new Response(JSON.stringify({ error }), { status, headers: { ...h, "content-type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  if (req.method !== "GET" || !SITES.includes(from) || req.headers.get("apikey") !== KEY) return no(403, "no");

  const q = new URL(req.url).searchParams, path = q.get("p") ?? "", at = Number(q.get("at")), n = Number(q.get("n"));
  let file: URL;
  try { file = new URL(FILES + path); } catch { return no(400, "input"); }
  if (!file.href.startsWith(FILES) || !/^(audios|18mileforest)\//.test(path) || !/(mp3|m4a)$/i.test(file.pathname) || file.search || file.hash || /%2e|%2f/i.test(path)) return no(400, "input");
  if (!Number.isSafeInteger(at) || at < 0 || !Number.isSafeInteger(n) || n < 1 || n > PIECE) return no(400, "input");

  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const c = await fetch(Deno.env.get("SUPABASE_URL") + "/rest/v1/rpc/talk_bytes", { method: "POST", headers: { apikey: key, authorization: "Bearer " + key, "content-type": "application/json" }, body: JSON.stringify({ n }) });
  if (!c.ok) return no(503, "busy");
  if (!(await c.json())) return no(429, "full");

  const r = await fetch(file, { headers: { range: `bytes=${at}-${at + n - 1}` }, redirect: "manual" });
  const size = Number(r.headers.get("content-range")?.split("/")[1]);
  const type = r.headers.get("content-type") ?? "";
  if (r.status !== 206 || !size || !type.startsWith("audio/")) { await r.body?.cancel(); return no(502, "file"); }
  return new Response(r.body, { headers: { ...h, "content-type": type, "x-size": String(size), "access-control-expose-headers": "x-size" } });
});
