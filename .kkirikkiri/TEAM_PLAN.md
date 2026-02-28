# 팀 작업 계획

- 팀명: kkirikkiri-dev-0228-1843
- 목표: GPTaku Plugins Blog Phase 1 (MVP) — 랜딩 + 플러그인 카탈로그 + 상세페이지 + 블로그 + 다국어(ko/en) + Cloudflare Pages 배포
- 생성 시각: 2026-02-28 18:43
- 프로젝트 디렉토리: /Users/chulrolee/gptaku-blog/

## 팀 구성

| 이름 | 역할 | 모델 | 담당 업무 | 소유 파일 |
|------|------|------|----------|----------|
| lead | 팀장 | Opus | 계획/배분/검증/통합 | TEAM_PLAN.md |
| foundation-dev | 기반 개발자 | Opus | Astro 초기화, Starlight 설정, i18n, 스키마, Tailwind | astro.config.*, package.json, tsconfig.json, src/styles/ |
| content-ko | 한국어 콘텐츠 | Opus | 7개 플러그인 YAML + 한국어 MDX 21개 + 블로그 | src/content/plugins/*.yaml, src/content/docs/ko/** |
| content-en | 영어 콘텐츠 | Opus | 영어 MDX 21개 + 영어 블로그 | src/content/docs/en/** |
| ui-dev | UI 개발자 | Opus | 커스텀 컴포넌트, 랜딩 페이지, 배포 설정 | src/components/*, wrangler.*, public/*, .github/ |

## 태스크 목록

### Phase 0: Foundation (순차 실행 — 이것이 끝나야 Phase 1 시작)
- [ ] T1: Astro 5 + Starlight + starlight-blog 프로젝트 초기화 → foundation-dev
- [ ] T2: Tailwind CSS 4 설정 + 글로벌 스타일 → foundation-dev
- [ ] T3: Starlight i18n 설정 (ko 기본, en 추가) → foundation-dev
- [ ] T4: Content Collections 스키마 정의 (Plugin YAML + PluginDoc MDX) → foundation-dev

### Phase 1: Content + UI (병렬 실행 — Phase 0 완료 후)
- [ ] T5: 7개 플러그인 YAML 메타데이터 생성 → content-ko
- [ ] T6: 한국어 플러그인 MDX 21개 (7 plugins × intro/install/usage) → content-ko
- [ ] T7: 한국어 블로그 환영 글 1개 → content-ko
- [ ] T8: 영어 플러그인 MDX 21개 → content-en
- [ ] T9: 영어 블로그 환영 글 1개 → content-en
- [ ] T10: 커스텀 Astro 컴포넌트 (PluginCard, PluginGrid, CopyButton, Hero) → ui-dev
- [ ] T11: 랜딩 페이지 ko + en (index.mdx) → ui-dev
- [ ] T12: Cloudflare Pages 배포 설정 (wrangler.jsonc + GitHub Actions) → ui-dev

### Phase 2: Integration (모든 Phase 1 완료 후)
- [ ] T13: 최종 빌드 검증 (astro build) → lead
- [ ] T14: 품질 검증 (모든 페이지 접근 가능, i18n 동작, 복사 버튼) → lead

## 의존성

```
T1 → T2 → T3 → T4 (순차)
T4 완료 후 → T5, T6, T7, T8, T9, T10, T11, T12 (병렬)
T5 완료 → T6, T8 시작 가능 (YAML이 있어야 docs에서 참조)
모든 T5-T12 완료 → T13 → T14
```

## 파일 소유권 규칙 (충돌 방지)

**절대 다른 팀원의 소유 파일을 수정하지 마세요!**

| 팀원 | 독점 소유 파일/디렉토리 |
|------|----------------------|
| foundation-dev | astro.config.mjs, package.json, tsconfig.json, src/content/config.ts |
| content-ko | src/content/plugins/*.yaml, src/content/docs/ko/** |
| content-en | src/content/docs/en/** |
| ui-dev | src/components/*, public/*, wrangler.jsonc, .github/** |

## PRD 참조 문서 (반드시 읽을 것)

| 파일 | 내용 |
|------|------|
| /Users/chulrolee/gptaku_plugins/PRD-gptaku-blog/01_PRD.md | 제품 요구사항 |
| /Users/chulrolee/gptaku_plugins/PRD-gptaku-blog/02_DATA_MODEL.md | 데이터 모델 (YAML/MDX 스키마) |
| /Users/chulrolee/gptaku_plugins/PRD-gptaku-blog/03_PHASES.md | Phase 분리 계획 |
| /Users/chulrolee/gptaku_plugins/PRD-gptaku-blog/04_PROJECT_SPEC.md | 프로젝트 스펙 + 절대 하지 마 목록 |

## 플러그인 데이터 소스

| 플러그인 | README 경로 | 카테고리 |
|---------|------------|---------|
| kkirikkiri | /Users/chulrolee/gptaku_plugins/plugins/kkirikkiri/README.md | productivity |
| pumasi | /Users/chulrolee/gptaku_plugins/plugins/pumasi/README.md | development |
| show-me-the-prd | /Users/chulrolee/gptaku_plugins/plugins/show-me-the-prd/README.md | productivity |
| deep-research | /Users/chulrolee/gptaku_plugins/plugins/deep-research/README.md | productivity |
| docs-guide | /Users/chulrolee/gptaku_plugins/plugins/docs-guide/README.md | development |
| git-teacher | /Users/chulrolee/gptaku_plugins/plugins/git-teacher/README.md | education |
| vibe-sunsang | /Users/chulrolee/gptaku_plugins/plugins/vibe-sunsang/README.md | education |

마켓플레이스 메타데이터: /Users/chulrolee/gptaku_plugins/.claude-plugin/marketplace.json

## 절대 하지 마 (04_PROJECT_SPEC.md에서 발췌)

- Starlight의 기본 기능을 직접 재구현하지 마 (검색, i18n, 네비게이션, 다크모드)
- 데이터베이스를 추가하지 마 — 모든 콘텐츠는 MDX/YAML 파일로 관리
- 클라이언트 사이드 JavaScript를 불필요하게 추가하지 마 — Astro의 제로 JS 원칙 유지
- React/Vue 등 UI 프레임워크를 전체적으로 도입하지 마
- 플러그인 메타데이터를 MDX 파일 안에 하드코딩하지 마 — YAML에서 가져오기
- src/content/docs/ 밖에 페이지를 만들지 마 — Starlight 라우팅 규칙 준수
- 다국어 콘텐츠를 하나의 파일에 넣지 마 — ko/en 디렉토리로 분리

## 주요 결정사항

### D0 (운영 지침) — 품앗이 + Spec-Driven Development 강제
- 모든 팀원은 실제 코딩/파일 생성 작업을 Codex CLI에 위임
- Codex 사용법: `cd /Users/chulrolee/gptaku-blog && codex --full-auto --model o4-mini -q "$(cat /tmp/codex-{task}.md)"`
- Spec-Driven Development 순서: 스펙 읽기 → 프롬프트 작성 → Codex 실행 → 스펙 검증 → 수정
- 검증 체크리스트: frontmatter 스키마 일치, "절대 하지 마" 준수, 파일 경로 일치, ko/en 대응
- 품질 게이트: 파일 수 확인 → 샘플 Read → 스펙 대비 확인 → 피드백/재작업

### D1 (18:43) — Phase 0 완료
- foundation-dev Task #1 완료: Astro 5.6.1, Starlight 0.37.6, starlight-blog 0.25.3, Tailwind 4.2.1
- foundation-dev 추가 완료: Task #2 (7 YAML), Task #7 (4 components), en/kkirikkiri MDX 3개
- 빌드 성공 확인 (5 pages, 5.09s)
- PRD 4개 문서 검토 완료

### D2 — Phase 1 병렬 배분
- content-ko: Task #3 (한국어 MDX 21개) + Task #4 (한국어 블로그)
- content-en: Task #5 (영어 MDX 18개, kkirikkiri 3개는 foundation-dev가 완료) + Task #6 (영어 블로그)
- ui-dev: Task #8 (랜딩 페이지 ko+en) + Task #9 (Cloudflare 배포 설정)
- foundation-dev: 대기 → 빌드 에러 수정 지원
- ui-dev: Task #7, #8, #9 모두 완료. MDX에서 커스텀 컴포넌트 직접 import는 Starlight 표준 방식 확인 (04_PROJECT_SPEC 규칙은 빌트인 오버라이드에만 해당)

### D3 — 빌드 에러 수정
- 첫 빌드 실패: "Missing date for blog entry 'ko/blog/welcome'" — content.config.ts에서 docsSchema가 blogSchema를 확장하지 않아서 date 필드 무시됨
- foundation-dev가 수정: `docsSchema({ extend: (context) => blogSchema(context) })` 적용
- 재빌드 성공: 53 pages, 4.49s, 에러 없음

### D4 — 최종 검증 결과 (Task #10)

| 기준 | 통과 | 상세 |
|------|------|------|
| 목표 달성도 | PASS | Phase 1 MVP 기능 모두 구현 |
| 완성도 | PASS | YAML 7 + KO MDX 21 + EN MDX 21 + Blog 2 + Components 4 + Landing 2 + Deploy 2 = 59 파일 |
| 정확성 | PASS | pnpm build 성공 (53 pages, 0 errors), sitemap + Pagefind 검색 인덱스 생성 |
| 일관성 | PASS | ko/en 대응 완전 (21:21 plugins, 1:1 blog, 1:1 landing) |

빌드 산출물 (53 pages):
- 404 페이지 1개
- 랜딩 페이지 2개 (ko/en)
- 플러그인 문서 42개 (7 plugins x 3 sections x 2 langs)
- 블로그 글 2개 (ko/en welcome)
- 블로그 인덱스 2개
- 블로그 RSS 2개
- 블로그 작성자 페이지 2개
- 블로그 태그 페이지 2개
