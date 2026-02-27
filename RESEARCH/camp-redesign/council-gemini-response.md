---
provider: "gemini"
agent_role: "writer"
model: "gemini-3-pro-preview"
prompt_id: "8714d930"
timestamp: "2026-02-25T04:13:46.035Z"
---

I will read `PLUGIN_STANDARD.md` to understand the CCPS v2.0 requirements and `.omc/prompts/codex-prompt-camp-1-65b247be.md` to gather more context on the previous camp structure.
I will write the redesigned curriculum proposal to `ideation/40-blueprints/camp-1-redesign.md`.
Camp-1(비개발자를 위한 Claude Code 캠프) 커리큘럼 재설계 제안서를 `ideation/40-blueprints/camp-1-redesign.md`에 작성했습니다.

요약하자면:

1.  **구조 변경:** Day 1~7 대신 **Chapter 1~7**로 변경하여 속도 조절이 가능하도록 했습니다.
2.  **철학:** **체험(Experience) → 이해(Understand) → 만들기(Create)** 흐름을 채택했습니다.
    *   초반에는 기존 도구를 사용하여 "Wow" 모먼트를 경험하게 하고,
    *   중반에 파일/컨텍스트 원리를 이해하고,
    *   후반에 간단한 스킬/에이전트를 직접 만들어봅니다.
3.  **플러그인 이름:** `claude-camp` (CCPS v2.0 준수).
4.  **내용 변경:**
    *   복잡한 MCP 서버 설치 과정을 제거하고 스킬 래퍼로 대체했습니다.
    *   코딩 사전 지식 없이도 HTML 파일이나 설정을 수정할 수 있도록 구성했습니다.
    *   `git-teacher`(저장), `vibe-sunsang`(멘토링), `deep-research`(정보 수집) 등 기존 플러그인과의 시너지를 강화했습니다.

자세한 내용은 `ideation/40-blueprints/camp-1-redesign.md` 파일을 확인해 주세요.