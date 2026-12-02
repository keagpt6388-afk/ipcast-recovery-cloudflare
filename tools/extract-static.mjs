// 일회성 추출 도구(배포·빌드 경로에서 사용하지 않음).
// 사용: node tools/extract-static.mjs --src <원본 webapp 디렉터리> --list <static-resource-list.tsv>
// 목록의 각 경로를 public/ 아래 같은 URL 경로로 복사하고, sha256(앞 16자)이 목록과 같은지 확인한 뒤
// tools/static-manifest.tsv(경로, 바이트, sha256 전체)를 만든다. 원본은 읽기만 한다.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const src = arg("--src"), list = arg("--list");
if (!src || !list) { console.error("usage: --src <webapp dir> --list <tsv>"); process.exit(2); }
const root = resolve(import.meta.dirname, "..", "public");
const lines = readFileSync(list, "utf8").split("\n").filter(Boolean).slice(1);
const out = ["path\tbytes\tsha256\tkind"];
let bad = 0;
for (const line of lines) {
  const [p, bytes, h16] = line.split("\t");
  const from = join(resolve(src), p);
  const buf = readFileSync(from);
  const full = createHash("sha256").update(buf).digest("hex");
  if (full.slice(0, 16) !== h16 || buf.length !== Number(bytes)) { console.error("MISMATCH", p); bad++; continue; }
  const to = join(root, p);
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  out.push(`${p}\t${buf.length}\t${full}\tsource`);
}
if (bad) { console.error(`${bad} mismatches`); process.exit(1); }
writeFileSync(resolve(import.meta.dirname, "static-manifest.tsv"), out.join("\n") + "\n");
console.log(`copied ${out.length - 1} files`);
