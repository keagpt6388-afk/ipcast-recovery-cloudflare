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

test("없는 경로는 404 + 오류 본문 4404 B", async () => {
  const r = await get("/nonexistent-xyz.hs");
  assert.equal(r.status, 404);
  assert.equal((await r.arrayBuffer()).byteLength, 4404);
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
