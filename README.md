# IPCAST — Cloudflare 무료 이식 골격

Workers Free + Static Assets로 공개 읽기 화면을 이식하는 1단계입니다. 실제 업무 화면과 ETSI/KIPRIS API는 아직 이식하지 않았습니다. Java/WAR, Docker, Containers, Durable Objects, MariaDB, D1은 사용하지 않습니다.

대상 원격은 `https://github.com/keagpt6388-afk/ipcast-recovery-cloudflare`입니다. 원격 연결·푸시는 PM이 수행하며 이 저장소에는 아직 등록하지 않았습니다.

## 구조

| 경로 | 역할 |
|---|---|
| public/ | 정적 HTML·CSS·이미지. 현재 준비중 안내 한 화면만 포함 |
| src/index.ts | 헬스 JSON, 읽기 경로, Assets fallback. 후속 단계에서 기존 API 계약에 맞는 읽기 응답 추가 |
| data/ | 공개 요약 JSON 자리. 현재 업무 데이터 없음 |
| tools/snapshot.mjs | 승인된 로컬 HTML 복사 도구. 후속 정식 추출 이력용이며 배포 경로에서는 사용하지 않음 |
| tools/compare-json.mjs | 저장된 두 JSON의 구조·값 비교(네트워크 호출 없음) |
| tests/ | 로컬 Wrangler 응답 스모크 검사 |

## 재현 및 로컬 검증

Node.js 22, npm 사용. lockfile을 포함합니다. npm 설치 스크립트는 esbuild/workerd만 명시적으로 허용합니다.

```sh
npm ci
npm run check
npm run dry-run
npm run dev -- --ip 127.0.0.1 --port 18787
# 별도 셸에서:
npm test
```

`GET /`는 정적 준비중 HTML, `GET /health`와 `/api/health`는 `REPL_CD=000000`인 JSON입니다. HEAD는 본문이 없습니다. 미구현 API는 404, Worker의 GET/HEAD 외 메서드는 405입니다. 헬스 응답을 업무 API 이식 완료로 해석하면 안 됩니다.

Assets 우선 서빙이며 `/api/*`, `/health`만 Worker 우선입니다. 정적 파일과 API 경로를 겹치지 않게 유지합니다. Worker가 호출되는 경로는 Free 요청 한도를 소비합니다. 실제 업무 데이터의 공개 승인·비식별화·JSON 계약 검증은 후속 단계입니다. 기준 응답 수집물은 커밋하지 않습니다.

## 배포 준비 (아직 실제 배포하지 않음)

Cloudflare에서 Workers Free 계정을 사용합니다. Workers & Pages → Create application → GitHub → 새 저장소 선택. Worker 이름은 `ipcast-recovery-cf`, production 브랜치는 `main`, 루트는 저장소 루트, 빌드 명령은 비워 두고, 배포 명령은 `npx wrangler deploy`입니다. GitHub 연결 승인은 사용자가 수행합니다. 유료 플랜·유료 바인딩을 추가하지 않습니다.

Static Assets 요청은 무료·무제한이고 저장 추가 요금이 없지만, Worker 실행은 무료 한도가 적용됩니다([공식 과금 문서](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)). 무료 요청·CPU·파일 제약은 [공식 한도](https://developers.cloudflare.com/workers/platform/limits/)를 배포 시 다시 확인합니다.

커스텀 도메인은 활성 Cloudflare zone 소유가 필요합니다. Settings → Domains & Routes → Add → Custom Domain에서 연결합니다. 도메인 구입 비용까지 무료라는 의미는 아닙니다([공식 절차](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)). 기본 workers.dev 주소도 사용할 수 있습니다.

실제 계정 배포, 무료 한도에서의 부하·CPU 측정, 업무 화면/API 동등성은 아직 미검증입니다. PC의 Tomcat·DB·스텁을 런타임에서 호출하지 않습니다.

## 단독 가동 계약

커밋된 `public/`·`src/`·향후 공개 승인 `data/`만 사용합니다. `git clone` → `npm ci` → `npx wrangler deploy`로 배포하며 기존 저장소·운영 PC·외부 운영 사이트의 응답을 빌드 또는 런타임에 요구하지 않습니다. 추출 도구는 자동 실행하지 않습니다.

후속 이식 시 실제 참조되는 HTML·이미지·폰트·CSS·JS 및 원본 읽기 API JSON을 모두 이 저장소에 포함하고, 출처·추출일·해시는 MANIFEST.md에 기록합니다. 이 기록은 가동 설정으로 사용하지 않습니다. 합성 업무 데이터는 넣지 않습니다. HTML/CSS/JS 외부 URL을 전수 검사해 필요한 의존을 로컬 자원·상대경로로 바꾸고, 사라진 링크는 제거·대체해야 합니다.

정적 파일은 버전당 20,000개, 파일당 25 MiB 이하이며 GitHub의 파일 100 MiB 제한보다 작은 범위로 관리합니다. 합계 바이트와 참조 여부도 매 이식 때 기록합니다. 저장소는 가능하면 1 GB 미만으로 유지합니다([GitHub 공식 안내](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)). Assets의 별도 합계 한도는 공식 문서에서 미확인입니다.

검증은 새 클론에서 `npm ci`, 타입검사, dry-run, 로컬 dev와 `npm test`를 실행합니다. 현재 검증은 준비중 정적 화면과 헬스 API만 포함합니다. 실제 공개 화면·읽기 API 계약, 외부 호출 부재, 자원 참조 완결성은 후속 이식 후 같은 방식으로 확대 검증합니다.
