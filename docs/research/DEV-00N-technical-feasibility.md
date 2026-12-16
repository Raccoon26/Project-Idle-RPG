# DEV-00N — 기술적 실현 가능성

| 선택지 | 비교 |
|---|---|
| Godot 4 | MIT 라이선스의 2D UI와 경량 워크플로우 후보(T22). Android export 환경과 iOS macOS/Xcode 필요(T10 T11). AdMob 및 IAP 플러그인 호환·유지보수에 실기기 검증 선행. |
| Unity | 모바일 상대적으로 성숙한 SDK 생태계. 개발 환경과 메모리·빌드 체급은 실측 비교. 2024 공식 발표의 Runtime Fee 취소 및 Personal 20만 USD 한도(T12)는 채택 시 최신 계약 확인. |
| Defold | 모바일 가능한 2D 후보. iOS 번들링 Mac 조건(T13). UI 운영과 확장 모듈 유지보수, 크로스 타깃 결정론 테스트 비용을 검증. |

권고는 Godot 4 검증을 먼저 하고 광고, 결제, 두 스토어 내보내기, 결정론 공유 코어가 모두 통과할 경우 채택하는 것이다. 공통 코어는 고정 정수 틱, 빅넘버 정규화 및 포화, 콘텐츠 스키마·서명된 매니페스트, 고정 PRNG·명시 순서 및 버전별 골든 리플레이를 갖는다. 엔진의 물리·프레임 타임을 점수 계산에서 제외한다. Windows는 Android 검증 경로, iOS 배포는 지원되는 Mac/Xcode 서명과 스토어 검증이 필요하다.

| 서버 기술 | 역할 |
|---|---|
| Workers | 인증·세션·리더보드 HTTP·선택적 WASM 검증 |
| D1 | 고유 세션·점수·claim 원장, 작은 규모 인덱스 조회 |
| R2 | 검증 기록 임시 보존, 큰 규모 일일 순위 스냅샷 |
| Queues | 비동기 검증, 재시도·격리 |
| KV | 공개 규칙/스냅샷 포인터 캐시, 정산 상태는 일관성 있는 저장소 |
| Cron Triggers | UTC 라운드 마감 및 재시작 가능한 집계 스케줄 |
| 선택지 | 규모 증가시 샤드와 배치 집계 또는 별도 컨테이너 검증 워커. 실측한 CPU·쓰기·버스트를 기준으로 전환. |

Workers 무료 10ms는 완전한 재현의 보장이 아니다. 10Hz 600초는 6,000 틱이다. 파싱·인증에 2ms를 쓰면 1틱당 약 1.33µs가 상한이므로 이벤트 기반 모델이 실측 문턱을 넘을 때만 무료 채택한다. 제한·월비·도메인 없는 테스트 범위는 [서버비](../architecture/SERVER-COST-ESTIMATION.md) 참조.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 모바일 내보내기 제약 | VERIFIED | T10 T11 T13 |
| Cloudflare 요금·리소스 제한 | VERIFIED | T01 T02 T03 T04 T05 T06 T07 T08 T09 |
| 무료 재현 실측 | UNVERIFIED | T02 U13 |
| Godot·Cloudflare 우선 실험 | PROPOSED |  |

## 출처

- T01 [Workers 요금](https://developers.cloudflare.com/workers/platform/pricing/)
- T02 [Workers 제한](https://developers.cloudflare.com/workers/platform/limits/)
- T03 [D1 요금](https://developers.cloudflare.com/d1/platform/pricing/)
- T04 [D1 제한](https://developers.cloudflare.com/d1/platform/limits/)
- T05 [R2 요금](https://developers.cloudflare.com/r2/pricing/)
- T06 [Queues 요금](https://developers.cloudflare.com/queues/platform/pricing/)
- T07 [KV 요금](https://developers.cloudflare.com/kv/platform/pricing/)
- T08 [Cron Triggers](https://developers.cloudflare.com/workers/configuration/cron-triggers/)
- T09 [workers.dev](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)
- T10 [Godot iOS 내보내기](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_ios.html)
- T11 [Godot Android 내보내기](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_android.html)
- T12 [Unity Runtime Fee 취소 발표](https://unity.com/blog/unity-is-canceling-the-runtime-fee)
- T13 [Defold iOS 매뉴얼](https://defold.com/manuals/ios/)
- T22 [Godot MIT 라이선스](https://godotengine.org/license/)
