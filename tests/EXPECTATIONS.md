# 실행 전 기대값 (wrangler dev 비교 시험)

작성: 비교 스크립트(tools/compare-baseline.mjs) 실행 **전**. 기준 = 기준 응답 수집물(index.tsv·body·hdr, 저장소에 없음).

| # | 대상 | 기대 |
|---|---|---|
| 1 | 정적 자원 282개 + material-icons 3개 | 200, 본문 sha256 = tools/static-manifest.tsv(원본 일치 확인된 값) |
| 2 | 대표 정적 Content-Type | css `text/css`, js `text/javascript`(또는 `application/javascript` — 차이는 기록), svg `image/svg+xml`, png `image/png`, woff2 `font/woff2`, ico 아무 이미지/x-icon, `/web/template/*.jsp` `text/html;charset=UTF-8` |
| 3 | HTML 40종(질의 변형 포함) | 상태 200, Content-Type `text/html;charset=UTF-8`, 본문 = 기준 본문에서 **의도한 가공만** 적용한 결과와 바이트 동일(비교 시 aBox 줄·canonical·og:url·CONTEXT.CANONICAL·Material Icons 링크·Daum 스크립트·patentpia img·LOGO 줄·referrer 줄을 양쪽에서 제거 후 비교) |
| 4 | aBox | 기준 aBox JSON 에서 remoteHost·remoteAddr·header 키 삭제, currentDt=19700101000000, remoteDomain="", canonical=상대경로, 언어 3키(dataLang EN·uiLang KO·uiLocale US 가 있을 때)만 바뀌고 다른 키·값은 기준과 동일. 응답 어디에도 수집 PC IP·User-Agent·cf-ray 없음 |
| 5 | 404 | `/nonexistent-xyz.hs`·`/web/nonexistent.png`·`/WEB-INF/jsp/web/main/home.jsp`·`/corporate/index.hs`·`/technology/index.hs`·`/common/sample/word-test.hs`·`/sub/archive-reference.hs`·`/web/template/` 모두 404, 본문 4404 B, sha256 = 기준(2da08bd8…), Content-Type `text/html;charset=UTF-8` |
| 6 | `/error/error.hs` `/error/error404.hs` `/error/error500.hs` `/event/error.hs` | 200 (error.hs·event/error.hs·error500 은 기준과 다른 본문 — referrer 줄만 가공) |
| 7 | 302 | `/mypage/dashboard/dashboard.hs` `/mypage/account/profile.hs` `/sub/mypage/mypage.hs` `/portfolio/home.hs` `/portfolio/detail.hs` → 302, `Location: /login/loginForm.hs` |
| 8 | robots.txt / sitemap.xml | 200 `text/plain;charset=UTF-8` 26 B (sha 331ea909…) / 200 `application/xml;charset=UTF-8` 0 B |
| 9 | etsi-data | 질의 없음·C01 → 403 본문 = etsi_C01(2373 B), C02 → 403(2213 B), C09 → 400(826 B). `application/json;charset=UTF-8`, `Cache-Control: no-store` |
| 10 | kipris-data | 질의 없음·C03~C08 → 403(1135 B, 분야별 본문), C01 → 400(1099 B). 같은 헤더 |
| 11 | 쓰기 메서드 | Worker 경로에 POST → 405. (정적 경로의 POST 는 비교 대상 아님) |
| 12 | 쿠키 | Set-Cookie 를 보내지 않는다(클라이언트 JS 가 쿠키를 읽지 않음 — 소스 확인) |
| 13 | 브라우저 | 메인·표준·ICT·소개: 콘솔 오류·pageerror 0, 같은 출처 404 자원 0, 외부 호스트 요청 0 |

---

# 3단계(cf-free-api) 추가 기대값 — POST 비교 실행 **전** 작성

기준 = POST 수집물(post/index.tsv 62건: 응답 body·hdr·req·reqhdr, 저장소에 없음).

## A. 404 본문의 도메인 비의존화 (PM 결정)
|#|대상|기대|
|---|---|---|
|A1|`public/404.html`|`/error/error404.hs` 스냅샷(가공본)과 **바이트 동일**: sha256 `a391bd1273f8a4f6a446f7734cd096bd823cbbf57cc7974e03a0556abcd0f37e`, 4301 B. `ipcast.kr` 문자열 0건, canonical·CONTEXT.CANONICAL 은 `/error/error404.hs` 상대 경로, og:url 줄 없음, referrer 검사는 `location.host`|
|A2|GET 404 8종(기존 5번)|404, 본문 sha256 = A1, Content-Type `text/html; charset=utf-8` 과 의미 동일. 이전 단계의 "4404 B 해시 동일" 기대는 폐기(이 결정으로 대체)|

## B. POST 읽기 API (Worker, 11개 응답 + setLocaleLang)
|#|대상|기대|
|---|---|---|
|B1|getHeader · getLocaleLang · getSubCategoryList · getNoticeList · getDataList · getInquiryFormInfo · getAdvancedSearchConditionList|200, `application/json;charset=UTF-8`, `Cache-Control: no-store`, 최상위 키 순서 `initBoxs`,`result`,`aBox`. `result` 는 수집 원문과 **깊은 비교 동일**(언어·요청 본문과 무관)|
|B2|getSubCategoryList C01~C08 (+언어 4종)|요청 본문과 무관하게 `result` 동일(수집: 해시 f7ed549c 단일), 빈 트리|
|B3|getNoticeDetail · getDataDetail (noticeSeq=1·dataSeq=1)|HTTP 200, `result`={REPL_CD:"100101"|"100201", REPL_MSG 수집 원문}|
|B4|getOpenDepthList (본문 없음)|HTTP 200, REPL_CD 000201 (수집 원문)|
|B5|echo `initBoxs`·`aBox`|서로 동일. `remoteHost`·`remoteAddr`·`header`·쿠키·UA·cf-*·IP 문자열 0건. `currentDt`="19700101000000", `remoteDomain`="", `remoteMethod`="POST", `remoteURI`=요청 경로, `queryString`=null, `remoteContextPath`="". 요청 본문 파라미터는 에코하지 않음(클라이언트가 읽지 않음 — 소스 검색). getHeader 만 `depth`:3 포함|
|B6|언어 규칙|`uiLang` 항상 "KO". `uiLocale`=쿠키 UI_LOCALE 가 `kr` 이면 KR 아니면 US, `dataLang`=쿠키 DATA_LANG 가 `ko` 이면 KO 아니면 EN(대소문자 무시). 수집 4쿠키 조합 기대: en→US/EN, ko→KR/KO, zh(UI_LOCALE=us·DATA_LANG=cn)→US/EN, ja→US/EN. 쿠키 값은 응답에 없음|
|B7|setLocaleLang 4조합|본문 US/EN→`UI_LOCALE=us`,`UI_LANG=en`,`DATA_LANG=en`; KR/KO→kr,ko,ko; CN/ZH→cn,zh,cn; JP/JA→jp,ja,jp. 각 `; Path=/`, 순서 UI_LOCALE→UI_LANG→DATA_LANG, 200, result={REPL_CD:"000000",REPL_MSG:"Locale, Ui Lang, Data Lang Setting"}|
|B8|setLocaleLang 미수집 조합(예: US/KO, 값 누락, XX)|**기준 없음**. 400 JSON(`REPL_CD`=CF_UNSUPPORTED_LOCALE), Set-Cookie 없음|
|B9|죽은 호출 24개 URL|POST: 404, `text/html;charset=UTF-8`, 본문 = 수집 POST 404 본문(4334 B)에서 도메인 비의존 가공 2가지만(referrer 검사 `location.host`, og:url 줄 삭제) → **4265 B**, `ipcast.kr` 0건. GET 은 A2 와 같은 404 페이지|
|B10|POST 대상 13개 URL 에 GET|기준 없음. 405 + `Allow: POST`|
|B11|Set-Cookie|setLocaleLang 외 응답에 없음|
|B12|무료 한도|Worker 는 번들 상수를 문자열로 이어 붙일 뿐 JSON 파싱·변환 없음(본문 파싱은 setLocaleLang 의 짧은 폼 문자열만)|
|B13|브라우저|메인·표준·ICT·소개·공지·자료실: pageerror 0, 405 요청 0, "Possibly unhandled rejection" 0. 남는 4xx 는 etsi/kipris 403 만|
|B14|언어 전환 후 HTML|setLocaleLang 후 `location.reload()` 하면 정적 스냅샷이므로 화면 aBox 는 변하지 않음(고정 EN/US) — 브라우저로 기록|
