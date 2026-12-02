// 이력/후속 추출용 도구. 배포·실행에서는 호출하지 않는다.
// 이미 검토한 로컬 HTML만 복사한다. 원격 호출과 자동 데이터 생성 없음.
import { readFile, writeFile } from "node:fs/promises";
const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error("Usage: node tools/snapshot.mjs approved-local.html output.html");
const html = await readFile(input);
await writeFile(output, html);
