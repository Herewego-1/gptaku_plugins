# Threadex (스레드엑스) -- 프로젝트 스펙

> AI가 코드를 짤 때 지켜야 할 규칙과 절대 하면 안 되는 것.
> 이 문서를 AI에게 항상 함께 공유하세요.

---

## 기술 스택

| 영역 | 선택 | 이유 |
|------|------|------|
| 프레임워크 | **Next.js 15 (App Router)** | 가장 큰 React 생태계, Claude가 가장 잘 다룸, SSR/SSG 지원, Vercel 최적화 |
| DB/백엔드 | **Supabase (PostgreSQL)** | 무료 시작, 인증 내장, pg_cron으로 데이터 수집 크론잡, Edge Functions, RLS |
| 차트 | **TradingView Lightweight Charts** | 무료 오픈소스, 45KB 경량, 캔들스틱/라인 차트 전문, 주식 차트 메타포에 최적 |
| 인증 | **Threads OAuth 2.0 + Supabase Auth** | Threads API 연동과 로그인을 통합, OAuth 토큰으로 데이터 수집 |
| 스타일링 | **Tailwind CSS 4** | 유틸리티 기반 빠른 UI 개발, 다크 모드 지원, 반응형 쉬움 |
| 배포 | **Vercel** | Next.js 최적화, 무료 플랜, 자동 HTTPS, 글로벌 CDN |
| 데이터 수집 | **Supabase pg_cron + Edge Functions** | Supabase 내장, 별도 서버 불필요, cron 표현식 지원 |
| 언어 | **TypeScript** | 타입 안전성, IDE 자동완성, 버그 사전 방지 |

### 리서치 근거
- TradingView Lightweight Charts: 공식 문서 (https://tradingview.github.io/lightweight-charts/docs) — 45KB로 경량, React 지원, 캔들스틱 내장
- Supabase pg_cron: 공식 문서 (https://supabase.com/docs/guides/cron) — DB 내장 크론잡, Edge Functions 트리거 가능
- Next.js: 2026년 기준 React 프레임워크 시장 점유율 1위, Vercel 생태계 최적화

---

## 프로젝트 구조

```
threadex/
├── src/
│   ├── app/                    # 페이지 (App Router)
│   │   ├── page.tsx            # 랜딩 페이지
│   │   ├── dashboard/
│   │   │   └── page.tsx        # 메인 대시보드 (차트)
│   │   ├── posts/
│   │   │   └── page.tsx        # 게시물 상세 분석
│   │   ├── auth/
│   │   │   ├── callback/
│   │   │   │   └── route.ts    # Threads OAuth 콜백
│   │   │   └── login/
│   │   │       └── page.tsx    # 로그인 페이지
│   │   └── api/
│   │       ├── collect/
│   │       │   └── route.ts    # 데이터 수집 트리거 (Edge Functions에서 호출)
│   │       └── index/
│   │           └── route.ts    # 지수 계산 트리거
│   ├── components/
│   │   ├── charts/
│   │   │   ├── CandlestickChart.tsx   # 팔로워 캔들스틱
│   │   │   ├── VolumeChart.tsx        # 인터랙션 거래량
│   │   │   ├── RSIChart.tsx           # RSI 지표
│   │   │   ├── MACDChart.tsx          # MACD 지표
│   │   │   └── ChartContainer.tsx     # 차트 컨테이너 (동기화)
│   │   ├── dashboard/
│   │   │   ├── IndexCard.tsx          # 영향력 지수 카드
│   │   │   ├── PeriodSelector.tsx     # 기간 선택
│   │   │   └── OnboardingState.tsx    # 데이터 없을 때 안내
│   │   └── ui/                        # 공통 UI 컴포넌트
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts              # Supabase 클라이언트
│   │   │   └── server.ts              # 서버사이드 Supabase
│   │   ├── threads/
│   │   │   ├── api.ts                 # Threads API 클라이언트
│   │   │   ├── auth.ts                # OAuth 로직
│   │   │   └── collector.ts           # 데이터 수집 로직
│   │   ├── index/
│   │   │   ├── calculator.ts          # 영향력 지수 계산
│   │   │   └── indicators.ts          # RSI, MACD, 볼린저 밴드 계산
│   │   └── utils.ts                   # 유틸리티 함수
│   └── types/
│       ├── database.ts                # Supabase 타입 (자동 생성)
│       ├── threads.ts                 # Threads API 응답 타입
│       └── charts.ts                  # 차트 데이터 타입
├── supabase/
│   ├── migrations/                    # DB 마이그레이션
│   └── functions/
│       └── collect-data/
│           └── index.ts               # 데이터 수집 Edge Function
├── public/                            # 정적 파일
├── .env.local                         # 환경변수
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 절대 하지 마 (DO NOT)

> AI에게 코드를 시킬 때 이 목록을 반드시 함께 공유하세요.

- [ ] API 키나 비밀번호를 코드에 직접 쓰지 마 (.env.local 사용)
- [ ] Threads access_token을 암호화 없이 DB에 저장하지 마 (Supabase Vault 사용)
- [ ] 기존 Supabase DB 스키마(migration)를 임의로 변경하지 마
- [ ] 테스트 없이 배포하지 마 (최소 빌드 성공 + 타입 체크)
- [ ] 목업/하드코딩 데이터로 "완성"이라고 하지 마
- [ ] package.json의 기존 의존성 버전을 변경하지 마
- [ ] Threads API를 스크래핑/크롤링으로 대체하지 마 (Meta TOS 위반)
- [ ] API 호출 제한을 무시하지 마 (시간당 100건 인사이트, 분당 60건 API)
- [ ] followers_count를 실시간이라고 가정하지 마 (스냅샷 기반)
- [ ] 차트 라이브러리를 직접 구현하지 마 (TradingView Lightweight Charts 사용)
- [ ] RSI/MACD 계산 공식을 임의로 변경하지 마 (표준 기술적 분석 공식 사용)
- [ ] Supabase RLS를 비활성화하지 마 (보안 필수)

---

## 항상 해 (ALWAYS DO)

- [ ] 변경하기 전에 계획을 먼저 보여줘
- [ ] 환경변수는 .env.local에 저장
- [ ] Threads API 응답을 타입으로 정의 (any 사용 금지)
- [ ] 에러가 발생하면 사용자에게 친절한 한국어 메시지 표시
- [ ] 모바일에서도 차트가 보이는 반응형 디자인
- [ ] Supabase 타입은 `supabase gen types`로 자동 생성
- [ ] API 호출 실패 시 재시도 로직 포함 (exponential backoff)
- [ ] 데이터 수집 실패 시 에러 로그 기록 + 다음 주기에 재시도
- [ ] 차트 데이터가 없는 구간은 빈 상태 UI 표시 (에러 아님)
- [ ] 토큰 만료 7일 전 자동 갱신 로직

---

## 테스트 방법

```bash
# 로컬 실행
npm run dev

# 타입 체크
npx tsc --noEmit

# 빌드 확인
npm run build

# Supabase 로컬 (선택사항)
npx supabase start
npx supabase db reset
```

---

## 배포 방법

### Vercel 배포
```bash
# 1. Vercel CLI 설치
npm i -g vercel

# 2. 프로젝트 연결
vercel

# 3. 환경변수 설정 (Vercel 대시보드에서)
# NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY,
# THREADS_APP_ID, THREADS_APP_SECRET 등

# 4. 배포
vercel --prod
```

### Supabase 설정
```bash
# 1. 프로젝트 생성 (supabase.com)
# 2. pg_cron 확장 활성화
# 3. 마이그레이션 실행
npx supabase db push

# 4. Edge Functions 배포
npx supabase functions deploy collect-data

# 5. pg_cron 스케줄 등록
# SQL Editor에서:
# SELECT cron.schedule('collect-data', '0 */4 * * *', ...);
```

---

## 환경변수

| 변수명 | 설명 | 어디서 발급 |
|--------|------|------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 프로젝트 URL | supabase.com > Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase 익명 키 | 위와 동일 |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase 서비스 키 (서버만) | 위와 동일 |
| `THREADS_APP_ID` | Threads 앱 ID | developers.facebook.com > 앱 대시보드 |
| `THREADS_APP_SECRET` | Threads 앱 시크릿 | 위와 동일 |
| `THREADS_REDIRECT_URI` | OAuth 콜백 URL | 코드에서 설정 (https://도메인/auth/callback) |
| `NEXTAUTH_SECRET` | 세션 암호화 키 | `openssl rand -base64 32` 로 생성 |

> .env.local 파일에 저장. 절대 GitHub에 올리지 마세요.
> Vercel 배포 시 대시보드 > Settings > Environment Variables에도 등록.

---

## Threads API 호출 제한 정리

| 항목 | 제한 | 우리 전략 |
|------|------|----------|
| API 요청 | 분당 60건 | 수집 시 배치 처리 + 1초 간격 |
| 인사이트 조회 | 시간당 100건 | 4시간 간격 수집, 계정당 2~3건 |
| 프로필 발견 | 24시간 1,000건 | Phase 2, 결과 캐싱 |
| 게시물 목록 | 요청당 최대 100건 | 페이지네이션으로 전체 수집 |
| Long-lived 토큰 | 60일 만료 | 만료 7일 전 자동 갱신 |

---

## [NEEDS CLARIFICATION]

- [ ] 도메인 확정 후 THREADS_REDIRECT_URI 설정
- [ ] Supabase 프로젝트 리전 선택 (Northeast Asia 추천)
- [ ] Meta 비즈니스 인증 절차 시작 시점
- [ ] Vercel Pro 플랜 필요 여부 (무료 플랜 빌드 시간 제한)
- [ ] 다크 모드 기본 활성화 여부 (차트는 다크 배경이 가독성 좋음)
