# Claude Code 플러그인 표준 가이드 (CCPS v1.0)

GPTaku 마켓플레이스에 등록하는 모든 플러그인이 따라야 할 구조 및 컨벤션 표준.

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
│       └── references/          # [선택] 지식 베이스
├── agents/                      # [선택] 복합 작업 에이전트
│   └── {agent-name}.md
├── scripts/                     # [선택] 외부 스크립트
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
| `scripts/` | X | Python/Bash 등 외부 스크립트가 필요한 경우 |
| `assets/` | X | 로고, 이미지 등 정적 파일이 있는 경우 |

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

---

## 3. plugin.json 스키마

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

| 필드 | 필수 | 설명 |
|------|------|------|
| `name` | O | kebab-case, 플러그인 고유 식별자 |
| `version` | O | Semantic Versioning (MAJOR.MINOR.PATCH) |
| `description` | O | 영문 1문장 (마켓플레이스 표시용) |
| `author.name` | O | 작성자 이름 |
| `keywords` | 권장 | 검색/분류용 태그 배열 |

---

## 4. 커맨드 라우터 패턴

모든 플러그인은 **단일 진입점** 커맨드를 가진다.

### frontmatter 표준

```yaml
---
name: {plugin-name}
description: "플러그인 설명 (한국어 가능)"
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
| `description` | O | 사용자에게 보이는 설명 |
| `argument-hint` | O | 사용 가능한 서브커맨드 힌트 |
| `allowed-tools` | O | 이 커맨드가 사용하는 도구 목록 |

### 본문 구조

```markdown
# /{plugin-name} Command

{설명}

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

---

## 5. 스킬 작성 표준

### frontmatter 표준

```yaml
---
name: {plugin}-{feature}
description: 이 스킬이 하는 일과 트리거 조건을 설명. "트리거키워드1", "트리거키워드2" 같은 요청에 사용됩니다.
---
```

| 필드 | 필수 | 설명 |
|------|------|------|
| `name` | O | `{plugin}-{feature}` 패턴 |
| `description` | O | 스킬 설명 + 트리거 키워드 포함 |

### description 작성 팁

description은 Claude가 스킬을 자동 매칭하는 데 사용되므로, **트리거가 될 키워드를 자연어로 포함**해야 한다.

```yaml
# 좋은 예
description: 바선생 멘토링 — AI 활용 능력을 코칭합니다. "멘토링해줘", "코칭해줘", "뭘 잘못하고 있는지" 같은 요청에 사용됩니다.

# 나쁜 예
description: 멘토링 스킬
```

### references 구조

| 조건 | 방식 |
|------|------|
| 파일 5개 미만 | `references/` 직하위에 flat 배치 |
| 파일 5개 이상 또는 카테고리 명확 | `references/{category}/` 서브디렉토리 |

---

## 6. 에이전트 작성 표준

에이전트는 서브에이전트로 위임할 복합 작업이 있을 때만 사용한다. 없으면 만들지 않는다.

### frontmatter 표준

```yaml
---
name: {agent-name}
description: "에이전트 역할과 호출 조건을 설명"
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
| `name` | O | 에이전트 식별자 (kebab-case) |
| `description` | O | 역할 설명 |
| `tools` | O | YAML 배열 형식 |
| `model` | O | `sonnet`, `opus`, `haiku` 중 선택 |
| `color` | 권장 | 터미널 표시 색상 |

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

---

## 7. 경로 참조 패턴

### 플러그인 내부 파일

`${CLAUDE_PLUGIN_ROOT}`를 사용한다. 상대 경로나 절대 경로를 쓰지 않는다.

```markdown
# 올바른 예
${CLAUDE_PLUGIN_ROOT}/scripts/convert.py
${CLAUDE_PLUGIN_ROOT}/skills/vibe-sunsang-knowledge/references/common/

# 잘못된 예
./scripts/convert.py
/Users/xxx/plugins/vibe-sunsang/scripts/convert.py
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

## 8. .gitignore 표준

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

## 9. README 템플릿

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
- **문제 해결** — FAQ가 있는 경우

---

## 10. 마켓플레이스 등록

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

## 체크리스트

새 플러그인을 만들 때 확인:

- [ ] `.claude-plugin/plugin.json` 작성 완료
- [ ] `.gitignore` 포함
- [ ] `README.md` 템플릿 순서 준수
- [ ] `commands/{plugin-name}.md` 라우터 작성
- [ ] 모든 스킬 이름이 `{plugin}-{feature}` 패턴
- [ ] 모든 스킬 description에 트리거 키워드 포함
- [ ] 경로 참조에 `${CLAUDE_PLUGIN_ROOT}` 사용
- [ ] 에이전트 tools 필드가 YAML 배열 형식
- [ ] 마켓플레이스 등록은 서브모듈 방식
