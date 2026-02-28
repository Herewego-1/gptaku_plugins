# Claude Code 플러그인 표준 가이드 (CCPS v2.0)

GPTaku 마켓플레이스에 등록하는 모든 플러그인이 따라야 할 구조, 컨벤션, 개발 프로세스 표준.

---

## 1. 디렉토리 구조

```
{plugin-name}/
├── .claude-plugin/
│   └── plugin.json              # [필수] 플러그인 매니페스트
├── .gitignore                   # [필수] 버전 관리 제외
├── README.md                    # [필수] 사용자 매뉴얼
├── commands/
│   └── {plugin-name}.md         # [필수] 단일 진입점 라우터
├── skills/
│   └── {plugin}-{feature}/      # [필수] 1개 이상
│       ├── SKILL.md
│       ├── references/          # [선택] 지식 베이스
│       ├── examples/            # [선택] 작동 예시 코드
│       └── scripts/             # [선택] 스킬 전용 유틸리티
├── agents/                      # [선택] 복합 작업 에이전트
│   └── {agent-name}.md
├── hooks/                       # [선택] 이벤트 기반 자동화
│   ├── hooks.json
│   └── scripts/
├── .mcp.json                    # [선택] MCP 서버 정의
├── scripts/                     # [선택] 공용 외부 스크립트
└── assets/                      # [선택] 이미지 등 정적 파일
```

### 필수 vs 선택

| 요소 | 필수 | 조건 |
|------|------|------|
| `.claude-plugin/plugin.json` | O | |
| `.gitignore` | O | |
| `README.md` | O | |
| `commands/{plugin-name}.md` | O | |
| `skills/` (1개 이상) | O | |
| `agents/` | X | 서브에이전트 위임이 필요한 경우 |
| `hooks/` | X | 이벤트 기반 자동화가 필요한 경우 |
| `.mcp.json` | X | 외부 서비스 연동이 필요한 경우 |
| `scripts/` | X | Python/Bash 등 외부 스크립트가 필요한 경우 |
| `assets/` | X | 로고, 이미지 등 정적 파일이 있는 경우 |

### 자동 탐색 (Auto-Discovery)

Claude Code는 플러그인 활성화 시 다음 순서로 컴포넌트를 탐색한다:

1. `.claude-plugin/plugin.json` 읽기
2. `commands/` 하위 모든 `.md` 파일 → 슬래시 커맨드로 등록
3. `agents/` 하위 모든 `.md` 파일 → 서브에이전트로 등록
4. `skills/` 하위 디렉토리의 `SKILL.md` → 스킬로 등록
5. `hooks/hooks.json` 또는 매니페스트 → 훅으로 등록
6. `.mcp.json` 또는 매니페스트 → MCP 서버 시작

**중요**: 컴포넌트 디렉토리(commands, agents, skills, hooks)는 플러그인 루트에 위치한다. `.claude-plugin/` 안에 넣지 않는다.

---

## 2. 네이밍 컨벤션

모든 파일명과 식별자는 **kebab-case**를 사용한다.

| 대상 | 규칙 | 예시 |
|------|------|------|
| 플러그인 이름 | `kebab-case` | `git-teacher`, `vibe-sunsang` |
| 커맨드 파일 | `{plugin-name}.md` | `commands/git-teacher.md` |
| 스킬 디렉토리 | `{plugin}-{feature}/` | `skills/git-teacher-save/` |
| 스킬 파일 | `SKILL.md` (고정) | `skills/git-teacher-save/SKILL.md` |
| 에이전트 파일 | `{역할}.md` | `agents/growth-analyst.md` |
| 훅 설정 | `hooks.json` (고정) | `hooks/hooks.json` |
| 훅 스크립트 | `{동작}.sh` | `hooks/scripts/validate.sh` |
| MCP 설정 | `.mcp.json` (고정) | `.mcp.json` |
| reference 파일 | `{주제}.md` | `references/prompt-quality.md` |

### 스킬 네이밍 규칙

스킬 이름은 반드시 **`{plugin}-{feature}`** 패턴을 따른다.

```
# 올바른 예
git-teacher-setup
vibe-sunsang-mentor
docs-guide-knowledge

# 잘못된 예
docs-knowledge       ← 플러그인 접두사 누락
setup                ← 너무 짧음, 충돌 위험
```

이유: 여러 플러그인이 공존할 때 전역 네임스페이스 충돌을 방지하기 위함.

**예외: 단일 스킬 플러그인** — 플러그인이 스킬 1개만 가지고 있고, 플러그인 이름 자체가 기능을 설명하는 경우 `{plugin}` 단독 사용을 허용한다.

```
# 단일 스킬 예외 (허용)
pumasi              ← 플러그인=스킬, 기능이 1개
kkirikkiri          ← 플러그인=스킬, 기능이 1개
show-me-the-prd     ← 플러그인=스킬, 기능이 1개

# 다중 스킬 플러그인 (반드시 {plugin}-{feature})
git-teacher-setup   ← git-teacher 플러그인의 setup 스킬
git-teacher-review  ← git-teacher 플러그인의 review 스킬
```

### 에이전트 이름 규칙

- 소문자 + 하이픈만 사용
- 3~50자
- 시작과 끝은 영숫자

---

## 3. plugin.json 스키마

### 기본 (필수)

```json
{
  "name": "my-plugin",
  "version": "0.1.0",
  "description": "한 문장으로 플러그인 설명",
  "author": {
    "name": "작성자명"
  },
  "keywords": ["keyword1", "keyword2"]
}
```

### 확장 (선택)

```json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "description": "Brief description",
  "author": {
    "name": "작성자명",
    "email": "email@example.com",
    "url": "https://github.com/author"
  },
  "homepage": "https://github.com/org/my-plugin",
  "repository": "https://github.com/org/my-plugin",
  "license": "MIT",
  "keywords": ["keyword1", "keyword2"],
  "commands": "./custom-commands",
  "agents": ["./agents", "./specialized-agents"],
  "hooks": "./config/hooks.json",
  "mcpServers": "./.mcp.json"
}
```

| 필드 | 필수 | 설명 |
|------|------|------|
| `name` | O | kebab-case, 플러그인 고유 식별자 |
| `version` | O | Semantic Versioning (MAJOR.MINOR.PATCH) |
| `description` | O | 영문 1문장 (마켓플레이스 표시용) |
| `author.name` | O | 작성자 이름 |
| `keywords` | 권장 | 검색/분류용 태그 배열 |
| `homepage` | 선택 | 프로젝트 홈페이지 URL |
| `repository` | 선택 | Git 저장소 URL |
| `license` | 선택 | 라이선스 (기본: MIT) |
| `commands` | 선택 | 커맨드 디렉토리 커스텀 경로 |
| `agents` | 선택 | 에이전트 디렉토리 (배열 가능) |
| `hooks` | 선택 | 훅 설정 파일 경로 |
| `mcpServers` | 선택 | MCP 설정 파일 경로 |

**참고**: 자동 탐색으로 충분한 경우 커스텀 경로를 지정하지 않는다. `plugin.json`은 가볍게 유지한다.

---

## 4. 커맨드 작성 표준

모든 플러그인은 **단일 진입점** 커맨드를 가진다.

### 핵심 원칙

커맨드는 **Claude에게 보내는 지시문**이다. 사용자에게 보내는 메시지가 아니다.

```markdown
# 올바른 예
Read the configuration file and validate the settings.

# 잘못된 예
This command helps you validate your settings.
```

### frontmatter 표준

```yaml
---
name: {plugin-name}
description: "플러그인 설명 — 60자 이내, 명확하고 행동 지향적"
argument-hint: "[서브커맨드1|서브커맨드2|...]"
allowed-tools:
  - Bash
  - AskUserQuestion
  - Read
---
```

| 필드 | 필수 | 설명 |
|------|------|------|
| `name` | O | 플러그인 이름과 동일 |
| `description` | O | 60자 이내, 행동 지향적 설명 |
| `argument-hint` | O | 사용 가능한 서브커맨드 힌트 |
| `allowed-tools` | O | 이 커맨드가 사용하는 도구 목록 (최소 권한 원칙) |
| `model` | 선택 | `sonnet`, `opus`, `haiku` 또는 상속 |

### 동적 기능

| 기능 | 문법 | 설명 |
|------|------|------|
| 전체 인자 | `$ARGUMENTS` | 모든 인자를 단일 문자열로 |
| 위치 인자 | `$1`, `$2`, `$3` | 개별 인자 참조 |
| 파일 포함 | `@파일경로` | 파일 내용을 인라인 삽입 |
| Bash 실행 | `` !`명령어` `` | 동적 컨텍스트 삽입 |

### 본문 구조

```markdown
# /{plugin-name} Command

{설명 — Claude에게 보내는 지시문 형식}

## Parse Arguments

| 인자 | 동작 | 해당 스킬 |
|------|------|----------|
| `서브커맨드1` | 설명 | {plugin}-{feature1} |
| `서브커맨드2` | 설명 | {plugin}-{feature2} |
| (인자 없음) | 안내 메시지 | 아래 참조 |

## 인자 없이 실행한 경우

AskUserQuestion으로 선택지를 제시한다.

## Execute

인자를 파악한 뒤, 해당 스킬의 실행 순서를 그대로 따른다.
스킬 내용은 `${CLAUDE_PLUGIN_ROOT}/skills/` 하위의 각 SKILL.md를 참조한다.
```

### 커맨드 구성 패턴

| 규모 | 방식 |
|------|------|
| 커맨드 5~15개 | `commands/` 직하위에 flat 배치 |
| 커맨드 15개 이상 | `commands/{namespace}/` 서브디렉토리 분류 |

---

## 5. 스킬 작성 표준

### frontmatter 표준

```yaml
---
name: {plugin}-{feature}
description: This skill should be used when a user asks about {주제}. Example queries include "{트리거1}", "{트리거2}", "{트리거3}".
---
```

| 필드 | 필수 | 설명 |
|------|------|------|
| `name` | O | `{plugin}-{feature}` 패턴 |
| `description` | O | **3인칭** 형식 + 구체적 트리거 키워드 |

### description 작성 규칙

description은 Claude가 스킬을 자동 매칭하는 데 사용하는 **가장 중요한 필드**다.

**필수 규칙:**
1. **3인칭으로 작성** — 스킬의 역할과 트리거 조건을 객관적으로 서술
2. **구체적 트리거 키워드 포함** — 사용자가 실제로 말할 문구를 큰따옴표로 나열
3. **100단어 이내** — description은 항상 컨텍스트에 로드됨

**언어 정책:** 영문 또는 한국어 모두 허용. 단, 3인칭 형식과 트리거 키워드 포함은 필수.

```yaml
# 올바른 예 (영문)
description: This skill should be used when a user asks about AI mentoring or coaching. Example queries include "멘토링해줘", "코칭해줘", "뭘 잘못하고 있는지 알려줘".

# 올바른 예 (한국어)
description: AI 활용 멘토링을 제공하는 스킬. "멘토링해줘", "코칭해줘", "뭘 잘못하고 있는지 알려줘" 같은 요청에 사용됩니다.

# 잘못된 예 (2인칭)
description: Use this skill to provide mentoring.

# 잘못된 예 (키워드 없음)
description: 멘토링 스킬
```

### 본문 작성 규칙

| 규칙 | 설명 |
|------|------|
| **명령형/부정사 형태** | "Read the file", "Analyze the data" (동사로 시작) |
| **2인칭 금지** | "You should..." 쓰지 않는다 |
| **분량 기준** | 아래 유형별 분량 참고 |
| **상세 내용은 references/로** | 핵심 로직만 SKILL.md에, 상세 지식은 references/ |

### 유형별 분량 기준

| 스킬 유형 | 설명 | 분량 기준 |
|----------|------|----------|
| **워크플로우형** | 단계별 실행 로직이 있는 스킬 (온보딩, 변환, 리뷰 등) | 1,000~2,000단어 |
| **참조형** | 지식 베이스를 조회하고 설명하는 스킬 (도움말, 지식) | 500~1,500단어 |
| **위임형** | 에이전트에 작업을 위임하는 스킬 (성장 분석 등) | 300~800단어 |

**원칙**: 스킬 본문에는 핵심 로직만 담는다. 불필요하게 분량을 늘리지 않는다. 상세 내용은 references/로 분리한다.

### 점진적 공개 (Progressive Disclosure)

```
메타데이터 (description)     ← 항상 컨텍스트에 (~100단어)
    ↓ 트리거 시
SKILL.md 본문                ← 트리거되면 로드 (유형별 분량)
    ↓ 필요 시
references/                  ← 필요할 때만 참조
examples/                    ← 코드 예시
scripts/                     ← 유틸리티
```

**원칙**: 정보는 SKILL.md **또는** references/ 중 한 곳에만 존재한다. 중복하지 않는다.

### references 구조

| 조건 | 방식 |
|------|------|
| 파일 5개 미만 | `references/` 직하위에 flat 배치 |
| 파일 5개 이상 또는 카테고리 명확 | `references/{category}/` 서브디렉토리 |

### 리소스 참조 필수

스킬 내에 bundled된 스크립트, references, examples가 있다면 **반드시 SKILL.md에서 존재를 언급**해야 한다. Claude는 참조되지 않은 파일의 존재를 알 수 없다.

```markdown
## References
Refer to `${CLAUDE_PLUGIN_ROOT}/skills/{plugin}-{feature}/references/` for detailed documentation.
```

---

## 6. 에이전트 작성 표준

에이전트는 서브에이전트로 위임할 복합 작업이 있을 때만 사용한다. 없으면 만들지 않는다.

### frontmatter 표준

```yaml
---
name: {agent-name}
description: |
  Use this agent when {조건}. Examples:

  <example>
  Context: {시나리오}
  user: "{사용자 발화}"
  assistant: "{Claude 응답}"
  <commentary>
  {이 에이전트가 적합한 이유}
  </commentary>
  </example>
tools:
  - Read
  - Grep
  - Glob
  - Bash
  - Write
model: sonnet
color: green
---
```

| 필드 | 필수 | 설명 |
|------|------|------|
| `name` | O | 소문자+하이픈, 3~50자, 영숫자로 시작/끝 |
| `description` | O | 트리거 조건 + **`<example>` 블록 2~4개** |
| `tools` | O | YAML 배열 형식 |
| `model` | O | `sonnet`, `opus`, `haiku` 중 선택 |
| `color` | O | `blue`, `cyan`, `green`, `yellow`, `magenta`, `red` 중 선택 |

### description의 `<example>` 블록

에이전트가 **언제 트리거되는지**를 결정하는 핵심 요소. 반드시 2~4개 포함한다.

```yaml
description: |
  Use this agent when the user wants to generate a growth report from session data.

  <example>
  Context: User has converted sessions and wants analysis
  user: "성장 리포트 만들어줘"
  assistant: "I'll use the growth-analyst agent to analyze your sessions."
  <commentary>
  User explicitly requests growth report, trigger growth-analyst.
  </commentary>
  </example>

  <example>
  Context: User asks about their progress
  user: "내가 얼마나 성장했는지 분석해줘"
  assistant: "I'll use the growth-analyst agent to generate a progress report."
  <commentary>
  Implicit growth analysis request triggers the agent.
  </commentary>
  </example>
```

### 시스템 프롬프트 (본문)

- **2인칭으로 작성** — "You are...", "You will..." (에이전트에게 직접 말하는 형식)
- 포함 내용: 역할, 핵심 책임, 분석 프로세스, 품질 기준, 출력 형식, 엣지 케이스
- 분량: 500~3,000자 (최대 10,000자)

### tools 형식

반드시 YAML 배열로 작성한다.

```yaml
# 올바른 형식
tools:
  - Read
  - Grep
  - Bash

# 잘못된 형식
tools: Read, Grep, Bash
```

### 색상 가이드

| 색상 | 용도 예시 |
|------|----------|
| `blue` | 정보 수집, 리서치 |
| `cyan` | 분석, 진단 |
| `green` | 생성, 빌드 |
| `yellow` | 검증, 리뷰 |
| `magenta` | 변환, 마이그레이션 |
| `red` | 삭제, 위험 작업 |

---

## 7. 훅 작성 표준

훅은 Claude Code 이벤트에 반응하는 자동화 메커니즘이다. 필요한 경우에만 사용한다.

### 지원 이벤트

| 이벤트 | 시점 | 용도 |
|--------|------|------|
| `PreToolUse` | 도구 실행 전 | 검증, 수정, 거부 |
| `PostToolUse` | 도구 실행 후 | 피드백, 로깅 |
| `Stop` | 메인 에이전트 종료 시 | 완료 검증 |
| `SubagentStop` | 서브에이전트 종료 시 | 서브에이전트 완료 검증 |
| `UserPromptSubmit` | 프롬프트 제출 시 | 컨텍스트 추가, 검증 |
| `SessionStart` | 세션 시작 시 | 환경 설정, 컨텍스트 로딩 |
| `SessionEnd` | 세션 종료 시 | 정리, 로깅 |
| `PreCompact` | 컨텍스트 압축 전 | 중요 정보 보존 |
| `Notification` | 알림 발생 시 | 알림 처리 |

### hooks.json 형식

플러그인용 wrapper 형식을 사용한다:

```json
{
  "description": "플러그인 훅 설명",
  "hooks": {
    "PreToolUse": [
      {
        "type": "prompt",
        "matcher": "Write|Edit",
        "prompt": "Validate the file path is safe: $TOOL_INPUT",
        "timeout": 30
      }
    ],
    "Stop": [
      {
        "type": "command",
        "command": "bash ${CLAUDE_PLUGIN_ROOT}/hooks/scripts/cleanup.sh",
        "timeout": 60
      }
    ]
  }
}
```

### 훅 유형

| 유형 | 특징 | 사용 시점 |
|------|------|----------|
| **prompt** (권장) | LLM 기반, 유연한 판단 | 복잡한 로직, 컨텍스트 의존적 판단 |
| **command** | Bash 기반, 결정적 | 단순 검증, 파일 조작, 외부 도구 호출 |

### matcher (도구 필터링)

| 패턴 | 설명 | 예시 |
|------|------|------|
| 정확 매치 | 특정 도구 | `"matcher": "Write"` |
| 다중 매치 | OR 조합 | `"matcher": "Read\|Write\|Edit"` |
| 와일드카드 | 모든 도구 | `"matcher": "*"` |
| 정규식 | 패턴 매치 | `"matcher": "mcp__.*"` |

### 환경 변수

| 변수 | 설명 |
|------|------|
| `${CLAUDE_PLUGIN_ROOT}` | 플러그인 디렉토리 (필수 사용) |
| `${CLAUDE_PROJECT_DIR}` | 프로젝트 루트 |
| `${CLAUDE_ENV_FILE}` | SessionStart 전용: 환경변수 persist |

### 보안 규칙

- 모든 bash 변수를 **따옴표로 감싸기**
- 입력값 검증 (도구명, 파일 경로)
- 경로 트래버설 (`..`) 감지
- 민감 파일 (`.env`, credentials) 차단
- 민감 정보 로깅 금지

---

## 8. MCP 통합 표준

MCP(Model Context Protocol)는 외부 서비스와의 구조적 통합을 제공한다.

### .mcp.json 형식

```json
{
  "mcpServers": {
    "server-name": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-name"],
      "env": {
        "API_KEY": "${USER_API_KEY}"
      }
    }
  }
}
```

### 서버 유형

| 유형 | 용도 | 인증 |
|------|------|------|
| **stdio** | 로컬 프로세스 | 환경변수 |
| **sse** | 호스팅된 서비스 | OAuth (자동) |
| **http** | REST API | 토큰 기반 |
| **ws** | 실시간 양방향 | 헤더 기반 |

### 도구 네이밍

MCP 도구는 자동으로 네이밍된다:

```
mcp__plugin_{plugin-name}_{server-name}__{tool-name}
```

### 커맨드에서 MCP 도구 사용

```yaml
# 올바른 예 — 개별 도구 지정
allowed-tools:
  - "mcp__plugin_my-plugin_server__specific_tool"

# 잘못된 예 — 와일드카드 금지
allowed-tools:
  - "mcp__plugin_my-plugin_server__*"
```

### 보안 규칙

- **HTTPS/WSS만 사용** (HTTP/WS 금지)
- 환경변수에 크레덴셜 저장 (하드코딩 금지)
- README에 필요한 환경변수 문서화
- 개별 도구만 허용, 와일드카드 금지

---

## 9. 플러그인 설정 패턴

프로젝트별 설정이 필요한 플러그인은 `.claude/{plugin-name}.local.md` 패턴을 사용한다.

### 파일 위치

```
{프로젝트 루트}/.claude/{plugin-name}.local.md
```

### 파일 형식

```markdown
---
enabled: true
setting1: value1
list_setting: ["item1", "item2"]
---

# 추가 컨텍스트

마크다운 본문으로 추가 지시 또는 프롬프트 포함 가능
```

### 규칙

- 파일명: `.claude/{plugin-name}.local.md`
- `.gitignore`에 추가: `.claude/*.local.md`
- 파일이 없으면 합리적인 기본값 사용
- 설정 변경 시 Claude Code 재시작 필요
- 입력값 검증 (경로 트래버설 방지)

---

## 10. 경로 참조 패턴

### 플러그인 내부 파일

`${CLAUDE_PLUGIN_ROOT}`를 사용한다. 상대 경로나 절대 경로를 쓰지 않는다.

```markdown
# 올바른 예
${CLAUDE_PLUGIN_ROOT}/scripts/convert.py
${CLAUDE_PLUGIN_ROOT}/skills/vibe-sunsang-knowledge/references/common/

# 잘못된 예
./scripts/convert.py
/Users/xxx/plugins/vibe-sunsang/scripts/convert.py
~/my-plugin/scripts/convert.py
```

### 사용자 데이터 (외부 저장이 필요한 경우)

데이터 저장이 필요한 플러그인은 `~/{plugin-name}/` 패턴을 사용한다.

```
~/{plugin-name}/
├── config/          ← 설정 파일
├── data/            ← 생성된 데이터
└── exports/         ← 결과물
```

규칙:
- 플러그인 코드와 사용자 데이터를 **완전히 분리**한다
- 온보딩 스킬에서 디렉토리 생성을 처리한다
- 플러그인 삭제 시 사용자 데이터는 보존됨을 README에 명시한다
- 데이터 저장이 불필요한 플러그인은 self-contained로 유지한다

---

## 11. 작성 스타일 가이드

### 컴포넌트별 작성 스타일

| 컴포넌트 | 대상 | 스타일 | 예시 |
|----------|------|--------|------|
| **스킬 description** | Claude (자동 매칭) | 3인칭 | "This skill should be used when..." |
| **스킬 본문** | Claude (실행) | 명령형 | "Read the file and extract..." |
| **커맨드 본문** | Claude (실행) | 명령형 | "Parse the arguments and route..." |
| **에이전트 description** | Claude (트리거 판단) | 2인칭+예시 | "Use this agent when..." + `<example>` |
| **에이전트 본문** | 에이전트 (시스템 프롬프트) | 2인칭 | "You are a growth analyst. You will..." |
| **README** | 사용자 (사람) | 자연어 | 일반적인 문서 스타일 |

### 금지 사항

- 스킬 본문에서 2인칭 ("You should...", "You need to...") 사용 금지
- 커맨드 본문을 사용자에게 보내는 메시지처럼 작성 금지
- description에 모호한 설명 ("멘토링 스킬") 금지

---

## 12. .gitignore 표준

모든 플러그인에 동일한 `.gitignore`를 포함한다.

```gitignore
.DS_Store
node_modules/
__pycache__/
.claude/*.local.md
```

플러그인 고유 항목은 주석과 함께 추가한다.

```gitignore
# Plugin-specific
.omc/
```

---

## 13. README 템플릿

모든 README는 다음 섹션을 이 순서대로 포함한다.

```markdown
<p align="center">
  <img src="assets/logo.jpeg" alt="{Plugin Name}" width="300">
</p>

# {Plugin Name}

{한 줄 소개}

---

## 이런 분을 위한 도구입니다
- 대상 사용자 1
- 대상 사용자 2

---

## 어떻게 작동하나요?
동작 원리를 간단히 설명

---

## 설치 방법

### 마켓플레이스에서 설치 (추천)
\```
/plugin marketplace add https://github.com/fivetaku/gptaku-plugins
/plugin install {plugin-name}
\```

### 처음 시작하기
\```
/{plugin-name} [시작 서브커맨드]
\```

---

## 핵심 기능

### 1. 기능 A
설명

### 2. 기능 B
설명

---

## 구성요소

| 구성요소 | 설명 |
|----------|------|
| 커맨드 | `/{plugin-name}` — 라우터 |
| 스킬 | {plugin}-{feature} — 설명 |

---

## 요구사항
- Claude Code CLI
- (기타 필요한 것)

---

## 라이선스
MIT
```

선택 섹션 (필요한 경우에만):
- **워크스페이스 유형** — 유형별 분석이 있는 경우
- **추천 루틴** — 정기적 사용 패턴이 있는 경우
- **사용자 데이터** — 외부 데이터 저장이 있는 경우
- **환경변수** — MCP 등 외부 연동에 필요한 환경변수가 있는 경우
- **문제 해결** — FAQ가 있는 경우

---

## 14. 마켓플레이스 등록

gptaku_plugins에 플러그인을 등록할 때:

### marketplace.json 엔트리

```json
{
  "name": "{plugin-name}",
  "description": "영문 설명 (1문장)",
  "source": "./plugins/{plugin-name}",
  "category": "education|development|productivity|...",
  "tags": ["tag1", "tag2"]
}
```

### 서브모듈 등록

플러그인은 반드시 **독립 레포지토리 + 서브모듈** 방식으로 등록한다.

```bash
git submodule add https://github.com/{owner}/{plugin-name}.git plugins/{plugin-name}
```

직접 파일을 복사하지 않는다.

---

## 15. 플러그인 개발 워크플로우

새 플러그인을 만들 때 반드시 아래 8단계를 순서대로 따른다.

### Phase 1: 발견 (Discovery)

플러그인이 해결하려는 **문제**와 **대상 사용자**를 명확히 한다.

확인 사항:
- 이 플러그인은 어떤 문제를 해결하는가?
- 누가, 언제 사용하는가?
- 유사한 플러그인이 있는가?
- 플러그인 유형은? (integration / workflow / analysis / toolkit)

**산출물**: 플러그인 목적과 대상 사용자 정의

### Phase 2: 컴포넌트 설계 (Component Planning)

필요한 컴포넌트를 결정한다.

| 컴포넌트 | 판단 기준 |
|----------|----------|
| **스킬** | 전문 지식이 필요한가? |
| **커맨드** | 사용자가 직접 실행하는 동작이 있는가? |
| **에이전트** | 자율적으로 수행할 복합 작업이 있는가? |
| **훅** | 이벤트 기반 자동화가 필요한가? |
| **MCP** | 외부 서비스 연동이 필요한가? |
| **설정** | 프로젝트별 설정이 필요한가? |

**산출물**: 컴포넌트 목록과 각각의 역할 정의

### Phase 3: 상세 설계 (Detailed Design)

각 컴포넌트의 세부사항을 결정한다. **모호한 부분이 없도록** 구체화한다.

| 컴포넌트 | 확인 사항 |
|----------|----------|
| 스킬 | 트리거 문구? 제공할 지식? references 구조? |
| 커맨드 | 인자? 사용 도구? 인터랙티브 vs 자동? |
| 에이전트 | 프로액티브 vs 리액티브? 도구? 출력 형식? |
| 훅 | 이벤트? prompt vs command? 검증 기준? |
| MCP | 서버 유형? 인증? 도구 목록? |
| 설정 | 필드? 필수 vs 선택? 기본값? |

**산출물**: 각 컴포넌트의 상세 스펙

### Phase 4: 스캐폴딩 (Structure Creation)

디렉토리 구조와 매니페스트를 생성한다.

```bash
mkdir -p {plugin-name}/.claude-plugin
mkdir -p {plugin-name}/commands
mkdir -p {plugin-name}/skills
# 필요한 경우:
mkdir -p {plugin-name}/agents
mkdir -p {plugin-name}/hooks/scripts
mkdir -p {plugin-name}/scripts
mkdir -p {plugin-name}/assets
```

- `plugin.json` 작성
- `.gitignore` 생성
- git 초기화

**산출물**: 디렉토리 구조와 매니페스트 생성 완료

### Phase 5: 구현 (Implementation)

각 컴포넌트를 이 문서의 **4~9절 표준**에 따라 구현한다.

구현 순서:
1. 스킬 → 가장 먼저 (다른 컴포넌트가 참조)
2. 에이전트 → 스킬에서 호출하는 경우
3. 커맨드 → 스킬/에이전트를 라우팅
4. 훅 → 이벤트 기반 로직
5. MCP → 외부 연동
6. README → 마지막

**산출물**: 모든 컴포넌트 구현 완료

### Phase 6: 검증 (Validation)

구현 완료 후 품질을 검증한다.

검증 항목:
- [ ] plugin.json 스키마 유효성
- [ ] 디렉토리 구조 표준 준수
- [ ] 네이밍 컨벤션 준수
- [ ] 스킬 description이 3인칭 + 트리거 키워드 포함
- [ ] 에이전트 description에 `<example>` 블록 2~4개
- [ ] 경로 참조에 `${CLAUDE_PLUGIN_ROOT}` 사용
- [ ] 보안 검토 (하드코딩된 크레덴셜, 경로 트래버설)
- [ ] 에이전트 tools가 YAML 배열

**산출물**: 검증 리포트, 이슈 수정

### Phase 7: 테스트 (Testing)

실제 Claude Code에서 동작을 확인한다.

```bash
claude --plugin-dir /path/to/{plugin-name}
```

테스트 항목:
- [ ] 스킬이 트리거 문구로 활성화되는가
- [ ] 커맨드가 `/help`에 나타나고 실행되는가
- [ ] 에이전트가 적절한 시나리오에서 트리거되는가
- [ ] 훅이 이벤트에 반응하는가
- [ ] MCP 서버가 연결되는가

**산출물**: 테스트 완료, 이슈 수정

### Phase 8: 문서화 및 등록 (Documentation & Registration)

- README 완성 (13절 템플릿 준수)
- marketplace.json 엔트리 추가
- 서브모듈로 등록 (14절)

**산출물**: 배포 가능한 플러그인

---

## 체크리스트

새 플러그인을 만들 때 확인:

### 구조
- [ ] `.claude-plugin/plugin.json` 작성 완료
- [ ] `.gitignore` 포함 (`.claude/*.local.md` 포함)
- [ ] `README.md` 템플릿 순서 준수
- [ ] `commands/{plugin-name}.md` 라우터 작성

### 스킬
- [ ] 모든 스킬 이름이 `{plugin}-{feature}` 패턴
- [ ] 모든 스킬 description이 **3인칭** + 트리거 키워드
- [ ] 스킬 본문이 **명령형** (2인칭 금지)
- [ ] SKILL.md 본문이 유형별 분량 기준 충족 (워크플로우 1,000~2,000 / 참조 500~1,500 / 위임 300~800)
- [ ] references/ 파일이 있으면 SKILL.md에서 참조

### 에이전트
- [ ] description에 `<example>` 블록 2~4개
- [ ] tools 필드가 YAML 배열 형식
- [ ] model, color 필드 지정
- [ ] 시스템 프롬프트가 2인칭

### 커맨드
- [ ] 본문이 Claude에게 보내는 지시문 형식
- [ ] allowed-tools에 최소 권한만 지정
- [ ] argument-hint 포함

### 훅 (사용 시)
- [ ] hooks.json이 wrapper 형식
- [ ] 스크립트에 `${CLAUDE_PLUGIN_ROOT}` 사용
- [ ] bash 변수 따옴표 감싸기

### MCP (사용 시)
- [ ] HTTPS/WSS만 사용
- [ ] 크레덴셜 환경변수 처리
- [ ] 개별 도구만 허용 (와일드카드 금지)
- [ ] README에 필요한 환경변수 문서화

### 경로
- [ ] 플러그인 내부 경로에 `${CLAUDE_PLUGIN_ROOT}` 사용
- [ ] 절대 경로, 상대 경로 사용하지 않음

### 등록
- [ ] 마켓플레이스 등록은 서브모듈 방식
- [ ] marketplace.json 엔트리 추가
