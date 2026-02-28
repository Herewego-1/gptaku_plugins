# GPTaku Plugins Blog -- Phase 분리 계획

> 한 번에 다 만들면 복잡해져서 품질이 떨어집니다.
> Phase별로 나눠서 각각 "진짜 동작하는 제품"을 만듭니다.

---

## Phase 1: MVP (1-2일)

### 목표
gptaku plugins를 소개하고, 각 플러그인 사용법을 안내하며, 블로그 글을 올릴 수 있는 웹사이트.

### 기능
- [ ] 랜딩 페이지 (히어로 + 플러그인 하이라이트 + CTA)
- [ ] 플러그인 카탈로그 (7개 플러그인 카드 목록)
- [ ] 플러그인 상세 페이지 (소개/설치/사용법 각 플러그인별)
- [ ] 기술 블로그 (starlight-blog 플러그인)
- [ ] 다국어 지원 (한국어/영어)
- [ ] 설치 명령어 원클릭 복사 버튼
- [ ] 기본 네비게이션 (사이드바 + 헤더)

### 데이터
- Plugin (7개 YAML)
- PluginDoc (플러그인별 intro/install/usage MDX)
- BlogPost (최소 1개 환영 글)

### 콘텐츠 범위
- 7개 플러그인 메타데이터 (기존 plugin.json + marketplace.json에서 추출)
- 각 플러그인별 소개/설치/사용법 문서 (기존 README 기반)
- 환영 블로그 글 1개

### "진짜 제품" 체크리스트
- [ ] Cloudflare Pages에 배포 완료
- [ ] 커스텀 도메인 연결 (또는 *.pages.dev)
- [ ] 한국어/영어 전환 동작
- [ ] 모든 플러그인 상세 페이지 접근 가능
- [ ] 설치 명령어 복사 버튼 동작
- [ ] 모바일에서도 레이아웃 정상

### Phase 1 시작 프롬프트
```
이 PRD를 읽고 Phase 1을 구현해주세요.
@PRD-gptaku-blog/01_PRD.md
@PRD-gptaku-blog/02_DATA_MODEL.md
@PRD-gptaku-blog/04_PROJECT_SPEC.md

Phase 1 범위:
- Astro + Starlight + starlight-blog 프로젝트 초기화
- 7개 플러그인 메타데이터 YAML 생성 (marketplace.json 기반)
- 각 플러그인별 소개/설치/사용법 MDX (기존 README에서 추출)
- 한국어/영어 디렉토리 구조
- 랜딩 페이지 (커스텀 히어로)
- 블로그 환영 글 1개
- Cloudflare Pages 배포 설정

반드시 지켜야 할 것:
- 04_PROJECT_SPEC.md의 "절대 하지 마" 목록 준수
- Astro Content Collections 사용
- Starlight 빌트인 i18n 활용
```

---

## Phase 2: 검색 + SEO (1일)

### 전제 조건
- Phase 1이 Cloudflare Pages에 배포된 상태

### 목표
사이트 검색과 SEO 최적화로 발견성 향상.

### 기능
- [ ] 사이트 내 검색 (Starlight 빌트인 Pagefind)
- [ ] RSS 피드 (블로그 글)
- [ ] SEO 메타 태그 + Open Graph
- [ ] sitemap.xml 자동 생성
- [ ] Google Search Console 등록

### 추가 데이터
- 추가 엔티티 없음 (기존 구조 활용)

### 통합 테스트
- Phase 1 기능이 여전히 정상 동작하는지 확인

---

## Phase 3: GitHub 자동 싱크 + 고도화 (2-3일)

### 전제 조건
- Phase 1 + 2가 안정적으로 운영 중

### 목표
플러그인 레포 변경사항을 자동으로 사이트에 반영하고, 콘텐츠 품질 고도화.

### 기능
- [ ] GitHub API 연동 — 플러그인 레포의 README/CHANGELOG 자동 fetch
- [ ] GitHub Actions — 플러그인 레포 push 시 자동 사이트 재빌드
- [ ] 플러그인 다운로드/설치 수 표시 (GitHub API에서 가져오기)
- [ ] 블로그 글 자동 생성 — CHANGELOG에서 릴리즈 노트 블로그 글 자동 변환
- [ ] 커뮤니티 기여 가이드 페이지

### 주의사항
- GitHub API rate limit 주의 (인증 없이 60req/h, 토큰으로 5000req/h)
- 자동 싱크 시 수동 편집한 문서를 덮어쓰지 않도록 플래그 관리 필요

---

## Phase 로드맵 요약

| Phase | 핵심 기능 | 상태 |
|-------|----------|------|
| Phase 1 (MVP) | 랜딩 + 카탈로그 + 상세 + 블로그 + 다국어 | 시작 전 |
| Phase 2 | 검색 + RSS + SEO | Phase 1 완료 후 |
| Phase 3 | GitHub 자동 싱크 + 고도화 | Phase 2 완료 후 |
