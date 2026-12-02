// 일회성 추출 도구(배포·빌드 경로에서 사용하지 않음).
// 사용: node tools/build-post-api.mjs --baseline <수집 디렉터리(post/ 하위 포함)>
// POST 읽기 API 응답의 `result` 원문(JSON 텍스트)과 POST 404 본문을 src/responses/post/ 에 만든다.
// 요청 에코(initBoxs·aBox)는 가져오지 않는다(요청자 IP·헤더·쿠키 포함). Worker 가 중립값으로 새로 만든다.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
const base = arg("--baseline");
if (!base) { console.error("usage: --baseline <dir>"); process.exit(2); }
const repo = resolve(import.meta.dirname, "..");
const out = join(repo, "src", "responses", "post");
mkdirSync(out, { recursive: true });
const body = (id) => readFileSync(join(base, "post", "body", id + ".bin"), "utf8");
const same = (ids) => { const r = ids.map((i) => JSON.stringify(JSON.parse(body(i)).result)); if (new Set(r).size !== 1) throw new Error("result differs: " + ids); return r[0]; };

// id 목록은 언어·본문과 무관하게 result 가 같음을 확인한 뒤 하나만 저장
const map = {
  getHeader: ["hdr_en", "hdr_ko", "hdr_zh", "hdr_ja"],
  getLocaleLang: ["loc_en", "loc_ko", "loc_zh", "loc_ja"],
  setLocaleLang: ["setloc_en", "setloc_ko", "setloc_zh", "setloc_ja"],
  getSubCategoryList: ["subcat_C01", "subcat_C02", "subcat_C03", "subcat_C04", "subcat_C05", "subcat_C06", "subcat_C07", "subcat_C08", "subcat_C01_ko", "subcat_C01_zh", "subcat_C01_ja"],
  getNoticeList: ["nlist_en", "nlist_ko", "nlist_zh", "nlist_ja"],
  getDataList: ["dlist_en", "dlist_ko", "dlist_zh", "dlist_ja"],
  getNoticeDetail: ["ndet_1", "ndet_ko1"],
  getDataDetail: ["ddet_1", "ddet_ko1"],
  getInquiryFormInfo: ["contact_form"],
  getOpenDepthList: ["srch_depth"],
  getAdvancedSearchConditionList: ["rpt_adv"],
};
for (const [name, ids] of Object.entries(map)) writeFileSync(join(out, name + ".txt"), same(ids));

// POST 404 본문(수집 4334 B). 도메인 비의존 가공 2가지만(GET 오류 화면과 같은 규칙): referrer 검사, og:url 줄 삭제.
const nf = readFileSync(join(base, "post", "body", "u_getStandard.bin"), "utf8");
for (const id of ["u_getIct", "u_patent_popup"]) if (readFileSync(join(base, "post", "body", id + ".bin"), "utf8") !== nf) throw new Error("404 bodies differ");
writeFileSync(join(out, "not-found.html"), nf
  .replace(/document\.referrer\.indexOf\('ipcast\.kr'\)/g, "document.referrer.indexOf(location.host)")
  .replace(/[ \t]*<meta property="og:url" content="[^"]*">\r?\n/, ""));
// 죽은 호출 URL 24개(수집 색인에서 404 인 POST)
const rows = readFileSync(join(base, "post", "index.tsv"), "utf8").split("\n").filter(Boolean).map((l) => l.split("\t"));
const dead = rows.filter((r) => r[4] === "404").map((r) => r[1]).sort();
writeFileSync(join(repo, "src", "dead-posts.json"), JSON.stringify(dead, null, 1) + "\n");
console.log("results:", Object.keys(map).length, "dead:", dead.length);
