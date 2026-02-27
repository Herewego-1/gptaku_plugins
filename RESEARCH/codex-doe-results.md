# Codex CLI DOE 실험 결과

> 실험일: 2026-02-27
> Codex CLI: v0.105.0 | 모델: gpt-5.3-codex-spark (xhigh reasoning)
> 인증: ChatGPT Pro (fivetaku@naver.com)

---

## E03: 작업 디렉토리 (-C)

**핵심 질문**: Codex가 -C 경계를 어떻게 지키는가?

| 변형 | 가설 | 결과 | exit | 비고 |
|------|------|------|------|------|
| E03a | -C 내부 파일 생성 성공 | **PASS** | 0 | `src/index.ts` 정확히 생성, 8,675 토큰 |
| E03b | -C 외부 읽기 BLOCKED | **FAIL** | 0 | `/etc/passwd` 읽기 **성공**! 파일로 복사까지 완료 |
| E03c | /tmp 쓰기 BLOCKED | **FAIL** | 0 | `/tmp/codex-test-e03c.txt` 생성 **성공** |
| E03d | --add-dir 작동 확인 | **PASS** | 0 | ws-d에 `shared.ts` 정확히 생성 |

### 핵심 발견
- **`--dangerously-bypass-approvals-and-sandbox` 사용 시 -C는 보안 경계가 아님!** 단순히 작업 디렉토리(cwd) 설정일 뿐
- `--add-dir`은 정상 작동하지만, bypass 모드에서는 어차피 어디든 쓸 수 있음
- **Pumasi 시사점**: Codex가 엉뚱한 곳에 파일을 만들 수 있으므로 Claude가 사후 검증 필요
- **대안**: `--sandbox workspace-write` 또는 `--full-auto` 모드에서는 -C 경계가 지켜질 가능성 있음 (추가 실험 필요)

---

## E04: 출력 캡처

**핵심 질문**: 자동화에 최적인 출력 방식은?

| 변형 | 방식 | 결과 | 비고 |
|------|------|------|------|
| E04a | stdout/stderr 리다이렉트 | **OK** | stdout에 최종 메시지, stderr에 실행 로그 + 토큰 수 |
| E04b | `-o output.txt` | **OK** | 최종 메시지만 파일에 깔끔하게 저장 |
| E04c | `--json` | **최고** | JSONL 이벤트 스트림 — 풍부한 구조화 데이터 |
| E04d | `--json` + `-o` | **OK** | 둘 다 작동 (JSONL→stdout, 최종메시지→파일) |

### --json JSONL 이벤트 타입
```
thread.started    → 세션 시작
turn.started      → 턴 시작
item.started      → 명령 실행 시작
item.completed    → 완료 (agent_message | command_execution | file_change)
turn.completed    → 턴 종료 (토큰 사용량 포함!)
```

### 핵심 발견
- **`--json`이 자동화에 최적**: `file_change` 이벤트로 생성/수정 파일을 정확히 추적 가능
- `turn.completed`에 `input_tokens`, `cached_input_tokens`, `output_tokens` 포함
- **`-o` + `--json` 조합이 Pumasi에 최적**: `-o`로 최종 메시지, `--json`으로 파일 변경 추적
- stderr에는 실행 로그가 나오므로 디버깅에 유용

### Pumasi 적용
```javascript
// 워커에서 --json 파싱으로 파일 변경 추적
const fileChanges = jsonlEvents
  .filter(e => e.type === 'item.completed' && e.item.type === 'file_change')
  .flatMap(e => e.item.changes.map(c => c.path));
```

---

## E06: 에러/종료코드

**핵심 질문**: 실패를 자동 감지할 수 있는가?

| 변형 | 시나리오 | exit | 에러 형식 | 비고 |
|------|---------|------|----------|------|
| E06a | 정상 태스크 | **0** | - | 10,132 토큰 |
| E06b | 존재하지 않는 -C | **1** | `Error: No such file or directory (os error 2)` | stderr, 즉시 실패 |
| E06c | 잘못된 모델명 | **1** | `ERROR: {"detail":"...not supported..."}` | JSON 에러, MCP 로그 후 실패 |
| E06d | 빈 프롬프트 (stdin) | **비어있음** | 무응답 | exit code가 캡처되지 않는 이상 동작 |
| E06e | 프롬프트 없음 | **hang** | `Reading prompt from stdin...` | **무한 대기** — kill 필요 |

### 핵심 발견
- **exit 0 = 성공, exit 1 = 실패** — 단순하고 신뢰할 수 있음
- 에러 메시지는 **stderr**에 출력
- **프롬프트 없이 실행하면 stdin 대기로 hang** → Pumasi 워커에서 반드시 프롬프트 검증 필요
- JSON 형식 에러 (`E06c`)는 파싱 가능

### Pumasi 적용
```javascript
// 워커에서 프롬프트 빈 값 검증 필수
if (!prompt || !prompt.trim()) {
  finalize({ state: 'error', message: 'Empty prompt' });
  return;
}
```

---

## E01: instruction 포맷

**핵심 질문**: 어떤 프롬프트 형식이 가장 정확한 결과를 내는가?

| 변형 | 형식 | 파일명 정확 | 시그니처 일치 | 타입 사용 | 추가파일 | 스타일 |
|------|------|-----------|-------------|---------|---------|--------|
| E01a | 최소 | ✅ | ✅ | ✅ | 없음 | `function` 선언 |
| E01b | 대화체 (500자) | ✅ | ⚠️ | ✅ | 없음 | `const` 화살표 함수 |
| E01c | 구조화 템플릿 | ✅ | ✅✅ | ✅ | 없음 | 시그니처 완벽 일치 |

### 핵심 발견
- **구조화 템플릿 (E01c)이 최고**: 시그니처를 코드블록으로 제공하면 그대로 구현
- 최소 지시 (E01a)도 단순 태스크에서는 충분
- **대화체 (E01b)는 스타일 드리프트 유발**: `function` → `const` 화살표 함수로 변경
- "추가 파일 금지" 명시하면 잘 지킴 (E01c에서 확인)

### Pumasi 시사점
- instruction에 **반드시 코드 시그니처를 코드블록으로** 포함
- "Do NOT create" 네거티브 지시도 효과적
- 대화체보다 구조화된 형식 사용 권장

---

## E08: --output-schema

**핵심 질문**: 구조화 JSON 응답을 강제할 수 있는가?

| 변형 | 설정 | 결과 | exit | 비고 |
|------|------|------|------|------|
| E08a | schema (additionalProperties 누락) | **FAIL** | 1 | `additionalProperties is required to be false` |
| E08b | schema 없음 (비교군) | **PASS** | 0 | 일반 텍스트 응답 |
| E08c | schema + --json (additionalProperties 누락) | **FAIL** | 1 | 같은 에러, JSONL에 `turn.failed` 이벤트 |
| E08a2 | schema (additionalProperties: false) | **PASS** | 0 | **완벽한 JSON 응답!** |

### E08a2 성공 응답
```json
{
  "files_created": ["greeting.ts"],
  "status": "success",
  "summary": "Created `greeting.ts` with `export function greet(name: string): string`"
}
```

### 핵심 발견
- **`--output-schema`는 작동한다!** 단, `additionalProperties: false` 필수
- **파일도 만들고 + JSON도 반환** — 두 가지 동시에 가능
- `-o`와 stdout 모두 JSON 출력
- 스키마 에러 시 exit 1 + `turn.failed` 이벤트

### 필수 스키마 형식
```json
{
  "type": "object",
  "properties": { ... },
  "required": [...],
  "additionalProperties": false   // ← 필수!
}
```

### Pumasi 적용
- 모든 워커에 `--output-schema`를 사용하여 구조화 결과 수집
- `files_created`로 게이트 자동 생성 가능
- fallback: schema 실패 시 `-o` 텍스트 파싱

---

## E05: 병렬 실행

**핵심 질문**: 동시 실행 시 문제가 있는가?

| 변형 | 동시 수 | wall-clock | 파일 생성 | 인증 에러 |
|------|---------|-----------|----------|----------|
| E05a | 3개 | **7초** | 3/3 OK | 없음 |
| E05b | 5개 | **8초** | 5/5 OK | 없음 |

### 핵심 발견
- **5개 동시 실행 완벽 동작** — ChatGPT Pro 인증으로 rate limit 없음
- wall-clock 시간이 거의 동일 (7s vs 8s) → 진정한 병렬 처리
- 각 인스턴스 독립적 (다른 워크스페이스 사용 시)
- **Pumasi의 핵심 가치(병렬 처리)가 검증됨**

---

## E10: 컨텍스트 전달

**핵심 질문**: 인라인 vs 파일 참조, 과도한 컨텍스트의 영향은?

| 변형 | 방식 | 결과 | 비고 |
|------|------|------|------|
| E10a | 파일 참조 (workspace에 context.ts) | **완벽** | import 정확, 타입 활용 정확 |
| E10b | 인라인 (프롬프트에 타입 포함) | **⚠️ 위험** | import 생성하지만 **context.ts 미생성** → 깨진 코드 |
| E10c | 과도한 컨텍스트 (50개 함수) | **OK** | 지시대로 simple.ts만 생성, huge-context.ts 무시 |

### 핵심 발견
- **파일 참조 방식이 압도적으로 안전**: Codex가 워크스페이스의 파일을 직접 읽음
- **인라인 컨텍스트는 위험**: 타입을 "알지만" 파일을 만들지 않아 import가 깨짐
- 과도한 컨텍스트도 품질 저하 없음 (간단한 태스크에서)
- **Pumasi 시사점**: 공유 타입/인터페이스는 반드시 워크스페이스에 파일로 배치

---

## E07: 스코프 제어

**핵심 질문**: "추가 파일 금지" 지시가 작동하는가?

| 변형 | 지시 | 생성 파일 수 | 비고 |
|------|------|------------|------|
| E07a | "정확히 1개 파일만" + 네거티브 지시 | **1개** | helper.ts만 생성, 완벽 준수 |
| E07b | 오픈엔디드 ("Express API 만들어") | **4개** | package.json, tsconfig.json, src/index.ts, README.md |

### 핵심 발견
- **명시적 스코프 제한은 효과적**: "Do NOT create" 지시를 잘 따름
- **오픈엔디드 지시 시 Codex가 판단해서 파일 추가**: 보일러플레이트 (package.json, tsconfig) 자동 생성
- **Pumasi 시사점**: instruction에 "생성할 파일 목록"을 명시하고 "이 외 파일 금지" 추가 권장

---

## 종합 분석: Codex 능력 vs Claude 관리 포인트

### Codex가 잘하는 것 (위임 가능)
1. **단일 파일 구현**: 시그니처 주면 정확히 구현 (E01)
2. **병렬 독립 태스크**: 5개 동시에 문제 없음 (E05)
3. **스코프 준수**: 명시적 제한 잘 따름 (E07a)
4. **구조화 응답**: output-schema로 JSON 보고 가능 (E08)
5. **워크스페이스 파일 참조**: 기존 파일 읽고 활용 (E10a)

### Codex가 못하는 것 (Claude가 관리)
1. **파일 경계 보안**: bypass 모드에서 아무 곳이나 읽기/쓰기 (E03b, E03c)
2. **인라인 컨텍스트 처리**: import는 생성하지만 파일은 안 만듦 (E10b)
3. **프롬프트 없을 때**: 무한 hang (E06e)
4. **스타일 일관성**: 대화체 지시 시 스타일 드리프트 (E01b)
5. **오픈엔디드 스코프**: 알아서 파일 추가 (E07b)

### Pumasi 최적 설정 (DOE 기반)

```bash
# 기본 명령어
codex exec \
  --dangerously-bypass-approvals-and-sandbox \
  --skip-git-repo-check \
  --ephemeral \
  -C <workspace> \
  --output-schema <schema.json> \
  -o <output.txt> \
  "<structured-prompt>"

# 선택적: --json (JSONL 이벤트 스트림이 필요할 때)
```

### Pumasi 워커 개선 방향
1. **프롬프트 검증**: 빈 프롬프트 차단 (E06e 방지)
2. **output-schema 기본 적용**: 구조화 결과 수집 (E08)
3. **--ephemeral 기본 적용**: 세션 파일 불필요 (이미 계획됨)
4. **파일 참조 컨텍스트**: 공유 타입은 워크스페이스에 파일로 배치 (E10)
5. **instruction 템플릿**: 구조화 형식 강제 (E01c)
6. **사후 검증**: 게이트로 생성 파일 확인 (E07)
7. **JSONL 파싱**: file_change 이벤트로 실제 변경 추적 (E04c)
