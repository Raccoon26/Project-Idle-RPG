# DEV-00H · 일일 10분 경쟁

공개 경쟁 사례, 신규 독립 타임어택, 순위·보상 규칙, 결정론 검증과 비용의 설계 및 경량 재현이다. 기준은 `69cd9427595355e3d922ad42ad2e952ecbc80ffa`의 승인 USB 체크아웃, `dev/dev-00-research`, 열린 [Draft PR #1](https://github.com/Raccoon26/Project-Idle-RPG/pull/1)이다.

| 읽을 항목 | 문서 |
|---|---|
| 조사·인계 | [공개 사례](COMPETITIVE-MODE-RESEARCH.md), [원본/선행 비교](PRELIMINARY-COMPARISON.md), [요구사항](REQUIREMENTS-TRACEABILITY.csv) |
| 신규 경쟁 플레이 | [일일 설계](DAILY-TIME-ATTACK-DESIGN.md), [공정성](TIME-ATTACK-FAIRNESS.md), [초기화 및 이어하기](DAILY-RESET-AND-SESSION.md) |
| 순위·보상 | [점수](SCORE-MODELS.md), [백분율](PERCENTILE-CALCULATION.md), [보상 공급](COMPETITIVE-REWARD-MODELS.md), [UI](RANKING-UI-REQUIREMENTS.md) |
| 검증·운영 | [리플레이](DETERMINISTIC-REPLAY.md), [방어](ANTI-CHEAT-THREAT-MODEL.md), [서버](CLOUDFLARE-ARCHITECTURE-COMPARISON.md), [비용](SERVER-COST-ESTIMATION.md) |
| 재현 및 판정 | [입력](SIMULATION-INPUTS.json), [독립 검증](COVERAGE-AUDIT.md), [완료 보고](DEV-00H-COMPLETION.md) |

저장소 루트에서 `node docs/research/deep-research/DEV-00H/verify.mjs`를 실행한다. Node 내장 모듈로 다섯 CSV를 별도 .tmp 작업 폴더에서 재생성·대조하고 폴더를 정리한다. [가정과 한계](ASSUMPTIONS-AND-LIMITATIONS.md)
