# 예비 DEV-00 및 A~H 인계 추적

기준 commit ca015ab6c5c20f4ea1636c2f510100b2507f3e28. [예비 I](../../DEV-00I-heroes.md)는 공개 영웅, 숙소, 수명, 부상/은퇴 후보를 정리했다. 기존 문서·R01~R25·OPS-CF-01·모드 및 기능 ID 보존.

| 선행 ID | 확인한 요구 | I 대응 / 미확인 |
|---|---|---|
| A I01 | FEATURE-HERO-001~015,018,020; 수명·불사·경험치 | [규칙](HERO-RULE-MATRIX.csv), [소환](HERO-SUMMON-PROBABILITY.md), [생명](HERO-LIFECYCLE-MODELS.md), 실기 수명 |
| A I02 | FEATURE-HERO-016/017/019/021/022/025, 장비·계승·원정 | [계승](HERO-INHERITANCE-DESIGN.md), [장비](HERO-EQUIPMENT-MODELS.md), [원정](EXPEDITION-DESIGN.md), 현행 실제 UI |
| B I01 | SCREEN-HERO-001~015, B-UV06, 예시 12/12 및 195/447 수치 | [UI](HERO-UI-REQUIREMENTS.md), [상태](HERO-SLOT-STATE-MATRIX.csv), 전역 한도 확인 |
| C C-F06 | C-UV04 C-UV05, COMBAT-DEATH-004/005 COMBAT-HEAL-002/004 COMBAT-GUARD-002 | [전투](HERO-COMBAT-INTEGRATION.md), [상호작용](HERO-SKILL-INTERACTIONS.md), 실제 기력·부활 |
| D D-F05 | RECRUIT-CAP-003 RECRUIT-SLOT-001/002, 조건부 +5 정원 및 특수 가중치 | [정원](HERO-CAPACITY-COMPARISON.md), [상태](HERO-SLOT-STATE-MATRIX.csv), 조건 해제 초과와 개별 추첨 확률 |
| E E-H04 | ECON-CUR-004 ECON-UPG-002 ECON-META-002, 영웅과 재화·SP 보정 | [성장](HERO-PROGRESSION-MODELS.md), [경제](HERO-RESOURCE-ECONOMY.md), 실측 원가 |
| F F-H03 | F-REQ-06 F-REQ-16 F-RULE-27/28, 생명·파견·아티팩트, 장기 정체 | [초기화](HERO-RESET-PERSISTENCE-MATRIX.csv), [장기](LONG-TERM-HERO-SIMULATION.md), 이벤트 특례 |
| G G-H02 | G-REQ-07 G-REQ-08, 영웅 선택·광고·구매 및 확률/수명 | [수익화](HERO-MONETIZATION-BOUNDARIES.md), 정책·실기 O |
| H H-H01 | H-REQ-05 H-REQ-07, H-RESET-06/10, 600초/전체 유효 참가자 백분율 | [격리](HERO-TIME-ATTACK-ISOLATION.md), iOS/Android·실제 서버 N |

[A handoff](../DEV-00A/FOLLOW-UP-RESEARCH.csv) · [B handoff](../DEV-00B/FOLLOW-UP-RESEARCH.csv) · [C](../DEV-00C/FOLLOW-UP-RESEARCH.csv) · [D](../DEV-00D/FOLLOW-UP-RESEARCH.csv) · [E](../DEV-00E/FOLLOW-UP-RESEARCH.csv) · [F](../DEV-00F/FOLLOW-UP-RESEARCH.csv) · [G](../DEV-00G/FOLLOW-UP-RESEARCH.csv) · [H](../DEV-00H/FOLLOW-UP-RESEARCH.csv).
기존 D 개별 +5 군 정원 효과 및 편성 해제/초과 시 모집 처리, 특수 영웅에 따른 기존 확률 문제는 별도 실기 I-UV03으로 유지하며 독자 신규 규칙에 복제하지 않는다. 제안 기본 일반병사 50 및 Godot 후보, 영웅 모델·정원·수명 승인 대기. F-D의 365일/3년/5년 stage 24 유지 및 재화 잉여 문제를 원본 수치로 보존.
