# GPTaku Plugins Blog -- 디자인 문서

> Show Me The PRD로 생성됨 (2026-02-28)

## 문서 구성

| 문서 | 내용 | 언제 읽나 |
|------|------|----------|
| [01_PRD.md](./01_PRD.md) | 뭘 만드는지, 누가 쓰는지 | 프로젝트 시작 전 |
| [02_DATA_MODEL.md](./02_DATA_MODEL.md) | 데이터 구조 (MDX/YAML 스키마) | 콘텐츠 구조 설계할 때 |
| [03_PHASES.md](./03_PHASES.md) | 단계별 계획 | 개발 순서 정할 때 |
| [04_PROJECT_SPEC.md](./04_PROJECT_SPEC.md) | AI 규칙 + 기술 스택 | AI에게 코드 시킬 때마다 |

## 프로젝트 요약

- **프로젝트**: gptaku plugins 공식 웹사이트 (블로그 + 문서)
- **기술 스택**: Astro 5 + Starlight + starlight-blog + Tailwind CSS 4
- **배포**: Cloudflare Pages (무료)
- **콘텐츠**: MDX + YAML 파일 기반 (DB 없음)
- **다국어**: 한국어/영어 (Starlight 빌트인 i18n)

## 다음 단계

Phase 1을 시작하려면 [03_PHASES.md](./03_PHASES.md)의 "Phase 1 시작 프롬프트"를 참고하세요.

## 미결 사항

- [ ] 커스텀 도메인 결정
- [ ] 플러그인 아이콘 (이모지 vs SVG)
- [ ] 블로그 첫 글 주제
- [ ] GitHub 레포 이름
- [ ] 플러그인 상세 페이지 스크린샷/GIF 유무
