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

import deadPosts from "./dead-posts.json";
import postHeader from "./responses/post/getHeader.txt";
import postLocale from "./responses/post/getLocaleLang.txt";
import postSetLocale from "./responses/post/setLocaleLang.txt";
import postSubCat from "./responses/post/getSubCategoryList.txt";
import postNoticeList from "./responses/post/getNoticeList.txt";
import postNoticeDetail from "./responses/post/getNoticeDetail.txt";
import postDataList from "./responses/post/getDataList.txt";
import postDataDetail from "./responses/post/getDataDetail.txt";
import postContact from "./responses/post/getInquiryFormInfo.txt";
import postOpenDepth from "./responses/post/getOpenDepthList.txt";
import postAdv from "./responses/post/getAdvancedSearchConditionList.txt";
import postNotFound from "./responses/post/not-found.html";

interface Env { ASSETS: Fetcher; }

const HTML = "text/html;charset=UTF-8";
const JSON_CT = "application/json;charset=UTF-8";
const ETSI: Record<string, string> = { C01: etsiC01, C02: etsiC02 };
const KIPRIS: Record<string, string> = { C03: kiprisC03, C04: kiprisC04, C05: kiprisC05, C06: kiprisC06, C07: kiprisC07, C08: kiprisC08 };

// POST 읽기 API: result 는 수집 원문(번들 상수), 요청 에코(initBoxs·aBox)는 요청자 정보 없이 중립값으로 구성한다.
// 빌드 후 JSON 파싱·변환을 하지 않고 문자열을 이어 붙일 뿐이다.
const POST_RESULTS: Record<string, { body: string; depth?: boolean }> = {
  "/common/getHeader.hs": { body: postHeader, depth: true },
  "/common/getLocaleLang.hs": { body: postLocale },
  "/common/getSubCategoryList.hs": { body: postSubCat },
  "/sub/notice/getNoticeList.hs": { body: postNoticeList },
  "/sub/notice/getNoticeDetail.hs": { body: postNoticeDetail },
  "/sub/data/getDataList.hs": { body: postDataList },
  "/sub/data/getDataDetail.hs": { body: postDataDetail },
  "/contact/getInquiryFormInfo.hs": { body: postContact },
  "/search/getOpenDepthList.hs": { body: postOpenDepth },
  "/report/getAdvancedSearchConditionList.hs": { body: postAdv },
};
const DEAD_POSTS = new Set<string>(deadPosts as string[]);
// setLocaleLang: 수집된 4조합(uiLocale+uiLang → 쿠키 UI_LOCALE, UI_LANG, DATA_LANG)만 허용
const LOCALE_COOKIES: Record<string, [string, string, string]> = {
  "US|EN": ["us", "en", "en"],
  "KR|KO": ["kr", "ko", "ko"],
  "CN|ZH": ["cn", "zh", "cn"],
  "JP|JA": ["jp", "ja", "jp"],
};

function cookieValue(header: string | null, name: string): string {
  if (!header) return "";
  for (const part of header.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim().toLowerCase();
  }
  return "";
}

// 쿠키 값은 uiLocale·dataLang 선택에만 쓰고 응답에 싣지 않는다. uiLang 은 관측상 항상 KO.
function echo(path: string, cookie: string | null, depth: boolean): string {
  const uiLocale = cookieValue(cookie, "UI_LOCALE") === "kr" ? "KR" : "US";
  const dataLang = cookieValue(cookie, "DATA_LANG") === "ko" ? "KO" : "EN";
  return '{"uiLang":"KO","remoteURI":"' + path + '","remoteDomain":"","dataLang":"' + dataLang +
    '","remoteMethod":"POST",' + (depth ? '"depth":3,' : "") + '"currentDt":"19700101000000","queryString":null,"uiLocale":"' +
    uiLocale + '","remoteContextPath":""}';
}

function postJson(status: number, body: string, headers?: HeadersInit): Response {
  const h = new Headers(headers);
  h.set("Content-Type", JSON_CT);
  h.set("Cache-Control", "no-store");
  return new Response(body, { status, headers: h });
}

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
    const path = url.pathname;

    // POST 읽기 API / 죽은 POST 호출
    if (method === "POST") {
      if (DEAD_POSTS.has(path)) {
        return new Response(postNotFound, { status: 404, headers: { "Content-Type": HTML } });
      }
      const cookie = request.headers.get("Cookie");
      if (path === "/common/setLocaleLang.hs") {
        const form = new URLSearchParams(await request.text());
        const c = LOCALE_COOKIES[(form.get("uiLocale") ?? "") + "|" + (form.get("uiLang") ?? "")];
        if (!c) {
          // 수집하지 않은 조합: 기준 없음. 값을 만들어 내지 않고 400 으로 거절한다.
          return postJson(400, '{"REPL_CD":"CF_UNSUPPORTED_LOCALE","REPL_MSG":"Unsupported locale/lang combination"}');
        }
        const e = echo(path, cookie, false);
        const h = new Headers();
        h.append("Set-Cookie", "UI_LOCALE=" + c[0] + "; Path=/");
        h.append("Set-Cookie", "UI_LANG=" + c[1] + "; Path=/");
        h.append("Set-Cookie", "DATA_LANG=" + c[2] + "; Path=/");
        return postJson(200, '{"initBoxs":' + e + ',"result":' + postSetLocale + ',"aBox":' + e + "}", h);
      }
      const spec = POST_RESULTS[path];
      if (spec) {
        const e = echo(path, cookie, spec.depth === true);
        return postJson(200, '{"initBoxs":' + e + ',"result":' + spec.body + ',"aBox":' + e + "}");
      }
    }
    // POST 대상 URL 에 GET: 기준 없음 → 405 (Allow: POST). 죽은 호출 URL 의 GET 은 아래에서 404 페이지.
    if ((method === "GET" || method === "HEAD") && (POST_RESULTS[path] || path === "/common/setLocaleLang.hs")) {
      return new Response(null, { status: 405, headers: { Allow: "POST" } });
    }
    if (method !== "GET" && method !== "HEAD") {
      return new Response(null, { status: 405, headers: { Allow: DEAD_POSTS.has(path) ? "GET, HEAD" : "GET, HEAD, POST" } });
    }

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
