// 일회성 추출 도구(배포·빌드 경로에서 사용하지 않음).
// 스냅샷 HTML 안의 데이터(JSON)가 가리키는 파일(런처 배경 이미지: CONTEXT.LAUNCHER_URL + '/web/file/' + FILE_PATH)을
// 원본 webapp/web/file/ 에서 public/web/file/ 로 복사하고, 데이터의 FILE_SIZE 와 바이트 수가 같은지 확인한다.
// (POST 응답 원문이 가리키는 /web/ 자원 포함: build-post-api 이후 실행)
// 사용: node tools/extract-data-files.mjs --src <원본 webapp 디렉터리>   (static-manifest.tsv 에 kind=data-ref 행 추가)
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const src = arg("--src");
if (!src) { console.error("usage: --src <webapp dir>"); process.exit(2); }
const repo = resolve(import.meta.dirname, "..");
const pub = join(repo, "public");
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const found = new Map();
for (const f of walk(join(pub, "_snap"))) {
  const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/&#34;FILE_SIZE&#34;:(\d+),[^<]*?&#34;FILE_PATH&#34;:&#34;([^&]+)&#34;|&#34;FILE_PATH&#34;:&#34;([^&]+)&#34;[^<]*?&#34;FILE_SIZE&#34;:(\d+)/g)) {
    found.set(m[2] ?? m[3], Number(m[1] ?? m[4]));
  }
}
// POST 응답(result 원문)에 들어 있는 /web/... 자원 참조(예: 페이지 이동 화살표 svg)도 같은 방식으로 담는다.
const postRefs = new Set();
const postDir = join(repo, "src", "responses", "post");
for (const f of readdirSync(postDir)) {
  for (const m of readFileSync(join(postDir, f), "utf8").matchAll(/\/web\/[A-Za-z0-9_.\/@-]+\.(?:svg|png|jpg|jpeg|gif|css|js|ico|woff2?)/g)) postRefs.add(m[0]);
}
// getLocaleLang 의 localeList[].IMG_NAME 은 화면 템플릿이 `${IMG}/common/flag/{{IMG_NAME}}.png` 로 사용한다(헤더·보고서 JSP).
for (const l of JSON.parse(readFileSync(join(postDir, "getLocaleLang.txt"), "utf8")).localeList) postRefs.add(`/web/img/common/flag/${l.IMG_NAME}.png`);
const mpath = join(repo, "tools", "static-manifest.tsv");
const lines = readFileSync(mpath, "utf8").split("\n").filter((l) => l && !l.endsWith("\tdata-ref"));
for (const [rel, size] of [...found].sort()) {
  const from = join(resolve(src), "web", "file", rel);
  const buf = readFileSync(from);
  if (buf.length !== size) { console.error("SIZE MISMATCH", rel, buf.length, size); process.exit(1); }
  const to = join(pub, "web", "file", rel);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  lines.push(`/web/file/${rel}\t${buf.length}\t${createHash("sha256").update(buf).digest("hex")}\tdata-ref`);
}
for (const ref of [...postRefs].sort()) {
  if (lines.some((l) => l.startsWith(ref + "\t"))) continue; // 이미 목록에 있음
  const from = join(resolve(src), ref);
  const buf = readFileSync(from);
  const to = join(pub, ref);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  lines.push(`${ref}\t${buf.length}\t${createHash("sha256").update(buf).digest("hex")}\tdata-ref`);
  found.set(ref, buf.length);
}
writeFileSync(mpath, lines.join("\n") + "\n");
console.log("data files:", found.size);
