# Camp 재설계 — 종합 정리

> 2026-02-25 세션 정리

## 유저 비전

비개발자를 위한 Claude Code 7일 캠프를 플러그인으로 재설계한다.

### 핵심 철학

1. **"자동화"가 아니다** — Claude Code에서 하는 건 자동화가 아니라, 에이전트한테 시켜서 결과를 만드는 것. 반자동이더라도 같이 무언가를 해나가는 식.
2. **CC101 = 교과서, Camp = 선생님** — CC101(cc101.axwith.com)은 독립적인 레퍼런스 가이드로 유지. 캠프 스킬이 "교과서 몇 페이지 펴봐" 식으로 CC101 URL을 안내하고, 돌아와서 실습/퀴즈.
3. **체험 → 이해 → 협업(Co-Create)** — 도구를 배우는 게 아니라 AI와 일하는 관계를 키우는 여정.
4. **개발자 바이어스 제거** — MCP 딥다이브, Hook/Plugin 구조 설명, Git 교육은 의도적으로 뺀다. 비개발자 업무(보고서, 분석, 기획) 중심 예시.
5. **CC101에는 캠프 언급 X** — CC101은 독립적. 캠프에서 CC101을 참조할 뿐.

### 기존 camp-1의 문제점

| 문제 | 상세 |
|------|------|
| Day1에 7개 기능 폭격 | 비개발자에게 과함 (Hook, Plugin 등 첫날 불필요) |
| Day2에 MCP 딥다이브 | 비개발자는 직접 만들지 않음 — 가져다 쓰면 됨 |
| 클코 안에서 클코 설치 | 스킬을 쓰려면 이미 설치돼 있어야 하는 아이러니 |
| day1/day2 네이밍 | 직관적이지 않음, 속도 조절 불가 |
| "만들기"가 너무 일찍 | "쓰기"를 충분히 경험해야 함 |
| 자동화 프레이밍 | 클코에서 하는 건 자동화가 아님 |

---

## 재설계 구조

### 챕터 구조 (Pre + 7 Chapters)

| Ch | 이름 | 영문 | 한 줄 목표 | Phase | CC101 참조 |
|---:|------|------|-----------|-------|------------|
| 0 | 준비 완료? | Ready? | 환경 점검 (설치는 CC101로) | - | 04, 05 |
| 1 | 일단 시켜봐 | Just Ask | 말만 하면 결과물이 나온다 | Experience | 02, 09 |
| 2 | 알려줘야 잘해 | Show & Tell | 정보를 주면 결과가 달라진다 | Exp→Understand | 06, 10 |
| 3 | 내 스타일로 | My Rules | CLAUDE.md로 나만의 비서 | Understand | 07 |
| 4 | 가져다 써봐 | Plug & Play | 스킬/플러그인 체험 | Understand | 05, 08 |
| 5 | 같이 만들자 | Co-Create | 에이전트와 함께 만들기 | Co-Create | 15, 17 |
| 6 | 팀 플레이 | My Team | 역할 나눠서 같이 | Co-Create+ | 16 |
| 7 | 진짜 해보기 | Ship It | 내 업무에 적용 | Co-Create++ | 17 |

> 이름은 추후 확정. 현재는 초안.

### 학습 흐름

```
CC101 읽기 ──→ Camp 스킬 실습 ──→ 퀴즈/피드백 ──→ 다음 챕터
(교과서)        (선생님)           (확인)
```

### 매 챕터 리듬 (템플릿)

1. Quiz-First (3분) — 호기심 점화
2. CC101 안내 + Demo (7분) — "교과서 읽고 와" + 간단 시연
3. Guided Practice (25분) — 따라하기 + 내 업무 변형
4. Deliverable (15분) — 결과물 파일로 남기기
5. Stop Protocol Drill (5분) — 일부러 삐끗 → 복구 (Ch2부터)
6. Meta Skill + Save (5분) — "내 업무에선?" + git-teacher로 저장

### 스킬 설계

- **단일 스킬** (`camp-guide`) + 8개 reference 파일 (ch00~ch07)
- camp-1의 **Phase A → STOP → Phase B** 패턴 계승
- Phase A에 CC101 URL 안내 추가
- Phase B에 Meta Skill 추가 ("이걸 내 업무에선?")
- CC101 콘텐츠 복붙 X — URL만 안내

### 플러그인 구조 (CCPS v2.0)

```
claude-camp/
├── .claude-plugin/
│   └── plugin.json
├── commands/
│   └── camp.md                    # /camp 진입점
├── skills/
│   └── camp-guide/
│       ├── SKILL.md               # 진행 규칙 + 챕터 맵
│       └── references/
│           ├── ch00-ready.md
│           ├── ch01-just-ask.md
│           ├── ch02-show-and-tell.md
│           ├── ch03-my-rules.md
│           ├── ch04-plug-and-play.md
│           ├── ch05-co-create.md
│           ├── ch06-my-team.md
│           └── ch07-ship-it.md
└── README.md
```

### GPTaku 생태계 연동

| 플러그인 | 챕터 | 역할 |
|---------|------|------|
| git-teacher | Ch4~7 | 매 챕터 종료 시 "저장" (개념 없이 경험만) |
| docs-guide | Ch4+ | "모르면 공식문서로" 습관 |
| deep-research | Ch1, Ch7 | Wow 모먼트 + 캡스톤 리서치 |
| vibe-sunsang | Ch6~7 | 작업 회고, 성장 피드백 |
| pumasi | Ch7 (옵션) | 과제 커질 때 병렬 처리 |

---

## CC101 검토 결과

### 추가/변경 필요

| 섹션 | 변경 내용 |
|------|----------|
| 09 워크플로우 | 비개발자 예시 추가 (현재 개발자 중심) |
| 15 Skills | "자동화" → "레시피/재사용" 프레이밍 변경 |
| 20 다음 단계 | 비개발자 프로젝트 예시 추가 (현재 전부 코딩) |
| (신규) | @ 심볼 (파일 참조) 상세 가이드 |
| (신규) | Output Style 설정 (/output-style) |
| (신규) | 에디터 연동 (Cursor/VSCode/Antigravity) |

### CC101 스킬 별도 생성은 불필요
캠프 플러그인이 "CC101 참조하며 가이드" 역할을 하므로 CC101 전용 스킬은 과함.

---

## Agent Council 결과

3개 AI (Claude, Codex/gpt-5.2, Gemini/gemini-3-pro-preview)에게 동일 질문 → 종합.

### 공통 합의
1. Pre-Camp + 7 Chapter 구조
2. 체험→이해→만들기 학습 곡선
3. MCP/Hook/Plugin은 Non-goal (스킬 래퍼로 숨김)
4. Quiz-First + Stop Protocol 계승
5. GPTaku 생태계 시너지 활용

### 차이점
- 플러그인명: Codex/Gemini는 `claude-camp` 강추, Claude는 열린 입장
- 챕터 시간 배분: Codex가 구체적 (3/7/25/15/5/5분)
- MCP 래핑: Claude가 bash 스크립트 래핑 구체 제안

---

## 외부 참고 자료

### CC4E (Claude Code for Everyone)
- URL: https://ccforeveryone.com/
- GitHub: https://github.com/carlvellotti/claude-code-everyone-course
- 핵심 참고: 시나리오 드리븐 (Basecamp Coffee), Meta Skill 래핑, 캐주얼 톤, MCP/Hook 언급 없음

### CC101 (한국어 가이드)
- URL: https://cc101.axwith.com (= cc101-iota.vercel.app)
- GitHub: https://github.com/fivetaku/cc101
- 역할: 교과서 (캠프에서 URL로 참조)

### Camp-1 (기존)
- GitHub: https://github.com/fivetaku/camp-1
- 역할: 기존 자산 (Stop Protocol, Quiz-First, 블록 구조 계승)

---

## 이 폴더 구조

```
RESEARCH/camp-redesign/
├── README.md                          # 이 문서 (종합 정리)
├── council-prompt.md                  # Agent Council 질문
├── council-codex-response.md          # Codex 응답
├── council-gemini-response.md         # Gemini 응답
└── references/
    ├── camp-1/                        # 기존 camp-1 스킬들 (SKILL.md + references/)
    │   ├── README.md
    │   ├── day1-onboarding/
    │   ├── day2-create-context-sync-skill/
    │   ├── day2-supplement-mcp/
    │   ├── day4-wrap-and-analyze/
    │   ├── day5-fetch-and-digest/
    │   └── day6-prd-submit/
    ├── cc4e/                          # CC4E 핵심 레슨 (참고용)
    │   ├── course-structure.json
    │   ├── 1.1-introduction.md
    │   ├── 1.3-working-with-files.md
    │   ├── 1.5-agents.md
    │   ├── 1.6-custom-sub-agents.md
    │   └── 1.7-claude-md.md
    └── cc101/                         # CC101 핵심 콘텐츠 (참고용)
        ├── sections.json
        ├── 05-core-concepts.md
        ├── 06-claude-md.md
        ├── 08-workflow.md
        ├── 12-skills.md
        ├── 13-subagents.md
        └── workspace-design.md
```

---

## 다음 할 일

1. [ ] 챕터 이름 최종 확정
2. [ ] 플러그인 레포 생성 (`claude-camp`)
3. [ ] SKILL.md 작성 (Stop Protocol + CC101 연동)
4. [ ] reference 파일 ch00~ch07 작성
5. [ ] CC101 콘텐츠 보강 (비개발자 예시, @ 심볼, Output Style)
6. [ ] 테스트 런 (비개발자 1~2명)
