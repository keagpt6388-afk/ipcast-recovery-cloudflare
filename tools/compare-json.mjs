// 저장한 원본/이식 API JSON을 네트워크 호출 없이 비교한다.
import { readFile } from "node:fs/promises";
import { deepStrictEqual } from "node:assert/strict";
const [expected, actual] = process.argv.slice(2);
if (!expected || !actual) throw new Error("Usage: node tools/compare-json.mjs expected.json actual.json");
deepStrictEqual(JSON.parse(await readFile(actual, "utf8")), JSON.parse(await readFile(expected, "utf8")));
console.log("JSON contract and values match");
