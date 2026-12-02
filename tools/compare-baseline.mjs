// 응답 비교 스크립트: 실행 중인 wrangler dev(또는 배포본)를 기준 수집물과 비교한다. 네트워크는 대상 URL 에만 접속.
// 사용: node tools/compare-baseline.mjs --base http://127.0.0.1:18787 --baseline <수집 디렉터리> [--json out.json]
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const base = arg("--base"), bdir = arg("--baseline");
if (!base || !bdir) { console.error("usage: --base <url> --baseline <dir>"); process.exit(2); }
const repo = resolve(import.meta.dirname, "..");
const sha = (b) => createHash("sha256").update(b).digest("hex");
const results = [];
const rec = (name, ok, detail = "") => { results.push({ name, ok, detail }); if (!ok) console.log("FAIL", name, detail); };

const rows = readFileSync(join(bdir, "index.tsv"), "utf8").split("\n").filter(Boolean).map((l) => l.split("\t"));
const dec = (s) => s.replace(/&#34;/g, '"').replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'");
const REMOVED_ABOX = ["remoteHost", "remoteAddr", "header"];

// 가공 대상 줄을 양쪽에서 제거해 "의도하지 않은 차이"만 남긴다.
function normalize(s) {
  return s.split("\n").filter((l) =>
    !/id="[aA][bB]ox_setting_el"/.test(l) &&
    !/<link rel="canonical"/.test(l) && !/property="og:url"/.test(l) && !/^\s*CANONICAL : /.test(l) &&
    !/googleapis\.com\/icon|material-icons\/material-icons\.css/.test(l) &&
    !/daumcdn\.net\/mapjsapi/.test(l) && !/companylogo\.patentpia\.com/.test(l) && !/^\s*LOGO : /.test(l) &&
    !/document\.referrer\.indexOf\(/.test(l)
  ).map((l) => l.replace(/[ \t]+$/g, "")).filter((l) => l.trim() !== "").join("\n");
}
function aboxOf(s) {
  const m = s.match(/id="[aA][bB]ox_setting_el" jstl-to-object="([^"]*)"/);
  return m && m[1] ? JSON.parse(dec(m[1])) : null;
}
let followed = 0;
const get = async (path, init) => {
  let r = await fetch(base + path, { redirect: "manual", ...init });
  if (init?.follow && r.status === 307 && r.headers.get("location")) { followed++; r = await fetch(base + r.headers.get("location"), { redirect: "manual" }); }
  return { status: r.status, ct: r.headers.get("content-type"), cc: r.headers.get("cache-control"), loc: r.headers.get("location"), cookie: r.headers.get("set-cookie"), buf: Buffer.from(await r.arrayBuffer()) };
};
const ctEq = (a, b) => (a || "").replace(/ /g, "").toLowerCase().replace(/;charset=utf-8$/, "") === (b || "").replace(/ /g, "").toLowerCase().replace(/;charset=utf-8$/, "");
const hdrCt = (id) => { const t = readFileSync(join(bdir, "hdr", id + ".txt"), "utf8").match(/^content-type: (.*)$/im); return t ? t[1].trim() : null; };

const NO_COOKIE_DEFAULT_ID = (id) => !/_(ko|zh|ja)$/.test(id);
for (const [id, url, code] of rows) {
  const body = readFileSync(join(bdir, "body", id + ".bin"));
  const isTpl = url.startsWith("/web/template/") || url.startsWith("/web/thirdparty/hstree/template/");
  const bct = hdrCt(id);
  // 정적 자원(css/js/svg/png/woff2/ico/tpl)은 sha 비교, HTML 은 정규화 비교
  const r = await get(url);
  const exp = Number(code);
  const same = r.status === exp;
  const isHtml = bct && bct.startsWith("text/html");
  if (!same) { rec(`${id} ${url} status`, false, `${r.status} != ${exp}`); continue; }
  if (exp === 302) { rec(`${id} ${url} 302 Location`, r.loc === "/login/loginForm.hs", String(r.loc)); continue; }
  if (/^(etsi|kipris)_/.test(id)) {
    rec(`${id} ${url} body`, sha(r.buf) === sha(body), `${r.buf.length}/${body.length}`);
    rec(`${id} ${url} headers`, r.ct === "application/json;charset=UTF-8" && r.cc === "no-store", `${r.ct}|${r.cc}`);
    continue;
  }
  if (isHtml && !isTpl && code !== "404" && NO_COOKIE_DEFAULT_ID(id) && !/^(st_|tpl_)/.test(id)) {
    if (/_(ko|zh|ja)$/.test(id)) continue;
    const a = normalize(body.toString("utf8")), b = normalize(r.buf.toString("utf8"));
    rec(`${id} ${url} html`, a === b, a === b ? "" : `normalized differs (${a.length} vs ${b.length})`);
    rec(`${id} ${url} content-type`, ctEq(r.ct, "text/html;charset=UTF-8"), String(r.ct));
    const ab = aboxOf(body.toString("utf8")), nb = aboxOf(r.buf.toString("utf8"));
    if (ab) {
      const want = { ...ab }; for (const k of REMOVED_ABOX) delete want[k];
      for (const k of ["currentDt", "remoteDomain", "canonical", "dataLang", "uiLang", "uiLocale"]) delete want[k], nb && delete nb[k];
      rec(`${id} ${url} abox`, JSON.stringify(want) === JSON.stringify(nb), "");
    }
    rec(`${id} ${url} no-leak`, !/58\.29\.|cf-ray|true-client-ip|cf-connecting-ip|curl\/7/.test(r.buf.toString("utf8")), "");
    continue;
  }
  // 404/에러/템플릿/정적: 본문 해시 비교 (404·오류는 가공이 없는 것만)
  if (/^(err_404|web_404|jsp_direct|corp|tech|wordtest|sub_arch|st_jspdir)$/.test(id)) {
    // 3단계: 404 본문은 도메인 비의존 가공본(= /error/error404.hs 스냅샷과 동일). 가공 줄을 제외하면 기준과 같고 ipcast.kr 가 없어야 한다.
    const t = r.buf.toString("utf8");
    rec(`${id} ${url} 404 body`, normalize(body.toString("utf8")) === normalize(t) && !/ipcast\.kr/.test(t), `${r.buf.length}`);
    rec(`${id} ${url} 404 content-type`, ctEq(r.ct, bct), `${r.ct}`);
    if (id === "err_404") { const e = await get("/error/error404.hs"); rec("404 body == /error/error404.hs snapshot", sha(e.buf) === sha(r.buf), ""); }
    continue;
  }
  if (isTpl || /^(robots|sitemap|favicon|st_|err_404p)/.test(id)) {
    rec(`${id} ${url} body`, sha(r.buf) === sha(body), `${r.buf.length}/${body.length}`);
    if (bct) rec(`${id} ${url} content-type`, ctEq(r.ct, bct), `${r.ct} vs ${bct}`);
  }
}
// 404 본문 4404 B

// Set-Cookie 미사용
rec("no Set-Cookie on /", (await get("/")).cookie === null, "");
// POST (Worker 경로) 405
const p = await get("/sub/standard/etsi-data.hs?categoryType=C01", { method: "POST" });
rec("POST worker route 405", p.status === 405, String(p.status));
// 정적 자원 전수 sha256
const lines = readFileSync(join(repo, "tools", "static-manifest.tsv"), "utf8").split("\n").filter(Boolean).slice(1);
let okN = 0;
for (const l of lines) {
  const [path, bytes, h] = l.split("\t");
  const r = await get(path, { follow: true });
  const ok = r.status === 200 && sha(r.buf) === h;
  if (ok) okN++; else rec(`static ${path}`, false, `${r.status}`);
}
rec(`static manifest ${okN}/${lines.length}`, okN === lines.length, `307→200 followed: ${followed}`);
for (const f of ["material-icons.css", "material-icons.woff2", "material-icons.woff"]) {
  const r = await get("/web/thirdparty/material-icons/" + f); rec("material-icons " + f, r.status === 200 && r.buf.length > 0, `${r.status} ${r.ct}`);
}

// ===== POST 읽기 API (3단계) =====
const pdir = join(bdir, "post");
const prow = readFileSync(join(pdir, "index.tsv"), "utf8").split("\n").filter(Boolean).map((l) => l.split("\t"));
const rd = (sub, id, ext) => { try { return readFileSync(join(pdir, sub, id + "." + ext)); } catch { return null; } };
const readReq = (id) => { for (const e of ["txt", "bin", "dat"]) { const b = rd("req", id, e); if (b) return b.toString("utf8"); } return ""; };
const readCookie = (id) => { for (const e of ["txt", "bin"]) { const b = rd("reqhdr", id, e); if (b) { const m = b.toString("utf8").match(/^cookie: (.*)$/im); if (m) return m[1].replace(/;?\s*JSESSIONID=[^;]*/g, "").replace(/^;\s*/, "").trim(); } } return ""; };
const FORBID = /58\.29\.|REDACTED|JSESSIONID|cf-ray|rndr-id|true-client-ip|cf-connecting-ip|user-agent|curl\/7|x-request-start|"header"|remoteHost|remoteAddr|ipcast\.kr/i;
const post = async (path, body, cookie) => {
  const r = await fetch(base + path, { method: "POST", redirect: "manual", headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", ...(cookie ? { Cookie: cookie } : {}) }, body: body === "" ? undefined : body });
  return { status: r.status, ct: r.headers.get("content-type"), cc: r.headers.get("cache-control"), setCookie: r.headers.getSetCookie ? r.headers.getSetCookie() : [], text: await r.text() };
};
const ckv = (c, n) => { const m = (c || "").match(new RegExp("(?:^|;\\s*)" + n + "=([^;]*)")); return m ? m[1].toLowerCase() : ""; };
const expLocale = (c) => ({ uiLocale: ckv(c, "UI_LOCALE") === "kr" ? "KR" : "US", dataLang: ckv(c, "DATA_LANG") === "ko" ? "KO" : "EN" });
const deepEq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const nfPost = readFileSync(join(repo, "src", "responses", "post", "not-found.html"), "utf8");
for (const [id, path, lang, reqbody, code] of prow) {
  const bBody = rd("body", id, "bin")?.toString("utf8") ?? "";
  const cookie = readCookie(id);
  const body = readReq(id);
  const r = await post(path, body, cookie);
  if (code === "404") {
    rec(`POST ${id} ${path} 404`, r.status === 404 && r.text === nfPost && ctEq(r.ct, "text/html;charset=UTF-8") && !/ipcast\.kr/.test(r.text), `${r.status} ${r.text.length}`);
    rec(`POST ${id} 404 == baseline(가공 외)`, normalize(bBody) === normalize(r.text), `${bBody.length}->${r.text.length}`);
    const g = await get(path);
    rec(`GET ${id} ${path} 404 page`, g.status === 404 && g.buf.toString("utf8") === readFileSync(join(repo, "public", "404.html"), "utf8"), String(g.status));
    continue;
  }
  rec(`POST ${id} ${path} status/headers`, r.status === Number(code) && ctEq(r.ct, "application/json;charset=UTF-8") && r.cc === "no-store", `${r.status} ${r.ct} ${r.cc}`);
  let j, bj;
  try { j = JSON.parse(r.text); bj = JSON.parse(bBody); } catch (e) { rec(`POST ${id} json`, false, String(e)); continue; }
  rec(`POST ${id} key order`, deepEq(Object.keys(j), ["initBoxs", "result", "aBox"]), Object.keys(j).join(","));
  rec(`POST ${id} result == baseline`, deepEq(j.result, bj.result), "");
  rec(`POST ${id} initBoxs == aBox`, deepEq(j.initBoxs, j.aBox), "");
  const e = j.aBox, want = expLocale(cookie);
  rec(`POST ${id} echo neutral`, e.uiLang === "KO" && e.uiLocale === want.uiLocale && e.dataLang === want.dataLang && e.currentDt === "19700101000000" && e.remoteDomain === "" && e.remoteMethod === "POST" && e.remoteURI === path && e.queryString === null && e.remoteContextPath === "" && !("header" in e) && !("remoteHost" in e) && !("remoteAddr" in e), JSON.stringify(e).slice(0, 160));
  const extra = Object.keys(e).filter((k) => !(k in bj.aBox));
  rec(`POST ${id} no invented keys`, extra.length === 0, extra.join(","));
  rec(`POST ${id} no-leak`, !FORBID.test(r.text), "");
  if (path === "/common/setLocaleLang.hs") {
    const hdr = (rd("hdr", id, "txt")?.toString("utf8") ?? "").split("\n").filter((l) => /^set-cookie:/i.test(l)).map((l) => l.replace(/^set-cookie:\s*/i, "").trim());
    rec(`POST ${id} Set-Cookie == baseline`, deepEq(r.setCookie, hdr), JSON.stringify(r.setCookie));
  } else rec(`POST ${id} no Set-Cookie`, r.setCookie.length === 0, "");
}
// 추가(수집 없는 조건): 쿠키 없음, 요청 본문 무관, 미수집 locale 조합, GET→405
{
  const r = await post("/common/getLocaleLang.hs", "", "");
  const j = JSON.parse(r.text);
  rec("POST getLocaleLang 쿠키 없음 → US/EN, uiLang KO", j.aBox.uiLocale === "US" && j.aBox.dataLang === "EN" && j.aBox.uiLang === "KO", "");
  const a = await post("/common/getSubCategoryList.hs", "categoryType=C99&foo=bar", "");
  const b = await post("/common/getSubCategoryList.hs", "", "");
  rec("POST getSubCategoryList 본문 무관 result 동일", deepEq(JSON.parse(a.text).result, JSON.parse(b.text).result), "");
  for (const bad of ["uiLocale=US&uiLang=KO", "", "uiLocale=XX&uiLang=EN", "uiLocale=KR"]) {
    const x = await post("/common/setLocaleLang.hs", bad, "");
    rec(`POST setLocaleLang 미수집 조합 400 [${bad}]`, x.status === 400 && x.setCookie.length === 0 && JSON.parse(x.text).REPL_CD === "CF_UNSUPPORTED_LOCALE", String(x.status));
  }
  for (const pth of ["/common/getHeader.hs", "/common/setLocaleLang.hs", "/sub/notice/getNoticeList.hs"]) {
    const g = await get(pth);
    rec(`GET ${pth} → 405 Allow POST`, g.status === 405, String(g.status));
  }
}

const pass = results.filter((x) => x.ok).length;
console.log(`RESULT ${pass}/${results.length} PASS`);
if (arg("--json")) writeFileSync(arg("--json"), JSON.stringify(results, null, 1));
process.exit(pass === results.length ? 0 : 1);
