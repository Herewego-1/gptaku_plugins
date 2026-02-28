# Threadex (스레드엑스) -- 데이터 모델

> 이 문서는 앱에서 다루는 핵심 데이터의 구조를 정의합니다.
> 개발자가 아니어도 이해할 수 있는 "개념적 ERD"입니다.

---

## 전체 구조

```
[User] --1:N--> [ThreadsAccount] --1:N--> [Post]
                      |
                      ├--1:N--> [MetricSnapshot]     (시계열 스냅샷)
                      ├--1:N--> [InfluenceIndex]      (계산된 지수)
                      └--1:N--> [AlertRule]
                                    └--1:N--> [AlertLog]
```

---

## 엔티티 상세

### User (사용자)
서비스에 가입한 회원. Threads OAuth로 가입하면 자동 생성.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 고유 식별자 (UUID, 자동 생성) | `a1b2c3d4-...` | O |
| threads_user_id | Threads API에서 받은 사용자 ID | `12345678` | O |
| username | Threads 핸들 | `@chulro` | O |
| name | 표시 이름 | `철로` | X |
| profile_picture_url | 프로필 사진 URL | `https://...` | X |
| biography | Threads 소개글 | `개발자입니다` | X |
| access_token | Threads API 액세스 토큰 (암호화 저장) | `(encrypted)` | O |
| token_expires_at | 토큰 만료 시각 | `2026-04-28T00:00:00Z` | O |
| created_at | 가입 날짜 (자동) | `2026-02-28` | O |
| updated_at | 마지막 수정 (자동) | `2026-02-28` | O |

---

### ThreadsAccount (분석 대상 계정)
분석할 Threads 계정. 처음엔 본인 계정 = 1개. Phase 2에서 비교용 타 계정 추가.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 고유 식별자 (UUID) | `e5f6g7h8-...` | O |
| user_id | 소유 User (FK) | `a1b2c3d4-...` | O |
| threads_user_id | Threads API 사용자 ID | `12345678` | O |
| username | Threads 핸들 | `@chulro` | O |
| is_own_account | 본인 계정 여부 | `true` | O |
| last_collected_at | 마지막 데이터 수집 시각 | `2026-02-28T12:00:00Z` | X |
| collection_status | 수집 상태 | `active` / `paused` / `error` | O |
| created_at | 등록 날짜 (자동) | `2026-02-28` | O |

---

### Post (게시물)
Threads에 올린 글. API에서 가져와서 저장.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 고유 식별자 (UUID) | `i9j0k1l2-...` | O |
| account_id | 소속 계정 (FK) | `e5f6g7h8-...` | O |
| threads_media_id | Threads API 미디어 ID | `98765432` | O |
| media_type | 게시물 유형 | `TEXT` / `IMAGE` / `VIDEO` / `CAROUSEL` | O |
| text | 게시물 텍스트 | `오늘 날씨 좋다` | X |
| permalink | 게시물 URL | `https://threads.net/...` | X |
| is_quote_post | 인용 게시물 여부 | `false` | O |
| posted_at | 게시 시각 (Threads 타임스탬프) | `2026-02-27T15:30:00Z` | O |
| created_at | DB 저장 시각 (자동) | `2026-02-28` | O |

---

### MetricSnapshot (지표 스냅샷)
주기적으로 수집하는 시계열 데이터. **차트의 핵심 데이터 소스.**

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 고유 식별자 (UUID) | `m3n4o5p6-...` | O |
| account_id | 소속 계정 (FK) | `e5f6g7h8-...` | O |
| snapshot_type | 스냅샷 유형 | `account` / `post` | O |
| post_id | 게시물 (FK, post 타입일 때만) | `i9j0k1l2-...` | X |
| followers_count | 팔로워 수 | `15420` | X |
| views | 조회수 (기간 내) | `8500` | X |
| likes | 좋아요 수 (기간 내) | `320` | X |
| replies | 답글 수 (기간 내) | `45` | X |
| reposts | 리포스트 수 (기간 내) | `12` | X |
| quotes | 인용 수 (기간 내) | `8` | X |
| shares | 공유 수 (기간 내) | `25` | X |
| collected_at | 수집 시각 | `2026-02-28T12:00:00Z` | O |

> **핵심**: 이 테이블이 주기적으로 쌓여야 캔들스틱 차트를 그릴 수 있음.
> `followers_count`의 시계열이 "주가", `likes + replies + reposts + quotes`의 합이 "거래량".

---

### InfluenceIndex (영향력 지수)
MetricSnapshot에서 계산된 종합 지수. 일 1회 계산.

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 고유 식별자 (UUID) | `q7r8s9t0-...` | O |
| account_id | 소속 계정 (FK) | `e5f6g7h8-...` | O |
| index_value | 영향력 지수 (0~1000) | `742.5` | O |
| index_change | 전일 대비 변동 | `+15.3` | O |
| index_change_pct | 전일 대비 변동률 (%) | `+2.1` | O |
| engagement_rate | 참여율 (RSI 계산용) | `4.8` | O |
| momentum | 팔로워 모멘텀 (MACD용) | `+120` | X |
| weight_likes | 좋아요 가중치 (기록용) | `0.40` | O |
| weight_replies | 댓글 가중치 (기록용) | `0.30` | O |
| weight_views | 조회수 가중치 (기록용) | `0.20` | O |
| weight_followers | 팔로워 가중치 (기록용) | `0.10` | O |
| calculated_at | 계산 시각 (=해당 일자) | `2026-02-28` | O |

> **지수 계산 공식 (관심도 중심)**:
> ```
> normalized_likes     = min-max(likes, 0~99th percentile)
> normalized_replies   = min-max(replies, 0~99th percentile)
> normalized_views     = min-max(views, 0~99th percentile)
> normalized_followers = min-max(followers_count, 0~99th percentile)
>
> raw_index = geometric_mean(
>   normalized_likes^0.40,
>   normalized_replies^0.30,
>   normalized_views^0.20,
>   normalized_followers^0.10
> )
>
> index_value = raw_index * 1000  (0~1000 스케일)
> ```

---

### AlertRule (알림 규칙) -- Phase 3

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 고유 식별자 (UUID) | `u1v2w3x4-...` | O |
| account_id | 소속 계정 (FK) | `e5f6g7h8-...` | O |
| condition_type | 조건 유형 | `index_change_pct` / `rsi_above` / `rsi_below` / `bollinger_break` | O |
| threshold | 임계값 | `10.0` (10% 변동) | O |
| notification_type | 알림 방식 | `email` / `push` / `in_app` | O |
| is_active | 활성 여부 | `true` | O |
| created_at | 생성 시각 (자동) | `2026-02-28` | O |

---

### AlertLog (알림 기록) -- Phase 3

| 필드 | 설명 | 예시 | 필수 |
|------|------|------|------|
| id | 고유 식별자 (UUID) | `y5z6a7b8-...` | O |
| rule_id | 알림 규칙 (FK) | `u1v2w3x4-...` | O |
| triggered_value | 트리거된 실제 값 | `12.5` | O |
| message | 알림 메시지 | `영향력 지수 12.5% 급등!` | O |
| sent_at | 발송 시각 | `2026-02-28T14:00:00Z` | O |
| read_at | 읽은 시각 | `2026-02-28T14:05:00Z` | X |

---

## 왜 이 구조인가

- **MetricSnapshot을 시계열로 쌓는 이유**: Threads API가 팔로워 히스토리를 제공하지 않음. 직접 주기적으로 수집해서 시계열을 만들어야 캔들스틱/이동평균을 그릴 수 있음.
- **InfluenceIndex를 별도 테이블로 분리한 이유**: 지수 계산 로직이 변경되어도 원본 데이터(MetricSnapshot)는 보존됨. 재계산 가능.
- **AlertRule/AlertLog를 분리한 이유**: Phase 3에서 추가되는 기능이지만, DB 스키마는 미리 잡아두면 마이그레이션이 편함.

- 확장성: Phase 2에서 타 계정 비교 시 `ThreadsAccount`만 추가하면 동일 구조로 데이터 수집 가능
- 단순성: 핵심 테이블은 4개(User, ThreadsAccount, Post, MetricSnapshot)로 MVP 구동 가능

---

## Supabase RLS (Row Level Security) 정책

| 테이블 | 정책 |
|--------|------|
| User | 본인 데이터만 읽기/수정 |
| ThreadsAccount | 본인이 등록한 계정만 접근 |
| Post | 본인 계정의 게시물만 접근 |
| MetricSnapshot | 본인 계정의 스냅샷만 접근 |
| InfluenceIndex | 본인 계정의 지수만 접근 (Phase 2에서 공개 전환 검토) |

---

## [NEEDS CLARIFICATION]

- [ ] MetricSnapshot 수집 주기: 4시간 vs 6시간 (API 호출 제한 시간당 100건 고려)
- [ ] 데이터 보관 기간: 무제한 vs 90일 vs 1년 (Supabase 무료 플랜 500MB 제한)
- [ ] Phase 2에서 타 계정 비교 시 프로필 발견 API 고급 접근 권한 필요 여부
- [ ] 영향력 지수 가중치 세부 비율 확정 (현재 가안: 좋아요 40% / 댓글 30% / 조회수 20% / 팔로워 10%)
