# Threadex (스레드엑스) -- 디자인 문서

> Show Me The PRD로 생성됨 (2026-02-28)
>
> Threads 계정 데이터를 주식 차트처럼 지수화해서 분석하는 웹 서비스

## 문서 구성

| 문서 | 내용 | 언제 읽나 |
|------|------|----------|
| [01_PRD.md](./01_PRD.md) | 뭘 만드는지, 누가 쓰는지, 핵심 기능 | 프로젝트 시작 전 |
| [02_DATA_MODEL.md](./02_DATA_MODEL.md) | 데이터 구조 + 지수 계산 공식 | DB 설계할 때 |
| [03_PHASES.md](./03_PHASES.md) | 단계별 계획 + 차트 구성 + 시작 프롬프트 | 개발 순서 정할 때 |
| [04_PROJECT_SPEC.md](./04_PROJECT_SPEC.md) | 기술 스택 + AI 규칙 + 절대 하지 마 목록 | AI에게 코드 시킬 때마다 |

## 기술 스택 요약

| 영역 | 선택 |
|------|------|
| 프레임워크 | Next.js 15 (App Router) |
| DB/백엔드 | Supabase (PostgreSQL + pg_cron + Edge Functions) |
| 차트 | TradingView Lightweight Charts |
| 인증 | Threads OAuth 2.0 + Supabase Auth |
| 스타일링 | Tailwind CSS 4 |
| 배포 | Vercel |

## 주식 차트 ↔ Threads 데이터 매핑

| 주식 개념 | Threads 데이터 |
|-----------|---------------|
| 주가 (캔들스틱) | 팔로워 수 |
| 거래량 | 좋아요 + 댓글 + 리포스트 + 인용 |
| RSI | 참여율 지수 |
| MACD | 팔로워 증감 모멘텀 |
| 볼린저 밴드 | 팔로워 변동 범위 |

## 다음 단계

Phase 1을 시작하려면 [03_PHASES.md](./03_PHASES.md)의 **"Phase 1 시작 프롬프트"**를 복사해서 Claude Code에 붙여넣으세요.

## 미결 사항 종합

- [ ] 프로젝트명 확정 ("Threadex" 가안)
- [ ] 도메인 확보
- [ ] Meta 비즈니스 인증 (Threads API 라이브 모드 필수)
- [ ] 영향력 지수 가중치 세부 비율 확정
- [ ] 데이터 수집 주기 확정 (4h vs 6h)
- [ ] 무료 플랜 한도 설정
- [ ] Supabase 프로젝트 리전 선택
- [ ] 다크 모드 기본 활성화 여부
- [ ] 프로필 발견 API 고급 접근 권한
