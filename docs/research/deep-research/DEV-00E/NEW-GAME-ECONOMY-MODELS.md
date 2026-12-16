# 신규 연구 모델 A·B·C

| 프로필 | 의도 | 핵심 차이 | 합성 600초 요약 |
|---|---|---|---|
| A 접근성 | 비용 부담이 낮아 빠른 첫 전력 확보 | 첫 90, 이후 +8%, 선형 퀘스트 70/15초, 초기 모집 우선, 기회비용 완만 | 30명·단계 33 |
| B 전략 균형 | 같은 시간에 모집·강화·퀘스트를 경쟁시킴 | 첫 100, 이후 +12%, 복리 퀘스트 75/20초, 3종 순환 우선순위 | 21명·단계 24 |
| C 장기 반복 | 투자 문턱과 포화형 영구 효과로 재도전 구성 | 첫 120, 이후 +14%, 4레벨마다 보정되는 퀘스트 70/25초, 더 가파른 적과 높은 영구 보정 상한 | 15명·단계 17 |

세 모델의 기본 정원은 비교상 50이다. 절대 전력이나 최고 단계의 비교에는 다른 적 문턱이 들어가므로 모델 간의 점수 서열로 읽을 수 없다. 같은 모델 안에서 한 입력을 바꿀 때 변화가 가장 직접적이다. 퀘스트를 자동 지급하는 대표 슬롯 1개, 5초 틱당 최대 구매 1개, 15초당 단계 진행 검사를 가정했다. 전투·아트·실기 개발물 및 원본 수치 전수 재현이 아니다.

AdVenture Capitalist의 공개 제품 소개에서 생산 규모에 사람과 투자를 더하는 구조를, Idle Champions 제작사 공지에서 오프라인 진척에 별도 근사와 실패 제한을 적용하는 사례를 확인했다. GDC의 장르 연구 개요는 코어·메타 경제와 반복의 관계를 분석 대상으로 삼는다. 여기서는 기존 게임의 정확한 가격과 콘텐츠가 아닌 생산·정산·반복의 선택지를 비교했다. [Hyper Hippo 제품 소개](https://hyperhippo.com/games/adventure-capitalist/) · [Idle Champions 오프라인 발표](https://www.codenameentertainment.com/?page=blog&post_id=993) · [GDC 설계 연구 개요](https://www.gdcvault.com/play/1022065/Idle-Games-The-Mechanics-and)

재현 환경은 기존 Node.js v24.19.0이다. 프로젝트 루트에서 아래 두 명령으로 CSV를 재생성하고 독립 검산을 실행한다. 작성 도구는 Node 표준 모듈만 쓴다. 사용 데이터는 가상 [입력](SIMULATION-INPUTS.csv), [결과](SIMULATION-RESULTS.csv), [민감도](SENSITIVITY-ANALYSIS.csv)다.

```powershell
node docs/research/deep-research/DEV-00E/simulate.mjs
node docs/research/deep-research/DEV-00E/verify.mjs
```
