# GPTaku Plugins Blog -- 데이터 모델

> 이 문서는 사이트에서 다루는 핵심 데이터의 구조를 정의합니다.
> 모든 데이터는 MDX 파일의 frontmatter로 관리됩니다 (DB 없음).

---

## 전체 구조

```
[Plugin] --1:N--> [PluginDoc (언어별)]
    |
    └--관련--> [BlogPost]
                    |
                    └--N:N--> [Tag]
```

---

## 엔티티 상세

### Plugin (플러그인)
각 gptaku 플러그인의 메타데이터. Content Collection으로 관리.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 고유 식별자 (파일명) | kkirikkiri | O |
| name | 표시 이름 | 끼리끼리 | O |
| nameEn | 영어 표시 이름 | kkirikkiri | O |
| description | 한 줄 설명 (한국어) | 자연어 한마디로 AI 에이전트 팀 구성 | O |
| descriptionEn | 한 줄 설명 (영어) | Build AI agent teams with natural language | O |
| category | 카테고리 | development / productivity / education | O |
| version | 현재 버전 | 0.7.0 | O |
| repo | GitHub 레포 URL | https://github.com/fivetaku/kkirikkiri | O |
| installCommand | 설치 명령어 | /plugin install kkirikkiri | O |
| icon | 아이콘 이모지 또는 이미지 | (선택) | X |
| tags | 검색용 태그 목록 | [multi-agent, team, orchestration] | X |
| featured | 하이라이트 표시 여부 | true/false | X |

파일 위치: `src/content/plugins/{plugin-id}.yaml`

### PluginDoc (플러그인 문서)
각 플러그인의 상세 문서. 언어별 MDX 파일.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| title | 문서 제목 | 끼리끼리 사용 가이드 | O |
| pluginId | 연결된 플러그인 | kkirikkiri | O |
| section | 문서 섹션 | intro / install / usage / changelog | O |
| order | 정렬 순서 | 1, 2, 3 | O |

파일 위치: `src/content/docs/{lang}/plugins/{plugin-id}/{section}.mdx`

### BlogPost (블로그 글)
기술 블로그 글. MDX 파일.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| title | 글 제목 | 끼리끼리 v0.7.0 릴리즈 노트 | O |
| date | 작성일 | 2026-02-28 | O |
| author | 작성자 | fivetaku | O |
| description | 요약 (SEO용) | 끼리끼리 v0.7.0에서 추가된 기능들 | O |
| tags | 태그 목록 | [release, kkirikkiri] | O |
| relatedPlugins | 관련 플러그인 목록 | [kkirikkiri] | X |
| draft | 초안 여부 | true/false | X |
| lang | 언어 | ko / en | O |

파일 위치: `src/content/docs/{lang}/blog/{slug}.mdx`

### Tag (태그)
블로그 글 분류용. 별도 파일 없이 frontmatter의 tags 필드에서 자동 추출.

| 태그 | 설명 |
|------|------|
| release | 릴리즈 노트 |
| tutorial | 사용 가이드/튜토리얼 |
| behind-the-scenes | 개발 비하인드 |
| tips | 활용 팁 |
| announcement | 공지/소식 |

---

## 왜 이 구조인가

- **파일 기반 (No DB)**: Astro Content Collections로 MDX/YAML 파일을 타입 안전하게 관리. DB 운영 비용 없음.
- **언어 분리**: `{lang}/` 디렉토리로 한국어/영어 콘텐츠를 독립적으로 관리. cc101과 동일한 패턴.
- **Plugin ↔ Doc 분리**: 플러그인 메타데이터(YAML)와 문서 콘텐츠(MDX)를 분리해서, 메타데이터 변경 시 문서를 건드리지 않아도 됨.
- **확장성**: 새 플러그인 추가 시 YAML 1개 + MDX 몇 개만 추가하면 됨. 사이트 코드 수정 불필요.

---

## 디렉토리 구조

```
src/content/
├── plugins/                    # 플러그인 메타데이터 (YAML)
│   ├── kkirikkiri.yaml
│   ├── pumasi.yaml
│   ├── show-me-the-prd.yaml
│   ├── deep-research.yaml
│   ├── docs-guide.yaml
│   ├── git-teacher.yaml
│   └── vibe-sunsang.yaml
│
└── docs/                       # 문서 + 블로그 (MDX)
    ├── ko/
    │   ├── index.mdx           # 랜딩 페이지
    │   ├── plugins/
    │   │   ├── kkirikkiri/
    │   │   │   ├── intro.mdx
    │   │   │   ├── install.mdx
    │   │   │   └── usage.mdx
    │   │   └── pumasi/
    │   │       └── ...
    │   └── blog/
    │       ├── kkirikkiri-v070.mdx
    │       └── welcome.mdx
    │
    └── en/
        ├── index.mdx
        ├── plugins/
        │   └── ...
        └── blog/
            └── ...
```

---

## [NEEDS CLARIFICATION]

- [ ] 플러그인 아이콘: 이모지 vs 커스텀 SVG 아이콘
- [ ] 블로그 작성자 정보: 프로필 이미지/바이오 필요 여부
