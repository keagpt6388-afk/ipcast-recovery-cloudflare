# 자원 출처 및 독립성 (MANIFEST)

작성: 2026-12-02. 이 문서는 사실 기록이며 배포·런타임에서 읽지 않는다. 추출 결과물은 모두 일회성으로 커밋되어 있고, 이 저장소는 기존 저장소·운영 PC·외부 사이트 없이 단독으로 가동된다(빌드 명령 없음, 런타임 외부 호출 없음).

## 1. 추출 출처

|구분|출처|추출일|수량·크기|파일별 해시|
|---|---|---|---|---|
|정적 자원(kind=source)|기존 소스 저장소(HEAD 028c593)의 webapp/ — 기준 목록의 sha256(앞 16자)과 전부 일치 확인|2026-12-02|267개|tools/static-manifest.tsv|
|AngularJS 템플릿 15개(kind=rendered)|원본 JSP 는 서버가 지시자·EL 을 처리한 결과를 내려주므로, **서버 렌더 결과(기준 응답 본문)** 를 같은 URL 경로에 저장. 원본 JSP 소스는 담지 않음|2026-12-02|15개|tools/static-manifest.tsv|
|데이터 참조 자원(kind=data-ref)|기준 정적 목록에는 없었으나 데이터가 가리키는 파일: 런처 배경 이미지 8개(스냅샷의 FILE_PATH, 데이터의 FILE_SIZE 와 바이트 수 일치 확인), 공지·자료실 페이징 화살표 `/web/img/sub/page_arr_2.svg`(POST 응답 원문 안의 참조), 국기 이미지 5개 `/web/img/common/flag/{united-states,south-korea,china,japan,epo}.png`(getLocaleLang 의 IMG_NAME, 헤더·보고서 JSP 템플릿 규칙). 원본 소스 webapp/ 에서 복사. 호스팅 응답 해시와의 대조는 하지 않음|2026-12-02|14개|tools/static-manifest.tsv|
|POST 읽기 API result 원문|같은 수집물의 POST 62건(2026-12-02 09:24~09:26 KST) 중 11종의 `result`(언어·요청 본문과 무관하게 같음을 확인한 뒤 하나 저장). 요청 에코(initBoxs·aBox)는 요청자 정보를 담고 있어 **가져오지 않고** Worker 가 중립값으로 생성|2026-12-02|src/responses/post/*.txt(11), not-found.html(POST 404 본문), src/dead-posts.json(24 URL)|(본문 그대로, 404 본문은 가공 2가지)|
|HTML 스냅샷 40종|https://ipcast.kr 공개 GET 응답 수집물(2026-12-02 09:12~09:19 KST, 직렬 GET 102회, 쿠키 없는 첫 방문). 수집물 원본은 요청자 IP 가 들어 있어 저장소에 없음|2026-12-02|40개, 합계 1,047,123 B|tools/snapshot-map.tsv (URL·기준 id·경로·가공 후 sha256)|
|고정 응답 본문|같은 수집물: etsi-data 403/400, kipris-data 403/400, 404 오류 본문, robots.txt, sitemap.xml|2026-12-02|src/responses/*.txt(10), public/404.html, robots.txt, sitemap.xml(0 B)|(본문 그대로)|
|Material Icons 글꼴|npm 패키지 `material-icons@1.13.12` (https://github.com/marella/material-icons , Apache-2.0)의 iconfont/material-icons.{css 앞 21줄(Material Icons 블록만), woff2, woff} 와 LICENSE|2026-12-02|public/web/thirdparty/material-icons/|woff2 `8265f64786397d6b832d1ca0aafdf149ad84e72759fffa9f7272e91a0fb015d1` · woff `fd84f88b497040d4f7d5e8c9f8635aef8d3e706c0fa52e2b6facf14eee87e522` · LICENSE `cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30`|

## 2. HTML 스냅샷 가공 목록 (build-snapshots.mjs)

|# |가공|이유|
|---|---|---|
|1|aBox_setting_el: `remoteHost`·`remoteAddr`·`header`(IP·User-Agent·CF 헤더) 삭제, `currentDt`=`19700101000000`, `remoteDomain`="", `canonical`=상대 경로. 나머지 키·값은 기준과 같음|요청자 정보 제거. 화면 JS·JSP 가 읽는 필드(remoteURI·queryString·categoryType·uiLang·uiLocale·dataLang·currentDt 등)와 그 밖의 키는 남김. 삭제한 `remoteHost`·`remoteAddr`·`header` 를 읽는 화면 JS 는 소스 검색에서 확인되지 않음|
|2|aBox 언어 3키를 쿠키 없는 첫 방문 값으로 통일(dataLang=EN, uiLocale=US, uiLang=KO)|수집 중 쿠키 상태에 따라 EN/KO 가 섞여 있었음(27건 KO·8건 EN). 서버의 쿠키 없는 기본값(기준 root_default)으로 통일|
|3|`<link rel=canonical>` 을 도메인 없는 경로(`/path?query`)로, `CONTEXT.CANONICAL` 도 같은 경로로, `og:url` 메타 줄 삭제|배포 도메인이 정해지지 않았고 Workers 는 요청마다 본문 변환 시 CPU 10 ms 한도가 있음. **빌드(일회성)에서 처리**해 요청 시 변환이 없고 어느 도메인에도 맞는다. CONTEXT.CANONICAL 을 읽는 JS 는 없음|
|4|`https://fonts.googleapis.com/icon?family=Material+Icons` → `/web/thirdparty/material-icons/material-icons.css` (12개 화면)|실제 사용 확인: 런처(svg-creator)가 `Material Icons` 글리프(예: `\ue5c5`)를 사용. 폰트 4개 중 woff2·woff 만 선언(현대 브라우저)|
|5|join: Daum 우편번호 script 삭제|가입(C) 화면 전용, 이식 대상 아님|
|6|search·report 계열: `http://companylogo.patentpia.com/…` `<img ng-src>` 줄 삭제(6곳), `LOGO : ''`|죽은 외부 이미지 서버(http, 혼합 콘텐츠). 해당 데이터는 POST 로딩이라 현재 비어 있음|
|7|오류 화면 4종(`/error/*.hs`, `/event/error.hs`): `document.referrer.indexOf('ipcast.kr')` → `indexOf(location.host)`|도메인 비의존. 새 배포에서도 '뒤로' 동작 유지|
|8|이외 본문은 기준과 같다(탭·공백 포함). 비교 스크립트가 위 가공 줄만 양쪽에서 제거하고 바이트 동일을 확인|-|

### 의도적으로 가공하지 않은 것
- (3단계 변경) `public/404.html` 은 PM 결정에 따라 도메인 비의존 원칙을 적용했다: `/error/error404.hs` 스냅샷과 바이트 동일(sha256 a391bd12…, 4,301 B). 기준 4404 B 해시 동일 요건은 폐기. POST 404 본문도 같은 가공(referrer·og:url)을 적용한 4,265 B.
- `/terms/terms.hs` 본문의 `[https://ipcast.kr]` 2곳: 약관 문장(법적 문구)이라 그대로.
- 사용자 이동 링크(푸터·정책·ETSI·3GPP·KIPRIS·Google Patents 안내 링크): 그대로.
- 정적 JS/CSS 는 원본 바이트 그대로(sha256 일치 요건). 따라서 `web/js/business/sub/archive-reference-controller.js` 의 `https://www.ipcast.kr/report/reportResult.hs`·web.archive.org 문자열(아카이브 모드 전용, 호스팅 화면 404)과 report 계열 JS 의 `connect.facebook.net/en_US/sdk.js`(소셜 로그인 시점에만 로드)·highcharts exporting 의 `export.highcharts.com`(내보내기 시에만)이 남는다. 공개 화면 로딩 시 외부 요청은 0건(브라우저 시험).

## 3. 외부 호스트 참조 처리 결과 (HTML·CSS)
HTML 스냅샷·CSS 의 로딩 외부 호스트: fonts.googleapis.com 0, t1.daumcdn.net 0, companylogo.patentpia.com 0(img 삭제). 남은 것은 사용자 이동 링크(kipris·patents.google·plus.kipris·ipr.etsi·etsi·iplicense·kopico·kisa·3gpp)뿐이다.

## 4. 제외한 것
- 공개 화면이 참조하지 않는 파일(webapp/web 의 나머지, webapp/admin, webdriver 등), 원본 JSP 소스, 관리자·로그인·가입 처리, POST 응답(다음 단계).
- 기준 목록에 있으나 원본에도 없는 죽은 경로 3개(`/web/img/seargee/down_img.png`·`translate.svg`·`up_img.png`)는 만들지 않음(원본과 같이 404).
- 수집물 원본(body·hdr·index.tsv)은 요청자 IP·세션 쿠키가 있어 커밋하지 않음.

## 5. 독립성
추적 파일에 기존 저장소·로컬 수집물 폴더·운영 PC 경로나 비밀·IP 는 없다(커밋 전 전수 검사). tools/ 의 추출 도구는 인자로 입력 경로를 받는 일회성 도구이며 빌드·배포에서 실행하지 않는다.
