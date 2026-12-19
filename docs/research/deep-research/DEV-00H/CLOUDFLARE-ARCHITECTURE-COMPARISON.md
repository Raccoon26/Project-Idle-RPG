# 제한된 초기 Cloudflare 설계

OPS-CF-01은 지정 프로젝트 계정 `a221b95f7bbb9b9a3c4c50ceea444d16`과 실제 계정 일치 검증, Free 우선과 유료 전환 시 사용자 승인, 다른 서비스의 공유 한도·보호, 비밀의 GitHub 제외를 요구한다. 공개 문서와 모형만 검토했다. 해당 계정의 실제 잔여량 및 리소스·결제 상태는 접근/변경하지 않았다.

| 서비스 | 경쟁 모드 용도와 조건 |
|---|---|
| Workers | 설정/권리 발급, 서명된 시도 접수·상태 및 조회. UI 가용성과 무거운 검증 분리 |
| D1 | 계정별 최고·상태·정산·outbox. 색인+스냅샷, 단일 전체 스캔을 조회마다 수행하지 않음 |
| Durable Objects | 단일 경기 전역 핫키 대신 샤드별 임시 순서·재시도·마감 교정 후보. 최소안에서 필수 아님 |
| Queues | 리플레이 배치·재시도·오류 작업 큐. 재전달을 멱등하게 소비하며 크기 한계를 준수 |
| R2 | 14일 가상 증거 저장과 제한 접근, 키/다이제스트를 D1에 남김. 서버 저장 상태와 보상 커밋은 별도 |
| Cron Triggers | UTC에 새 일자 준비 및 정산 가능한 회차 탐색. Cron 지연은 회차 판정의 기준 시각을 바꾸지 않음 |

| 프로필 | 운영 목적 | 최소 구성 |
|---|---|---|
| LIGHT_THIN | 비공개 파일럿·표시/경계 검토 | Workers+D1+R2+Cron, 클라이언트 점수에 싣는 위험 때문에 공개 경쟁 확정에 부적합 |
| INDEX_SAMPLE | 접수·대기·샘플링 및 추정 범위 | Workers+D1+Queue+R2+Cron, 일부 재현으로 최종 유효 분모를 승인하지 않음 |
| INDEX_FULL_10/20 | 모든 승인 경쟁 기록의 리플레이 가정 | 같은 서비스, 리플레이·사용량 측정 후 구성 선택 |
| PEAK_DO_20 | 마감 집중, 3시도와 조회 4배의 스트레스 | 위 조합에 DO 추가, 객체당 직렬화·재시도 및 분산 비용 실측 |

확정에는 정산 세대 표식과 보상 원장의 고유 키가 필수다. Cron이 여러 차례 불러도 이전 승인 기록이 재지급되지 않게 하고, 승인된 세대 아래에서만 보상 요청을 허용한다. D1과 Queue/R2 사이의 원자 트랜잭션을 가정하지 않는다. 먼저 D1 outbox와 승인 상태를 저장하고 외부 쓰기가 실패하면 재전달한다. [Workers](https://developers.cloudflare.com/workers/platform/limits/) · [D1](https://developers.cloudflare.com/d1/platform/limits/) · [Queues](https://developers.cloudflare.com/queues/reference/delivery-guarantees/) · [DO](https://developers.cloudflare.com/durable-objects/platform/limits/) · [Cron](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
