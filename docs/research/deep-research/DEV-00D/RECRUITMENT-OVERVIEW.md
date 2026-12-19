# DEV-00D 일반 병사 모집

**READY_WITH_LIMITATIONS** · 2026-12-16 JST · 기준 `956e474485862313870aa4fa1f9e737f048e694e`

| 질문 | 공개 근거에서 확인한 범위 |
|---|---|
| 모집 | 병사 탭의 `契約ガチャ`에서 런 코인으로 한 후보를 뽑아 확정한다. 초반 풀은 솔저와 레인저다. |
| 가격 | 0명 스틸 두 장에서 **500코인**. 명계의 감옥 보유 38–45의 차기 8개 가격은 약 4배씩 증가. 모든 런의 공통식과 최신 첫 10회는 미확인이다. |
| 결과 | `追加で引く`는 현재 후보를 확정하며 다음 코인 계약으로 이어지는 것으로 공략에서 설명한다. 광고 `引き直す`는 현 계약을 최대 2회 다시 추첨한다는 공략 사례가 있다. |
| 정원 | v2.3.1 커뮤니티 기록 20→61. GameWith 3.10.4 기록 20→69에는 대대 지휘 +5가 포함된다. 조사일 iOS 3.19.2 상한은 실기 확인 대상이다. |
| 병력 | 34 일반 병종, 3 지휘관, 7 파생체. 공식 설명의 포털 부활과 고용 카운터·비용의 관계는 추가 관찰이 필요하다. |
| 분기 | 숲 방어전은 훈장으로 병종을 선택한다. 잠든 신들의 도전은 소울 스킬 소환을 쓴다. 명계의 전과에는 특정 병종·등급·보유 수가 반영된다. |

[계약 기사](https://gamewith.jp/roguewithdead/555872) · [0명 스틸](https://img.gamewith.jp/img/4e39807d62b28456f407123ebbf1c0cd.png) · [명계 가격](https://wikiwiki.jp/rwd/攻略/冥界の牢獄) · [공식 도전 FAQ](https://www.rwtd.net/post/how-to-play-the-trials-of-the-slumbering-dieties-event)

일반 게임의 골드·비용 상승·무작위·획득·보상 광고 재추첨·상한 및 부대 전략을 보존한다. iOS/Android 규칙과 순위 경쟁의 공정성을 함께 검토한다. 50명과 코인 추가 계약의 채택은 사용자 승인 및 밸런스 검증 대상이다. [요구사항](../../../requirements/USER-REQUIREMENTS.md) · [추적표](../../../requirements/REQUIREMENTS-TRACEABILITY.csv)

- 원본 흐름 및 예외 [상태 전환](RECRUITMENT-STATE-MACHINE.md) · [규칙 매트릭스](RECRUITMENT-RULE-MATRIX.csv) · [모드 21행](MODE-RECRUITMENT-MATRIX.csv)
- 수치·병종 [비용](RECRUITMENT-COST.md) · [후보군](RECRUITMENT-POOL.md) · [정원](ARMY-CAPACITY.md) · [병종](RECRUITABLE-UNIT-CATALOG.csv)
- 신규 설계 [정원 비교](NEW-GAME-CAPACITY-COMPARISON.md) · [일일 타임어택](TIME-ATTACK-RECRUITMENT.md) · [상태 무결성](RECRUITMENT-INVARIANTS.md)
- 검증 [출처표](SOURCE-REGISTER.csv) · [직접 확인 양식](USER-VERIFICATION.md) · [완료 보고](DEV-00D-COMPLETION.md)

## 신규 요구사항 연결

| 기존 ID | 이번 조사·설계 검토 |
|---|---|
| R01, R23, R24 | [동일 입력과 난수·오프라인 저장 및 경쟁 로그](RECRUITMENT-INVARIANTS.md) |
| R06, R07 | [골드 차감과 증가 관찰](RECRUITMENT-COST.md) · [경제 후보](RECRUITMENT-ECONOMY-SIMULATION.md) |
| R08 | [가중치·후보군·중복](RANDOM-DRAW-MECHANICS.md) |
| R09, R16 | [결과 획득·광고 재추첨](AD-REROLL.md) · [상태 전이](RECRUITMENT-STATE-MACHINE.md) |
| R10 | [상한·슬롯·전략 비교](NEW-GAME-CAPACITY-COMPARISON.md) |
| R11, R12 | [환생과 영구 정원](REBIRTH-RECRUITMENT.md) |
| R13, R14, R15, R24 | [10분 경쟁·공정성 조건](TIME-ATTACK-RECRUITMENT.md) |
| OPS-CF-01 | [사용자 계정 운영 조건](../../../requirements/USER-REQUIREMENTS.md#cloudflare-계정-운영-조건) |
