# 성능 가설 및 측정 계획

아래 수치는 계산 예제다. 실제 CPU·GPU·메모리·발열·배터리나 목표 기기의 용량을 측정하지 않았다. 시뮬레이션은 병사 N, 영웅/소환 추가 12, 적 80, 현재 투사체 120으로 가정한다. 전체 검색의 단일 방향 최악치는 `(N+12)×80`이고 양측 검색은 그 두 배다. 투사체 전수 대조는 별도 `120×80 = 9600` 비교/틱이다.

| 일반 병사 N | 유효 아군 가정 | 전수 아군→적 비교/틱 | 10Hz 단방향 비교/초 |
|---:|---:|---:|---:|
| 10 | 22 | 1760 | 17600 |
| 20 | 32 | 2560 | 25600 |
| 30 | 42 | 3360 | 33600 |
| 50 | 62 | 4960 | 49600 |
| 69 | 81 | 6480 | 64800 |
| 72 | 84 | 6720 | 67200 |
| 동적 | N+12 | 80(N+12) | 800(N+12) |

적·파생·투사체 폭증을 함께 검증할 때 72+12+200 적·400 투사체 후보에서는 16800 일방 탐색 및 80000 탄-적 후보/틱이다. 1차원 버킷의 삽입 및 갱신은 보통 O(U), 조회는 교차 셀 내 K개를 읽으며 밀집 최악에는 전수와 같다. 범위 쿼리는 역할·최근 대상을 우선 탐색하고 고정된 tie-break까지 보존한다. 투사체에는 구간 교차·정수 위치 후보, 이펙트에만 개수 제한·스크린 컬링을 적용한다. 로직에서 화면 밖 유닛을 제거하면 경로 및 리플레이 결과를 바꿀 수 있다. [고정 틱·결정론](DETERMINISTIC-COMBAT.md)

예제 메모리는 72인 시나리오에서 개체 164×128B + 탄 120×64B + 이벤트 512×48B = 53,248B다. 정규 상태의 추정 기반 모델이며 할당자·동적 큰 수·텍스처·애니메이션·오디오·UI·체크포인트·로그·렌더 버퍼는 포함하지 않는다. 뷰·탄·전투 이벤트의 객체 풀, 고정 ID 인덱스, 데이터 중심 배열을 비교한다. GPU는 스프라이트 배치, 반투명 중첩, 광원·파티클·텍스트 업로드가 별도 병목이다. 자동화가 오래 도는 상태에서 낮은 시각 품질·30FPS 렌더 설정이 틱 레이트와 분리되는지 확인한다. [공식 전투 표시 옵션](https://rwtd-support.net/faq/ja/)

| 후보 | DEV-00N으로 넘길 실증 |
|---|---|
| Godot 4 우선 | Physics interpolation 문서에 기반한 렌더 보간. 엔진 물리 이벤트 순서와 전투 코어를 분리한 iOS/Android 해시 동등성 |
| Unity | FixedUpdate로 시계 분리 가능한지 확인. GameObject/렌더와 독자 데이터 코어의 메모리·프로파일링 |
| Defold | fixed_update와 메시지 수명 주기, 파티클과 UI 비용. Lua 수치 표현 및 큰 수·서버 컨테이너와 재현성 |
| Flutter | Flutter UI/raster 프레임 프로파일을 분리. 입력·UI와 독립 그래픽/시뮬에서 대량 스프라이트·틀 비용 확인 |
| 네이티브 | 양쪽 공용 코어와 플랫폼별 렌더층으로 휴대기기 제어력, 빌드와 이식·테스트 비용 비교 |

[Godot](https://docs.godotengine.org/en/stable/tutorials/physics/interpolation/physics_interpolation_introduction.html) · [Unity](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/MonoBehaviour.FixedUpdate.html) · [Defold](https://defold.com/manuals/application-lifecycle/) · [Flutter](https://docs.flutter.dev/perf/ui-performance)

후속 기기 프로파일은 저사양 Android 및 지원 iOS 대표 기기에서 같은 입력과 난수로 10분 반복한다. 기기별 초기/누적 온도·충전 상태·프레임 옵션을 고정하고 p50/p95/p99 메인 스레드 및 렌더 시간, 프레임 손실, 틱 지연·추격 수, peak/steady 메모리와 할당, CPU/GPU 부하, 배터리 전력 또는 동일 조건의 소모량을 기록한다. 30/60FPS 프레임 예산은 약 33.33/16.67ms다. 틱 예산은 별개이며 프레임 시간 안의 다른 작업과 겹친다. 연구 단계에서 72인이나 런타임을 확정할 실측은 없다. [Android 트레이싱](https://developer.android.com/games/optimize) · [Apple 성능 문서](https://developer.apple.com/documentation/xcode/improving-your-app-s-performance)
