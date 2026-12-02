# IPCAST — Cloudflare 무료 이식 (공개 화면 스냅샷)

Workers Free + Static Assets 로 공개 읽기 화면을 서빙합니다. Java/WAR, Docker, Containers, Durable Objects, MariaDB, D1 은 사용하지 않습니다. 원격은 `https://github.com/keagpt6388-afk/ipcast-recovery-cloudflare` 이며 연결·푸시는 PM 이 수행합니다.

## 현재 범위 (2단계)
- 공개 화면 HTML 40종(질의 변형 포함), 정적 자원 290개(원본 동일), AngularJS 템플릿 15개(서버 렌더 결과), 오류·리다이렉트·robots·sitemap, etsi/kipris 현재 호스팅 응답(403/400).
- **POST 읽기 API(메뉴·공지·자료실·언어·카테고리)는 아직 이식하지 않았습니다.** 해당 요청은 405 로 응답하므로 화면의 메뉴·목록 부분은 비어 있습니다(다음 단계).
- etsi/kipris 는 데이터 없이 현재 호스팅과 같은 403 `*_PUBLIC_DISABLED` 본문만 재현합니다.

## 구조
|경로|역할|
|---|---|
|public/|정적 자원·HTML 스냅샷(URL 과 같은 경로). `_headers`(Content-Type 재현), `_redirects`(비로그인 302), `404.html`, `_snap/`(질의 변형 스냅샷)|
|src/index.ts|Worker: 질의 변형 선택, etsi/kipris 고정 응답. 요청마다 본문 변환·외부 호출 없음|
|src/variants.json, src/responses/|변형 표, 고정 JSON 본문(수집 응답 그대로)|
|tools/|추출(일회성)·검증·비교 도구, static-manifest.tsv, snapshot-map.tsv|
|tests/|EXPECTATIONS.md(실행 전 기대값), smoke.test.mjs|
|MANIFEST.md|출처·해시·가공 목록·제외 목록|

## 라우팅 설계 (무료 요청 한도 보호)
Static Assets 요청은 무료·무제한이고 Worker 는 계정당 10만 요청/일입니다. `wrangler.jsonc` 의 `run_worker_first` 에는 **질의 문자열로 내용이 달라지는 6개 경로와 etsi/kipris 2개 경로**만 있고, 나머지(루트·대부분의 `.hs` 화면·정적 자원·404·302·robots)는 Worker 를 거치지 않습니다. 404 는 `not_found_handling: "404-page"` 의 `404.html`, 302 는 `_redirects`, `.hs` 의 Content-Type 은 `_headers` 로 처리합니다. Worker 경로는 맵 조회만 하며(CPU 수준 미미) 본문을 변환하지 않습니다.

질의 변형은 질의 문자열이 **정확히 일치**하는 수집 스냅샷을 서빙하고, 없으면 질의 없는 기본 스냅샷, 그것도 없으면 404 입니다(수집하지 않은 `noticeSeq=2` 등은 기본 화면).

알려진 차이(기록): 정적 자원 Content-Type 에 `; charset=utf-8` 이 붙고(css·js), `.ico` 는 `image/x-icon` 으로 맞춤, `xeicon@2.3.3` 경로는 Workers 가 `%40` 으로 307 리다이렉트 후 200, 응답에 Set-Cookie·`Content-Language`·`Last-Modified` 1980 ETag 는 재현하지 않음(클라이언트 JS 가 쿠키를 읽지 않음).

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
기준 응답 수집물이 있으면(저장소에 없음) 전체 비교: `node tools/compare-baseline.mjs --base http://127.0.0.1:18787 --baseline <수집 디렉터리>`.
브라우저 점검(Playwright 는 의존성이 아님): `NODE_PATH=<playwright 상위 node_modules> node tools/browser-check.mjs http://127.0.0.1:18787`.

## 배포 준비 (아직 실제 배포하지 않음)
Cloudflare Workers Free 계정, Workers & Pages → Create application → GitHub → 이 저장소. Worker 이름 `ipcast-recovery-cf`, production 브랜치 `main`, 빌드 명령 비움, 배포 명령 `npx wrangler deploy`. GitHub 연결 승인은 사용자가 수행합니다. 유료 플랜·유료 바인딩을 추가하지 않습니다([공식 한도](https://developers.cloudflare.com/workers/platform/limits/), [Assets 과금](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)). 커스텀 도메인은 활성 Cloudflare zone 이 필요합니다. 실제 계정 배포·부하·CPU 실측은 미검증입니다.

## 한도 수치 (2026-12-02, `node tools/verify-static.mjs`)
public 파일 337개(+`_headers`·`_redirects`) / Workers 정적 파일 한도 20,000개, 파일당 최대 2,528,044 B(2.41 MiB) / 25 MiB, 합계 71,257,233 B(67.96 MiB), GitHub 100 MB 파일 한도 미만. Assets 별도 합계 한도는 공식 문서에서 확인되지 않았습니다.

## 단독 가동 계약
커밋된 `public/`·`src/` 만 사용합니다. `git clone` → `npm ci` → `npx wrangler deploy`. 기존 저장소·운영 PC·외부 운영 사이트의 응답을 빌드/런타임에 요구하지 않습니다. 추출 도구(`tools/extract-*.mjs`, `build-snapshots.mjs`)는 일회성이며 자동 실행하지 않습니다. 업무 데이터는 합성하지 않습니다.
