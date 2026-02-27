---
provider: "gemini"
agent_role: "writer"
model: "gemini-3-pro-preview"
files:
  - "/Users/chulrolee/camp-1/README.md"
  - "/Users/chulrolee/camp-1/.claude/skills/day1-onboarding/SKILL.md"
  - "/Users/chulrolee/camp-1/.claude/skills/day1-onboarding/references/block0-setup.md"
timestamp: "2026-02-25T04:12:16.637Z"
---

[BLOCKED] File '/Users/chulrolee/camp-1/README.md' is outside the working directory. Only files within the project are allowed.

[BLOCKED] File '/Users/chulrolee/camp-1/.claude/skills/day1-onboarding/SKILL.md' is outside the working directory. Only files within the project are allowed.

[BLOCKED] File '/Users/chulrolee/camp-1/.claude/skills/day1-onboarding/references/block0-setup.md' is outside the working directory. Only files within the project are allowed.

IMPORTANT: After completing the task, write a WORK SUMMARY to: /Users/chulrolee/gptaku_plugins/.omc/prompts/council-gemini-response.md
Include: what was done, files modified/created, key decisions made, and any issues encountered.
The summary is for the orchestrator to understand what changed - actual work products should be created directly.

# Camp-1 커리큘럼 재설계 토론

## 배경
비개발자를 위한 Claude Code 7일 캠프 커리큘럼(camp-1)을 재설계하려 한다.
현재 커리큘럼은 개발자가 만들어서 비개발자에게 갭이 크다.

## 현재 구조 (camp-1)
- Day 1: 클코 설치 + 7개 핵심 기능 한번에 소개 (CLAUDE.md, Skill, MCP, Subagent, Agent Teams, Hook, Plugin)
- Day 2: MCP 딥다이브 (개념~서버 설치~Plugin MCP) + Context Sync 스킬 만들기
- Day 4: session-wrap 스킬 만들기 + 세션 분석
- Day 5: tweet/youtube fetch + content digest 스킬 만들기
- Day 6: PRD 제출
- Day 3, 7: 미구현

## 현재 문제점
1. Day1에 7개 기능을 한번에 소개하는 건 비개발자에게 과함 (Hook, Plugin 등은 첫날에 불필요)
2. Day2에 MCP 딥다이브는 비개발자에게 불필요 — 대부분 기존 MCP 서버를 가져다 쓰지 직접 만들지 않음
3. 클코 안에서 클코 설치 가이드하는 아이러니 (스킬을 쓰려면 클코가 이미 설치되어 있어야 함)
4. 스킬 네이밍이 day1/day2 형식으로 직관적이지 않음
5. 스킬 "만들기"가 너무 일찍 등장 — 먼저 "쓰기"를 충분히 경험해야 함

## 재설계 방향성 (합의된 사항)
- MCP는 비개발자에게 직접 가르치지 않고, 스킬 래퍼로 숨긴다 (토큰 효율화)
- 스킬/서브에이전트/팀 중심으로 커리큘럼 구성
- 체험 → 이해 → 만들기 순서
- Chapter 기반 네이밍 (day1/day2 대신)
- 클코 설치는 별도 가이드/앱으로 분리
- 플러그인 형태로 배포 (CCPS v2.0 준수)

## 질문
1. 비개발자용 Claude Code 캠프의 최적 챕터 구조와 순서는?
2. 각 챕터에서 다뤄야 할 핵심 주제와 실습은?
3. "체험 → 이해 → 만들기" 학습 곡선을 어떻게 설계하면 좋을까?
4. 기존 camp-1의 좋은 부분(STOP PROTOCOL, Quiz-First 등)을 어떻게 살릴까?
5. 플러그인 이름과 챕터 네이밍 컨벤션 제안?
6. GPTaku 생태계의 다른 플러그인(git-teacher, vibe-sunsang, docs-guide, deep-research, pumasi)과의 시너지?
