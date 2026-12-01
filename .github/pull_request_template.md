## 문제와 변경

어떤 상황에서 무엇이 잘못됐고, 이제 어떻게 동작하는지 적어 주세요.

## 검증

- [ ] `cd link15_web && npm ci && npm run check && npm run build`
- [ ] 모바일 화면 또는 관련 API 동작 확인
- [ ] `git diff --check`
- [ ] 실제 계정·파일·토큰·환경 파일을 포함하지 않음

## 배포 영향

- 웹 변경 / 서버 변경 / 새 마이그레이션 중 해당 항목:
- 서버 변경이면 기존 Worker 배포 및 데이터 호환 확인:
- 배포 후 `npm run smoke -- https://saitgak.vercel.app` 결과:

빌드 성공과 실제 운영 배포 성공은 구분해 적어 주세요.
