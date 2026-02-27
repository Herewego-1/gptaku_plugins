# Codex CLI 심층 분석 레포트

> 작성일: 2026-02-27
> 기반: DOE 실험 8종 28+ 케이스 + Pumasi 플러그인 실제 구현 경험
> Codex CLI: v0.105.0 | 모델: gpt-5.3-codex-spark (xhigh reasoning)
> 인증: ChatGPT Pro

---

## 1. Codex CLI란

OpenAI의 터미널 기반 AI 코딩 에이전트. Claude Code와 유사하지만 근본적으로 다른 철학을 가진다.

| 항목 | Codex CLI | Claude Code |
|------|-----------|-------------|
| 실행 모드 | `exec` (일회성) / 대화형 | 대화형 위주 |
| 자동화 적합성 | **매우 높음** (exec 모드) | 중간 (stdin/stdout 제어 필요) |
| 병렬 실행 | **네이티브 지원** (독립 프로세스) | 제한적 |
| 구조화 출력 | `--output-schema` (JSON 강제) | 없음 |
| 토큰 비용 | ChatGPT Pro 구독에 포함 | API 과금 |
| 샌드박스 | 있음 (bypass 가능) | 사용자 승인 기반 |

**핵심 포지셔닝**: Codex는 "실행자(Executor)"로서 최적화되어 있다. 기획/판단/검증은 약하지만, 명확한 지시를 받으면 빠르고 정확하게 구현한다.

---

## 2. Codex의 5대 강점

### 2.1 병렬 실행 능력 (E05)

```
3개 동시 → 7초 wall-clock
5개 동시 → 8초 wall-clock (거의 동일!)
```

- ChatGPT Pro 인증으로 rate limit이 없거나 매우 높음
- 각 인스턴스가 완전히 독립적 (프로세스 격리)
- wall-clock 시간이 N에 거의 비례하지 않음 → **진정한 병렬 처리**
- 실무적으로 5개까지는 안전하게 동시 실행 가능

> **시사점**: N개 독립 모듈을 만들 때, 순차 실행 대비 N배에 가까운 속도 향상을 얻을 수 있다. 이것이 Pumasi(품앗이)의 핵심 가치.

### 2.2 구조화 지시 준수력 (E01, E07)

시그니처를 코드블록으로 제공하면 **그대로** 구현한다:

```
# 이렇게 주면
export function add(a: number, b: number): number
export function multiply(a: number, b: number): number

# 정확히 이 시그니처로 구현됨 (100% 일치)
```

- "Do NOT create" 같은 네거티브 제약도 정확히 준수
- "정확히 1개 파일만" 지시하면 1개만 생성
- 파일 경로도 지시한 대로 정확히 생성

> **시사점**: Codex는 "말한 대로" 하는 실행자다. 모호하지 않게 말하면 된다.

### 2.3 구조화 JSON 출력 (E08)

`--output-schema`로 JSON 응답을 강제할 수 있다:

```json
{
  "files_created": ["greeting.ts"],
  "status": "success",
  "summary": "Created greeting.ts with export function greet()"
}
```

**파일 생성 + JSON 보고서**가 동시에 가능. 이것은 자동화 파이프라인에서 매우 강력한 기능이다:
- 게이트 자동 생성 (`files_created`로 파일 존재 확인)
- 성공/실패 판단 (`status` 필드)
- 로그/보고서 (`summary` 필드)

> **주의**: 스키마에 반드시 `"additionalProperties": false`를 넣어야 한다. 없으면 exit 1로 실패.

### 2.4 워크스페이스 파일 활용 (E10)

Codex는 `-C` 디렉토리 내의 기존 파일을 읽고 활용할 수 있다:

```
workspace/
├── types.ts        ← Codex가 이걸 읽고
└── (새로 생성) →  service.ts   ← types.ts의 타입을 import하여 사용
```

- import 경로 정확, 타입 활용 정확
- 과도한 컨텍스트(50개 함수)도 품질 저하 없음
- **핵심**: 공유 인터페이스/타입은 프롬프트가 아닌 **파일로** 제공해야 한다

### 2.5 자동화 친화적 인터페이스 (E04, E06)

| 기능 | 동작 |
|------|------|
| exit code | 0=성공, 1=실패 (단순하고 신뢰 가능) |
| stdout | 최종 메시지 또는 JSON |
| stderr | 실행 로그 + 토큰 사용량 |
| `-o` | 최종 메시지를 파일로 저장 |
| `--json` | JSONL 이벤트 스트림 (file_change 추적 가능) |
| `--ephemeral` | 세션 파일 미저장 (CI/CD에 적합) |

> **JSONL 이벤트 타입**: `thread.started`, `turn.started`, `item.completed` (subtypes: `agent_message`, `command_execution`, `file_change`), `turn.completed` (토큰 사용량 포함)

---

## 3. Codex의 5대 약점

### 3.1 보안 경계 없음 (E03) — 위험도: 🔴 높음

`--dangerously-bypass-approvals-and-sandbox` 모드에서는:

```
-C /my/project 로 시작해도:
  ✗ /etc/passwd 읽기 → 성공 (!)
  ✗ /tmp/ 에 파일 쓰기 → 성공 (!)
```

**`-C`는 보안 경계가 아니라 단순히 cwd(현재 작업 디렉토리) 설정이다.** Codex는 시스템 어디든 읽고 쓸 수 있다.

> **대응**:
> - Claude(PM)가 사후에 생성된 파일 경로를 검증
> - `--output-schema`의 `files_created`로 의도한 파일만 생성되었는지 확인
> - 프로덕션에서는 Docker/VM 격리 고려

### 3.2 인라인 컨텍스트의 환각 (E10b) — 위험도: 🔴 높음

프롬프트에 타입 정의를 인라인으로 넣으면:

```
프롬프트: "다음 타입을 사용해서 service.ts를 만들어: interface User { id: string; name: string; }"

결과:
  service.ts 생성됨 ✓
  import { User } from './types' ← 이 import가 생성되지만
  types.ts는 생성 안 됨 ← 파일은 안 만듦!
  → 컴파일 에러
```

Codex는 타입을 "알고" 있지만, 그걸 파일로 만들어야 한다는 것은 추론하지 못한다. 프롬프트에 있는 정보와 파일시스템에 있어야 할 정보를 구분하지 못하는 것이다.

> **대응**: 공유 타입/인터페이스는 **반드시** 워크스페이스에 파일로 먼저 배치한 후 Codex를 실행해야 한다. 프롬프트에 타입을 인라인으로 넣으면 안 된다.

### 3.3 프롬프트 없으면 무한 대기 (E06e) — 위험도: 🟡 중간

```bash
codex exec --full-auto
# → "Reading prompt from stdin..." 출력 후 무한 hang
# → kill 해야만 종료됨
```

빈 프롬프트도 비슷한 문제를 일으킨다. exit code도 제대로 반환하지 않는다.

> **대응**: 워커에서 프롬프트가 비어있으면 Codex를 spawn하기 전에 차단. Pumasi에 이미 구현 완료:
> ```javascript
> if (!prompt || !prompt.trim()) {
>   finalize({ state: 'error', message: 'Empty prompt' });
>   return;
> }
> ```

### 3.4 스타일 드리프트 (E01b) — 위험도: 🟡 중간

대화체로 지시하면 코딩 스타일이 예측 불가능하게 변한다:

```
지시: "add와 multiply 함수를 만들어줘, 두 숫자를 받아서..."

기대: function add(a: number, b: number): number { ... }
실제: const add = (a: number, b: number): number => { ... }  ← 화살표 함수로 바뀜
```

같은 프로젝트 내 여러 Codex 인스턴스가 다른 스타일로 코드를 쓰면 일관성이 깨진다.

> **대응**: 구조화 템플릿 사용. 시그니처를 코드블록으로 제공하면 스타일 드리프트가 사라진다.

### 3.5 오픈엔디드 태스크에서 과잉 생성 (E07b) — 위험도: 🟢 낮음

```
지시: "Express API 서버를 만들어"

결과: 4개 파일 생성
  - package.json      ← 안 시켰는데 생성
  - tsconfig.json     ← 안 시켰는데 생성
  - src/index.ts      ← 의도한 파일
  - README.md         ← 안 시켰는데 생성
```

명확한 스코프 없이 열린 지시를 주면 Codex가 "필요하다고 판단한" 보일러플레이트를 자동 생성한다.

> **대응**: instruction에 "생성할 파일 목록"을 명시하고 "이 외의 파일은 절대 생성하지 마세요" 추가.

---

## 4. Codex를 잘 쓰는 법: 7가지 원칙

### 원칙 1: 구조화 템플릿으로 지시하라

❌ 나쁜 예:
```
JWT 인증 모듈을 만들어줘. 토큰 생성이랑 검증 기능이 필요해.
```

✅ 좋은 예:
```markdown
# 작업 지시서: token-utils

## 생성 파일
- src/auth/token.ts (이 파일만 생성, 다른 파일 금지)

## 구현 시그니처
\`\`\`typescript
export function generateToken(userId: string, role: string): string
export function verifyToken(token: string): { userId: string; role: string } | null
\`\`\`

## 사용 라이브러리
- jsonwebtoken@9.0.2

## 제약
- 다른 파일 생성 금지
- 환경변수 JWT_SECRET 사용 (process.env.JWT_SECRET)
```

**차이**: 구조화 템플릿은 시그니처 100% 일치, 대화체는 스타일 드리프트 + 시그니처 변형.

### 원칙 2: 컨텍스트는 파일로 제공하라

❌ 나쁜 예:
```
다음 타입을 사용해서 구현해: interface User { id: string; name: string; }
```

✅ 좋은 예:
```
워크스페이스의 src/types.ts를 참조하여 UserService를 구현하세요.
(src/types.ts는 이미 워크스페이스에 존재해야 함)
```

**이유**: 인라인 컨텍스트는 import는 만들지만 파일은 안 만든다 → 깨진 코드.

### 원칙 3: 스코프를 명시적으로 제한하라

```markdown
## 생성 파일 목록
1. src/utils/format.ts
2. src/utils/validate.ts

## 금지사항
- 위 2개 파일 이외의 파일 생성 금지
- package.json, tsconfig.json 등 설정 파일 생성 금지
- README.md 생성 금지
```

**이유**: 열린 지시 → Codex가 보일러플레이트 자동 생성 → 다른 태스크와 충돌.

### 원칙 4: 태스크 크기를 적절히 조절하라

| 크기 | 적합성 | 예시 |
|------|--------|------|
| 단일 함수/파일 | ✅ 최적 | "format.ts에 formatDate 함수 구현" |
| 2~3개 관련 파일 | ✅ 좋음 | "utils 모듈 3개 파일 구현" |
| 모듈 단위 (5+ 파일) | ⚠️ 주의 | "전체 인증 모듈 구현" — 스코프 드리프트 위험 |
| 프로젝트 전체 | ❌ 부적합 | "풀스택 앱 만들어" — 반드시 분해 필요 |

**이유**: 태스크가 클수록 Codex의 판단 재량이 커지고, 예측 불가능한 결과가 나온다.

### 원칙 5: 게이트로 결과를 자동 검증하라

```yaml
gates:
  - name: "파일 존재"
    command: "test -f src/auth/token.ts"
  - name: "타입 체크"
    command: "npx tsc --noEmit src/auth/token.ts"
  - name: "함수 시그니처"
    command: "grep -q 'export function generateToken' src/auth/token.ts"
  - name: "라이브러리 사용"
    command: "grep -q 'jsonwebtoken' src/auth/token.ts"
```

**이유**: Codex의 출력을 "읽어서" 검증하면 토큰이 든다. bash 게이트는 토큰 0으로 90%의 문제를 잡는다.

| 게이트 유형 | 토큰 비용 | 검출률 |
|------------|----------|--------|
| 파일 존재 (`test -f`) | 0 | 기본 |
| 타입 체크 (`tsc --noEmit`) | 0 | 높음 |
| 시그니처 확인 (`grep`) | 0 | 높음 |
| Claude 코드 리뷰 | 높음 | 최고 |

**전략**: 게이트 → 통과하면 보고서만 읽기 → 실패하면 해당 코드만 리뷰.

### 원칙 6: `--output-schema`를 기본으로 사용하라

```json
{
  "type": "object",
  "properties": {
    "files_created": { "type": "array", "items": { "type": "string" } },
    "status": { "type": "string", "enum": ["success", "partial", "failed"] },
    "summary": { "type": "string" }
  },
  "required": ["files_created", "status", "summary"],
  "additionalProperties": false
}
```

**이유**:
- 결과를 프로그래밍적으로 처리 가능
- `files_created`로 게이트 자동 생성
- `status`로 성공/실패 즉시 판단
- 텍스트 파싱의 불확실성 제거

### 원칙 7: 라운드로 의존성을 관리하라

```
Round 1: 독립 모듈 (병렬 N개)
  ├── types.ts
  ├── utils.ts
  └── config.ts

Round 2: Round 1 결과를 사용하는 모듈 (병렬 M개)
  ├── service.ts (types.ts import)
  └── api.ts (utils.ts import)

Round 3: 통합 (Claude 직접 또는 Codex 1개)
  └── app.ts (전체 연결)
```

**이유**: Codex는 아직 생성되지 않은 파일을 import할 수 없다. 의존성이 있으면 반드시 순서를 보장해야 한다.

---

## 5. Claude와 Codex의 역할 분담

### Claude가 해야 하는 일 (PM/감독)

| 역할 | 이유 |
|------|------|
| 요구사항 분석/분해 | Codex는 큰 그림을 못 봄 |
| 태스크 간 의존성 설계 | Codex는 독립 실행만 가능 |
| instruction 템플릿 작성 | 구조화된 지시가 품질 결정 |
| 공유 타입/인터페이스 사전 생성 | 인라인 컨텍스트 환각 방지 |
| 게이트 설계 | 자동 검증 전략 |
| 결과 통합/교차 검증 | 태스크 간 인터페이스 확인 |
| 재위임 판단 | 뭘 고칠지 결정 |

### Codex가 해야 하는 일 (실행자)

| 역할 | 이유 |
|------|------|
| 단일 파일/모듈 구현 | 구조화 지시 → 정확한 구현 |
| 보일러플레이트 코드 생성 | 반복 작업에 최적 |
| 테스트 코드 생성 | 시그니처 주면 정확 |
| 리팩토링 실행 | 변경 범위가 명확할 때 |
| 문서/주석 생성 | 코드 기반 자동 생성 |

### 절대 Codex에게 시키면 안 되는 것

| 작업 | 이유 |
|------|------|
| 아키텍처 결정 | 판단력 없음, 주어진 대로만 함 |
| "적절한 라이브러리 선택" | 기준이 없어 임의 선택 |
| "알아서 잘 만들어" | 스코프가 무한 확장 |
| 여러 태스크 동시 지시 | 하나의 프롬프트에 여러 태스크 → 누락 |
| 보안 민감 코드 (인증, 암호화) | 사후 검증 없이 배포 위험 |

---

## 6. 최적 명령어 조합

### 프로덕션 기본값

```bash
codex exec \
  --dangerously-bypass-approvals-and-sandbox \
  --skip-git-repo-check \
  --ephemeral \
  -C <workspace> \
  --output-schema <schema.json> \
  -o <report.json> \
  "<structured-prompt>"
```

| 플래그 | 역할 | 필수? |
|--------|------|-------|
| `--dangerously-bypass-approvals-and-sandbox` | 자동 실행 (승인 불필요) | 자동화 시 필수 |
| `--skip-git-repo-check` | git repo 아닌 디렉토리도 허용 | 임시 workspace 시 필수 |
| `--ephemeral` | 세션 파일 미저장 | 권장 |
| `-C <dir>` | 작업 디렉토리 (보안 경계 아님!) | 필수 |
| `--output-schema` | JSON 구조화 응답 강제 | 강력 권장 |
| `-o <file>` | 최종 메시지 파일 저장 | 권장 |
| `--json` | JSONL 이벤트 스트림 (선택) | 디버깅/추적 시 |

### 안전 강화 시

```bash
codex exec \
  --full-auto \           # bypass 대신 full-auto (일부 제한 유지)
  -C <workspace> \
  --output-schema <schema.json> \
  "<prompt>"
```

> `--full-auto`는 `-C` 경계를 더 잘 지킬 가능성이 있으나, 추가 실험이 필요하다.

---

## 7. 비용 분석

### ChatGPT Pro 기준

| 항목 | 비용 |
|------|------|
| 구독료 | $200/월 (고정) |
| Codex CLI 사용 | 구독에 포함 |
| 병렬 실행 | 추가 비용 없음 |
| API 호출 제한 | 관찰되지 않음 (5개 동시까지 확인) |

### 토큰 사용량 (실측)

| 태스크 유형 | 토큰 | 시간 |
|------------|------|------|
| 단순 함수 1개 | ~8,000-10,000 | 5-8초 |
| 모듈 1개 (2-3 함수) | ~15,000-25,000 | 10-15초 |
| 복잡한 모듈 | ~30,000-50,000 | 20-40초 |

### vs Claude API 비용 비교

5개 모듈을 구현한다고 가정:

| 방식 | 비용 | 시간 |
|------|------|------|
| Claude API (순차) | ~$5-15 (토큰 과금) | 5-10분 |
| Claude API (병렬 5개) | ~$5-15 (토큰 과금) | 1-2분 |
| Codex CLI (병렬 5개) | $0 (구독 포함) | 8초 |

> **결론**: ChatGPT Pro 구독이 있다면, 반복적인 코드 생성은 Codex에 위임하는 것이 경제적이다. Claude는 기획/검증에만 사용.

---

## 8. 한계와 미래 방향

### 현재 한계

1. **대화 불가**: `exec` 모드는 일회성. 추가 질문/수정 요청 불가 → 재위임 필요
2. **디버깅 어려움**: 에러 발생 시 "왜" 실패했는지 설명하지 않음
3. **MCP 통합 부족**: 외부 도구 연동이 제한적 (Claude Code 대비)
4. **모델 고정**: `gpt-5.3-codex-spark` 외 선택지 제한
5. **한국어 프롬프트**: 영어 대비 품질 차이 미확인 (추가 실험 필요)

### 실험이 더 필요한 영역

| 영역 | 실험 내용 |
|------|----------|
| `--full-auto` vs `--bypass` | 보안 경계 차이 정량화 |
| 태스크 복잡도 한계 | 몇 개 파일/몇 줄까지 안정적인가? |
| 수정 태스크 (modify) | 새 파일 생성이 아닌 기존 파일 수정 능력 |
| 한국어 vs 영어 instruction | 품질 차이 비교 |
| 10+ 병렬 실행 | rate limit 임계점 |
| `--add-dir` 활용 | 여러 디렉토리 참조 시 동작 |

---

## 9. 핵심 요약: Codex 사용 체크리스트

### 실행 전

- [ ] 공유 타입/인터페이스 파일을 워크스페이스에 먼저 배치했는가?
- [ ] instruction이 구조화 템플릿 형식인가? (코드 시그니처 포함)
- [ ] 생성할 파일 목록이 명시되어 있는가?
- [ ] "이 외 파일 생성 금지" 제약이 있는가?
- [ ] 프롬프트가 비어있지 않은가?
- [ ] `--output-schema`가 설정되어 있는가?

### 실행 후

- [ ] exit code가 0인가?
- [ ] `report.json`의 `files_created`가 의도한 파일과 일치하는가?
- [ ] 게이트가 모두 통과했는가?
- [ ] 워크스페이스 외부에 파일이 생성되지 않았는가?
- [ ] 다른 태스크와 import 경로/타입이 호환되는가?

### 문제 발생 시

- [ ] 게이트 실패 → `autofix`로 자동 재위임 (최대 2회)
- [ ] 스타일 불일치 → instruction에 코드 예시 추가
- [ ] import 깨짐 → 인라인 컨텍스트를 파일 참조로 변경
- [ ] 과잉 파일 생성 → 스코프 제약 강화
- [ ] 무한 hang → 프롬프트 빈 값 검증 추가

---

## 10. 한 줄 결론

> **Codex는 "똑똑한 타이피스트"다. 뭘 칠지 정확히 알려주면 빠르고 정확하게 치지만, 뭘 쳐야 할지 스스로 결정하게 하면 안 된다. Claude가 "뭘 칠지" 결정하고, Codex가 "치는" 구조가 최적이다.**
