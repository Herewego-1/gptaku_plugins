# GPTaku Plugins

Claude Code에 기술 스택 관련 질문을 하면 옛날 정보나 hallucination이 섞인 답변을 받을 때가 있습니다. 특히 빠르게 변하는 라이브러리일수록 심하죠. 이걸 해결하기 위해 **공식문서 기반으로 정확하게 답변할 수 있는 플러그인**들을 만들고 있습니다.

## Quick Start

```bash
# 마켓플레이스 등록
/plugin marketplace add https://github.com/fivetaku/gptaku_plugins.git

# 플러그인 설치
/plugin install <plugin-name>
```

## Available Plugins

| Plugin | Description |
|--------|-------------|
| [docs-guide](./plugins/docs-guide/) | 아무 라이브러리의 공식문서를 가져와서 정확하게 설명해주는 플러그인 (68개+ 라이브러리 지원) |

## Plugin Details

### docs-guide

**라이브러리 공식문서에 직접 접속해서 읽고, 그 내용을 기반으로 답변합니다.**

AI의 기억이 아니라 원본 문서를 보기 때문에 정확하고, 항상 출처 URL도 함께 보여줍니다.

**사용 예시:**
- "React useEffect 공식문서 기반으로 설명해줘"
- "Stripe webhook 설정하는 법 알려줘"
- `/docs next.js caching`

**지원 라이브러리:**

| 분야 | 라이브러리 |
|------|-----------|
| 프론트엔드 | React, Next.js, Vue, Svelte, Angular, Astro, Nuxt |
| 백엔드 | Django, Hono |
| 데이터베이스 | Prisma, Supabase, Drizzle ORM, MongoDB, Redis |
| 결제/인증 | Stripe, Clerk, Auth0 |
| 클라우드 | Vercel, Docker, AWS, Cloudflare, Netlify |
| AI/ML | LangChain, CrewAI, OpenAI, Mistral |
| 빌드 도구 | Vite, Vitest, Bun, Deno, Turborepo |

68개 이상의 라이브러리를 지원하고, 목록에 없어도 자동으로 찾아봅니다.

**동작 방식:**
1. 라이브러리의 공식 문서 사이트에 접속 (`llms.txt` 패턴 활용)
2. 관련 페이지를 찾아 실제 문서 내용을 읽어옴
3. 읽은 내용 기반으로 설명 + 코드 예제 + 출처 URL 표시

---

## Contributing

플러그인 추가나 개선 제안은 [Issues](https://github.com/fivetaku/gptaku_plugins/issues)에 남겨주세요.

## License

MIT
