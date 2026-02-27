# 끼리끼리 (kkirikkiri) -- 프로젝트 스펙

> AI가 이 플러그인을 구현할 때 지켜야 할 규칙과 절대 하면 안 되는 것.
> 이 문서를 AI에게 항상 함께 공유하세요.

---

## 기술 스택

| 영역 | 선택 | 이유 |
|------|------|------|
| 플랫폼 | Claude Code Plugin | gptaku 생태계 표준. 유저가 `/plugin` 으로 바로 설치 가능 |
| 팀 실행 | Agent Teams API | Claude Code 내장 팀 기능. TeamCreate, SendMessage, Task with team_name 활용 |
| 멀티 모델 | Codex MCP + Gemini MCP | OpenAI/Google 모델을 팀원으로 활용. MCP 기반이라 추가 설치 부담 없음 |
| 인터뷰 UI | AskUserQuestion | Claude Code 내장 질문 도구. 선택형 질문으로 유저 부담 최소화 |
| 환경 스캔 | Glob + Read + Bash | 설치된 MCP, 도구, 에이전트 파일을 자동 탐지 |
| 데이터 저장 | Claude Code 네이티브 | `~/.claude/teams/` + `~/.claude/tasks/`로 자동 관리. 별도 저장소 불필요 |

---

## 프로젝트 구조

```
plugins/kkirikkiri/
├── .claude-plugin/
│   └── plugin.json              # 플러그인 매니페스트
│
├── commands/
│   └── kkirikkiri.md            # /kkirikkiri 슬래시 커맨드
│
├── skills/
│   └── team-builder/
│       ├── SKILL.md             # 메인 스킬 로직 (인터뷰 → 팀 생성 → 실행)
│       └── references/
│           ├── presets.md        # 4종 프리셋 정의
│           └── interview-guide.md  # 인터뷰 질문 설계 가이드
│
├── CHANGELOG.md                 # 버전별 변경 이력
└── README.md                    # 설치/사용법 안내
```

---

## 절대 하지 마 (DO NOT)

> AI에게 코드를 시킬 때 이 목록을 반드시 함께 공유하세요.

- [ ] 유저 확인 없이 팀을 생성하지 마 -- 반드시 팀 구성을 보여주고 확인받은 후 실행
- [ ] 프리셋을 고정값으로 쓰지 마 -- 인터뷰 + 환경스캔 결과로 반드시 동적 조정
- [ ] 기술 용어를 유저에게 노출하지 마 -- "Opus" 대신 "가장 똑똑한 AI", "MCP" 대신 "설치된 도구"
- [ ] 인터뷰 질문에 설명 없이 옵션만 나열하지 마 -- 모든 옵션에 설명 + 장단점 필수
- [ ] Haiku를 리더나 핵심 작업자에 배정하지 마 -- Haiku는 단순 정리/포맷팅 역할에만 사용
- [ ] 환경 스캔 결과를 무시하지 마 -- Perplexity MCP 있으면 활용, Codex 있으면 코드리뷰에 배정
- [ ] 인터뷰를 4개 이상 질문하지 마 -- 3개 이하. 많으면 유저가 이탈
- [ ] 에러 발생 시 기술적 에러 메시지를 그대로 보여주지 마 -- 유저 친화적 메시지로 변환
- [ ] plugin.json에 불필요한 의존성을 추가하지 마 -- 최소한의 구성으로 유지
- [ ] .claude-plugin/ 안에 commands/, skills/, agents/를 넣지 마 -- plugin.json만 .claude-plugin/ 안에

---

## 항상 해 (ALWAYS DO)

- [ ] 모든 인터뷰 질문에 "(추천)" 표시된 기본 옵션 포함
- [ ] 모든 인터뷰 질문에 "잘 모르겠어요 → 추천대로" 옵션 포함
- [ ] 팀 구성 제안 시 각 팀원의 역할을 일상 용어로 설명
- [ ] 팀 실행 전 반드시 유저 확인 받기
- [ ] 결과 리포트에 팀 구성 + 작업 과정 + 산출물 포함
- [ ] 환경 스캔 시 Codex/Gemini MCP 유무를 반드시 체크
- [ ] 프리셋 매칭 실패 시 범용 인터뷰로 자연스럽게 전환
- [ ] gptaku 플러그인 구조 표준 준수 (.claude-plugin/plugin.json + commands/ + skills/)
- [ ] VERSIONING.md 표준에 따른 버전 관리

---

## 인터뷰 설계 규칙

| 규칙 | 설명 |
|------|------|
| 설명 필수 | 모든 옵션의 description에 "뭔지 + 장점 + 단점" 포함 |
| 추천 표시 | 가장 적합한 옵션 label에 "(추천)" 붙이고 첫 번째 배치 |
| 비유 사용 | 기술 용어 대신 일상 비유 ("Opus" → "가장 똑똑한 AI") |
| 복잡도 힌트 | 설명에 난이도 표시 ("간단해요", "좀 복잡해요") |
| 최소 질문 | 프리셋별 2-3개. 절대 4개 초과 금지 |
| 열린 질문 최소화 | 첫 질문만 열린 질문, 나머지 전부 선택형 |

---

## 모델 배정 가이드

| 역할 유형 | 기본 모델 | 대안 | 비고 |
|-----------|----------|------|------|
| 리더 (계획/통합) | Opus | Sonnet | 작업 복잡도에 따라 |
| 핵심 작업자 | Sonnet | - | 주력 모델 |
| 보조 작업자 | Sonnet | Haiku (단순 작업만) | Haiku 최소 사용 |
| 코드 리뷰 | Codex MCP | Sonnet (폴백) | Codex 있으면 우선 |
| 디자인/UI | Gemini MCP | Sonnet (폴백) | Gemini 있으면 우선 |
| 문서 작성 | Gemini MCP | Haiku (폴백) | 대량 텍스트 처리에 적합 |

---

## 환경 스캔 체크리스트

```
1. MCP 서버 확인
   - Perplexity MCP → 리서치 팀에 웹 검색 도구로 배정
   - Context7 MCP → 기술 문서 조사에 활용
   - Codex MCP → 코드 분석/리뷰 역할에 배정
   - Gemini MCP → 디자인/대규모 분석 역할에 배정

2. CLI 도구 확인
   - gh (GitHub CLI) → 개발 팀에 PR/이슈 관리 도구로
   - npm/bun → 개발 팀 빌드/테스트 도구로

3. 기존 에이전트 파일
   - .claude/agents/*.md → 재활용 가능한 에이전트 탐색
   - 프로젝트 내 커스텀 에이전트 → 팀 호환 여부 확인
```

---

## 테스트 방법

```bash
# 플러그인 설치 (개발 중)
claude /plugin install ./plugins/kkirikkiri

# 기본 실행 테스트
claude /kkirikkiri 리서치 팀 만들어줘

# 프리셋별 테스트
claude /kkirikkiri 이 코드 분석해줘        # → 분석 팀
claude /kkirikkiri 이 기능 만들어줘         # → 개발 팀
claude /kkirikkiri README 작성해줘         # → 콘텐츠 팀

# 환경 스캔 테스트
# Perplexity MCP 설치 후 리서치 팀 실행 → 도구 활용 확인

# 동적 조정 테스트
# 같은 "리서치 팀" 요청에 다른 인터뷰 답변 → 다른 팀 구성 확인
```

---

## 의존성

| 의존성 | 필수 여부 | 설명 |
|--------|----------|------|
| Claude Code | 필수 | 플러그인 실행 환경 |
| Agent Teams 기능 | 필수 | `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` 환경변수 필요 |
| tmux | 필수 | Agent Teams가 tmux 기반 Split Pane 사용 |
| Codex MCP | 선택 | 있으면 멀티 모델 팀 구성에 활용 |
| Gemini MCP | 선택 | 있으면 멀티 모델 팀 구성에 활용 |
| Perplexity MCP | 선택 | 있으면 리서치 팀 품질 향상 |

---

## 결정 사항 (Resolved)

- [x] **Agent Teams 환경변수**: 안내 메시지 + settings.json에 자동 설정
- [x] **tmux 미설치**: 설치 가이드 안내 (`brew install tmux`). 자동 설치는 하지 않음.
- [x] **플러그인 이름**: 끼리끼리 (kkirikkiri) 확정
