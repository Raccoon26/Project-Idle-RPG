# DEV-00 심층 조사 상태

- 전체 DEV-00: `DEEP_RESEARCH_IN_PROGRESS`
- 이전 DEV-00A~00Q 문서와 결과: `PRELIMINARY_RESEARCH_COMPLETE`
- 심층 DEV-00A: `READY_WITH_LIMITATIONS`
- 심층 DEV-00B: `READY_WITH_LIMITATIONS`
- 심층 DEV-00C: `READY_WITH_LIMITATIONS`
- 심층 DEV-00D: `READY_WITH_LIMITATIONS`
- 심층 DEV-00E: `READY_WITH_LIMITATIONS`
- 심층 DEV-00F: `READY_WITH_LIMITATIONS`
- 심층 DEV-00G: `READY_WITH_LIMITATIONS`
- 심층 DEV-00H: `READY_WITH_LIMITATIONS`
- 심층 DEV-00I: `READY_WITH_LIMITATIONS`
- 심층 DEV-00J~00Q: 미착수

예비 조사 문서와 [기존 완료 기록](DEV-00-COMPLETION.md)은 당시 결과로 보존한다. [DEV-01~16 로드맵](../roadmap/DEVELOPMENT-ROADMAP.md)은 잠정안이다. [확정 요구사항 25개](../requirements/USER-REQUIREMENTS.md)는 유지한다.

2026-12-16 JST 시작 시점에 현재 체크아웃은 `C:/Users/cksgu/Desktop/Project-Idle-RPG`의 내장 NVMe였다. C: 볼륨 여유 29,731,737,600 B, 저장소 논리 파일 크기 합 285,923 B(.git 포함). 작업 트리는 깨끗하고 `dev/dev-00-research`의 로컬 및 원격은 `55b06a4`, main은 `769f182`였다. 기존 [PR #1](https://github.com/Raccoon26/Project-Idle-RPG/pull/1)은 OPEN/Draft였다. 프로젝트 파일과 임시 작업은 현재 저장소에만 둔다. Codex/OS에서 자체 생성하는 로그의 동작은 이 저장소가 직접 제어할 수 없다.

| 단계 | 심층 상태 |
|---|---|
| DEV-00A 전체 기능 및 콘텐츠 | READY_WITH_LIMITATIONS |
| DEV-00B UI·메뉴·화면 전환 | READY_WITH_LIMITATIONS |
| DEV-00C 전투 및 공식 | READY_WITH_LIMITATIONS |
| DEV-00D 모집·비용·확률·정원 | READY_WITH_LIMITATIONS |
| DEV-00E 경제·성장 | READY_WITH_LIMITATIONS |
| DEV-00F 환생·아티팩트 | READY_WITH_LIMITATIONS |
| DEV-00G 광고·과금 | READY_WITH_LIMITATIONS |
| DEV-00H 타임어택·랭킹·보상 | READY_WITH_LIMITATIONS |
| DEV-00I 에인헤랴르·장기 육성 | READY_WITH_LIMITATIONS |
| DEV-00J 콘텐츠·해금 조건 | 미착수 |
| DEV-00K 오프라인·자동화 | 미착수 |
| DEV-00L 저장·계정 | 미착수 |
| DEV-00M 그래픽·애니메이션·음악 | 미착수 |
| DEV-00N 기술·서버 비용 | 미착수 |
| DEV-00O 스토어·지식재산권 | 미착수 |
| DEV-00P 종합 감사 | 미착수 |
| DEV-00Q 최종 통합·로드맵 | 미착수 |

DEV-00J부터 각 단계는 사용자의 별도 명시 승인 후 진행한다. [PR #1](https://github.com/Raccoon26/Project-Idle-RPG/pull/1)은 심층 DEV-00Q 및 최종 사용자 검토까지 초안으로 유지한다.

[DEV-00A 완료 보고](../research/deep-research/DEV-00A/DEV-00A-COMPLETION.md) · [기능 매트릭스](../research/deep-research/DEV-00A/FEATURE-MATRIX.csv) · [후속 연구 대기열](../research/deep-research/DEV-00A/FOLLOW-UP-RESEARCH.csv)

[DEV-00B 완료 보고](../research/deep-research/DEV-00B/DEV-00B-COMPLETION.md) · [화면 매트릭스](../research/deep-research/DEV-00B/SCREEN-MATRIX.csv) · [UI 후속 연구](../research/deep-research/DEV-00B/FOLLOW-UP-RESEARCH.csv)

[DEV-00C 완료 보고](../research/deep-research/DEV-00C/DEV-00C-COMPLETION.md) · [전투 규칙 매트릭스](../research/deep-research/DEV-00C/COMBAT-RULE-MATRIX.csv) · [전투 후속 연구](../research/deep-research/DEV-00C/FOLLOW-UP-RESEARCH.csv)

DEV-00D는 사용자 지정 체크아웃 `E:/Project-Idle-RPG`에서 로컬과 원격이 일치한 `956e474`를 기준으로 진행했다. 3.10.4의 기초 20·조건부 확장 69 및 공개 첫 가격 500코인을 기록했고, 명계의 감옥 공개 후기 비용 구간과 등급 확률을 검산했다. 최신 정원, 공통 비용식, 병종별 표시 확률, 광고 실패 및 해고는 직접 확인을 기다린다. 50명과 코인 추가 계약은 신규 설계 후보로 유지한다.

[DEV-00D 완료 보고](../research/deep-research/DEV-00D/DEV-00D-COMPLETION.md) · [모집 규칙](../research/deep-research/DEV-00D/RECRUITMENT-RULE-MATRIX.csv) · [독립 감사](../research/deep-research/DEV-00D/COVERAGE-AUDIT.md)

DEV-00E는 승인된 USB 체크아웃 `E:/Project-Idle-RPG`의 `7372585`에서 시작했다. D-F01의 가격·차감·만석 검토, 21개 모드의 재화, 퀘스트·강화·환생 경제와 독자 3종 모델을 비교했다. 600초 경쟁, 365일 장기 성장, 민감도 22건을 재현했다. 원본 최신 비용·오프라인·기간별 효과의 정확식과 신규 정원·상수는 검증 또는 승인 대기다.

[DEV-00E 완료 보고](../research/deep-research/DEV-00E/DEV-00E-COMPLETION.md) · [경제 규칙](../research/deep-research/DEV-00E/ECONOMY-RULE-MATRIX.csv) · [독립 감사](../research/deep-research/DEV-00E/COVERAGE-AUDIT.md)

DEV-00F는 승인된 USB 체크아웃 `E:/Project-Idle-RPG`의 `feef324`에서 진행했다. 귀환·환생 규칙 38건, 보존 상태 27건, 기존 모드 21개를 대조하고, 4개 장기 모델·18개 수집 조합·18개 귀환 전략 조합·20개 민감도 계산을 검증했다. DEV-00E 표의 빈 33개 셀을 원본 CSV에서 복구했다. F-D는 하루 30분 365일에 59마크를 남겼지만 5년까지 24단계에서 정체했다. 장기 잉여와 실질 진전, 상수, 실기 확인은 후속 검토 사항이다. DEV-00G는 별도 승인 대기다.

[DEV-00F 완료 보고](../research/deep-research/DEV-00F/DEV-00F-COMPLETION.md) · [귀환·환생 규칙](../research/deep-research/DEV-00F/REBIRTH-RULE-MATRIX.csv) · [독립 감사](../research/deep-research/DEV-00F/COVERAGE-AUDIT.md) · [후속 연구](../research/deep-research/DEV-00F/FOLLOW-UP-RESEARCH.csv)

DEV-00G는 승인된 USB 체크아웃 `E:/Project-Idle-RPG`의 `99e3aea`에서 진행했다. 수익화 규칙 52개 중 공개 확인·교차 확인 32개, 상품 기록 71개 중 공식/교차 확인 42개, 기존 모드 21개를 대조했다. 8개 국가의 공개 App Store 가격, 일반 계약의 광고 재추첨, 무기한 및 기간 제거권, 구매·보상 상태를 조사했다. 4개 수익화 모델과 운영 곡선, 광고와 IAP, 제거권 및 서버 비용 1,761행과 재추첨 84행을 재현 검증했다. 최신 클라이언트 가격·실기, 예상 전환과 실제 CPU는 대기 상태다. DEV-00H는 별도 승인 후 시작한다.

[DEV-00G 완료 보고](../research/deep-research/DEV-00G/DEV-00G-COMPLETION.md) · [공개 가격](../research/deep-research/DEV-00G/IAP-PRICE-COMPARISON.csv) · [재현 수익](../research/deep-research/DEV-00G/REVENUE-SIMULATION-RESULTS.csv) · [독립 감사](../research/deep-research/DEV-00G/COVERAGE-AUDIT.md)

DEV-00H는 승인 USB 체크아웃 `E:/Project-Idle-RPG`의 `69cd942`에서 진행했다. 규칙 44건과 출처 39건, A~G 인계 8건을 대조했다. E의 600초 다섯 전략 가운데 네 전략의 24단계 동점과 그중 세 전략의 540초 동점을 검증했다. 정수 점수·공동 순위·전체 유효 계정 대비 백분율·날짜별 독립 경쟁 및 보상 원장을 후보로 남겼다. 가상 전수 10Hz 월 비용은 참여 30%, DAU 1만 USD 5 및 100만 USD 286.03이며 실제 CPU·공유 할당은 검증 대기다. DEV-00I는 별도 승인 후 시작한다.

[DEV-00H 완료 보고](../research/deep-research/DEV-00H/DEV-00H-COMPLETION.md) · [백분율](../research/deep-research/DEV-00H/PERCENTILE-CALCULATION.md) · [서버 비용](../research/deep-research/DEV-00H/SERVER-COST-ESTIMATION.md) · [독립 감사](../research/deep-research/DEV-00H/COVERAGE-AUDIT.md)

DEV-00I는 승인 USB 체크아웃 E:/Project-Idle-RPG의 ca015ab6에서 진행했다. 공개 규칙 40건(공개/교차 확인 30), 출처 30건, A~H 인계 9건, 기존 기능 25·화면 15개를 대조했다. 일반 병사 50명과 분리 영웅 3명/보유 50 후보, 성장 및 I-A~E 생명주기, 원정·계승, 600초 공통 경쟁의 일반 성장 격리를 비교했다. 신규 무과금 30분 5년 I-B는 50명·최고 60레벨·잔액 48,786 및 최고 전력 1,446일 정체를 보였고 I-E 강제 은퇴 스트레스는 30은퇴·27계승·최고 13레벨이었다. 장기 성장 하락 및 잉여 재화 문제, 현행 원본 확률/수명·원정, 실제 기기·서버 및 최종 설계 수치는 검증/승인 대기다. DEV-00J의 별도 사용자 승인을 기다린다.

[DEV-00I 완료 보고](../research/deep-research/DEV-00I/DEV-00I-COMPLETION.md) · [규칙](../research/deep-research/DEV-00I/HERO-RULE-MATRIX.csv) · [장기 계산](../research/deep-research/DEV-00I/LONG-TERM-HERO-RESULTS.csv) · [독립 감사](../research/deep-research/DEV-00I/COVERAGE-AUDIT.md) · [후속 연구](../research/deep-research/DEV-00I/FOLLOW-UP-RESEARCH.csv)
