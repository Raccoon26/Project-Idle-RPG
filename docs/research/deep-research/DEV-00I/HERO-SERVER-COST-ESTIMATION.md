# Cloudflare Free 우선 추정

OPS-CF-01 지정 계정 ID `a221b95f7bbb9b9a3c4c50ceea444d16`. 실제 계정 조회/리소스/배포/결제 없음. 2026-12-19 공개 [Workers 가격](https://developers.cloudflare.com/workers/platform/pricing/), [D1 가격](https://developers.cloudflare.com/d1/platform/pricing/), [D1 제한](https://developers.cloudflare.com/d1/platform/limits/), [R2 가격](https://developers.cloudflare.com/r2/pricing/). Free Workers 100,000 요청/일, 10ms CPU/요청; D1 5M read·100k written rows/일 및 5GB 계정/500MB DB·10DB 한도; R2 10GB-month, A 1M, B 10M/월. D1 paid 10GB/DB와 계정 1TB 기본 스토리지 한도도 확인한다. 실제 운영 전 인증 일치 확인 및 사용자 유료 승인.

| 프로필 | 권위·동기화 | 읽기/쓰기 가정 |
|---|---|---|
| LOCAL_BACKUP | 최소 서버 권위, 로컬 성장·R2 backup | 요청 2 read, 0.4 write |
| AUTHORITATIVE_D1 | 계정 상태 D1, 구매/원정 원장 | 10 read, 3 write |
| HYBRID | D1 hot 35%, R2 cold·backup | 6 read, 1 write |

DAU 1천/1만/10만/100만 × 6종 규모 × 3프로필=72행. 소유 min(정의종,100), MAU=4DAU, 2.3 API/DAU/일×1.08 retry, 3ms CPU/요청, 2,048B delta, 한 달 30일. 계정 2,048+720×소유 B; R2 backup 저장 프로필은 계정당 1개 및 쓰기1/읽기2 per DAU/day. D1 DB 최소 shard 수는 Free 0.5GB/paid 10GB 상한; 인덱스 및 장비·백업 역사 추가 여유 미포함. D1 read/write는 rows와 index write 포함하는 추정치다. Workers paid 기본 $5 및 10M requests, 30M CPUms 포함, 초과 각각 $0.30/M·$0.02/M; D1 paid 25B read·50M write·5GB 포함, 초과 $0.001/M·$1/M·$0.75/GB; R2 storage $0.015/GB-month 2026 standard, 초과 GB 및 Class A/B 백만 단위 올림($4.50/$0.36). 공식 R2 변경 공지상 신규 구독은 2027-01-01부터, 기존은 2027-03-15부터 $0.0185/GB-month. 1M hybrid의 초과 287GB 가정에서 월 약 $1.00 추가, 전체 약 $280.56. 실제 구독 시점의 가격은 N에서 재확인. Queues/Durable Objects, 네트워크·비용 추가 서비스 미사용 모델, [Queues 가격](https://developers.cloudflare.com/queues/platform/pricing/)은 향후 원정 큐 평가용. 서버가 실제 전투까지 처리하는 금액 제외.

## 100종 예시 월 USD

| DAU | Local | D1 | Hybrid | Free 가설 |
|---|---:|---:|---:|---|
| 1000 | 0 | 0 | 0 | 세 프로필 단독 |
| 10000 | 0 | 0 | 0 | 세 프로필 단독 |
| 100000 | 14.30 | 23.46 | 18.33 | API 한도 초과 |
| 1000000 | 183.43 | 420.18 | 279.55 | API 및 데이터 초과 |

[전체 계산](HERO-SERVER-COST-RESULTS.csv). 10k authoritative 계정 2.962GB/최소 6 Free DB, 74,520 written rows/일, 24,840 요청/일. 1M hybrid 계정 103.668GB D1(최소 11 paid DB), 296.192GB R2, 2,484,000 written rows/일. 공유 Free 잔여는 H/G/타 서비스 사용량과 합산 필요, Free 가능성은 단독 수치 조건부. 신규 계정·이력·복구·오프라인 분쟁 기준은 L, 실제 쓰기/CPU/sharding/비용 계측 N. 사용자 승인 전 Paid 전환 금지; 구매/경쟁의 권위 트랜잭션은 Local만으로 충분하다고 확정할 수 없다.
