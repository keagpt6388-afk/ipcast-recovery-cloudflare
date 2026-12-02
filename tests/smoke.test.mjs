// 로컬 wrangler dev 스모크(기준 수집물 없이 실행 가능). 사용: BASE_URL=http://127.0.0.1:18787 npm test
import test from "node:test";
import assert from "node:assert/strict";

const base = process.env.BASE_URL || "http://127.0.0.1:18787";
const get = (p, init) => fetch(base + p, { redirect: "manual", ...init });

test("루트는 정적 HTML 200", async () => {
  const r = await get("/");
  assert.equal(r.status, 200);
  assert.match(r.headers.get("content-type"), /text\/html/i);
  const t = await r.text();
  assert.ok(t.includes("aBox_setting_el"));
  assert.ok(!/58\.29\.|cf-ray|true-client-ip|cf-connecting-ip/.test(t));
});

test(".hs 화면은 text/html;charset=UTF-8", async () => {
  const r = await get("/sub/intro/intro.hs");
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("content-type"), "text/html;charset=UTF-8");
});

test("질의 변형: 카테고리별로 다른 스냅샷", async () => {
  const a = await (await get("/sub/ict/ict.hs?categoryType=C03")).text();
  const b = await (await get("/sub/ict/ict.hs?categoryType=C04")).text();
  assert.notEqual(a, b);
  assert.ok(a.includes("&#34;categoryType&#34;:&#34;C03&#34;"));
  assert.ok(b.includes("&#34;categoryType&#34;:&#34;C04&#34;"));
});

test("없는 경로는 404 + 오류 본문(도메인 비의존 가공본 4301 B)", async () => {
  const r = await get("/nonexistent-xyz.hs");
  assert.equal(r.status, 404);
  assert.equal((await r.arrayBuffer()).byteLength, 4301);
});

test("비로그인 마이페이지·포트폴리오 302", async () => {
  for (const p of ["/mypage/dashboard/dashboard.hs", "/portfolio/home.hs", "/sub/mypage/mypage.hs"]) {
    const r = await get(p);
    assert.equal(r.status, 302, p);
    assert.equal(r.headers.get("location"), "/login/loginForm.hs");
  }
});

test("etsi/kipris 는 현재 호스팅 응답(403/400), no-store", async () => {
  const e = await get("/sub/standard/etsi-data.hs?categoryType=C01");
  assert.equal(e.status, 403);
  assert.equal(e.headers.get("cache-control"), "no-store");
  assert.equal((await e.json()).REPL_CD, "ETSI_PUBLIC_DISABLED");
  const k = await get("/sub/ict/kipris-data.hs?categoryType=C03");
  assert.equal(k.status, 403);
  assert.equal((await k.json()).REPL_CD, "KIPRIS_PUBLIC_DISABLED");
  const bad = await get("/sub/ict/kipris-data.hs?categoryType=C01");
  assert.equal(bad.status, 400);
  assert.equal((await get("/sub/standard/etsi-data.hs?categoryType=C09")).status, 400);
});

test("Worker 경로 POST 는 405, 쿠키 미설정", async () => {
  assert.equal((await get("/sub/standard/etsi-data.hs?categoryType=C01", { method: "POST" })).status, 405);
  assert.equal((await get("/")).headers.get("set-cookie"), null);
});

test("robots.txt / sitemap.xml", async () => {
  const r = await get("/robots.txt");
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("content-type"), "text/plain;charset=UTF-8");
  const s = await get("/sitemap.xml");
  assert.equal(s.status, 200);
  assert.equal((await s.arrayBuffer()).byteLength, 0);
});

const post = (p, body, cookie) => fetch(base + p, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8", ...(cookie ? { Cookie: cookie } : {}) }, body });

test("POST 읽기 API: 봉투·no-store·요청자 정보 없음", async () => {
  const r = await post("/common/getLocaleLang.hs", undefined, "UI_LOCALE=kr; DATA_LANG=ko; JSESSIONID=secret");
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("content-type"), "application/json;charset=UTF-8");
  assert.equal(r.headers.get("cache-control"), "no-store");
  const t = await r.text();
  const j = JSON.parse(t);
  assert.deepEqual(Object.keys(j), ["initBoxs", "result", "aBox"]);
  assert.equal(j.aBox.uiLang, "KO");
  assert.equal(j.aBox.uiLocale, "KR");
  assert.equal(j.aBox.dataLang, "KO");
  assert.ok(!/secret|JSESSIONID|remoteHost|remoteAddr|"header"/.test(t));
  assert.equal(j.result.localeList.length, 5);
});

test("POST setLocaleLang: 수집된 4조합 쿠키, 그 외 400", async () => {
  const r = await post("/common/setLocaleLang.hs", "uiLocale=JP&uiLang=JA");
  assert.equal(r.status, 200);
  assert.deepEqual(r.headers.getSetCookie(), ["UI_LOCALE=jp; Path=/", "UI_LANG=ja; Path=/", "DATA_LANG=jp; Path=/"]);
  const bad = await post("/common/setLocaleLang.hs", "uiLocale=US&uiLang=KO");
  assert.equal(bad.status, 400);
  assert.deepEqual(bad.headers.getSetCookie(), []);
});

test("POST 빈 목록(공지·자료실·카테고리)과 없는 번호 응답", async () => {
  assert.equal((await (await post("/sub/notice/getNoticeList.hs")).json()).result.noticeTotalCount, 0);
  assert.equal((await (await post("/sub/data/getDataList.hs")).json()).result.dataTotalCount, 0);
  assert.equal((await (await post("/common/getSubCategoryList.hs", "categoryType=C01")).json()).result.REPL_CD, "000000");
  assert.equal((await (await post("/sub/notice/getNoticeDetail.hs", "noticeSeq=1")).json()).result.REPL_CD, "100101");
  assert.equal((await (await post("/sub/data/getDataDetail.hs", "dataSeq=1")).json()).result.REPL_CD, "100201");
});

test("죽은 POST 호출은 404 HTML, POST 대상 URL 의 GET 은 405", async () => {
  const r = await post("/patent/popup.hs");
  assert.equal(r.status, 404);
  assert.equal(r.headers.get("content-type"), "text/html;charset=UTF-8");
  assert.ok(!(await r.text()).includes("ipcast.kr"));
  assert.equal((await get("/common/getHeader.hs")).status, 405);
});

test("404 본문은 도메인 비의존(ipcast.kr 없음)", async () => {
  const t = await (await get("/nonexistent-xyz.hs")).text();
  assert.ok(!t.includes("ipcast.kr"));
});
