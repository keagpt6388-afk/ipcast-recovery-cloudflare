// 공개 화면 이식(Workers Free + Static Assets).
// 정적으로 서빙 가능한 것은 Worker 를 거치지 않는다(wrangler.jsonc 의 run_worker_first 목록 밖).
// 이 Worker 는 ① 질의 문자열로 내용이 달라지는 화면 변형 선택, ② etsi/kipris 현재 호스팅 응답(403/400) 재현만 한다.
// 요청마다 본문 변환·외부 호출 없음(CPU 는 맵 조회 수준).
import variants from "./variants.json";
import etsiC01 from "./responses/etsi-C01.txt";
import etsiC02 from "./responses/etsi-C02.txt";
import etsiBad from "./responses/etsi-bad.txt";
import kiprisBad from "./responses/kipris-bad.txt";
import kiprisC03 from "./responses/kipris-C03.txt";
import kiprisC04 from "./responses/kipris-C04.txt";
import kiprisC05 from "./responses/kipris-C05.txt";
import kiprisC06 from "./responses/kipris-C06.txt";
import kiprisC07 from "./responses/kipris-C07.txt";
import kiprisC08 from "./responses/kipris-C08.txt";

interface Env { ASSETS: Fetcher; }

const HTML = "text/html;charset=UTF-8";
const JSON_CT = "application/json;charset=UTF-8";
const ETSI: Record<string, string> = { C01: etsiC01, C02: etsiC02 };
const KIPRIS: Record<string, string> = { C03: kiprisC03, C04: kiprisC04, C05: kiprisC05, C06: kiprisC06, C07: kiprisC07, C08: kiprisC08 };
const VARIANTS = variants as Record<string, Record<string, string>>;

function fixedJson(method: string, status: number, body: string): Response {
  return new Response(method === "HEAD" ? null : body, {
    status,
    headers: { "Content-Type": JSON_CT, "Cache-Control": "no-store" },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const method = request.method;
    if (method !== "GET" && method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    const path = url.pathname;

    // 기준(현재 호스팅) 응답: 공개 게이트 차단 403 본문, 허용되지 않는 값 400 본문. 데이터는 넣지 않는다.
    if (path === "/sub/standard/etsi-data.hs") {
      const cat = url.searchParams.get("categoryType");
      if (cat === null) return fixedJson(method, 403, etsiC01);
      return ETSI[cat] ? fixedJson(method, 403, ETSI[cat]) : fixedJson(method, 400, etsiBad);
    }
    if (path === "/sub/ict/kipris-data.hs") {
      const cat = url.searchParams.get("categoryType");
      if (cat === null) return fixedJson(method, 403, kiprisC03);
      return KIPRIS[cat] ? fixedJson(method, 403, KIPRIS[cat]) : fixedJson(method, 400, kiprisBad);
    }

    // 질의 변형 화면: 질의 문자열이 정확히 일치하는 스냅샷, 없으면 질의 없는 기본 스냅샷, 그것도 없으면 404.
    const table = VARIANTS[path];
    if (table) {
      const file = table[url.search.replace(/^\?/, "")] ?? table[""];
      if (file) {
        const res = await env.ASSETS.fetch(new Request(new URL(file, url).toString(), { method }));
        if (res.status === 200) {
          const headers = new Headers(res.headers);
          headers.set("Content-Type", HTML);
          return new Response(res.body, { status: 200, headers });
        }
      }
    }
    return env.ASSETS.fetch(new Request(new URL("/__not_found__", url).toString(), { method }));
  },
} satisfies ExportedHandler<Env>;
