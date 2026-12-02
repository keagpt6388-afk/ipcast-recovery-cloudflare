// 정적 자원 검증(네트워크 없음): public/ 의 파일이 tools/static-manifest.tsv 의 sha256 과 같은지, 한도 수치를 출력한다.
// 선택: --src <원본 webapp>  kind=source/data-ref 파일을 원본과도 대조(일회성 추출 검증용)
//       --list <static-resource-list.tsv>  기준 목록의 sha256 앞 16자와 대조
import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const repo = resolve(import.meta.dirname, "..");
const pub = join(repo, "public");
const sha = (b) => createHash("sha256").update(b).digest("hex");
const rows = readFileSync(join(repo, "tools", "static-manifest.tsv"), "utf8").split("\n").filter(Boolean).slice(1).map((l) => l.split("\t"));
let bad = 0;
const kinds = {};
for (const [path, bytes, h, kind] of rows) {
  kinds[kind] = (kinds[kind] || 0) + 1;
  const buf = readFileSync(join(pub, path));
  if (buf.length !== Number(bytes) || sha(buf) !== h) { console.log("MISMATCH public", path); bad++; }
  if (arg("--src") && kind !== "rendered") {
    const base = path.startsWith("/web/file/") ? join(resolve(arg("--src")), path) : join(resolve(arg("--src")), path);
    if (sha(readFileSync(base)) !== h) { console.log("MISMATCH source", path); bad++; }
  }
}
if (arg("--list")) {
  const list = new Map(readFileSync(arg("--list"), "utf8").split("\n").filter(Boolean).slice(1).map((l) => { const [p, , h16] = l.split("\t"); return [p, h16]; }));
  let n = 0;
  for (const [path, , h, kind] of rows) if (kind === "source") { n++; if (list.get(path) !== h.slice(0, 16)) { console.log("MISMATCH baseline-list", path); bad++; } }
  console.log(`기준 목록 sha256 대조(kind=source): ${n}개`);
}
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk(pub).filter((p) => !/\/_(headers|redirects)$/.test(p));
const sizes = files.map((p) => [statSync(p).size, p]);
const total = sizes.reduce((a, [s]) => a + s, 0);
const [maxSize, maxPath] = sizes.reduce((a, b) => (b[0] > a[0] ? b : a));
const MiB = 1024 * 1024;
console.log(`manifest rows: ${rows.length} ${JSON.stringify(kinds)}`);
console.log(`public 파일 수(자산 대상, _headers/_redirects 제외): ${files.length} / 한도 20000`);
console.log(`파일당 최대: ${maxSize} B (${(maxSize / MiB).toFixed(2)} MiB) ${maxPath.replace(pub, "")} / 한도 25 MiB`);
console.log(`합계: ${total} B (${(total / MiB).toFixed(2)} MiB) / GitHub 파일 100 MB 미만, 저장소 권장 1 GB 미만`);
const gh = Math.max(...sizes.map(([s]) => s)) < 100 * 1000 * 1000;
console.log(`한도 판정: 파일 수 ${files.length < 20000 ? "OK" : "초과"}, 파일당 ${maxSize < 25 * MiB ? "OK" : "초과"}, GitHub 파일 ${gh ? "OK" : "초과"}`);
console.log(bad ? `FAIL ${bad}` : "PASS sha256 전부 일치");
process.exit(bad ? 1 : 0);
