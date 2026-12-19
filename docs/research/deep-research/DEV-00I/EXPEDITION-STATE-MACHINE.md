# 원정 상태 전이

| 전이 | 조건 | 계정/보상 처리 |
|---|---|---|
| SELECTED → RESERVED | 소유·회복 완료·미편성 / 슬롯 여유 | heroId 및 expectedVersion 원자 잠금 |
| RESERVED → ACTIVE | 승인·서버 now와 duration 검증 | startAt/endAt, seed·rewardVersion 저장 |
| RESERVED → CANCELLED | 승인 실패·예약 만료 | 잠금 해제, 보상 없음 |
| ACTIVE → COMPLETED | now≥endAt, deterministic settlement | 결과/예상 XP 산출, CLAIM_PENDING 유지 |
| ACTIVE → CANCELLED | now<endAt의 유효 취소 | 보상 없음, 영웅 잠금 해제 |
| COMPLETED → CLAIMED | 미수령, missionId unique | 보상/XP 및 반환을 원자 커밋 |
| CLAIMED → RETURNED | 동일 거래의 완료 표시 | 영웅 READY/RESTING, 재요청 기존 결과 |
| CANCELLED → RETURNED | 종료 처리 | 복귀, 취소 기록 유지 |

경쟁하는 완료/취소에서는 서버 authoritative endAt 도달 완료를 우선한다. 미수령은 보상 소유권 예약이며 영웅은 완료 후 별도 claim 반환까지 잠겨 있음. 수령 이벤트와 자동 반복의 전환은 원정 결과를 먼저 보관/커밋하고, 영웅 재예약이 가능한 경우 다음 missionId 발급한다. 모델의 자동 운용은 결과 보관함 기록 후 동일 파티의 즉시 재예약을 가정하므로 UI 설계에서는 자동 승인 시에만 이 명시적 예외 적용. 미수령 보관함과 원정 상태는 구별하며 재예약 시 이전 보상은 독립적으로 수령 가능. idempotencyKey=(accountId, missionId, rewardKind), transaction journal, 스냅샷, outbox; 재접속 앱 재실행은 백그라운드 완료 결과 조회; 실패한 쓰기 재시도 결과 반환. mission seed와 클라이언트 시간 조작 격리. 서버 권위/오프라인 충돌 방향 L/K.
