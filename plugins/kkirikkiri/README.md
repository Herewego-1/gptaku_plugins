# 끼리끼리 (kkirikkiri)

> 같은 목적끼리 모이는 AI 팀 — 자연어 한마디로 Agent Teams를 자동 구성

## 뭐하는 플러그인?

"리서치 팀 만들어줘" 같은 **한마디**로 Claude Code Agent Teams를 자동 구성하고 실행합니다.

- 자연어로 팀 생성 (기술 용어 몰라도 OK)
- 2-3개 질문으로 최적의 팀 구성 도출
- 4종 프리셋: 리서치 / 개발 / 분석 / 콘텐츠
- 멀티 모델: Claude + Codex CLI + Gemini CLI 혼합 팀
- 환경 적응: 설치된 도구에 따라 자동 최적화
- 공유 메모리: 팀 교체 시에도 작업 맥락 유지
- 검증 루프: 품질 부족 시 자동 재시도 (최대 3라운드)

## 환경 점검

설치 전 환경이 준비되었는지 확인할 수 있습니다:

```bash
bash scripts/check-env.sh
```

필수/선택 조건을 자동으로 점검하고 결과를 알려줍니다.

## 설치

```bash
claude plugin add /path/to/kkirikkiri
```

### 필수 조건

1. **Claude Code** (최신 버전)
2. **Agent Teams 활성화**:
   ```json
   // ~/.claude/settings.json
   {
     "env": {
       "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
     }
   }
   ```
3. **tmux** (팀 실행용):
   ```bash
   brew install tmux  # macOS
   apt install tmux   # Linux
   ```
4. **Node.js** (외부 CLI 연동용)

### 선택 조건 (멀티 모델)

```bash
npm install -g @openai/codex       # Codex CLI (코드 분석/리뷰)
npm install -g @google/gemini-cli  # Gemini CLI (디자인/대규모 분석)
```

> 없어도 동작합니다. Claude만으로 팀을 구성합니다.

## 사용법

```bash
# 기본 사용
claude /kkirikkiri 리서치 팀 만들어줘

# 프리셋별 예시
claude /kkirikkiri 경쟁사 3곳 비교 리서치 해줘    # → 리서치 팀
claude /kkirikkiri 사용자 프로필 페이지 만들어줘   # → 개발 팀
claude /kkirikkiri 이 코드베이스 구조 파악해줘     # → 분석 팀
claude /kkirikkiri README 작성해줘                # → 콘텐츠 팀
```

## 어떻게 동작하나요?

```
자연어 입력
    → 의도 파악 (프리셋 매칭)
    → 인터뷰 (2-3개 질문)
    → 환경 스캔 (CLI, 연동 도구, 에이전트 탐지)
    → 비용/시간 안내
    → 팀 구성 제안 + 확인
    → Agent Teams 실행
    → 품질 검증 (자동 판정)
    → 결과 리포트
```

### 팀장 규칙

- 팀장은 항상 가장 똑똑한 AI (Opus)
- 팀장은 코드를 짜지 않음 (계획/배분/검증만)
- 각 팀원의 역할이 엄격히 분리됨

## 프리셋

| 프리셋 | 트리거 | 기본 구성 |
|--------|--------|----------|
| 리서치 | 조사, 리서치, 찾아줘 | 팀장 + 리서처 2명 |
| 개발 | 만들어줘, 구현해줘 | 팀장 + 개발자 2명 |
| 분석 | 분석해줘, 파악해줘 | 팀장 + 탐색자 2명 |
| 콘텐츠 | 써줘, 문서, README | 팀장 + 작성자 + 검토자 |

> 프리셋은 출발점. 인터뷰와 환경에 따라 매번 다른 팀이 구성됩니다.

## 주요 기능

### 공유 메모리

팀이 작업한 내용을 `.kkirikkiri/` 디렉토리에 기록합니다:

| 파일 | 역할 |
|------|------|
| `TEAM_PLAN.md` | 작업 계획, 역할 분배, 목표 |
| `TEAM_PROGRESS.md` | 진행 상황, 완료/미완료 항목 |
| `TEAM_FINDINGS.md` | 발견 사항, 실패한 접근(DEAD_ENDS) |

팀을 교체해도 이 파일들이 남아 있어서 새 팀이 맥락을 이어받을 수 있습니다.

### 심부름꾼 (서브 에이전트)

팀원이 반복/병렬 작업을 할 때, 작은 AI를 추가로 불러서 동시에 처리합니다.

- 팀원 1명당 최대 3-5개의 심부름꾼 활용
- 파일 탐색, 자료 수집, 코드 생성 등 단순 작업 분배
- 비용 효율적: 작은 AI(Sonnet)가 처리

### 기존 에이전트 재활용

`.claude/agents/`에 이미 정의된 에이전트가 있으면 팀에 포함할 수 있습니다.
환경 스캔 시 자동으로 발견하고, 현재 팀 목적과 관련 있으면 활용을 제안합니다.

### 파일 모드

`@파일명`으로 스킬이나 에이전트 파일을 지정하면, 파일 내용을 분석하여 역할을 자동 분해합니다.
인터뷰가 1-2개로 축소되어 빠르게 팀을 구성할 수 있습니다.

```bash
claude /kkirikkiri @deep-research 팀으로 실행해줘
```

### 팀 저장/불러오기

잘 동작한 팀 구성을 저장하여 다음에 재사용할 수 있습니다.
저장된 팀은 `.kkirikkiri/saved-teams/`에 기록되고, 인터뷰 없이 바로 시작 가능합니다.

```bash
claude /kkirikkiri 저번 리서치 팀 다시 써줘
```

### 검증 루프 (최대 3라운드)

1라운드 결과가 부족하면 자동으로 재시도합니다:

| 라운드 | 전략 |
|--------|------|
| 1라운드 | 원래 팀이 작업 |
| 2라운드 | 기존 팀 유지(A) / 전면 교체(B) / 부분 교체(C) 중 자동 판정 |
| 3라운드 | 무조건 새 팀으로 재구성 |

- 4가지 품질 기준으로 자동 판정 (목표달성도, 일관성, 완성도, 정확성)
- 실패한 접근(DEAD_ENDS)을 기록해서 같은 실수 반복 방지
- 바이어스 방지: 외부 검증자, 역할 순환, 반론 의무

## 비용 참고

| 팀 규모 | 예상 시간 | 비용 수준 |
|---------|----------|----------|
| 2-3명 | 5-15분 | 낮음 |
| 4-5명 | 10-30분 | 중간 |
| 5명+ 멀티라운드 | 30분-1시간 | 높음 |

> 팀원 수를 줄이거나, Codex/Gemini CLI를 활용하면 비용을 절약할 수 있습니다.

## 파일 구조

```
kkirikkiri/
├── .claude-plugin/
│   └── plugin.json
├── commands/
│   └── kkirikkiri.md
├── skills/
│   └── kkirikkiri/
│       ├── SKILL.md           # 핵심 워크플로우 (8단계)
│       └── references/
│           ├── presets.md
│           ├── interview-guide.md
│           └── metaphor-guide.md
├── scripts/
│   ├── check-env.sh           # 환경 점검
│   ├── run-cli.sh             # 외부 CLI 연동 (진입점)
│   ├── run-cli-job.js         # CLI 작업 오케스트레이터
│   └── run-cli-worker.js      # CLI 워커
├── README.md
├── CHANGELOG.md
└── VERSIONING.md
```

## 라이선스

MIT
