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
