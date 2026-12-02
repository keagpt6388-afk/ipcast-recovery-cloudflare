import test from "node:test";
import assert from "node:assert/strict";
const base = process.env.TEST_BASE_URL || "http://127.0.0.1:18787";
test("static home", async () => { const r = await fetch(base); assert.equal(r.status, 200); assert.match(await r.text(), /<h1>IPCAST<\/h1>/); });
test("worker health and HEAD", async () => { const r = await fetch(base + "/api/health"); assert.equal(r.status, 200); assert.equal((await r.json()).REPL_CD, "000000"); const h = await fetch(base + "/health", {method:"HEAD"}); assert.equal(h.status, 200); assert.equal(await h.text(), ""); });
test("unknown route and writes rejected", async () => { assert.equal((await fetch(base + "/api/missing")).status, 404); assert.equal((await fetch(base + "/missing")).status, 404); assert.equal((await fetch(base + "/api/health", {method:"POST"})).status, 405); });
