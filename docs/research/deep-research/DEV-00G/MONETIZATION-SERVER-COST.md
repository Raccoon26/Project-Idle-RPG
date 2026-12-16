# 보상·구매 원장 사용량과 Cloudflare 비용

OPS-CF-01의 프로젝트 전용 Account ID `a221b95f7bbb9b9a3c4c50ceea444d16`에 한정한다. Free부터 검토하고 계정 내 Workers·D1·KV·Queues·R2 사용량과 다른 기능의 공유분은 미확인이다. 인증된 Account ID 및 실제 잔여 용량 대조와 유료 승인 이후에만 기술 실증을 배정한다.

| 기술 | 용도·공식 Free 한도 |
|---|---|
| Workers | 상태 조회, 검증·웹훅, 보상 커밋. 100,000요청/일·호출당 10ms CPU. Paid 최소 USD 5/월, 1,000만 요청과 3,000만 CPU ms 포함 |
| D1 | 거래·권리·보상·outbox와 고유 ID. 500만 읽기 행/일, 10만 쓰기 행/일, DB당 500MB·계정 5GB. Paid는 10GB/DB이며 인덱스 행 쓰기도 비용 |
| KV | 캐시 미스의 여유·시간 제한을 고려한 권리 스냅샷 후보. Free 10만 읽기·1천 쓰기/삭제/list 각각 일 한도, 1GB. 권리 취소·원장 서명용 정본은 D1 |
| Queues | 콜백 배치 검증·재시도 및 에러 분리. Free 10,000 연산/일, ≤64KiB 한 메시지 정상 write/read/delete 3연산, 재시도는 별도 |
| R2 | 비식별 오류 집계·제한 백업. Standard 10GB-month·Class A 백만·B 천만 Free. 2027 계산 기준 무료 초과 USD 0.0185/GB-month |

[Workers](https://developers.cloudflare.com/workers/platform/pricing/) · [D1 요금](https://developers.cloudflare.com/d1/platform/pricing/) · [D1 제한](https://developers.cloudflare.com/d1/platform/limits/) · [KV](https://developers.cloudflare.com/kv/platform/pricing/) · [Queues](https://developers.cloudflare.com/queues/platform/pricing/) · [R2](https://developers.cloudflare.com/r2/pricing/)

가정은 DAU당 권한 읽기 0.45회/일, 기본 광고 수익 표의 유효 노출×완료율 .94, 구매/환불 사건 .006/일, 건당 지급 D1 3읽기/4쓰기와 구매 5읽기/6쓰기, 완료 광고의 20% 조회, 최대 20건씩 Queue Worker 배치다. 30일 핫 상태와 365일 오류 로그, 2/5/12ms의 CPU 후보를 달리한다. KV 비용은 아직 도입하지 않은 캐시로 계산하지 않았다. D1 30일 밖의 구매 멱등키·영구 권리의 저충실도 보존, 플랫폼 API 임계, 수집할 로그 규모는 후속 실측과 별도 예산이 필요하다.

| DAU, 기준 CPU 5ms | 요청/일 | D1 쓰기/일 | 큐 연산/일 | 핫 저장 GB | 월 예산 USD |
|---:|---:|---:|---:|---:|---:|
| 1,000 | 1,307 | 2,759 | 2,060 | .013 | 0 |
| 5,000 | 6,536 | 13,795 | 10,301 | .063 | 5.00 |
| 10,000 | 13,072 | 27,590 | 20,603 | .125 | 5.00 |
| 100,000 | 130,725 | 275,903 | 206,027 | 1.254 | 7.07 |
| 1,000,000 | 1,307,247 | 2,759,030 | 2,060,273 | 12.542 | 79.84 |

5,000 DAU부터 이 가정에서는 Queue가 먼저 무료 일 한도를 넘긴다. 10,000 DAU에서 월 약 392,174 요청, D1 일간 읽기 약 26,584행, 월 큐 약 618,082 연산이다. 12ms 가정은 규모와 무관하게 호출 CPU 상한을 넘긴다. 무료 예산 0 표기는 예상 한도 비교에 해당한다. 대량 볼륨에서는 단일 DB 용량·쓰기 경합·공유 사용량, 재시도 복제·실시간 스파이크가 별도 병목이다. D1과 큐는 원자 커밋을 공유하지 않아 outbox로 결합한다. 효과 비용의 원장 경계와 약속 기간은 DEV-00N과 DEV-00L에서 실증한다. [기존 경쟁 비용 추정](../../../architecture/SERVER-COST-ESTIMATION.md) · [신규 비용 모델 27행](REVENUE-SIMULATION-RESULTS.csv)
