# AI Native 법률·규제·컴플라이언스 가이드
**대상:** CLO, Legal Counsel, Compliance Officer, DPO | **작성일:** 2026-02-22

---

## Executive Brief (1페이지 요약)

2026년 현재, AI 규제는 전 세계적으로 가장 빠르게 진화하는 법률 영역이다. EU AI Act가 2024년 8월 발효된 이후 단계적 시행이 진행 중이며, 부속서 III 고위험 AI 시스템에 대한 전면 적용이 **2026년 8월 2일**로 임박했다 [EU Digital Strategy, 2024]. 한국은 아시아-태평양 최초로 포괄적 AI 입법인 AI 기본법을 2026년 1월 22일 시행했다 [Library of Congress, 2026]. 미국은 연방 차원의 포괄적 AI 법률 없이 행정명령과 주법 중심의 분산 모델을 유지하면서도, 캘리포니아 AB 316법(2026년 1월 발효)처럼 AI 책임 회피를 차단하는 입법이 등장하고 있다 [Lawfare, 2025].

저작권 분쟁은 70건 이상이 미국 연방법원에 계류 중이며 [Copyright Alliance, 2025], 최대 31억 달러 규모의 소송이 제기되었다 [Bloomberg Law, 2026]. GDPR 누적 벌금은 58.8억 유로에 달하고 [secureprivacy.ai, 2026], EU AI Act 위반 시 최대 3,500만 유로 또는 전 세계 연간 매출의 7%가 부과될 수 있다 [Article 99, EU AI Act]. AI Native 전환을 추진하는 기업의 법무 조직은 다중 관할권 컴플라이언스 체계를 구축하고, IP 리스크를 선제적으로 관리하며, 데이터 프라이버시와 AI 활용 간의 구조적 긴장을 해소하는 데 핵심적 역할을 수행해야 한다.

---

## 1. 글로벌 AI 규제 지형

### 6개국 AI 규제 비교

전 세계 주요 법역은 AI 규제에 대해 근본적으로 상이한 접근 방식을 채택하고 있다. 아래 비교표는 AI Native 기업이 다중 관할권에서 사업을 영위할 때 직면하는 규제 지형을 요약한다.

| 법역 | 규제 접근 방식 | 핵심 법령/프레임워크 | 벌금/제재 | 시행 시기 |
|------|-------------|-------------------|----------|----------|
| **EU** | 규범적(Prescriptive) | EU AI Act, 신 제조물책임지침 | 최대 3,500만 유로 / 매출 7% | 2024.8 발효, 단계적 시행 |
| **미국** | 분산적(Sectoral) | EO 14179, CA AB 316, 기관별 집행 | 기관별 상이 | 주법 중심 점진적 시행 |
| **중국** | 국가 주도(State-led) | AI 라벨링 규칙, 파일럿 프로그램 | 비공개/행정 제재 | 단계적 시행 중 |
| **한국** | 원칙적(Principle-based) | AI 기본법 | 시행 초기 안내 중심 | 2026.1.22 시행 |
| **일본** | 자발적(Voluntary) | AI 촉진법 | 벌금 없음, 기업명 공개 | 2025.5 제정 |
| **싱가포르** | 자발적(Voluntary) | AI Verify, ISAGO | 벌금 없음 (가이드라인) | 지속 업데이트 |

[Stanford HAI AI Index Report, 2025; IAPP, 2025]

### 규제 접근 방식의 분류

글로벌 AI 규제는 크게 세 가지 유형으로 구분된다. **규범적 접근(EU)**은 리스크 수준별 구체적 의무사항과 벌금을 법률로 규정하여 높은 법적 확실성을 제공하지만 컴플라이언스 비용이 상당하다. **원칙적 접근(한국, 중국)**은 기본 원칙과 방향을 법률로 수립하되 세부 이행은 하위 규정이나 가이드라인으로 보완하는 방식이다. **자발적 접근(일본, 싱가포르)**은 법적 구속력 없이 자율 규제와 산업계 협력을 중심으로 AI 거버넌스를 추진한다 [IAPP, 2025; FPF, 2025].

### 핵심 트렌드

2026년의 규제 방향성에서 주목해야 할 트렌드는 다음과 같다. 첫째, EU의 역외 적용(extraterritorial reach)으로 인해 EU 시장에 AI 서비스를 제공하는 모든 글로벌 기업이 EU AI Act의 적용 대상이 된다. 둘째, 미국은 포괄적 연방법 부재에도 불구하고 법무부 내 AI 소송 태스크포스 신설(2025년 12월) 등 집행 역량을 강화하고 있다 [legalnodes.com, 2026]. 셋째, 아시아 법역에서도 한국 AI 기본법의 시행을 시작으로 법적 구속력 있는 규제가 확산되는 추세다.

---

## 2. EU AI Act 심층 분석

### 4단계 리스크 분류 체계

EU AI Act는 AI 시스템의 잠재적 위해도에 따라 피라미드형 4단계 리스크 분류 체계를 채택하고 있다 [EU AI Act, 2024].

| 리스크 등급 | 조문 근거 | 대상 예시 | 핵심 의무 |
|-----------|----------|----------|----------|
| **금지(Unacceptable)** | 제5조 | 잠재의식 조작, 소셜 스코어링, 실시간 원격 생체인식 | 전면 금지 (2025.2.2 시행) |
| **고위험(High-Risk)** | 제6조, 부속서 III | 고용, 신용, 교육, 법 집행 AI | 적합성 평가, CE 마킹, 인적 감독, EU DB 등록 |
| **제한(Limited)** | - | 챗봇, 딥페이크 | 투명성 의무 (AI 사용 고지) |
| **최소(Minimal)** | - | 대다수 AI 애플리케이션 | 별도 규제 없음 |

[artificialintelligenceact.eu, 2024]

### 벌금 구조 (제99조, 제100조, 제101조)

| 위반 유형 | 최대 벌금 | 매출 기준 |
|----------|----------|----------|
| 금지 AI 관행 위반 (제5조) | 3,500만 유로 | 전 세계 연간 매출의 7% |
| 고위험 시스템 의무 위반 | 1,500만 유로 | 전 세계 연간 매출의 3% |
| 허위/불완전 정보 제공 | 750만 유로 | 전 세계 연간 매출의 1% |
| GPAI 모델 위반 (제101조) | 1,500만 유로 | 전 세계 연간 매출의 3% |

중소기업(SME) 및 스타트업에 대해서는 금액 또는 비율 중 낮은 기준이 적용된다. EU 기관 위반 시에는 금지 관행 위반 최대 150만 유로, 기타 위반 최대 75만 유로가 부과된다 [Article 99-100, EU AI Act].

### 단계별 시행 타임라인

```
2024.08.01  EU AI Act 발효
    |
2025.02.02  금지 AI 관행 및 AI 리터러시 의무 시행
    |
2025.08.02  거버넌스 규칙, GPAI 모델 의무, 기밀성, 벌금 규정 시행
    |
2026.08.02  *** 부속서 III 고위험 AI 시스템 전면 적용 (핵심 마감) ***
    |
2026.12.09  신 제조물책임지침 회원국 국내법 전환 시한
    |
2027.08.02  규제 제품 내장 고위험 AI 시스템 경과 조치 종료
```

[EU Digital Strategy, 2024; Reed Smith, 2025]

### 고위험 시스템 제공자의 6대 핵심 의무

고위험 AI 시스템의 제공자(provider)는 다음 6가지 의무를 이행해야 한다 [secureprivacy.ai, 2026].

1. **기술 문서**: 적합성을 입증하는 포괄적 기술 문서 작성 및 유지
2. **자동 로깅**: 시스템 수명주기 전반에 걸친 자동 이벤트 기록을 위한 설계
3. **사용 지침**: 하위 배포자(deployer)를 위한 명확한 사용 지침서 제공
4. **인적 감독**: 인간에 의한 효과적 감독이 가능한 설계 구현
5. **기술적 견고성**: 정확성, 견고성, 사이버보안의 적정 수준 달성
6. **품질관리시스템**: 적합성 확보를 위한 체계적 품질관리시스템 구축

범용 AI(GPAI) 모델 제공자는 별도로 모델 아키텍처, 훈련 절차, 성능 특성을 포괄하는 기술 문서를 EU AI Office에 제출하는 투명성 의무를 부담한다 [EU AI Act, 2024].

---

## 3. 한국 AI 규제 현황

### AI 기본법 (2026.1.22 시행)

한국은 2025년 1월 21일 "인공지능 발전 및 신뢰 기반 조성에 관한 기본법"을 공포하여, 아시아-태평양 최초, 세계에서 EU에 이어 두 번째로 포괄적 AI 입법을 달성했다 [U.S. ITA, 2025]. 동법은 2026년 1월 22일 시행되었으며 [Library of Congress, 2026], 핵심 의무사항은 다음과 같다.

- AI 및 AI 생성 콘텐츠의 사용자 사전 고지 의무
- 고영향(high-impact) AI에 대한 영향평가 수행 의무
- 인적 감독 및 문서화를 포함한 리스크 관리 체계 구축
- 국내 주소가 없는 사업자의 국내 대리인 지정 의무
- 훈련 데이터 및 시스템 운영의 투명성 확보

과학기술정보통신부(MSIT)가 하위 규정을 마련 중이며, 시행 초기에는 행정 처분보다 안내 및 지원 중심의 단계적 접근이 적용된다 [OneTrust, 2025]. 다만, 이 유예 기간이 법적 의무의 면제를 의미하지 않으므로, 선제적 컴플라이언스 체계 구축이 권고된다.

### 개인정보보호위원회 생성형 AI 안내서

개인정보보호위원회(PIPC)는 2025년 8월 "생성형 인공지능(AI) 개발 및 활용을 위한 개인정보 처리 안내서"를 공개하여, 생성형 AI 수명주기를 4단계로 구분하고 각 단계별 법적 기준과 안전조치를 제시했다 [개인정보보호위원회, 2025]. 개인정보보호책임자(CPO)를 중심으로 한 내부 관리 체계 구축이 요구되며, AI 최고책임자(CAIO) 및 정보보호최고책임자(CISO)와의 긴밀한 협력, 영향평가 및 레드팀 활동을 통한 지속적 프라이버시 리스크 평가가 강조된다 [김앤장, 2025].

---

## 4. AI 저작권과 지적재산권

### 70건 이상의 진행 중인 소송 현황

현재 미국 연방법원에 70건 이상의 저작권 침해 소송이 AI 기업을 상대로 제기되어 있으며 [Copyright Alliance, 2025], 미국 저작권청은 2025년 5월 보고서에서 "표현적 콘텐츠를 생성하여 원작과 경쟁하는" AI 모델 훈련을 위한 저작물 사용은 공정이용(fair use)의 범위를 넘어선다고 결론지었다 [U.S. Copyright Office, 2025].

### 주요 판례

| 사건명 | 쟁점 | 결과/현황 | 의의 |
|-------|------|----------|------|
| **Bartz v. Anthropic** | LLM 훈련 데이터 저작권 | 15억 달러 합의 | 훈련 데이터 취득의 해적 행위 인정 |
| **Thomson Reuters v. ROSS** | 법률 데이터 공정이용 | 공정이용 항변 기각 (부분 약식판결) | 공정이용 항변 한계 확인 |
| **Warner Music v. Suno** | 비허가 음악 사용 | 합의 종결 | 라이선스 모델 전환 촉발 |
| **NYT v. OpenAI/Microsoft** | 뉴스 콘텐츠 AI 훈련 | 2026년 약식판결 진행 중 | 2,000만 건 ChatGPT 로그 제출 명령 |
| **Universal Music v. Anthropic** | 음악 저작권 | 31억 달러 소송 제기 (2026.1) | 역대 최대 규모 AI 저작권 소송 |

[IPWatchdog, 2025; bestlawfirms.com, 2025; NPR, 2025; Bloomberg Law, 2026]

NYT v. OpenAI/Microsoft 사건에서 2026년 1월 법원이 OpenAI에 2,000만 건의 익명화된 ChatGPT 로그 제출을 명령한 것은 AI 기업의 훈련 데이터 투명성에 대한 법원의 기대 수준을 보여주는 중요한 선례이다 [National Law Review, 2026]. 약식판결은 2026년 4월 2일 종료 예정이며, 공정이용에 대한 법원 판단은 빨라야 2026년 여름에 이루어질 전망이다 [chatgptiseatingtheworld.com, 2025].

### AI 생성물의 저작권 지위

2025년 3월 D.C. 순회항소법원은 Thaler v. Perlmutter 사건에서 "인간의 저작(human authorship)은 유효한 저작권 주장의 필수 요소"라는 원칙을 확인했고, 2025년 5월 전원 합의체 재심리 청구를 기각했다 [Congress.gov, 2025]. 미국 저작권청은 2025년 1월 29일 보고서에서, 단순한 프롬프트 제공만으로는 저작권 보호 대상이 되지 않으며, 인간이 AI 출력물에 대해 창작적 편집, 배열, 선별을 수행한 경우에만 보호 가능성이 있다고 판단했다 [Skadden, 2025].

### 기업의 IP 보호 전략

AI Native 기업은 다음 전략을 수립해야 한다. (i) AI 훈련 데이터의 저작권 합법성을 소급적으로 감사하여 라이선스 미확보 데이터를 식별하고 제거하거나 라이선스를 취득한다. (ii) AI 생성물에 대해서는 인간의 창작적 기여를 문서화하는 프로세스를 수립하여 저작권 보호 가능성을 확보한다. (iii) Warner Music v. Suno 합의 사례에서 보듯이, 업계가 라이선스 기반 모델로 전환하고 있으므로 사전적 라이선스 체계를 정비한다.

---

## 5. AI 의사결정의 법적 책임

### 3대 책임 경로

AI 에이전트는 현재 어떤 법역에서도 법적 "인격(person)"을 부여받지 못하고 있으며, AI 행위로 인한 법적 책임은 인간 또는 기업에 귀속된다 [Lawfare, 2025].

| 책임 유형 | 적용 기준 | AI 맥락에서의 쟁점 |
|----------|----------|------------------|
| **과실책임(Negligence)** | 피해자가 개발자/사용자의 과실 입증 | AI 블랙박스 특성으로 인한 인과관계 입증 곤란 |
| **제조물책임(Product Liability)** | 결함 있는 제품에 대한 제조자 엄격책임 | EU 신 제조물책임지침: SW/AI를 "제품"에 포함 |
| **대리책임(Vicarious Liability)** | 대리인 행위에 대한 본인 책임 | AI 에이전트의 무권한/부정확 거래에 대한 배포자 책임 |

[Lawfare, 2025; Norton Rose Fulbright, 2024; Squire Patton Boggs, 2025]

### EU 신 제조물책임지침의 AI 엄격책임

2024년 12월 발효된 EU 신 제조물책임지침(Product Liability Directive)은 소프트웨어와 AI를 "제품"의 정의에 명시적으로 포함시켜 엄격책임(strict liability)을 적용한다 [Reed Smith, 2025]. 회원국은 **2026년 12월 9일까지** 국내법으로 전환해야 하며, 이는 AI 개발자와 배포자에게 과실 입증 없이도 AI 결함으로 인한 손해에 대해 배상 책임이 부과될 수 있음을 의미한다.

### 자율 에이전트의 법적 지위

에이전틱(Agentic) AI 시스템은 직접적이고 지속적인 인간 개입 없이 의사결정을 내리며 행동을 수행하는 고급 AI 형태로서 [Squire Patton Boggs, 2025], 고유한 법적 리스크를 생성한다. 캘리포니아 AB 316법(2026년 1월 발효)은 피고가 AI 시스템의 자율 작동을 책임 회피의 항변으로 사용하는 것을 명시적으로 금지했다 [Lawfare, 2025]. 이는 "AI가 한 일이다"라는 항변이 법적으로 무효화됨을 의미하며, AI를 배포하는 기업은 AI의 모든 행위에 대해 인간 조직과 동일한 수준의 책임을 부담해야 한다.

향후 0-5년 내에는 감사, 문서화, 모니터링 등 새로운 컴플라이언스 의무가 예상되지만 AI "권리"는 부재할 것이며, 장기적으로는 초자율 AI에 대한 제한적 법적 능력 부여 논의가 진행될 전망이다. 그러나 대다수 전문가는 AI에 대한 완전한 법인격 부여를 반대하고 있다 [Medium/Adnan Masood, 2025].

### AI 전용 보험 상품 동향

2025년 4월 Armilla Insurance Services가 Lloyd's 인수인(Chaucer Group 포함)이 인수하는 AI 전용 책임보험 상품을 출시하여, 환각(hallucination), 모델 성능 저하, 알고리즘적 장애 등 AI 고유의 위험을 명시적으로 보장하기 시작했다 [Hunton Andrews Kurth, 2025]. Google은 Beazley, Chubb, Munich Re와 파트너십을 통해 Google Cloud 고객 대상 맞춤형 AI 보장 사이버보험을 도입했다 [Hunton Andrews Kurth, 2025]. 그러나 보험업계 전반에서는 AI 특정 면책 조항을 통해 보장을 제한하거나 배제하려는 움직임이 관찰되므로, 기존 보험 약관의 AI 손실 보장 여부를 긴급히 확인해야 한다 [ABA, 2025].

---

## 6. 데이터 프라이버시와 AI

### GDPR 누적 벌금 58.8억 유로

2024년 GDPR 벌금 총액은 12억 유로에 달했으며, 시행 이후 누적 벌금은 58.8억 유로에 이른다 [secureprivacy.ai, 2026]. 다크 패턴이 규제 집행의 최전선으로 부상하고 있으며, 프랑스 CNIL의 Google에 대한 1억 유로 벌금(쿠키 거부를 수락보다 어렵게 만든 행위)이 선례를 형성했다 [secureprivacy.ai, 2026].

주목할 규제 동향으로, EU 집행위원회는 2025년 4분기에 GDPR 개정안을 제안하여 AI 시스템의 개발 및 운영을 "정당한 이익(legitimate interest)"으로 인정하고, AI 모델 훈련을 위한 특수 범주 데이터 처리에 대한 새로운 법적 근거를 도입하며, 중소기업에 대한 의무를 간소화하는 방안을 포함했다 [Crowell & Moring, 2025].

### 데이터 최소화 원칙과 AI Native의 구조적 충돌

AI 모델의 성능은 대규모 데이터에 의존하지만, GDPR 제5조의 데이터 최소화 원칙과 목적 제한 원칙은 이와 직접 충돌한다. 이 긴장을 관리하기 위한 핵심 전략은 세 가지로 정리된다.

첫째, **프라이버시 엔지니어링의 사전적 적용**이다. 사후 감사 대응에서 사전적 프라이버시 설계(privacy by design)로의 전환이 필수적이다 [dpocentre.com, 2025]. 둘째, **합법적 처리 근거 확보**가 필요하다. EU 집행위의 GDPR 개정안에서 AI 개발/운영을 "정당한 이익"으로 인정하려는 시도는 이 충돌을 완화하려는 규제적 대응이나, 최종 채택까지 불확실성이 존재한다 [Crowell & Moring, 2025]. 셋째, **기술적 조치**로서 차등 프라이버시(differential privacy), 연합학습(federated learning), 합성 데이터(synthetic data) 등 프라이버시 보존 기술(PETs)을 통해 대규모 데이터 활용과 최소화 원칙의 양립을 추구해야 한다.

### 한국 개인정보보호법 4단계 프레임워크

개인정보보호위원회(PIPC)의 생성형 AI 안내서는 AI 수명주기를 4단계로 구분한다 [개인정보보호위원회, 2025].

| 단계 | 내용 | 핵심 요구사항 |
|------|------|-------------|
| 1단계: 목적 설정 | 개인정보 처리 목적의 적법성 확인 | 처리 목적의 명확한 특정 및 법적 근거 확보 |
| 2단계: 전략 수립 | 데이터 수집 및 처리 전략 수립 | 수집 범위 최소화, 처리 방법론 문서화 |
| 3단계: AI 학습/개발 | 훈련 데이터의 개인정보 처리 기준 및 안전조치 | 비식별화, 안전조치 이행, 영향평가 |
| 4단계: 시스템 적용/관리 | 서비스 운영 시 법적 기준과 안전조치 | 지속적 모니터링, 정정/삭제 대응 체계 |

### 동의 관리와 적법한 이익

AI Native 환경에서의 동의 관리는 Consent Mode v2의 올바른 구현, 동의 인터페이스의 다크 패턴 위반 테스트, 2025 SCC 참조를 반영한 벤더 계약 갱신, AI 처리의 정당한 이익 평가(LIA) 실시, 처리 활동 기록(ROPA) 문서화를 포함해야 한다.

---

## 7. 법무/컴플라이언스 실행 체크리스트

### AI Native 기업이 지금 확인해야 할 15가지 항목

**[즉시 조치 - 2026년 상반기]**

- [ ] 1. 자사 AI 시스템을 EU AI Act 리스크 분류 체계(금지/고위험/제한/최소)에 따라 분류 완료
- [ ] 2. 금지 AI 관행(제5조) 해당 여부 긴급 점검 (2025.2.2 이미 시행)
- [ ] 3. 고위험 AI 시스템에 대한 적합성 평가 절차 착수 (2026.8.2 마감)
- [ ] 4. 한국 AI 기본법 의무사항 이행 현황 점검 (고영향 AI 영향평가, 사용자 고지)
- [ ] 5. AI 훈련 데이터의 저작권 합법성 소급 감사 실시
- [ ] 6. 기존 보험 약관의 AI 손실 보장 여부 확인 및 AI 전용 보험 검토

**[단기 조치 - 2026년 하반기]**

- [ ] 7. 다중 관할권 컴플라이언스 매트릭스 구축 (EU, 미국, 한국, 일본, 싱가포르)
- [ ] 8. GPAI 모델 기술 문서 작성 및 EU AI Office 제출 준비
- [ ] 9. AI 생성물에 대한 인간 창작적 기여 문서화 프로세스 수립
- [ ] 10. GDPR/개인정보보호법 AI 특화 프라이버시 영향평가(PIA) 절차 수립
- [ ] 11. 신 제조물책임지침 국내법 전환 대비 (2026.12.9 시한)

**[중기 조치 - 2027년]**

- [ ] 12. ISO/IEC 42001:2023 기반 AI 관리시스템 인증 추진
- [ ] 13. 이사회 수준의 공식적 AI 거버넌스 프레임워크 도입 (현재 도입 기업 36%) [Cleary Gottlieb, 2025]
- [ ] 14. 에이전틱 AI 배포 시 대리책임 리스크 평가 체계 수립
- [ ] 15. AI 관련 경영 보고 지표 수립 (현재 수립 기업 6%) [Cleary Gottlieb, 2025]

### 우선순위별 실행 로드맵

```
2026 Q1-Q2  [긴급] 리스크 분류, 금지 관행 점검, 한국 AI 기본법 대응, IP 감사
     |
2026 Q3     [핵심] EU AI Act 고위험 시스템 전면 적용 (8.2) 대비 완료
     |
2026 Q4     [중요] 신 제조물책임지침 국내법 전환 (12.9) 대비, GPAI 문서 제출
     |
2027 Q1-Q2  [전략] ISO 인증, 이사회 거버넌스, 에이전틱 AI 책임 체계
     |
2027 Q3     [경과] 규제 제품 내장 고위험 AI 경과 조치 종료 (8.2)
```

---

## 참고 출처

- [EU AI Act 원문](https://artificialintelligenceact.eu/) - EU AI Act, 2024
- [Stanford HAI AI Index 2025](https://hai.stanford.edu/ai-index/2025-ai-index-report/policy-and-governance) - Stanford HAI, 2025
- [IAPP Global AI Governance Tracker](https://iapp.org/news/a/global-ai-law-and-policy-tracker-highlights-and-takeaways) - IAPP, 2025
- [U.S. Copyright Office AI Report](https://www.copyright.gov/ai/) - U.S. Copyright Office, 2025
- [한국 AI 기본법 영문본 (Georgetown CSET)](https://cset.georgetown.edu/publication/south-korea-ai-law-2025/) - U.S. ITA, 2025
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) - NIST, 2023
- [Singapore IMDA AI Governance](https://www.imda.gov.sg/about-imda/emerging-technologies-and-research/artificial-intelligence) - IMDA/MAS, 2025
- [Copyright Alliance AI Lawsuit Tracker](https://copyrightalliance.org/ai-copyright-lawsuit-developments-2025/) - Copyright Alliance, 2025
- [Lawfare - Agentic AI Liability](https://www.lawfaremedia.org/article/how-existing-liability-frameworks-can-handle-agentic-ai-harms) - Lawfare, 2025
- [EU Product Liability Directive (Reed Smith)](https://www.reedsmith.com/articles/eu-product-liability-directive-software-digital-products-cybersecurity/) - Reed Smith, 2025
- [개인정보보호위원회 생성형 AI 안내서](https://www.pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS074&mCode=C020010000&nttId=11410) - PIPC, 2025
- [MAS AI Risk Management Guidelines](https://www.mas.gov.sg/news/media-releases/2025/mas-guidelines-for-artificial-intelligence-risk-management) - MAS, 2025
- [Hunton Andrews Kurth - AI Insurance](https://www.huntonak.com/) - Hunton Andrews Kurth, 2025
- [Bloomberg Law - Universal Music v. Anthropic](https://news.bloomberglaw.com/) - Bloomberg Law, 2026
- [National Law Review - NYT v. OpenAI](https://www.natlawreview.com/) - National Law Review, 2026
- [Crowell & Moring - GDPR Amendment](https://www.crowell.com/) - Crowell & Moring, 2025
- [김앤장 - 생성형 AI 개인정보 가이드](https://www.kimchang.com/) - 김앤장, 2025
- [Cleary Gottlieb - AI Governance](https://www.clearygottlieb.com/) - Cleary Gottlieb, 2025
- [IPWatchdog - AI Copyright Cases](https://ipwatchdog.com/) - IPWatchdog, 2025
