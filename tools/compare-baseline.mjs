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
  if (/^(err_404|web_404|jsp_direct|corp|tech|wordtest|sub_arch|st_jspdir|err_404p)$/.test(id) || isTpl || /^(robots|sitemap|favicon|st_)/.test(id)) {
    rec(`${id} ${url} body`, sha(r.buf) === sha(body), `${r.buf.length}/${body.length}`);
    if (bct) rec(`${id} ${url} content-type`, ctEq(r.ct, bct), `${r.ct} vs ${bct}`);
  }
}
// 404 본문 4404 B
const nf = await get("/nonexistent-xyz.hs");
rec("404 size 4404", nf.buf.length === 4404, String(nf.buf.length));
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
const pass = results.filter((x) => x.ok).length;
console.log(`RESULT ${pass}/${results.length} PASS`);
if (arg("--json")) writeFileSync(arg("--json"), JSON.stringify(results, null, 1));
process.exit(pass === results.length ? 0 : 1);
