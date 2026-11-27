# LINK15 웹

세종대 학생을 위한 15분 도움 연결 웹서비스입니다. 이 폴더에 웹 화면, 계정·요청 API, 데이터베이스 스키마와 테스트가 함께 있습니다.

## 처음 실행하기

Node.js **24.x**와 npm이 필요합니다. Node 버전 관리 도구가 있다면 이 폴더에서 `nvm install`과 `nvm use`를 실행하세요.

저장소를 처음 받는 경우:

```bash
git clone https://github.com/koreadeveloper/saitgak.git
cd saitgak/link15_web
npm ci
npm run dev
```

이미 저장소를 받은 경우에는 최신 변경을 받은 뒤 `link15_web` 폴더에서 실행하세요. `npm run dev` 하나로 웹과 로컬 API가 함께 실행됩니다.

- 웹: <http://127.0.0.1:5173>
- API: <http://127.0.0.1:8787/api/health>
- 종료: 실행 터미널에서 `Ctrl+C`

`.env` 파일이나 운영 서버의 계정이 없어도 로컬 개발을 시작할 수 있습니다. 포트 등을 바꿔야 할 때만 `.env.example`을 `.env.local`로 복사해 수정하세요. 포트가 이미 사용 중이면 기존 개발 서버를 종료하거나 `LINK15_WEB_PORT`, `LINK15_API_PORT`를 변경하세요.

## 로컬에서 기능 확인하기

1. 웹 화면에서 아이디·비밀번호로 가입합니다.
2. 마이페이지에서 프로필을 수정하거나 증빙을 첨부해 동료 신청을 합니다.
3. 운영자용으로 별도 로컬 계정을 가입합니다.
4. 터미널에서 `npm run local:admin-code`로 **본인 컴퓨터의 로컬 활성화 코드**를 확인합니다.
5. 로컬 `/admin`에서 코드를 입력한 뒤 동료 신청을 심사합니다.
6. 다른 이용자 계정으로 로그인해 승인된 동료에게 요청을 보내고, 해당 동료 계정의 받은 요청에서 수락합니다. 브라우저 프로필이나 시크릿 창을 나누면 두 계정을 동시에 확인할 수 있습니다.

각 개발자의 데이터는 자기 체크아웃의 `.local/`에 저장되며 서로 공유되지 않습니다. 운영 사이트와도 별개입니다. 활성화 코드는 운영 사이트에서 사용할 수 없습니다. 한 로컬 데이터베이스에서는 최초 운영자 활성화를 한 번만 할 수 있습니다.

## 확인 명령

```bash
npm test          # API 권한·요청 승인·일정·신청 검증·기존 기능 테스트
npm run check    # TypeScript 검사 + 테스트
npm run build    # 프론트엔드와 Worker 서버 빌드
```

`npm run preview`는 빌드된 정적 화면을 확인하는 용도입니다. 로그인·업로드·요청 기능은 `npm run dev`로 웹과 API를 함께 실행해 확인하세요.

## 폴더 안내

| 경로 | 내용 |
| --- | --- |
| `src/pages/Landing.tsx`, `Landing.css` | 홈 레이아웃과 스크롤 흐름 |
| `src/components/HomePeople.*` | 동료 소개와 선택 목록 |
| `src/components/ConnectionStory.*` | 도움 요청부터 요약까지의 이용 과정 |
| `src/components/RequestSchedule.*` | 날짜·시간·장소 선택 |
| `src/pages/AccountWorkspace.*` | 마이페이지·동료 신청·요청함·심사 |
| `src/lib/account.ts` | 서버 계정과 화면 연결 |
| `server/api.mjs` | 가입·로그인·권한·신청·요청 API |
| `drizzle/` | 데이터베이스 마이그레이션 |
| `tests/` | 자동 테스트 |

## 팀으로 수정하기

[협업 안내와 복사해서 쓸 프롬프트](docs/TEAMWORK.md)를 참고하세요. AI 도구에는 먼저 [AGENTS.md](AGENTS.md)를 읽도록 요청하세요.

GitHub에 소스를 올리는 것과 현재 운영 사이트에 배포하는 것은 별개입니다. 이 저장소의 CI는 검사와 빌드만 실행하며 자동 배포하지 않습니다. 운영자 코드·실제 이용자 데이터·운영 환경 변수는 저장소에 포함되어 있지 않습니다.

세종대 포털 인증, 실제 음성 인식·AI 생성, 비밀번호 찾기·이메일 인증은 아직 연결되어 있지 않습니다. 현재는 아이디·비밀번호 기반 테스트 계정입니다.
