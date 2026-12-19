# DEV-00E 경제·성장 심층 조사

**READY_WITH_LIMITATIONS** · 2026-12-16~17 JST · 기준 `7372585fca644f7e6a5102619c31aa0b25ac90f3`

| 검토 항목 | 결과 |
|---|---|
| 공개 경제 | 런 코인으로 모집·병종·퀘스트를 강화한다. 귀환 이후 보옥·아티팩트·직업 경험치가 다음 런과 연결된다. 모드 전용 화폐·수정·교환 기간은 독립적으로 확인한다. |
| 신설 항목 | 천추편의 퀘스트 진화는 특정 상점 AF와 퀘스트 레벨을 조건으로 보상을 늘리고 시간을 줄인다는 자료가 있다. 보옥을 다이아로 바꾸는 주간 시즌 상점, 상야·해역 기간 통화 이월의 상설 권한 차이, 방어전 방치 코인 예외도 등록했다. |
| 모집과 가격 | D-F01 우선 검토. 공개 You 첫 코인 가격 500, 명계 후기 여덟 가격은 DEV-00D의 관찰 조건으로 유지한다. 신규 지급·부대 강화·만석 전후 지출은 별도 합성 원장에서 계산했다. |
| 신규 경제 | A 접근성, B 전략 균형, C 장기 반복. 각각 11개 시간 지점, B 정원 8개, 공통 600초 전략 5개, 주요 입력 11개 양방향 민감도를 계산했다. |
| 결정 보류 | 50명, 코인 추가 계약, 원장 범위, 가격·확률·광고·환생 보상 및 큰 수 표현은 후보 상태다. |

[공식 플레이 가이드](https://www.rwtd.net/tutorial) · [퀘스트·진화 자료](https://wikiwiki.jp/rwtd_db/クエストについて) · [해역 이월 사례](https://gamewith.jp/roguewithdead/574284)

일반 플레이는 광고 없이 핵심 진행이 가능한 수급을 우선 검토한다. 경쟁용으로 초기 골드·퀘스트·모집 가격/확률·정원을 고정하고 유료 성장과 일반 인벤토리를 받지 않는 600초 계약을 제안한다. R01~R25 및 OPS-CF-01은 기존 문서에 유지하며 경제 제안 ID는 별도 승인 대상이다. [기존 요구사항](../../../requirements/USER-REQUIREMENTS.md) · [추적표](../../../requirements/REQUIREMENTS-TRACEABILITY.csv) · [경제 제안 목록](ECONOMY-REQUIREMENTS.md)

- 공개 자료 [경제 규칙표](ECONOMY-RULE-MATRIX.csv) · [재화 카탈로그](CURRENCY-CATALOG.csv) · [획득·소비](ECONOMY-SOURCES-SINKS.csv) · [모드 21행](MODE-ECONOMY-MATRIX.csv) · [출처 66행](SOURCE-REGISTER.csv)
- 모형 [퀘스트](QUEST-PROGRESSION-MODELS.md) · [모집](RECRUITMENT-ECONOMY.md) · [세 가지 경제](NEW-GAME-ECONOMY-MODELS.md) · [600초](TIME-ATTACK-ECONOMY.md) · [1년](LONG-TERM-SIMULATION.md)
- 검증 [산술·무결성](ECONOMY-INVARIANTS.md) · [사용자 관찰](USER-VERIFICATION.md) · [감사](COVERAGE-AUDIT.md) · [완료 보고](DEV-00E-COMPLETION.md)
