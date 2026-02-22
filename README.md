# GPTaku Plugins

AI Native가 되고 싶은 사람들을 위한 Claude Code 플러그인 모음집.

AI Native란 AI를 단순히 도구로 쓰는 게 아니라, 기획부터 실행까지 AI를 자연스럽게 녹여내는 사람을 말합니다. 본인이 하는 일에 AI를 적용해 실질적인 성과를 만들려면, 결국 자기 자신이 먼저 AI Native해져야 합니다.

하지만 그 과정은 쉽지 않습니다. 개발 경험이 없는 사람에게는 하나하나가 새로운 벽이고, AI와 협업하는 방법 자체를 배워가야 합니다. 이 플러그인들은 그 과정에서 겪는 구체적인 어려움을 하나씩 해소해주기 위해 만들어지고 있습니다.

## Quick Start

```bash
# 마켓플레이스 등록
/plugin marketplace add https://github.com/fivetaku/gptaku_plugins.git

# 원하는 플러그인 설치
/plugin install docs-guide
```

## Available Plugins

| Plugin | Description |
|--------|-------------|
| [docs-guide](https://github.com/fivetaku/docs-guide) | 공식문서 기반 정확한 답변 - 68개+ 라이브러리 지원, llms.txt 패턴 활용 |
| [git-teacher](https://github.com/fivetaku/git-teacher) | 비개발자를 위한 Git/GitHub 온보딩 - 클라우드 비유로 5단계 완성 |

> 플러그인은 계속 추가됩니다. Watch 해두시면 새 플러그인 알림을 받을 수 있습니다.

## Requirements

- **[Claude Code](https://docs.anthropic.com/en/docs/claude-code)** 전용 플러그인입니다
- Codex, Antigravity 등 다른 AI 코딩 도구는 지원하지 않습니다
- **Windows**: WSL2 위에서 Claude Code를 실행해야 합니다 (`wsl --install`)
- **macOS / Linux**: 바로 사용 가능

## Contributing

새로운 플러그인 아이디어나 개선 제안은 [Issues](https://github.com/fivetaku/gptaku_plugins/issues)에 남겨주세요.

## License

MIT
