# 발견 사항 & 공유 자료

## 플러그인 메타데이터 요약 (marketplace.json + README 기반)

### 1. kkirikkiri (끼리끼리)
- **category**: productivity
- **description**: 자연어 한마디로 AI 에이전트 팀 구성
- **descriptionEn**: Auto-compose AI agent teams from natural language
- **version**: 0.7.0 (README 참조)
- **repo**: https://github.com/fivetaku/kkirikkiri
- **installCommand**: /plugin install kkirikkiri
- **tags**: [agent-teams, multi-agent, team-builder, orchestration, korean, codex, gemini]
- **featured**: true (대표 플러그인)
- **핵심기능**: 4종 프리셋(리서치/개발/분석/콘텐츠), 공유메모리, 멀티모델팀, 검증루프(3라운드), 심부름꾼, 팀 저장/불러오기
- **요구사항**: Claude Code, Agent Teams 활성화, tmux, Node.js / 선택: Codex CLI, Gemini CLI

### 2. pumasi (품앗이)
- **category**: development
- **description**: Claude PM + Codex CLI 병렬 코딩 오케스트레이션
- **descriptionEn**: Parallel coding orchestration — Claude as PM, Codex CLI as parallel developers
- **version**: (README에 명시 없음, 확인 필요)
- **repo**: https://github.com/fivetaku/gptaku-plugins (모노레포 내)
- **installCommand**: /plugin install pumasi
- **tags**: [codex, parallel, orchestration, multi-agent, delegation, pumasi]
- **featured**: false
- **핵심기능**: 7단계 워크플로우(기획→분석→설정→실행→모니터링→검증→통합), N개 병렬 Codex 실행, 동적 게이트 검증, 라운드 기반 의존성
- **요구사항**: Claude Code CLI, Codex CLI, Node.js 18+

### 3. show-me-the-prd
- **category**: productivity
- **description**: 바이브코더를 위한 인터뷰 기반 PRD 생성기
- **descriptionEn**: Interview-driven PRD generator for vibe coders — from one sentence to 4 design documents
- **version**: (README에 명시 없음)
- **repo**: https://github.com/fivetaku/gptaku-plugins
- **installCommand**: /plugin install show-me-the-prd
- **tags**: [prd, product-requirements, vibe-coding, interview, design-document, planning]
- **featured**: true
- **핵심기능**: 5-6번 인터뷰로 4종 문서(PRD/데이터모델/Phase분리/프로젝트스펙), 실시간 웹 리서치, 복잡도 안내
- **요구사항**: Claude Code CLI / 권장: docs-guide, deep-research

### 4. deep-research
- **category**: productivity
- **description**: AI 기반 멀티에이전트 딥리서치 시스템
- **descriptionEn**: AI-powered deep research with multi-agent source verification and structured reports
- **version**: (README에 명시 없음)
- **repo**: https://github.com/fivetaku/gptaku-plugins
- **installCommand**: /plugin install deep-research
- **tags**: [research, deep-research, multi-agent, citations, source-verification, academic]
- **featured**: false
- **핵심기능**: 7단계 파이프라인, 멀티에이전트 병렬 검색, 소스 품질 등급(A-E), 할루시네이션 방지, 세션 관리
- **요구사항**: Claude Code CLI, WebSearch / 권장: Firecrawl, Google Search MCP

### 5. docs-guide
- **category**: development
- **description**: 공식문서를 가져와서 정확하게 설명해주는 플러그인
- **descriptionEn**: Fetch and explain official documentation for any library/framework using llms.txt pattern
- **version**: (README에 명시 없음)
- **repo**: https://github.com/fivetaku/gptaku-plugins
- **installCommand**: /plugin install docs-guide
- **tags**: [documentation, llms-txt, official-docs, guide]
- **featured**: true
- **핵심기능**: 68개+ 라이브러리 공식문서 지원, llms.txt 패턴, 버전 자동 감지, 출처 URL 표시
- **요구사항**: Claude Code CLI

### 6. git-teacher (바르다 깃선생)
- **category**: education
- **description**: 비개발자도 Git/GitHub를 쓸 수 있게 해주는 플러그인
- **descriptionEn**: Git/GitHub onboarding for non-developers using cloud folder analogy
- **version**: (README에 명시 없음)
- **repo**: https://github.com/fivetaku/gptaku-plugins
- **installCommand**: /plugin install git-teacher
- **tags**: [git, github, onboarding, beginner, korean, education]
- **featured**: false
- **핵심기능**: Google Drive 비유로 설명, 5단계(준비→폴더→저장→올리기→검토), 자연어 명령
- **요구사항**: Claude Code CLI

### 7. vibe-sunsang (바선생)
- **category**: education
- **description**: 바이브코더를 위한 AI 멘토 에이전트
- **descriptionEn**: AI mentor agent for vibe coders — conversation analysis and growth coaching
- **version**: (README에 명시 없음)
- **repo**: https://github.com/fivetaku/gptaku-plugins
- **installCommand**: /plugin install vibe-sunsang
- **tags**: [mentor, growth, coaching, retrospective, vibe-coding, korean, education]
- **featured**: false
- **핵심기능**: JSONL→Markdown 변환, 4가지 멘토링 모드, 성장 리포트, 워크스페이스 유형(Builder/Explorer/Designer/Operator), 5단계 레벨 시스템
- **요구사항**: Claude Code CLI, Python 3.8+

---

## README 원본 위치 (콘텐츠 작성 시 참조)

| 플러그인 | README 경로 |
|---------|------------|
| kkirikkiri | /Users/chulrolee/gptaku_plugins/plugins/kkirikkiri/README.md |
| pumasi | /Users/chulrolee/gptaku_plugins/plugins/pumasi/README.md |
| show-me-the-prd | /Users/chulrolee/gptaku_plugins/plugins/show-me-the-prd/README.md |
| deep-research | /Users/chulrolee/gptaku_plugins/plugins/deep-research/README.md |
| docs-guide | /Users/chulrolee/gptaku_plugins/plugins/docs-guide/README.md |
| git-teacher | /Users/chulrolee/gptaku_plugins/plugins/git-teacher/README.md |
| vibe-sunsang | /Users/chulrolee/gptaku_plugins/plugins/vibe-sunsang/README.md |

마켓플레이스: /Users/chulrolee/gptaku_plugins/.claude-plugin/marketplace.json

---

# DEAD_ENDS (시도했으나 실패한 접근)

(실패한 접근을 기록하여 같은 실수를 반복하지 않도록)
