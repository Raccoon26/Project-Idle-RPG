# DEV-00F 완료 보고

**READY_WITH_LIMITATIONS · 2026-12-17 JST**. 공개 조사, 독자 가상 모델, 재현 계산과 종합 감사까지 완료했다.

- 귀환·환생·수집 규칙 38건. 공개 확인은 VERIFIED 12건, CORROBORATED 8건으로 20건이다. 나머지는 ESTIMATED 4건, UNVERIFIED 5건, USER_VERIFICATION_REQUIRED 2건, PROPOSED 7건이다. 이번 조사에서 공식 세부 기능 2건을 신규로 확인했다. 3.16.1 금단 보물 일괄과 잠든 신들의 도전에서 문서화된 두 재화 이월이다. 3.19.2의 세 가지 선택형 일괄 지급 수정은 선행 기능을 조건 단위로 재검토했다. [규칙](REBIRTH-RULE-MATRIX.csv) · [공식 노트](https://apps.apple.com/jp/app/id1515542137) · [공식 도전 가이드](https://www.rwtd.net/post/how-to-play-the-trials-of-the-slumbering-dieties-event)
- 생존 귀환·지휘관 사망·같은 런의 병사 재소환·목표/자동화 후보를 나누었다. 27개 초기화/보존 항목과 21개 기존 모드·활동을 대조했다. 문서화된 생존 귀환 전용 보상은 시사점으로 남기고 사망 전체 배율은 미확인으로 두었다. [상태표](RESET-PERSISTENCE-MATRIX.csv) · [모드](MODE-PROGRESSION-MATRIX.csv)
- 거리·활동·복합 보상과 귀환 전략 18건을 검산했다. 365일 하루 30분 평균 런은 F-A 19.57분, F-B 14.00분, F-C 7.63분, F-D 18.07분이다. 빠른 반복이 높은 기록을 보장하지 않았다. [보상과 전략](RETURN-STRATEGY-ANALYSIS.md)
- 영구 상한 7개 후보 및 9개 소비처, 아티팩트 효과 15개 분류·중복 구조 5종·중첩, 고정 시드 수집 18조합을 검토했다. 500종 전부를 등록하는 중앙값은 무보정 4,473회, 희귀·미획득 보정 709회, 중복 선택 교환 992회다. 이 수치는 가상이며 완주 후 잉여 중복 재고를 검토해야 한다. [상한](PROGRESSION-CAP-ANALYSIS.md) · [소비](PERMANENT-CURRENCY-SINKS.md) · [수집](ARTIFACT-PROBABILITY-MODELS.md)
- F-D의 365일/3년/5년 최고 단계는 24/24/24, 레벨 57/81/100, 잔액 59/115/5,089다. 기준 365일 E-A/B/C의 레벨과 잔액은 80/10,584, 100/7,216, 120/1,130이었다. F-B는 5년 30분 79마크지만 19단계에서 정체했고 하루 60분에서 레벨 200의 실험 상한 및 13,444 잔액에 닿았다. [장기 결과](LONG-TERM-PROGRESSION-MODELS.md)
- E 시간표의 빈 11행 A/B/C 33개 셀을 기존 CSV로 복구했다. E 계산·입력·스크립트는 그대로이고 E 재실행은 없었다. 새 F 표·링크·원장·정확한 수량/참조, F 재현, 선행 기준 일치와 저장 조건을 독립적으로 감사했다. [비교와 결함 기록](PRELIMINARY-COMPARISON.md) · [독립 감사](COVERAGE-AUDIT.md)
- 600초 일일 경쟁의 날짜별 공통 상태와 독립 원장을 제안했다. E 24단계 동점은 DEV-00H 대기열, 영웅 수명·영구 사망은 I, 모드 해금은 J, 저장·복구는 L, 확률·광고 정책은 G/O에 배정했다. 범위 50 후보와 수직·수평 상수, 확률·피티·재화 교환·광고는 사용자 결정 대기다. [경쟁](TIME-ATTACK-ISOLATION.md) · [인계](FOLLOW-UP-RESEARCH.csv) · [사용자 검증](USER-VERIFICATION.md)

작업 기준은 승인 USB `E:/Project-Idle-RPG`의 `feef324703ee99cfbb1dd57280280d3e1aa67c97`였다. 전체 파일 합계 100MB 이내이며, 프로젝트 파일을 체크아웃 외부에 생성하지 않았다. OS·브라우저·Codex 자체 로그와 캐시는 프로젝트 데이터와 독립이다. Git 보고는 브랜치의 최종 HEAD, [Draft PR #1](https://github.com/Raccoon26/Project-Idle-RPG/pull/1), 작업 완료 답변에 기록한다. 구현·리소스 생성 없이 종료하고 DEV-00G는 사용자 승인 대기다.
