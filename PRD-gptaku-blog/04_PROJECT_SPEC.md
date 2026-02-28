# GPTaku Plugins Blog -- 프로젝트 스펙

> AI가 코드를 짤 때 지켜야 할 규칙과 절대 하면 안 되는 것.
> 이 문서를 AI에게 항상 함께 공유하세요.

---

## 기술 스택

| 영역 | 선택 | 이유 |
|------|------|------|
| 프레임워크 | Astro 5 | 콘텐츠 사이트 특화. JS 0으로 시작, 2-3배 빠른 로딩. Cloudflare 인수로 장기 안정성. |
| 문서 프레임워크 | Starlight | Astro 공식 문서 프레임워크. 검색/i18n/네비게이션 빌트인. |
| 블로그 | starlight-blog | Starlight에 블로그 기능 추가. Content Collections 기반. |
| 스타일링 | Tailwind CSS 4 | 유틸리티 퍼스트. Astro와 호환성 좋음. |
| 콘텐츠 | MDX + YAML | 마크다운에 컴포넌트 삽입 가능. 타입 안전한 frontmatter. |
| 배포 | Cloudflare Pages | 무료 무제한 대역폭. Astro 최적 배포 대상. CDN 자동. |
| 다국어 | Starlight i18n (빌트인) | 별도 라이브러리 불필요. 디렉토리 기반 언어 분리. |
| 패키지 매니저 | pnpm | 빠르고 디스크 효율적. Astro 공식 권장. |

---

## 프로젝트 구조

```
gptaku-blog/
├── astro.config.mjs           # Astro + Starlight 설정
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── wrangler.jsonc              # Cloudflare Pages 배포 설정
│
├── src/
│   ├── content/
│   │   ├── docs/              # Starlight 문서 + 블로그
│   │   │   ├── ko/            # 한국어 콘텐츠
│   │   │   │   ├── index.mdx  # 랜딩 페이지
│   │   │   │   ├── plugins/   # 플러그인별 문서
│   │   │   │   └── blog/      # 블로그 글
│   │   │   └── en/            # 영어 콘텐츠
│   │   │       ├── index.mdx
│   │   │       ├── plugins/
│   │   │       └── blog/
│   │   └── plugins/           # 플러그인 메타데이터 (YAML)
│   │
│   ├── components/            # 커스텀 Astro 컴포넌트
│   │   ├── PluginCard.astro   # 플러그인 카드
│   │   ├── PluginGrid.astro   # 카탈로그 그리드
│   │   ├── CopyButton.astro   # 설치 명령어 복사 버튼
│   │   └── Hero.astro         # 커스텀 히어로 섹션
│   │
│   ├── assets/                # 이미지, 아이콘
│   └── styles/                # 글로벌 스타일 (Tailwind)
│
├── public/                    # 정적 파일 (favicon 등)
└── .github/
    └── workflows/
        └── deploy.yml         # Cloudflare Pages 자동 배포
```

---

## 절대 하지 마 (DO NOT)

> AI에게 코드를 시킬 때 이 목록을 반드시 함께 공유하세요.

- [ ] Starlight의 기본 기능을 직접 재구현하지 마 (검색, i18n, 네비게이션, 다크모드)
- [ ] 데이터베이스를 추가하지 마 — 모든 콘텐츠는 MDX/YAML 파일로 관리
- [ ] 클라이언트 사이드 JavaScript를 불필요하게 추가하지 마 — Astro의 제로 JS 원칙 유지
- [ ] React/Vue 등 UI 프레임워크를 전체적으로 도입하지 마 — 필요한 곳만 Astro Islands로
- [ ] 환경변수나 API 키를 코드에 직접 쓰지 마 — .env 파일 사용
- [ ] package.json의 기존 의존성 버전을 임의로 변경하지 마
- [ ] 플러그인 메타데이터를 MDX 파일 안에 하드코딩하지 마 — YAML에서 가져오기
- [ ] 콘텐츠 파일에서 Astro 컴포넌트를 import하지 마 — Starlight의 MDX 컴포넌트 방식 사용
- [ ] src/content/docs/ 밖에 페이지를 만들지 마 — Starlight 라우팅 규칙 준수
- [ ] 다국어 콘텐츠를 하나의 파일에 넣지 마 — ko/en 디렉토리로 분리

---

## 항상 해 (ALWAYS DO)

- [ ] 새 플러그인 추가 시 YAML 메타데이터 + MDX 문서 + 양쪽 언어 모두 작성
- [ ] 블로그 글 작성 시 relatedPlugins 필드로 관련 플러그인 연결
- [ ] 커밋 전에 빌드 확인 (astro build)
- [ ] 모든 MDX 파일에 적절한 frontmatter 포함
- [ ] 이미지는 src/assets/에 넣어서 Astro 최적화 활용
- [ ] 컴포넌트는 가능한 .astro 파일로 (React는 인터랙션 필요할 때만)
- [ ] Starlight 공식 문서 참고하여 기능 구현

---

## 테스트 방법

```bash
# 로컬 실행
pnpm dev

# 빌드 확인
pnpm build

# 빌드 결과 미리보기
pnpm preview

# Cloudflare Pages 로컬 테스트
npx wrangler pages dev dist
```

---

## 배포 방법

### Cloudflare Pages (자동)

1. GitHub 레포를 Cloudflare Pages에 연결
2. 빌드 설정:
   - Build command: `pnpm build`
   - Build output directory: `dist`
   - Node version: 20
3. 푸시할 때마다 자동 배포

### 수동 배포

```bash
pnpm build
npx wrangler pages deploy dist
```

---

## 환경변수

| 변수명 | 설명 | 어디서 발급 |
|--------|------|------------|
| SITE_URL | 사이트 URL | Cloudflare Pages 대시보드 |
| (Phase 3) GITHUB_TOKEN | GitHub API 접근용 | GitHub Settings > Developer settings > Personal access tokens |

> .env 파일에 저장. 절대 GitHub에 올리지 마세요.

---

## Astro 설정 참고

```javascript
// astro.config.mjs 핵심 구조
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightBlog from 'starlight-blog';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://your-domain.pages.dev',
  integrations: [
    starlight({
      title: 'GPTaku Plugins',
      defaultLocale: 'ko',
      locales: {
        ko: { label: '한국어' },
        en: { label: 'English' },
      },
      plugins: [starlightBlog()],
      sidebar: [
        { label: '플러그인', autogenerate: { directory: 'plugins' } },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
```

---

## [NEEDS CLARIFICATION]

- [ ] 커스텀 도메인 결정
- [ ] Cloudflare Pages 프로젝트 이름
- [ ] GitHub 레포 이름 (gptaku-blog? gptaku-plugins-site?)
