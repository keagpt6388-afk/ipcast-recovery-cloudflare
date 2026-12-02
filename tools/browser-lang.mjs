// 언어 전환 동작 점검(Playwright 는 의존성이 아님): setLocaleLang 후 새로고침했을 때 정적 스냅샷의 aBox·POST 에코가 어떻게 되는지 기록한다.
// 사용: NODE_PATH=<playwright 상위 node_modules> node tools/browser-lang.mjs http://127.0.0.1:18787
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2];
const b = await chromium.launch();
const ctx = await b.newContext();
const p = await ctx.newPage();
const errs = [], bad = [];
p.on("pageerror", (e) => errs.push(String(e)));
p.on("response", (r) => { if (r.status() >= 400 && r.url().startsWith(base)) bad.push(r.status() + " " + r.request().method() + " " + r.url().replace(base, "")); });
p.on("console", (m) => { if (m.type() === "error" && /unhandled/i.test(m.text())) errs.push(m.text()); });
const state = () => p.evaluate(async () => {
  const r = await fetch("/common/getLocaleLang.hs", { method: "POST" });
  const j = await r.json();
  return { pageAbox: (() => { const a = angular.element(document.body).scope().aBox || {}; return { uiLocale: a.uiLocale, uiLang: a.uiLang, dataLang: a.dataLang }; })(), postEcho: { uiLocale: j.aBox.uiLocale, uiLang: j.aBox.uiLang, dataLang: j.aBox.dataLang }, cookie: document.cookie };
});
await p.goto(base + "/sub/notice/noticeList.hs", { waitUntil: "networkidle" });
console.log("초기          ", JSON.stringify(await state()));
const set = await p.evaluate(async () => (await fetch("/common/setLocaleLang.hs", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" }, body: "uiLocale=KR&uiLang=KO" })).status);
await p.reload({ waitUntil: "networkidle" });
console.log("KR/KO 설정 후", "setLocaleLang=" + set, JSON.stringify(await state()));
await p.evaluate(async () => { await fetch("/common/setLocaleLang.hs", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8" }, body: "uiLocale=US&uiLang=EN" }); });
await p.reload({ waitUntil: "networkidle" });
console.log("US/EN 복귀 후 ", JSON.stringify(await state()));
console.log("pageerror/unhandled:", errs.length, errs.slice(0, 2).join(" | "), "| 4xx:", bad.join(", ") || "없음");
await b.close();
