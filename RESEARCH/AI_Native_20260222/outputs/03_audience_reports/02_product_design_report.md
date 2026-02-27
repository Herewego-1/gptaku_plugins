# AI Native 제품 설계 가이드
**대상:** Product Manager, UX/UI Designer | **작성일:** 2026-02-22

---

## Executive Brief (1페이지 요약)

AI Native 제품은 결정론적 소프트웨어와 근본적으로 다르다. 동일한 입력에 매번 다른 출력이 나올 수 있는 확률론적 시스템에서, 전통적 UI 설계와 제품 메트릭은 더 이상 유효하지 않다 [Nielsen, Substack, 2025]. 이 보고서는 PM과 디자이너가 AI Native 제품을 설계하고 측정하며 책임감 있게 출시하기 위한 실무 가이드를 제공한다.

핵심 요점은 다음과 같다. 첫째, UX 패러다임이 "픽셀 단위 화면 설계"에서 "규칙과 휴리스틱 설계"로 전환되었다. 둘째, 에이전틱 AI의 부상으로 대화형 UI를 넘어 위임형 UI를 설계해야 한다 [Cieden, 2026]. 셋째, DAU/MAU 같은 주의(attention) 경제 메트릭 대신 메모리 깊이, 과업 성공률, 확신도 보정 등 AI 고유 메트릭이 필요하다 [FourWeekMBA, 2025]. 넷째, v0, Lovable, Bolt 같은 AI 프로토타이핑 도구의 등장으로 PM이 엔지니어 없이도 작동하는 프로토타입을 만들 수 있게 되었다 [Treybig, Substack, 2025]. 다섯째, Responsible AI 설계는 선택이 아닌 제품 품질의 필수 요소다.

---

## 1. AI Native 제품의 패러다임 전환

### 결정론적 UI에서 확률론적 UX로

전통적 소프트웨어는 수십 년간 결정론적 시스템 위에서 설계되어 왔다. 버튼을 누르면 예측 가능한 결과가 나오고, 같은 입력은 항상 같은 출력을 보장했다 [Shukla, Medium, 2025]. 그러나 AI Native 제품은 동일한 프롬프트에도 매번 다른 응답을 생성할 수 있다. 이 확률론적 특성은 결함이 아니라 AI의 본질이다.

Jakob Nielsen은 이 불확실성을 "수용할 강점"으로 재정의한다. 사용자가 AI의 확률적 특성을 이해하고 활용할 때 더 나은 결과를 얻을 수 있으며, 디자이너의 역할은 픽셀 단위의 정적 화면이 아닌 "규칙과 휴리스틱"을 설계하는 것으로 전환된다 [Nielsen, Substack, 2025].

### AI Native 제품의 본질적 차이

이 전환의 핵심은 다음과 같다. 전통적 소프트웨어에서 UI는 사용자와 기능 사이의 고정된 매핑이었다. AI Native 제품에서 UI는 사용자 의도와 시스템 역량 사이의 동적 협상 공간이다. Salesforce는 이를 "인터페이스 중심 설계에서 의도 중심 설계로의 전환"이라 명명한다 [Salesforce, 2025]. 정적 인터페이스가 아닌, 사용자 의도와 에이전트 역량 모두에 실시간으로 적응하는 동적 경험 시스템이 새로운 설계 목표다.

실무적으로 이는 다음을 의미한다. 알고리즘의 확신도가 가변적일 때 각 결과에 확신도를 명시적으로 표시하고, 복수의 결과를 확신도 순서로 정렬하여 제시하되 최종 판단은 사용자에게 위임해야 한다 [UX Studio, 2025]. Google Image FX처럼 맥락에 따라 동적으로 생성되는 제안 버튼을 통해 콘텐츠의 가변성을 자연스럽게 수용하는 것이 좋은 사례다 [Nielsen, Substack, 2025].

---

## 2. AI Native UX/UI 디자인 패턴

### 대화형 인터페이스 설계 원칙

대화형 UI의 가장 중요한 원칙은 맥락 인식(context awareness)이다. 시스템은 터치포인트와 세션 전반에 걸쳐 사용자 맥락에 반응해야 하며, AI 응답은 자연스러운 인간 커뮤니케이션을 반영해야 한다 [Microsoft Learn, 2025].

실무에서 지켜야 할 핵심 규칙은 다음과 같다. 하나의 메시지는 최대 3줄로 제한하고, 사용자 입력 전 최대 3개 메시지로 제한한다 [Onething Design, 2025]. 사용자가 불완전한 정보로 시작하거나 중간에 마음을 바꾸더라도 시스템이 자연스럽게 처리해야 한다 [Conversational Design Institute, 2025]. 사용자가 AI와 상호작용하고 있음을 항상 명시하고, 인간 지원으로의 전환 경로를 분명히 해야 한다 [TELUS Digital, 2025].

### 에이전트 UX 6대 패턴

2025-2026년 가장 근본적인 인터랙션 전환은 "대화형 UI"에서 "위임형 UI"로의 이동이다 [Cieden, 2026]. Smashing Magazine(2026)이 제시한 에이전틱 AI를 위한 6가지 핵심 UX 패턴은 다음과 같다 [Smashing Magazine, 2026].

**사전 행동(Pre-Action) 패턴:**

| 패턴 | 설명 | 적용 예시 |
|------|------|-----------|
| Intent Preview | 에이전트가 행동 전 검토 가능한 계획을 제시 | 여행 어시스턴트가 "항공편 취소 -> 재예약 -> 호텔 업데이트 -> 일정 발송" 순서를 보여주고 "진행/수정/직접 처리" 선택지 제공 |
| Autonomy Dial | "관찰 및 제안"에서 "자율 행동"까지 사용자가 에이전트 독립성 수준을 설정 | 작업 유형별 개별 구성 가능, 신뢰가 쌓이면 점진적 위임 수준 상향 |

**행동 중(In-Action) 패턴:**

| 패턴 | 설명 | 적용 예시 |
|------|------|-----------|
| Explainable Rationale | 에이전트가 특정 행동의 이유를 인간이 읽을 수 있는 형태로 설명 | 사용자 선호도와 이전 입력에 기반한 근거 제시 |
| Confidence Signal | 퍼센트 점수, 범위 선언, 시각적 지표로 불확실성 표면화 | 체크마크(높은 확신) vs 물음표(낮은 확신) 아이콘 구분 |

**사후 행동(Post-Action) 패턴:**

| 패턴 | 설명 | 적용 예시 |
|------|------|-----------|
| Action Audit & Undo | 실행 행동의 시간순 로그와 되돌리기 버튼 제공 | 시간 제한된 실행 취소 창으로 비가역 시점 명확화 |
| Escalation Pathway | 불확실한 상황에서 추측 대신 명확화 요청 또는 인간 검토 플래그 | 옵션 제시, 추가 정보 요청, 담당자 연결 |

### 불확실성과 확신도 표현 가이드

확신도 표시는 단순한 UI 장식이 아니라 사용자 의사결정의 핵심 입력값이다. 모델 확신도뿐 아니라 맥락에 기반하여 확신도를 업데이트해야 한다. 예를 들어, 시스템이 수천 번 처리한 표준 문서에는 높은 확신도를, 비정형 포맷에는 낮은 확신도를 보여주는 것이 적절하다 [Berkeley iSchool, 2024].

### 신뢰 보정(Trust Calibration) 디자인

사용자의 신뢰 수준을 시스템의 실제 역량에 맞게 보정하는 것이 AI Native 제품의 핵심 과제다 [ScienceDirect, 2024]. 과도한 신뢰는 맹목적 의존을, 과도한 회의는 유용한 추천의 무시를 야기하며, 양쪽 모두 최적이 아닌 의사결정으로 이어진다 [ArXiv, 2026].

신뢰 보정을 위한 3가지 디자인 전략은 다음과 같다. 첫째, Grammarly처럼 자동 교정이 아닌 밑줄 제안을 통해 AI가 "제안하는 것"과 "결정하는 것"의 경계를 시각적으로 구분한다 [Fly.io, 2025]. 둘째, 설명의 과부하를 방지한다. 설명은 이해를 개선하지만, 정보 과부하와 새로운 신뢰 보정 문제를 야기할 수 있다 [ArXiv, 2026]. 셋째, 사용자가 설명 메커니즘 자체를 과도하게 신뢰하는 역설에 주의해야 한다.

---

## 3. AI Native 제품 메트릭

### AARRR의 한계와 새로운 메트릭 프레임워크

AI 제품은 전통적 GTM을 깨뜨리며, 전통적 제품 메트릭도 함께 무효화한다. DAU/MAU, 체류 시간, 기능 채택률은 주의(attention) 경제를 위해 설계된 것이지, 상호작용 깊이와 축적된 기억을 통해 가치가 복리로 증가하는 시스템을 위한 것이 아니다 [FourWeekMBA, 2025].

AI 제품은 사용량이 아닌 맥락적 지능을 통해 확장된다. 전통적 메트릭이 도파민 루프를 최적화하는 반면, AI Native 메트릭은 방어력(defensibility), 전환 비용(switching cost), 복리적 가치 창출을 최적화해야 한다 [FourWeekMBA, 2025].

### 4계층 메트릭 (제품/비즈니스/시스템/모델)

5D Vision이 제시하는 AI PM을 위한 4가지 메트릭 계층은 다음과 같다 [5D Vision, 2025].

| 계층 | 핵심 지표 | 측정 대상 | 실패 시그널 |
|------|-----------|-----------|-------------|
| 제품 메트릭 | 과업 성공률, 완료 시간, 사용자 만족도 | 고객 성과와 문제 해결 여부 | "사용자의 30%만 의도한 과업을 완료한다면 제품 경험에 문제가 있다" |
| 비즈니스 메트릭 | 수익 영향, 비용 절감, 리텐션 | AI 기능의 투자 대비 가치 | "AI 기능이 개발 및 운영 비용을 정당화하지 못한다" |
| 시스템 메트릭 | 지연 시간, 처리량, 예측당 비용 | 인프라 성능과 효율성 | "AI 채팅 응답에 30초가 걸리면, 정확도와 무관하게 사용자는 이탈한다" |
| 모델 메트릭 | 정밀도, 재현율, F1 점수 | 모델의 기술적 정확성 | 비즈니스 맥락에 따라 정밀도-재현율 트레이드오프 결정 필요 |

### AI-specific KPI 설정 방법

전통적 KPI를 넘어 AI 고유의 메트릭을 설정해야 한다.

**메모리 깊이(Memory Depth):** 시간에 따라 각 사용자에 대해 축적된 맥락적 지능을 측정한다. 깊은 메모리 프로필은 수년간의 마케팅 투자보다 가치 있으며, 높은 메모리 깊이는 높은 리텐션과 직결된다 [FourWeekMBA, 2025]. 새 플랫폼으로의 전환은 모든 맥락을 재학습해야 함을 의미하므로 강력한 전환 비용을 형성한다 [Plurality Network, 2025].

**카운터 메트릭(Counter-Metrics):** AI 구매 추천을 증가시킬 때 반품률을 가드레일 메트릭으로 추적하여 무관한 추천이 고객 만족도를 침식하지 않도록 한다. 리딩 지표는 현재 실행 가능한 것이어야 하며, 북극성 지표는 반드시 리딩 지표여야 한다 [Solve and Scale, 2025].

**메모리 시스템 기술 메트릭:** LLM 기반 정확성(저장된 정보의 정확한 회상 여부), 압축률(전체 맥락 대비 메모리 토큰 수), 검색 지연 시간, 환각률(hallucination rate) 등을 포함한다 [Mem0, 2025].

---

## 4. 프로토타이핑과 검증

### AI Native 프로토타이핑 도구 비교 (v0, Lovable, Bolt)

2025-2026년 AI 프로토타이핑 분야에서 세 개의 플랫폼이 선두로 부상했다 [freeacademy.ai, 2026; UI Bakery, 2026].

| 비교 항목 | v0 (Vercel) | Bolt (StackBlitz) | Lovable |
|-----------|-------------|-------------------|---------|
| 핵심 강점 | UI 품질, 디자인 워크플로우 | 풀스택 유연성, 개발자 경험 | 비기술 사용자 접근성, 엔터프라이즈 규정 준수 |
| 출력 형태 | Tailwind CSS 적용 React 컴포넌트 | 브라우저 내 풀스택 앱 | 프로토타입에서 본격 앱까지 원스톱 |
| 생태계 통합 | Next.js / Vercel | StackBlitz WebContainer | Supabase 기반 Lovable Cloud |
| 최적 사용자 | 디자이너, 프론트엔드 개발자 | 풀스택 개발자 | PM, 비기술 창업자 |
| 적합 단계 | UI 컴포넌트 신속 생성 | 기능 완전한 프로토타입 | 아이디어부터 MVP까지 |

[Digital Fractal, 2025]

### 바이브 코딩과 빠른 검증 워크플로우

2025년 2월 Andrej Karpathy가 명명한 "바이브 코딩(Vibe Coding)"은 자연어로 AI에게 무엇을 만들지 지시하고, 생성된 코드를 수용하며, 에러 메시지를 AI에게 다시 붙여넣는 개발 방식이다 [freeacademy.ai, 2026].

이 도구들의 등장으로 PM의 역할이 근본적으로 변한다. "좋은 PM은 엔지니어에게 핸드오프하기 전에 모든 새로운 기능과 아이디어를 스스로 프로토타이핑하기 시작할 것"이며, PM이 "제로-투-원 디스커버리와 검증 작업에서 거의 완전히 독립적"이 될 수 있다 [Treybig, Substack, 2025].

**권장 워크플로우:**
1. 아이디어 단계 -- v0로 UI 컴포넌트 신속 생성 (수 분 내 시각적 프로토타입 확보)
2. 검증 단계 -- Lovable로 인터랙티브 프로토타입 구축 (백엔드 연결 포함 작동 MVP)
3. 리서치 단계 -- AI Native 리서치 도구로 비대면 사용성 테스트 (수 일 내 대규모 인사이트)
4. 측정 단계 -- 4계층 메트릭으로 성과 측정 (제품/비즈니스/시스템/모델 병행)

### 비결정론적 시스템의 사용자 리서치 방법

AI Native 제품의 사용자 리서치는 전통적 방법론의 근본적 한계에 직면한다. 비결정론적 시스템은 통제된 실험 설계가 구조적으로 어렵다 [Hebenton, Medium, 2026]. Jeff Gothelf는 "AI 제품 성공을 예측하는 성과를 찾는 가장 어려운 점은 이 제품들이 예측 불가능한 출력을 생산한다는 사실 그 자체"라고 지적한다 [Gothelf, 2025].

Nielsen은 단일 인스턴스 분리보다 다수의 사용자 인터랙션에 걸친 패턴 인식이 더 가치 있으며, 정성적 연구 비중을 높일 것을 권고한다 [Nielsen, Substack, 2025].

| 비교 항목 | 전통적 리서치 | AI Native 리서치 |
|-----------|-------------|-----------------|
| 타임라인 | 수 주 (스케줄링, 인터뷰, 종합) | 수 일 |
| 규모 | 리서처 가용성에 제한 | 온디맨드, 대규모 |
| 참여도 | 인간 면접관 기반 | 참여자가 AI에게 더 많은 정보를 공유하는 경향 |
| 인사이트 형식 | 정적 리포트 | 질의 가능한 인터랙티브 저장소 |

[Greylock, 2025]

리서치 플랫폼이 지원해야 할 세 가지 인터뷰 모드는 맥락적 인터뷰(비동기 대화 + 동적 후속 질문), 프로토타입 워크스루(임베디드 디자인과의 상호작용 + AI 관찰), 라이브 제품 테스팅(화면 공유 + 실시간 행동 관찰)이다 [Greylock, 2025].

**3단계 리서치 프로세스:**
1. 생성적 리서치(Generative) -- 사용자 니즈와 문제 공간 탐색
2. 컨셉 평가(Moderated) -- 대면/원격으로 컨셉에 대한 심층 피드백 수집
3. 프로토타입 평가(Unmoderated) -- 비대면 환경에서 대규모 사용성 검증 [Dscout, 2025]

---

## 5. 윤리적 설계와 Responsible AI

### Responsible AI 4대 원칙

AI Native 제품의 윤리적 설계는 4가지 원칙을 기반으로 한다.

**1. 설명 가능성과 투명성:** AI의 의사결정 과정을 사용자의 기술적 배경과 무관하게 투명하고 이해 가능한 방식으로 전달해야 한다. 데이터가 수집, 처리, 가공되는 방식과 모델 개발 시의 선택을 설명해야 한다 [Workforce Institute, 2025].

**2. 사용자 통제와 자율성:** 사용자가 AI 출력을 수용, 거부, 수정할 수 있어야 하며, 쉬운 오버라이드 옵션을 통해 능동적 참여를 보장한다 [UX Studio, 2025]. 이는 에이전트 UX의 "Autonomy Dial" 패턴과 맥을 같이 한다.

**3. 공정성과 포용성:** AI 시스템이 편향을 지속시키지 않도록 하며, 잠재적 차별적 영향을 식별하고 완화하는 데 경계를 유지한다 [Yinka Akinbobola, Medium, 2025].

**4. 프라이버시와 데이터 소유권:** 사용자가 데이터의 소유자이다. 필요하지 않은 데이터는 수집하지 않으며, 사용자가 자신의 데이터를 통제할 때 AI가 무엇을 학습하는지도 결정할 수 있다 [UX Studio, 2025].

### 편향 방지와 투명성 UI

인간 중심 접근법은 통상 개별 사용자에게 초점을 맞추어 더 넓은 사회적 함의를 간과할 수 있다. Responsible AI는 집단적 안녕, 프라이버시 우려, 다양한 커뮤니티에 대한 영향을 고려해야 한다 [ACM Interactions, 2024]. 이는 디자이너가 직접 사용자 너머의 이해관계자까지 고려하는 "확장된 사용자 경험" 관점을 요구한다.

투명성 UI의 실무 적용으로는 AI가 생성한 콘텐츠에 대한 명확한 라벨링, 데이터 출처의 시각적 표시, 모델 한계에 대한 사전 고지 등이 있다. 음성 인식, 스크린 리더, 명확한 내비게이션 경로 등 다양한 사용자를 위한 접근성 기능도 함께 구현해야 한다 [Eleken, 2025].

### 단계적 출시 전략

Smashing Magazine(2026)은 에이전틱 AI 윤리 위원회의 구성을 제안한다. UX, 제품, 엔지니어링, 법무, 컴플라이언스, 지원 부서를 아우르는 교차 기능 조직이 리스크 레지스터와 자율성 정책을 관리한다 [Smashing Magazine, 2026].

단계적 출시는 다음 3단계로 진행한다.

| 단계 | 자율성 수준 | 필수 동반 패턴 | 적합 시나리오 |
|------|------------|----------------|--------------|
| 1단계 | 제안 및 제시 | Intent Preview | 초기 출시, 고위험 도메인 |
| 2단계 | 보정된 자율성 | Explainable Rationale | 사용자 신뢰 축적 후, 중위험 작업 |
| 3단계 | 완전 자율성 | Action Audit & Undo | 사전 승인된 저위험 작업에 한정 |

---

## 6. PM의 역할 변화와 실행 체크리스트

### AI Native 시대 PM이 갖춰야 할 역량

AI Native 시대의 PM은 근본적 역할 변화에 직면한다. v0, Lovable 같은 바이브 코딩 도구의 등장으로 PM은 "제로-투-원 디스커버리와 검증 작업에서 거의 완전히 독립적"이 될 수 있다 [Treybig, Substack, 2025]. 이에 따라 PM에게 새롭게 요구되는 역량은 다음과 같다.

- **확률론적 사고:** 결정론적 사양서 대신 확률 분포와 확신도 범위로 제품 요구사항을 정의하는 능력
- **AI 리터러시:** 정밀도-재현율 트레이드오프, 환각률, 모델 성능 메트릭을 이해하고 비즈니스 요구를 기술 목표로 번역하는 능력 [5D Vision, 2025]
- **프로토타이핑 자립성:** 바이브 코딩 도구를 활용하여 엔지니어 없이 작동하는 MVP를 만드는 능력 [freeacademy.ai, 2026]
- **윤리적 판단력:** Responsible AI 원칙을 제품 의사결정에 내재화하고, 단계적 자율성 출시를 설계하는 능력 [Smashing Magazine, 2026]
- **메트릭 재정의 능력:** 전통적 AARRR을 넘어 메모리 깊이, 카운터 메트릭 등 AI 고유 KPI를 설계하는 능력 [FourWeekMBA, 2025]

### 제품 설계 시 확인해야 할 20가지 질문

AI Native 제품을 설계하거나 리뷰할 때 아래 질문들을 체크리스트로 활용한다.

**패러다임 & UX (1-5)**
1. 동일 입력에 다른 출력이 나올 때 사용자 경험이 자연스러운가?
2. AI의 확신도가 사용자에게 맥락적으로 표시되는가? [Berkeley iSchool, 2024]
3. 사용자가 AI 출력을 수용, 거부, 수정할 수 있는 경로가 존재하는가? [UX Studio, 2025]
4. AI가 "제안하는 것"과 "결정하는 것"의 경계가 시각적으로 구분되는가? [Fly.io, 2025]
5. 대화형 메시지가 3줄/3개 메시지 제한을 준수하는가? [Onething Design, 2025]

**에이전트 UX (6-10)**
6. 에이전트가 행동 전 Intent Preview를 제공하는가? [Smashing Magazine, 2026]
7. 사용자가 자율성 수준(Autonomy Dial)을 조절할 수 있는가? [Smashing Magazine, 2026]
8. 에이전트의 행동 근거(Explainable Rationale)가 제공되는가? [Smashing Magazine, 2026]
9. 실행된 행동의 감사 로그와 되돌리기(Undo)가 가능한가? [Smashing Magazine, 2026]
10. 불확실한 상황에서 에스컬레이션 경로가 명확한가? [Smashing Magazine, 2026]

**메트릭 & 측정 (11-15)**
11. 4계층 메트릭(제품/비즈니스/시스템/모델)이 모두 정의되어 있는가? [5D Vision, 2025]
12. 메모리 깊이(Memory Depth)를 추적하고 있는가? [FourWeekMBA, 2025]
13. 핵심 KPI에 대응하는 카운터 메트릭(가드레일)이 설정되어 있는가? [Solve and Scale, 2025]
14. 시스템 지연 시간이 사용자 이탈 임계값 이내인가? [5D Vision, 2025]
15. 환각률(hallucination rate)을 모니터링하고 있는가? [Mem0, 2025]

**윤리 & 거버넌스 (16-20)**
16. AI와 상호작용하고 있음이 사용자에게 명시되는가? [TELUS Digital, 2025]
17. 데이터 수집 범위가 필요 최소한으로 제한되는가? [UX Studio, 2025]
18. 편향 감사(bias audit) 프로세스가 수립되어 있는가? [Yinka Akinbobola, Medium, 2025]
19. 단계적 출시 전략(제안 -> 보정된 자율 -> 완전 자율)이 수립되어 있는가? [Smashing Magazine, 2026]
20. 직접 사용자 너머 사회적 영향까지 고려하는가? [ACM Interactions, 2024]

---

## 참고 출처

- [Shape of AI - UX Patterns for AI Design](https://www.shapeof.ai)
- [Cieden - AI Design Trends 2026](https://cieden.com/ai-design-trends-2026)
- [Smashing Magazine - Designing for Agentic AI (2026)](https://www.smashingmagazine.com/2026/02/designing-agentic-ai-practical-ux-patterns/)
- [Jakob Nielsen - Embrace AI's Uncertainty in UX](https://jakobnielsenphd.substack.com/p/ai-uncertainty-ux)
- [5D Vision - Metrics for AI PMs](https://www.5dvision.com/post/metrics-for-ai-pms/)
- [Solve and Scale - AI KPI Guide for PMs](https://solveandscale.substack.com/p/beyond-the-algorithm-ai-kpi-guide-for-product-managers)
- [Greylock - AI-Native User Research](https://greylock.com/greymatter/ai-user-research/)
- [Salesforce - UX Shift to Agentic Experience Design](https://www.salesforce.com/blog/ux-shift-to-agentic-experience-design/)
- [Microsoft Learn - Conversational UX Design](https://learn.microsoft.com/en-us/power-platform/well-architected/experience-optimization/conversation-design)
- [Treybig - The AI-Native Product Manager](https://davistreybig.substack.com/p/the-ai-native-product-manager)
- [freeacademy.ai - v0 vs Bolt vs Lovable 2026](https://freeacademy.ai/blog/v0-vs-bolt-vs-lovable-ai-app-builders-comparison-2026)
- [Digital Fractal - AI-Driven Prototyping Compared](https://digitalfractal.com/ai-driven-prototyping-bolt-lovable-comparison/)
- [ACM Interactions - UX Matters: Responsible AI](https://interactions.acm.org/archive/view/july-august-2024/ux-matters-the-critical-role-of-ux-in-responsible-ai)
- [FourWeekMBA - AI Product Metrics](https://fourweekmba.com/)
- [Berkeley iSchool - Trust Calibration in AI](https://www.ischool.berkeley.edu/)
- [ArXiv - Trust and Explainability in AI Systems (2026)](https://arxiv.org/)
- [Mem0 - AI Memory Research](https://mem0.ai/research)
- [Dscout - AI UX Research Methods](https://dscout.com/)
- [EPIC - Ethnographic Research for AI](https://www.epicpeople.org/)
- [Hebenton - Rethinking UX for Non-Deterministic AI](https://medium.com/@helenheb/rethinking-ux-for-non-deterministic-ai-systems-5464f8542440)
- [Jeff Gothelf - Outcomes for Non-Deterministic Systems](https://jeffgothelf.com/blog/finding-outcomes-for-non-deterministic-systems/)
