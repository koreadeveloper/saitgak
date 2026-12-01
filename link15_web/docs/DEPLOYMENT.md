# 운영 배포와 로그인 API

## 주소와 구성

| 항목 | 주소 / 위치 |
|---|---|
| 사용자 운영 주소 | https://saitgak.vercel.app |
| 기존 계정 Worker | https://link15-campus-test.jake337733.chatgpt.site |
| 작업 폴더 | `link15_web` |
| 프론트 호스팅 | Vercel; 프로젝트 `saitgak` |
| 공용 계정·요청·파일 | 기존 Worker의 D1 `DB`, R2 `BUCKET` |
| 로컬 계정 | 각 작업자의 `.local/`; 운영과 별개 |

브라우저는 Vercel의 같은 출처 `/api/*`를 호출합니다. Vercel rewrite가 기존 Worker로 전달하며, HttpOnly 세션 쿠키는 브라우저의 Vercel 주소에 저장됩니다. 두 주소의 로그인 세션은 별개지만 공용 계정 DB는 같습니다. 재로그인은 필요할 수 있으나 새 회원가입이나 비밀번호 변경은 필요하지 않습니다. 로컬 가입 계정이 운영에 자동 복사되지는 않습니다.

## 이번 오류의 원인과 수정

- 정적 프론트만 배포되어 `/api/health`, `/api/me`가 404를 반환했습니다.
- 두 Vercel 설정(루트 및 웹 폴더)에 API rewrite를 SPA fallback보다 먼저 배치합니다.
- Worker는 정확한 운영 Origin `https://saitgak.vercel.app`만 추가 허용합니다. 임의의 `*.vercel.app`, preview 도메인, 외부 사이트는 허용하지 않습니다.
- CSRF 검사, 서버 권한 검사, 쿠키의 HttpOnly·Secure·SameSite는 유지합니다.
- Node Function으로 모든 업로드를 중계하지 않으므로 별도 함수의 요청 크기 제한을 도입하지 않습니다.

## 소유자가 한 번만 준비할 것

GitHub 기록에서 Vercel 팀 소속이 아닌 커밋 작성자의 배포가 차단된 사례가 있습니다. 이 저장소는 팀 배포 자격 증명으로 실행하는 `LINK15 production release` 경로를 제공합니다. 워크플로를 추가하는 것만으로 자격 증명이나 팀 권한이 생기지는 않습니다.

1. Vercel 소유자가 프로젝트 Root Directory를 `link15_web`로 확인합니다. 이 값을 사용하면 웹 폴더의 `vercel.json`이 적용됩니다. 루트를 유지할 때는 루트 설정이 같은 웹 폴더를 빌드합니다.
2. 소유자가 팀 프로젝트 배포 권한이 있는 토큰을 발급해 GitHub **Settings → Secrets and variables → Actions → Secrets**의 `VERCEL_TOKEN`에 직접 등록합니다. 채팅·파일·커밋에 토큰을 넣지 마세요.
3. 같은 화면의 **Variables**에 다음 공개 식별자를 등록합니다.
   - `VERCEL_ORG_ID`: `team_6IYKIxg8D6AB3QTYvvcbEAfo`
   - `VERCEL_PROJECT_ID`: `prj_nzcZJDGK88B1uzDIs7ZD73LQfnEO`
   - 위 값은 기존 GitHub Vercel 봇 기록 기준입니다. 소유자가 Vercel 프로젝트에서 일치 여부를 확인하세요.
4. Actions의 `LINK15 production release`를 main에서 수동 실행해 최초 확인합니다. 성공 후 main 변경에도 같은 경로가 실행됩니다.
5. CLI 배포 경로를 사용하기로 정하면 중복 배포를 피하도록 기존 Git 자동 배포와 운영 방식을 소유자가 정리합니다. 이 변경은 이 PR이 자동으로 수행하지 않습니다.

토큰 보유자는 운영 배포가 가능합니다. 신뢰하는 작업자에게만 저장소 write를 부여하고, 공개 PR의 코드는 검토 없이 병합하지 마세요. 이 워크플로는 `pull_request_target`로 외부 PR의 코드를 비밀 값과 함께 실행하지 않습니다.

## 같은 작업자가 수정부터 배포까지

```bash
git switch main
git pull --ff-only
git switch -c codex/my-change
cd link15_web
npm ci
npm run dev
# 수정 후
npm run check
npm run build
git diff --check
# 저장소 루트에서 해당 변경만 커밋·푸시하고 PR 작성
```

PR의 검사를 확인한 뒤 저장소 규칙이 허용하면 작성자가 직접 병합할 수 있습니다. 별도 동료 승인 규칙이 설정돼 있으면 그 규칙을 충족해야 합니다. 브랜치 보호를 끄거나 타인의 계정을 사용하지 마세요.

main 병합 후 Actions의 배포 결과와 아래 명령을 모두 확인합니다.

```bash
cd link15_web
npm run smoke -- https://saitgak.vercel.app
```

smoke는 계정·파일을 만들지 않고 health, 비로그인 me, 외부 출처 요청 차단만 검사합니다. 로그인·파일 업로드는 허가된 테스트 계정으로 별도 확인하세요. 알 수 없는 실제 계정의 비밀번호를 바꾸지 마세요.

## 서버 코드 또는 스키마를 바꿨다면

Vercel 배포는 기존 Worker를 자동 갱신하지 않습니다. `server/**`, `drizzle/**` 또는 Worker 빌드 스크립트 변경은 기존 Sites 프로젝트의 배포 권한이 있는 작업자가 적용해야 합니다.

1. 기존 LINK15 Sites 프로젝트를 선택합니다. 새 프로젝트·새 DB를 만들지 않습니다.
2. 최신 서버 소스를 열어 변경을 대조합니다. 다른 작업자의 변경을 덮어쓰지 않습니다.
3. 동일한 `DB`·`BUCKET` 바인딩과 운영 비밀 값을 유지합니다. 적용된 마이그레이션은 바꾸지 않습니다.
4. 검사·Worker 빌드 후 기존 프로젝트에 배포합니다.
5. Worker health, Vercel API, 테스트 로그인·로그아웃·증빙 소유권을 확인합니다.

최초 운영 Origin 허용 수정은 서버 배포가 먼저 필요합니다. 서버 변경을 자동 배포하려면 플랫폼에서 지원되는 CI 인증 경로를 별도 확보해야 합니다. Vercel 토큰을 Cloudflare/Sites 배포 자격 증명으로 사용할 수는 없습니다.

## 문제 확인

| 증상 | 확인할 것 |
|---|---|
| API가 404 또는 HTML 반환 | Root Directory, API rewrite, 실제 배포 커밋 |
| health는 200, 로그인은 403 | Worker의 허용 Origin 변경이 배포됐는지 |
| 배포 URL이 302/401 | Vercel preview 보호 여부; 공개 운영 주소로 확인 |
| 아이디가 없다고 나옴 | 최초 가입이 로컬인지 기존 공용 서버인지 확인 |
| 팀 권한으로 배포 차단 | 소유자의 Actions 배포 토큰 설정; 작성자 위장 금지 |
| Worker만 정상 | 프론트에서 `/api/me`까지 확인; 빌드 성공만 보고 완료하지 않기 |

## 복구

프론트 문제는 마지막 정상 커밋의 변경을 revert해 검사 후 배포합니다. 서버 문제는 기존 프로젝트의 정상 버전을 재배포합니다. 스키마 변경이 포함됐으면 코드 롤백만으로 복구 가능한지 먼저 확인하세요. 운영 DB 초기화나 로컬 DB 덮어쓰기는 복구 수단으로 사용하지 않습니다.
