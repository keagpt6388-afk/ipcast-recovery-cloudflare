// 일회성 추출 도구(배포·빌드 경로에서 사용하지 않음).
// 스냅샷 HTML 안의 데이터(JSON)가 가리키는 파일(런처 배경 이미지: CONTEXT.LAUNCHER_URL + '/web/file/' + FILE_PATH)을
// 원본 webapp/web/file/ 에서 public/web/file/ 로 복사하고, 데이터의 FILE_SIZE 와 바이트 수가 같은지 확인한다.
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
writeFileSync(mpath, lines.join("\n") + "\n");
console.log("data files:", found.size);
