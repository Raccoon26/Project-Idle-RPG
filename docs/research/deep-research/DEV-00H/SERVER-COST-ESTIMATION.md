# 경쟁 인프라 가상 월 비용

2026-12-17 JST에 조회한 USD 단가, 30일 안정 운영, 계정 기본 요금 한 번, 세금 전이다. 가입·도메인·외부 인증, 장기 백업·지원 인력과 기존 광고/구매 트래픽은 포함하지 않는다. DEV-00G 비용과 실제 계정 무료 여유를 별도 합산 검증해야 한다.

| 자원 | 공개 Free | Paid 주요 단가 |
|---|---|---|
| Workers | 10만 요청/일, 요청당 CPU 10ms | 월 $5, 1천만 요청·3천만 CPU ms 포함. 초과 각각 $0.30/$0.02 per million |
| D1 | 읽기 500만/일·쓰기 10만/일, DB 500MB·계정 총 5GB·최대 10 DB | 월 읽기 250억·쓰기 5천만·5GB 포함, 초과 읽기 백만 $0.001, 쓰기 백만 $1 및 GB-month $0.75 |
| Queues | 10,000 연산/일 | 월 100만 연산 후 백만 $0.40, 짧은 메시지 정상 write/read/delete 총 3회 |
| R2 Standard | 10GB-month, 월 Class A 100만 및 B 1천만 | 올림 과금. A/B 백만 $4.50/$0.36. 2027-01-01 이후 신규는 GB-month $0.0185, 기존은 2027-03-15 전 $0.015 사례 |
| Durable Objects SQLite | 요청 10만/일·13,000 GB-s/일, 읽기 500만/일·쓰기 10만/일·5GB | 월 요청 100만/400,000 GB-s 포함. 초과 단위 올림 백만 $0.15/$12.50; SQLite 초과 저장 GB-month $0.20 |
| 관측 | 수집 0.5GB/일·7일 보존 | 50GB 수집·10GB-month 저장 포함. 초과 $0.25/GB 수집과 $0.10/GB-month 보관 |

[Workers](https://developers.cloudflare.com/workers/platform/pricing/) · [D1](https://developers.cloudflare.com/d1/platform/pricing/) · [Queues](https://developers.cloudflare.com/queues/platform/pricing/) · [R2](https://developers.cloudflare.com/r2/pricing/) · [Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/) · [Observability](https://developers.cloudflare.com/observability/pricing/)

| DAU | 참가 30% | INDEX_FULL_10 큐/일 | 월 비용 (USD) |
|---:|---:|---:|---:|
| 100 | 30 | 170 | 5.00 |
| 1,000 | 300 | 1,700 | 5.00 |
| 5,000 | 1,500 | 8,501 | 5.00 |
| 10,000 | 3,000 | 17,002 | 5.00 |
| 50,000 | 15,000 | 85,008 | 6.06 |
| 100,000 | 30,000 | 170,016 | 12.62 |
| 500,000 | 150,000 | 850,080 | 115.11 |
| 1,000,000 | 300,000 | 1,700,160 | 286.03 |

같은 100만 DAU의 thin, 선별, 전수 10/20Hz, DO 스트레스는 **$115.46 / $222.33 / $286.03 / $302.12 / $543.23**이다. DAU 8점×참가율 10/30/50/80%×5 프로필 160행을 계산했다. 전수 10Hz·30%에선 큐 한도가 약 **5,882 DAU**에서 먼저 넘기 시작하고, 테스트 격자의 다음 값 10,000에서 초과한다. CPU 가정 45/90/200ms는 호출당 Free 10ms를 초과하므로 전수/선별 검증에는 그 이전에도 Paid 가상 예산을 표시했다. thin은 근거가 약해진 낮은 비용 후보다. 테스트 내 0 USD는 다른 사업의 사용량과 실제 CPU가 반영된 약속이 아니다. [160개 규모별 결과](SERVER-COST-SIMULATION.csv) · [부하 가정](LOAD-AND-STORAGE-ESTIMATION.md)

큐로 옮겨도 소비자는 Workers 호출별 CPU 한도를 공유한다. Free 실증에서는 검증·인증·파싱을 포함한 가장 무거운 합법 입력에서 p99 ≤8ms 및 테스트 중 CPU 초과 0건을 후보 통과 기준으로 둔다. 기존 예비 비용의 20%×1.5시도·200ms 및 G 결제 데이터는 비교용이고, H는 경쟁만 별도 계산했다. [Queues 소비자 제한](https://developers.cloudflare.com/queues/platform/limits/) · [이전 서버 계산](../../../architecture/SERVER-COST-ESTIMATION.md)
