# DEV-00I — Hero System, Growth, Lifecycle & Expedition

판정 후보 **READY_WITH_LIMITATIONS**, 조사·설계 및 가상 계산 범위. 기준 ca015ab6c5c20f4ea1636c2f510100b2507f3e28, 2026-12-19 JST, dev/dev-00-research, [Draft PR #1](https://github.com/Raccoon26/Project-Idle-RPG/pull/1). DEV-01/DEV-00J 사용자 승인 대기.

## 41개 지정 산출물

| 영역 | 산출물 |
|---|---|
| 01–05 조사 | [README](README.md) · [예비 비교](PRELIMINARY-COMPARISON.md) · [영웅 연구](HERO-SYSTEM-RESEARCH.md) · [규칙](HERO-RULE-MATRIX.csv) · [기능](HERO-FEATURE-MATRIX.csv) |
| 06–09 계층·정원 | [계층](CHARACTER-CLASSIFICATION.md) · [신규 설계](NEW-HERO-SYSTEM-DESIGN.md) · [정원 비교](HERO-CAPACITY-COMPARISON.md) · [슬롯 상태](HERO-SLOT-STATE-MATRIX.csv) |
| 10–14 획득·성장 | [획득](HERO-ACQUISITION-MODELS.md) · [확률](HERO-SUMMON-PROBABILITY.md) · [시뮬레이션](HERO-SUMMON-SIMULATION.csv) · [성장](HERO-PROGRESSION-MODELS.md) · [역할](HERO-ROLE-MATRIX.csv) |
| 15–21 전투·생명·경제 | [전투](HERO-COMBAT-INTEGRATION.md) · [스킬](HERO-SKILL-INTERACTIONS.md) · [생명](HERO-LIFECYCLE-MODELS.md) · [은퇴/사망](HERO-RETIREMENT-AND-DEATH.md) · [계승](HERO-INHERITANCE-DESIGN.md) · [장비](HERO-EQUIPMENT-MODELS.md) · [경제](HERO-RESOURCE-ECONOMY.md) |
| 22–27 원정·보존·경쟁 | [원정](EXPEDITION-DESIGN.md) · [상태 전이](EXPEDITION-STATE-MACHINE.md) · [보상 계산](EXPEDITION-REWARD-SIMULATION.csv) · [초기화 보존](HERO-RESET-PERSISTENCE-MATRIX.csv) · [경쟁](HERO-TIME-ATTACK-ISOLATION.md) · [수익화](HERO-MONETIZATION-BOUNDARIES.md) |
| 28–34 장기·기술 | [장기 분석](LONG-TERM-HERO-SIMULATION.md) · [계산 결과](LONG-TERM-HERO-RESULTS.csv) · [UI](HERO-UI-REQUIREMENTS.md) · [데이터](HERO-DATA-MODEL.md) · [성능](HERO-PERFORMANCE-ESTIMATION.md) · [비용](HERO-SERVER-COST-ESTIMATION.md) · [불변식](HERO-INVARIANTS.md) |
| 35–41 근거·감사 | [출처](SOURCES.csv) · [한계](ASSUMPTIONS-AND-LIMITATIONS.md) · [추적](REQUIREMENTS-TRACEABILITY.csv) · [실기/승인](USER-VERIFICATION.md) · [후속](FOLLOW-UP-RESEARCH.csv) · [감사](COVERAGE-AUDIT.md) · [완료](DEV-00I-COMPLETION.md) |

## 재현

프로젝트 루트에서 기존 Node 런타임(외부 패키지 미설치)을 사용한다.

```powershell
node docs/research/deep-research/DEV-00I/simulate.mjs
node docs/research/deep-research/DEV-00I/verify.mjs
```

[입력](SIMULATION-INPUTS.json), [정원 결과](HERO-CAPACITY-RESULTS.csv), [성장 결과](HERO-PROGRESSION-RESULTS.csv), [서버 결과](HERO-SERVER-COST-RESULTS.csv), [경계 결과](HERO-BOUNDARY-TEST-RESULTS.csv), [검증](VERIFICATION-RESULTS.txt). 별도 verifier는 .tmp 내 자신의 출력만 생성·삭제한다. 실제 게임 구현/서버 배포·기기 측정은 없음. 승인 후보 및 실측은 Q/N 및 후속 단계로 인계한다.
