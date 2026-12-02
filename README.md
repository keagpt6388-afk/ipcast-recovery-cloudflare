# IPCAST — Cloudflare 무료 이식 (공개 화면 + 읽기 API)

Workers Free + Static Assets 로 공개 읽기 화면과 읽기 전용 API 응답을 서빙합니다. Java/WAR, Docker, Containers, Durable Objects, MariaDB, D1, KV, R2, 큐, 유료 바인딩은 사용하지 않습니다 — `wrangler.jsonc` 에는 `name`·`main`·`compatibility_date`·`assets`(디렉터리 `public`, 바인딩 `ASSETS`) 만 있고, `wrangler deploy --dry-run` 의 바인딩 목록도 `env.ASSETS` 하나뿐입니다. 원격은 `https://github.com/keagpt6388-afk/ipcast-recovery-cloudflare` 입니다.

## 현재 범위 (3단계)
- 공개 화면 HTML 40종(질의 변형 포함), 정적 자원 296개(원본 동일 + 렌더 템플릿 15 + 데이터 참조 14), 오류·리다이렉트·robots·sitemap.
- POST 읽기 API 11종(`getHeader`·`getLocaleLang`·`setLocaleLang`·`getSubCategoryList`·공지/자료실 목록·상세·`getInquiryFormInfo`·`getOpenDepthList`·`getAdvancedSearchConditionList`)과 죽은 POST 호출 24종의 404. 응답의 `result` 는 기준(현재 호스팅) 수집 원문 그대로이며, **현재 호스팅의 DB 가 비어 있어 공지·자료실·메뉴·카테고리는 빈 목록이 정답**입니다.
- etsi/kipris 는 현재 호스팅과 같은 403 `*_PUBLIC_DISABLED` 본문(데이터 없음)입니다.
- 범위 밖(405 로 응답): 검색 결과·보고서 계열 POST(`/search/getSearchResult.hs`, `/report/getPortfolioList.hs` 등)와 로그인·가입·문의 등록·마이페이지·포트폴리오. 보고서·검색 화면은 이 데이터가 없어 비어 있거나 콘솔 오류가 납니다.

## 구조
|경로|역할|
|---|---|
|public/|정적 자원·HTML 스냅샷(URL 과 같은 경로). `_headers`(Content-Type), `_redirects`(비로그인 302), `404.html`, `_snap/`(질의 변형)|
|src/index.ts|Worker: 질의 변형 선택, etsi/kipris 고정 응답, POST 읽기 API, 죽은 POST 404|
|src/variants.json, src/dead-posts.json, src/responses/|변형 표, 죽은 호출 URL 24개, 고정 JSON(`responses/*.txt`)·POST result 원문(`responses/post/*.txt`)·POST 404 본문|
|tools/|추출(일회성)·검증·비교·브라우저 점검 도구, static-manifest.tsv, snapshot-map.tsv|
|tests/|EXPECTATIONS.md(실행 전 기대값), smoke.test.mjs|
|MANIFEST.md|출처·해시·가공 목록·제외 목록|

## 라우팅 설계 (무료 요청 한도 보호)
Static Assets 요청은 무료·무제한이고 Worker 는 계정당 10만 요청/일입니다. `wrangler.jsonc` 의 `run_worker_first` 는 43개 경로(질의 변형 6, etsi/kipris 2, POST 읽기 API 11, 죽은 POST 24 — POST 는 정적 서빙이 405 를 내므로 Worker 가 받음)이며, 화면 HTML·정적 자원·404·302·robots 등 나머지는 Worker 를 거치지 않습니다. 404 는 `not_found_handling: "404-page"`, 302 는 `_redirects`, `.hs` Content-Type 은 `_headers` 입니다.

Worker 는 응답 본문을 **번들 상수 문자열을 이어 붙여** 만들 뿐 JSON 파싱·변환이 없습니다(예외: `setLocaleLang` 의 짧은 폼 본문 파싱). 응답 `aBox`·`initBoxs`(요청 에코)에는 요청자 IP·헤더·쿠키·UA·시각을 담지 않고 고정값만 넣습니다(`currentDt=19700101000000`). 화면 JS 가 읽는 `uiLang`(항상 `KO`)·`uiLocale`·`dataLang`(요청 쿠키 `UI_LOCALE=kr`/`DATA_LANG=ko` 이면 `KR`/`KO`, 아니면 `US`/`EN`)만 규칙으로 정하며 쿠키 값은 응답에 되돌려 싣지 않습니다. `setLocaleLang` 은 수집된 4조합만 기준 쿠키(`UI_LOCALE`·`UI_LANG`·`DATA_LANG`, `Path=/`)를 설정하고 그 밖의 값은 **기준 없음 → 400**입니다.

알려진 차이·한계(기록):
- HTML 스냅샷은 정적이라 언어를 전환해도(쿠키는 설정됨, 이후 POST 에코는 바뀜) 새로고침한 화면의 aBox 는 `US`/`EN` 고정입니다.
- 수집하지 않은 질의는 기본 스냅샷으로 서빙(없으면 404). 수집하지 않은 `setLocaleLang` 조합은 400. POST 대상 URL 에 GET 하면 405(기준 없음). 요청 본문 파라미터(페이지 번호 등)는 반영하지 않으며, 빈 목록 기준이라 수집한 호출에서는 영향이 없었습니다.
- css·js 의 Content-Type 에 `; charset=utf-8` 이 붙고, `xeicon@2.3.3` 경로는 `%40` 으로 307 후 200, Set-Cookie(`setLocaleLang` 외)·`Content-Language`·1980 ETag 는 재현하지 않습니다.

## 재현 및 로컬 검증
Node.js 22, npm. lockfile 포함. esbuild/workerd 설치 스크립트만 허용합니다.
```sh
npm ci
npm run check            # 타입 검사
npm run dry-run          # 번들·Assets 검사(배포 안 함)
npm run dev -- --ip 127.0.0.1 --port 18787
# 다른 셸:
BASE_URL=http://127.0.0.1:18787 npm test
node tools/verify-static.mjs        # public/ 의 sha256 을 static-manifest.tsv 와 대조, 한도 수치 출력
```
기준 응답 수집물이 있으면(저장소에 없음) 전체 비교: `node tools/compare-baseline.mjs --base http://127.0.0.1:18787 --baseline <수집 디렉터리>` (GET 102건 + POST 62건).
브라우저 점검(Playwright 는 의존성이 아님): `NODE_PATH=<playwright 상위 node_modules> node tools/browser-check.mjs http://127.0.0.1:18787`, 언어 전환: `tools/browser-lang.mjs`.

## 배포 절차 (아직 실제 배포하지 않음)

### 사용자가 해야 하는 일 (계정 수준 — 자동화하지 않음)
1. Cloudflare 계정 가입·로그인(Workers Free 플랜. 결제 수단을 등록하지 않아도 됩니다).
2. **GitHub 연결 승인**: Workers & Pages 에서 GitHub 앱 설치/권한 승인(이 저장소 `keagpt6388-afk/ipcast-recovery-cloudflare` 선택).
3. (선택) **커스텀 도메인 연결**: 활성 Cloudflare zone 이 있는 도메인을 Worker 에 연결. 도메인 등록비는 별도이며 연결하지 않아도 기본 `*.workers.dev` 주소로 동작합니다.

### Cloudflare 대시보드 클릭 순서
1. Cloudflare 대시보드 → **Workers & Pages** → **Create application**(Create) → **Import a repository(GitHub)** 선택.
2. 저장소 `ipcast-recovery-cloudflare` 선택 → **Next**.
3. **Project name**: `wrangler.jsonc` 의 `name` 과 동일하게 `ipcast-recovery-cf` 로 입력(다르면 빌드가 실패하거나 다른 이름의 Worker 가 만들어집니다).
4. **Production branch**: `main`. 루트 디렉터리는 저장소 루트(기본값).
5. **Build command**: 비워 둠(빌드 단계 없음 — `tools/` 는 실행하지 않습니다).
6. **Deploy command**: `npx wrangler deploy`.
7. **Save and Deploy** → 완료 후 표시되는 `https://ipcast-recovery-cf.<계정>.workers.dev` 로 `/`, `/sub/standard/standard.hs?categoryType=C01`, `/sub/notice/noticeList.hs` 를 확인합니다.
8. (선택) Worker → Settings → Domains & Routes → Add → Custom Domain.

유료 플랜·유료 바인딩을 추가하지 않습니다([공식 한도](https://developers.cloudflare.com/workers/platform/limits/), [Assets 과금](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)). 실제 계정 배포·부하·CPU 실측은 미검증입니다. 배포 직후 로컬과 같은 비교를 `--base https://<배포 주소>` 로 다시 실행하면 됩니다.

## 한도 수치 (`node tools/verify-static.mjs`)
public 파일 343개(+`_headers`·`_redirects`) / Workers 정적 파일 한도 20,000개, 파일당 최대 2,528,044 B(2.41 MiB) / 25 MiB, 합계 71,338,506 B(68.03 MiB), GitHub 100 MB 파일 한도 미만. Worker 번들은 36.71 KiB(gzip 7.29 KiB, POST 응답 원문 포함). Assets 별도 합계 한도는 공식 문서에서 확인되지 않았습니다.

## 단독 가동 계약
커밋된 `public/`·`src/` 만 사용합니다. `git clone` → `npm ci` → `npx wrangler deploy`. 기존 저장소·운영 PC·외부 운영 사이트의 응답을 빌드/런타임에 요구하지 않습니다. 추출 도구(`tools/extract-*.mjs`, `build-snapshots.mjs`, `build-post-api.mjs`)는 일회성이며 자동 실행하지 않습니다. 업무 데이터는 합성하지 않습니다.
