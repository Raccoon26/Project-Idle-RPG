# Android 구매와 복원 설계 후보

Google Play Billing의 상품 표시·가격·제안이 플랫폼 승인에 이어진다. PURCHASED 상태를 확정 검증한 뒤 제품을 부여한다. PENDING은 진행 중으로 표시하고 사용자가 기본 플레이를 계속한다. 결제 완료 후 앱이 종료되면 재연결 및 활성 구매 조회에서 같은 토큰을 서버로 재전송한다. 구매 승인 확인 시한은 일반적으로 PURCHASED 전이부터 3일이며 보류 시작일로 계산하지 않는다. 검증된 소모성 상품의 소비와 비소모성/구독의 확인(acknowledge)을 각각 적용하고 완료 뒤 재시도 안전성을 본다. [공식 Play Billing 통합](https://developer.android.com/google/play/billing/integrate)

서버는 Play Developer API로 구매 토큰·앱·제품·상태·구독 만료를 검증한다. RTDN은 상태 변경 신호이므로 개별 알림만으로 재화를 지급하거나 회수하지 않는다. API 또는 정산 자료로 최신 조회한 뒤 연관 토큰의 기간 판정 및 환불/취소를 반영한다. 동일 토큰이 다른 게임 계정에서 제시된 경우 기존 귀속 원장을 대조하며 자동 이전은 금지하는 후보를 둔다. [Play Billing 보호](https://developer.android.com/google/play/billing/security) · [RTDN](https://developer.android.com/google/play/billing/rtdn-reference)

복원·기기 변경 시 활성 비소모성 및 계정 지급 이력을 읽는다. 소모 후 플랫폼 조회에서 사라지는 거래는 게임 원장이 복구한다. 구매 옵션을 제공하는 기간형 상품을 자동 갱신 구독으로 해석하기 전에 상품 설정·가격·기간·계정 복구를 확인한다. Android·iOS 어댑터는 공급자 검증과 거래 상태를 통일한 이벤트로 전달하며, 실제 코인·권한 변경은 두 플랫폼 공통 경제 서비스가 처리한다. 출시 시점 Play Billing 최소 요구 버전은 릴리스 노트에서 재확인한다. [버전 기록](https://developer.android.com/google/play/billing/release-notes)
