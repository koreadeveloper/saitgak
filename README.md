# LINK15

세종대 학생이 필요한 도움을 경험 있는 동료와 15분 만남으로 연결하는 웹서비스입니다.

**운영 주소:** https://saitgak.vercel.app
**개발 폴더:** [`link15_web`](link15_web) · **Node.js:** 24.x

## 처음 온 작업자

```bash
git clone https://github.com/koreadeveloper/saitgak.git
cd saitgak/link15_web
npm ci
npm run dev
```

웹과 로컬 계정 API가 함께 실행됩니다. 로컬에서 만든 계정은 운영 계정과 별개입니다.

## 작업별 안내

| 하고 싶은 작업 | 안내 |
|---|---|
| 설치·실행·테스트 | [웹 README](link15_web/README.md) |
| 팀원 또는 AI 작업 시작 | [작업 지침](link15_web/AGENTS.md), [팀 협업](link15_web/docs/TEAMWORK.md) |
| 커밋·PR·병합 | [기여 안내](CONTRIBUTING.md) |
| 운영 배포·로그인 오류 복구 | [배포 안내](link15_web/docs/DEPLOYMENT.md) |
| 계정·파일 서버 | [API 안내](link15_web/server/README.md) |

## 현재 배포 구조

```text
사용자 → Vercel 웹 화면
             └─ /api → 기존 LINK15 Worker → 기존 DB·파일 저장소
```

Vercel 화면과 기존 계정 서버를 연결합니다. GitHub 코드를 올리는 것, 프론트 배포, 서버 배포는 각각의 단계입니다. 프론트 배포만으로 서버 코드가 갱신되지는 않습니다.

## 검사와 배포

```bash
cd link15_web
npm run check
npm run build
npm run smoke -- https://saitgak.vercel.app
```

- PR: `LINK15 web checks`에서 검사·빌드합니다.
- main: `LINK15 production release`에서 검사 후 팀 자격 증명으로 Vercel 배포하고 API를 확인합니다.
- **최초 설정 필요:** 저장소 소유자가 Vercel 토큰·프로젝트 식별자를 Actions에 등록해야 배포 워크플로가 작동합니다. [설정 순서](link15_web/docs/DEPLOYMENT.md)를 참고하세요.
- 서버 변경은 기존 Worker 배포 권한도 필요합니다. 운영 계정·DB·토큰을 저장소에 넣지 마세요.

## 구현 범위

계정, 수동 재학 확인, 동료 신청·심사, 예약·요청, 활동 기록을 지원합니다. 공식 학교 포털 인증, 실제 음성 인식·AI 생성 API와 이메일 인증은 연결 준비 전입니다.

루트의 예전 데모와 사잇각 기획은 [이전 README](docs/LEGACY-README.md)에 보존했습니다. 현재 웹 기능은 `link15_web`에서 수정하세요.
