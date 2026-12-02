// 브라우저 점검(Playwright 는 이 저장소의 의존성이 아니다: 사용자 환경에 설치된 것을 NODE_PATH 로 지정해 실행).
// 사용: NODE_PATH=<playwright 상위 node_modules> node tools/browser-check.mjs http://127.0.0.1:18790
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = process.argv[2];
if (!base) { console.error("usage: <base url>"); process.exit(2); }
const pages = ["/", "/sub/standard/standard.hs?categoryType=C01", "/sub/standard/standard.hs?categoryType=C02",
  "/sub/ict/ict.hs?categoryType=C03", "/sub/ict/ict.hs?categoryType=C05", "/sub/intro/intro.hs", "/sub/notice/noticeList.hs", "/sub/data/dataList.hs", "/login/loginForm.hs", "/report/reportResult.hs", "/search/searchResult.hs"];
const b = await chromium.launch();
let bad = 0;
for (const w of [1200, 360]) for (const path of pages) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const p = await ctx.newPage();
  const errs = [], fail = [], ext = [], consoleErr = [];
  p.on("pageerror", (e) => errs.push(String(e)));
  p.on("console", (m) => { if (m.type() === "error") consoleErr.push(m.text()); });
  p.on("response", (r) => { if (r.url().startsWith(base) && r.status() >= 400) fail.push(r.status() + " " + r.url().replace(base, "")); });
  p.on("request", (r) => { if (!r.url().startsWith(base) && !r.url().startsWith("data:")) ext.push(r.url()); });
  await p.goto(base + path, { waitUntil: "networkidle" }).catch((e) => errs.push("goto " + e));
  await p.waitForTimeout(600);
  const info = await p.evaluate(() => ({
    title: document.title,
    svg: !!document.querySelector("#svg_area svg"),
    icon: (() => { const f = document.fonts; let ok = false; f.forEach((x) => { if (x.family.replace(/"/g, "") === "Material Icons" && x.status === "loaded") ok = true; }); return ok; })(),
  }));
  const line = `${w} ${path} pageerror=${errs.length} fail404+=${fail.length} external=${ext.length} consoleErr=${consoleErr.length} svg=${info.svg} materialIconFont=${info.icon}`;
  console.log(line);
  if (errs.length) console.log("  pageerror:", errs.slice(0, 2).join(" | ").slice(0, 300));
  if (fail.length) console.log("  fail:", fail.slice(0, 6).join(", "));
  if (ext.length) console.log("  external:", ext.slice(0, 4).join(", "));
  if (consoleErr.length) console.log("  console:", consoleErr.slice(0, 3).join(" | ").slice(0, 300));
  if (path === "/" || path.includes("C01") || path.includes("C03")) await p.screenshot({ path: `validation-output/shot-${w}-${path.replace(/[^A-Za-z0-9]+/g, "_")}.png`, fullPage: false });
  if (errs.length || fail.length || ext.length) bad++;
  await ctx.close();
}
await b.close();
process.exit(bad ? 1 : 0);
