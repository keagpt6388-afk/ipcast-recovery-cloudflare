interface Env { ASSETS: Fetcher; }

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const path = new URL(request.url).pathname;
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    if (path === "/health" || path === "/api/health") {
      const body = JSON.stringify({ REPL_CD: "000000", REPL_MSG: "SUCCESS", status: "ok" });
      return new Response(request.method === "HEAD" ? null : body, {
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
      });
    }
    if (path.startsWith("/api/")) {
      return new Response(request.method === "HEAD" ? null : JSON.stringify({ REPL_CD: "404", REPL_MSG: "NOT_FOUND" }), {
        status: 404, headers: { "Content-Type": "application/json; charset=utf-8" },
      });
    }
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
