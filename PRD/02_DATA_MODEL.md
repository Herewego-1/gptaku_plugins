# 끼리끼리 (kkirikkiri) -- 데이터 모델

> 이 문서는 플러그인에서 다루는 핵심 데이터의 구조를 정의합니다.
> Claude Code 플러그인이므로 DB가 아닌 파일 기반 구조입니다.

---

## 전체 구조

```
프리셋 (Preset)
 ├──1:N──> 에이전트 역할 (AgentRole)
 │
 │  인터뷰 + 환경스캔으로 동적 조정
 │         ↓
 팀 구성 (TeamConfig)
 ├──1:N──> 팀원 (TeamMember)
 │              └── 역할 + 모델 + 도구
 │
 └──1:1──> 환경 정보 (Environment)
                └── MCP, CLI, 에이전트 파일

 팀 실행 후:
 └── 결과 리포트 (Report)
```

---

## 엔티티 상세

### 프리셋 (Preset)
목적별 팀 구성의 기본 템플릿. 출발점이지 고정값이 아님.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 프리셋 고유 식별자 | research | O |
| name | 표시 이름 | 리서치 팀 | O |
| description | 프리셋 설명 | 웹 검색 + 문서 분석 + 리포트 작성 | O |
| roles | 기본 역할 목록 | [lead, researcher, writer] | O |
| interview_questions | 프리셋별 맞춤 인터뷰 질문 | ["주제는?", "깊이는?"] | O |
| keywords | 자연어 매칭용 키워드 | ["조사", "리서치", "찾아줘"] | O |

### 에이전트 역할 (AgentRole)
프리셋 내 각 팀원의 역할 정의.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 역할 식별자 | lead | O |
| name | 표시 이름 | 리더 | O |
| description | 역할 설명 | 전체 계획 수립 + 결과 통합 | O |
| default_model | 기본 모델 | opus | O |
| provider | 모델 제공자 | claude / codex / gemini | O |
| system_prompt | 에이전트 시스템 프롬프트 | "당신은 리서치 리더입니다..." | O |
| tools | 사용 가능한 도구 목록 | [WebSearch, Read, Write] | X |
| adjustable | 인터뷰로 조정 가능 여부 | true | O |

### 팀 구성 (TeamConfig)
인터뷰 + 환경스캔 결과로 생성된 실제 팀 설정. 프리셋에서 파생되되 동적으로 조정됨.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 팀 구성 고유 ID (자동) | team-2026-0227-1430 | O |
| preset_id | 기반 프리셋 | research | O |
| goal | 팀의 목표 (인터뷰에서 추출) | 경쟁사 3곳 비교 분석 | O |
| members | 실제 팀원 목록 | [{role, model, provider, tools}] | O |
| environment | 환경 스캔 결과 | {mcps: [...], agents: [...]} | O |
| interview_answers | 인터뷰 답변 기록 | {depth: "deep", format: "report"} | O |
| created_at | 생성 시각 | 2026-02-27T14:30:00 | O |

### 팀원 (TeamMember)
팀 구성 내 실제 에이전트 인스턴스.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| name | 팀원 이름 | researcher-1 | O |
| role | 역할 | researcher | O |
| model | 실제 배정된 모델 | sonnet | O |
| provider | 모델 제공자 | claude | O |
| tools | 실제 사용 도구 | [WebSearch, perplexity_ask] | O |
| agent_type | Claude 에이전트 타입 | general-purpose | O |

### 환경 정보 (Environment)
자동 스캔으로 수집된 현재 환경 상태.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| mcps | 설치된 MCP 서버 목록 | [perplexity, context7] | O |
| cli_tools | 사용 가능한 CLI 도구 | [gh, npm, codex] | X |
| existing_agents | .claude/agents/ 내 에이전트 파일 | [researcher.md, reviewer.md] | X |
| codex_available | Codex MCP 사용 가능 여부 | true | O |
| gemini_available | Gemini MCP 사용 가능 여부 | false | O |

### 결과 리포트 (Report)
팀 실행 완료 후 생성되는 결과물.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| team_config_id | 어떤 팀이 만든 결과인지 | team-2026-0227-1430 | O |
| summary | 결과 요약 | 3개 경쟁사 비교 완료 | O |
| outputs | 팀원별 산출물 경로 | [report.md, comparison.md] | O |
| duration | 소요 시간 | 12분 | O |
| created_at | 생성 시각 | 2026-02-27T14:42:00 | O |

---

## 관계 요약

- **프리셋** 1개에 여러 **에이전트 역할**이 포함됨 (1:N)
- **팀 구성** 1개는 1개의 **프리셋**을 기반으로 생성됨 (N:1)
- **팀 구성** 1개에 여러 **팀원**이 포함됨 (1:N)
- **팀 구성** 1개에 1개의 **환경 정보**가 연결됨 (1:1)
- **팀 구성** 1개의 실행 결과가 1개의 **결과 리포트**가 됨 (1:1)

---

## 파일 저장 구조

```
[플러그인 정적 데이터]
plugins/kkirikkiri/
└── skills/team-builder/references/
    └── presets.md              # 프리셋 정의 (정적)

[Claude Code 네이티브 -- TeamCreate 시 자동 생성]
~/.claude/teams/{team-name}/
├── config.json                 # 팀 구성 (멤버, 리더, 메타데이터)
└── inboxes/                    # 에이전트 간 메시지
    ├── {agent-name}.json
    └── ...

~/.claude/tasks/{team-name}/
├── .lock                       # 파일 잠금 (동시 접근 방지)
├── 1.json                      # 태스크 파일 (상태, 소유자, 의존성)
├── 2.json
└── ...

[결과물 -- 프로젝트 내]
{프로젝트 루트}/
└── (팀이 생성한 리포트, 코드 등 산출물)
```

> 런타임 데이터(팀 config, 태스크, 메시지)는 Claude Code Agent Teams가 네이티브로 관리.
> 플러그인은 TeamCreate/TaskCreate를 호출할 뿐, 별도 저장소를 만들지 않음.
> Phase 2의 "팀 재사용"도 `~/.claude/teams/`에 남은 config를 참조.

---

## 왜 이 구조인가

- **프리셋 → 동적 조정 패턴**: 프리셋이 고정값이면 매번 같은 팀이 나와서 의미 없음. 프리셋은 출발점, 인터뷰+환경으로 동적 조정해야 실용적.
- **멀티 프로바이더**: provider 필드로 Claude/Codex/Gemini를 팀원으로 혼합 가능. 역할에 맞는 최적 모델 배정.
- **네이티브 활용**: 런타임 데이터는 Claude Code Agent Teams의 `~/.claude/teams/`와 `~/.claude/tasks/`를 그대로 사용. 별도 저장소 불필요.

---

## [NEEDS CLARIFICATION]

- [x] ~~프리셋 정의를 .md로 할지 .json으로 할지~~ → **Markdown (.md)** 확정
- [x] ~~런타임 데이터 저장 위치~~ → **Claude Code 네이티브** (`~/.claude/teams/`, `~/.claude/tasks/`) 확정
- [x] ~~결과 리포트 포맷~~ → **Markdown** 확정
