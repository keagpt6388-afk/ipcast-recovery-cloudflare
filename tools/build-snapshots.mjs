// 일회성 추출 도구(배포·빌드 경로에서 사용하지 않음).
// 사용: node tools/build-snapshots.mjs --baseline <수집 디렉터리(index.tsv, body/)>
// 수집한 서버 렌더 HTML 40종(URL 단위)을 가공해 public/ 에 만들고 src/variants.json(질의 변형 표)을 쓴다.
// 가공: ① aBox_setting_el 에서 요청자 IP·헤더·시각 제거(필요 필드만 중립값)
//       ② ipcast.kr 절대주소(canonical, og:url, CONTEXT.CANONICAL) → 상대 경로/제거
//       ③ 외부 URL 정리(Material Icons→자체 경로, Daum 우편번호 제거, patentpia 로고 img 제거)
// 원본 수집물은 읽기만 하며 어디에도 복사하지 않는다.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const base = arg("--baseline");
if (!base) { console.error("usage: --baseline <dir>"); process.exit(2); }
const repo = resolve(import.meta.dirname, "..");
const pub = join(repo, "public");

const rows = readFileSync(join(base, "index.tsv"), "utf8").split("\n").filter(Boolean).map((l) => l.split("\t"));
// 40종: text/html 200, 템플릿(/web/template…) 제외, URL 단위, 쿠키 없는 기본(언어 접미사 _ko/_zh/_ja 아닌) 응답
const byUrl = new Map();
for (const [id, url, code, ct] of rows) {
  if (!ct.startsWith("text/html") || code !== "200" || url.startsWith("/web/")) continue;
  if (/_(ko|zh|ja)$/.test(id)) continue;
  if (!byUrl.has(url)) byUrl.set(url, id);
}
if (byUrl.size !== 40) { console.error("expected 40 urls, got", byUrl.size); process.exit(1); }

const dec = (s) => s.replace(/&#34;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'");
const enc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&#34;").replace(/'/g, "&#39;");
const NEUTRAL_DT = "19700101000000";
const changes = [];

function cleanAbox(html, rel) {
  return html.replace(/(id="[aA][bB]ox_setting_el" jstl-to-object=")([^"]*)(")/, (_, a, v, c) => {
    if (!v) return a + v + c; // 일부 화면(보고서 계열)은 aBox 를 비워 둔다(요청자 정보 없음)
    const o = JSON.parse(dec(v));
    for (const k of ["remoteHost", "remoteAddr", "header"]) delete o[k];
    // 언어: 수집 중 쿠키 상태에 따라 EN/KO 가 섞여 있어, 쿠키 없는 첫 방문 기준(서버 기본값, 기준 root_default)으로 통일한다.
    if ("dataLang" in o) o.dataLang = "EN";
    if ("uiLocale" in o) o.uiLocale = "US";
    if ("uiLang" in o) o.uiLang = "KO";
    o.currentDt = NEUTRAL_DT;
    o.remoteDomain = "";
    o.canonical = rel;
    return a + enc(JSON.stringify(o)).replace(/&amp;(#34|lt|gt|amp|#39);/g, "&$1;") + c;
  });
}

const variants = {};
const manifest = [];
for (const [url, id] of byUrl) {
  let html = readFileSync(join(base, "body", id + ".bin"), "utf8");
  const [pathPart, query = ""] = url.split("?");
  const absRe = new RegExp("https://ipcast\\.kr" + url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/&/g, "&(?:amp;)?"), "g");
  html = cleanAbox(html, url);
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url.replace(/&/g, "&amp;")}">`);
  html = html.replace(/[ \t]*<meta property="og:url" content="[^"]*">\r?\n/, "");
  html = html.replace(/CANONICAL : '[^']*'/, `CANONICAL : '${url}'`);
  html = html.replace(/<link href="https:\/\/fonts\.googleapis\.com\/icon\?family=Material\+Icons" rel="stylesheet">/g,
    '<link href="/web/thirdparty/material-icons/material-icons.css" rel="stylesheet">');
  html = html.replace(/[ \t]*<script src="https:\/\/t1\.daumcdn\.net\/mapjsapi\/bundle\/postcode\/prod\/postcode\.v2\.js"><\/script>\r?\n/, "");
  html = html.replace(/[ \t]*<img ng-src="http:\/\/companylogo\.patentpia\.com[^>]*>\r?\n?/g, "");
  html = html.replace(/LOGO : 'http:\/\/companylogo\.patentpia\.com\/web\/logo'/, "LOGO : ''");
  html = html.replace(/document\.referrer\.indexOf\('ipcast\.kr'\)/g, "document.referrer.indexOf(location.host)");
  if (/ipcast\.kr|googleapis|daumcdn|58\.29|remoteAddr|cf-ray/.test(html.replace(/https:\/\/ipcast\.kr\]\(이하/g, ''))) {
    const m = html.match(/.{0,60}(ipcast\.kr|googleapis|daumcdn|58\.29|remoteAddr|cf-ray).{0,60}/);
    console.error("LEFTOVER in", url, m && m[0]);
  }
  let out;
  const needsWorker = /^\/(sub\/(standard\/standard|ict\/ict|prepare\/prepare|notice\/noticeDetail|data\/dataDetail)|search\/searchResult)\.hs$/.test(pathPart);
  if (url === "/") out = "index.html";
  else if (needsWorker) {
    const key = query || "";
    const name = key ? key.replace(/[^A-Za-z0-9=._-]+/g, "_") : "default";
    out = `_snap${pathPart}/${name}.hs`;
    (variants[pathPart] ??= {})[key] = "/" + out;
  } else out = pathPart.slice(1);
  const dest = join(pub, out);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  manifest.push({ url, id, out, sha: createHash("sha256").update(readFileSync(dest)).digest("hex") });
}
// 404 본문: /error/error404.hs 와 같은 본문(기준 해시 동일)을 같은 가공으로 만든 결과. 도메인 비의존 원칙에 따라 ipcast.kr 문자열 없음.
writeFileSync(join(pub, "404.html"), readFileSync(join(pub, "error", "error404.hs")));
// 고정 응답 본문(수집 응답 그대로): etsi/kipris 현재 호스팅 응답(403·400), robots.txt, sitemap.xml
import { copyFileSync } from "node:fs";
mkdirSync(join(repo, "src", "responses"), { recursive: true });
const fixed = { "etsi-C01": "etsi_C01", "etsi-C02": "etsi_C02", "etsi-bad": "etsi_bad", "kipris-bad": "kipris_bad" };
for (const c of ["C03", "C04", "C05", "C06", "C07", "C08"]) fixed["kipris-" + c] = "kipris_" + c;
for (const [name, id] of Object.entries(fixed)) copyFileSync(join(base, "body", id + ".bin"), join(repo, "src", "responses", name + ".txt"));
copyFileSync(join(base, "body", "robots.bin"), join(pub, "robots.txt"));
copyFileSync(join(base, "body", "sitemap.bin"), join(pub, "sitemap.xml"));
// AngularJS 템플릿(.jsp 확장자): 원본 소스는 JSP 지시자·EL 이 들어 있어 서버가 렌더한 결과(기준 응답)를 서빙해야 한다.
// 기준 본문(렌더 결과)으로 public/ 의 같은 URL 경로 파일을 대체하고 static-manifest.tsv 의 해당 행을 kind=rendered 로 갱신한다.
const mpath = join(repo, "tools", "static-manifest.tsv");
const mlines = readFileSync(mpath, "utf8").split("\n").filter(Boolean);
const rendered = new Map();
for (const [id, url, code] of rows) {
  if (code === "200" && (url.startsWith("/web/template/") || url.startsWith("/web/thirdparty/hstree/template/")) && url.endsWith(".jsp")) {
    const b = readFileSync(join(base, "body", id + ".bin"));
    writeFileSync(join(pub, url.slice(1)), b);
    rendered.set(url, `${url}\t${b.length}\t${createHash("sha256").update(b).digest("hex")}\trendered`);
  }
}
const mout = mlines.map((l) => { const k = l.split("\t")[0]; return rendered.has(k) ? rendered.get(k) : l; });
writeFileSync(mpath, mout.join("\n") + "\n");
console.log("rendered templates:", rendered.size);
writeFileSync(join(repo, "src", "variants.json"), JSON.stringify(variants, null, 1) + "\n");
writeFileSync(join(repo, "tools", "snapshot-map.tsv"), "url\tbaseline_id\tpublic_path\tsha256\n" + manifest.map((m) => `${m.url}\t${m.id}\t${m.out}\t${m.sha}`).join("\n") + "\n");
console.log("snapshots:", manifest.length);
