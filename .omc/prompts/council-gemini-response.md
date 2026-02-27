WORK SUMMARY: Camp-1 Curriculum Redesign

# Context
- Redesigned the "Camp-1" (Claude Code for Non-Developers) curriculum.
- Previous issues: Too developer-centric, introduced complex concepts (MCP, hooks) too early, overwhelming Day 1.
- Constraint: Must follow CCPS v2.0 standards.

# Key Decisions
1.  **Structure:** Shifted from "Day 1-7" to **"Chapter 1-7"** to allow flexible pacing.
2.  **Philosophy:** Adopted **"Experience → Understand → Create"** flow.
    - Start with using pre-made tools (Experience).
    - Then learn how they work (Context, Memory) (Understand).
    - Finally create own skills/agents (Create).
3.  **Naming:** Plugin name **`claude-camp`**.
4.  **Content Changes:**
    - **Removed:** Explicit MCP server setup (hidden behind skills).
    - **Removed:** Coding prereqs (focus on simple HTML or config editing).
    - **Added:** Integration with `git-teacher` (for saving) and `vibe-sunsang` (for mentoring).
5.  **New Curriculum:**
    - Ch 1: Hello CLI (Magic)
    - Ch 2: Context (Files)
    - Ch 3: Memory (CLAUDE.md)
    - Ch 4: Tools (Using Plugins)
    - Ch 5: Automation (Creating Skills)
    - Ch 6: Agents (Delegation)
    - Ch 7: Capstone (Build a Webpage)

# Files Created
- `ideation/40-blueprints/camp-1-redesign.md`: Detailed curriculum proposal.
