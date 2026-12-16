# DEV-00C 전투 조사

조사 기준일은 2026-12-16 JST다. 상점 공개 이력은 3.19.2까지 확인했다. 공식 안내·패치, 공개 공략의 화면과 표, 커뮤니티 관찰을 사용했다. 직접 플레이와 영상 프레임 계측은 수행하지 않았다. 공개 페이지의 날짜와 실제 캡처의 빌드는 별개다. [App Store 패치](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137) · [출처 등록부](SOURCE-REGISTER.csv)

- 기본 런은 지휘관·병력의 자동 진군과 자동 공격 위에 계약, 런 강화, 탭 및 스킬 개입을 얹는다. 처치와 퀘스트가 코인을 제공하고 귀환은 영구 성장으로 연결된다. 진행 거리, 화면의 카메라 위치, 포털 위치는 서로 다른 관찰값이다. [공식 가이드](https://www.rwtd.net/tutorial) · [전투 흐름](COMBAT-STATE-MACHINE.md)
- 명계 가드 층 차감의 사례, 오버힐 상한과 표시, 도전의 소울·진화·존, 천추의 희귀 습격을 구체화했다. 일반 HP 피해식, 타깃 우선순위, 내부 스폰 스케줄, 동일 타격에서 가드와 HP가 바뀌는 순서에는 통제된 관측이 필요하다. [규칙 매트릭스](COMBAT-RULE-MATRIX.csv) · [산식 증거](FORMULA-EVIDENCE.csv)
- 기존 DEV-00A 모드·기능 ID와 DEV-00B 화면 ID를 그대로 참조한다. [21개 모드 매트릭스](MODE-COMBAT-MATRIX.csv) · [모드별 초기 조건과 제약](MODE-COMBAT-SCOPE.csv) · [A/B 교차 감사](COVERAGE-AUDIT.md)
- 신규 프로젝트의 시간·타깃·정렬·난수·저장·동시성 처리는 독자 후보로 정리했다. [결정론 제안](DETERMINISTIC-COMBAT.md) · [성능 가설](PERFORMANCE-ANALYSIS.md)

## 상태 해석

| 상태 | 이 단계에서 의미하는 범위 |
|---|---|
| VERIFIED | 공식 설명·패치·직접 판독 가능한 UI가 해당 적용 범위에서 규칙을 지지 |
| CORROBORATED | 공개 설명·표·비교 사례에서 근거를 찾음. 관찰 조건·빌드 제약은 행별로 표시 |
| ESTIMATED | 사례 또는 관찰에 바탕을 둔 추정·가설 |
| UNVERIFIED | 공개 자료로 판정할 수 없는 내용 |
| CONFLICTING | 판본·출처·표기가 충돌하는 내용 |
| USER_VERIFICATION_REQUIRED | 기존 데이터로 유효한 플레이 기록을 얻을 때 검증할 항목 |
| PROPOSED | 신규 프로젝트 후보 |

집계에서 확인은 VERIFIED와 CORROBORATED의 합이다. 근거 부족과 범위를 벗어나는 기능은 [미확인 목록](UNVERIFIED-MECHANICS.md) 및 [후속 대기열](FOLLOW-UP-RESEARCH.csv)에 연결한다.
