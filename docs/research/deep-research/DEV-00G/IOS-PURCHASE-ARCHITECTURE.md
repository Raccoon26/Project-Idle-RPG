# iOS 구매와 복원 설계 후보

StoreKit 2에서 상품 가격·통화·권한 및 필요 시 갱신 설명을 표시한다. 모바일 어댑터는 완료, 취소, 보류, 검증 실패를 공통 구매 상태에 전달한다. 취소/보류는 지급 없이 원래 화면으로 돌아가며, 지연 거래는 트랜잭션 업데이트를 통해 동일 원장으로 이어진다. 지급 전 화면에서는 결제 승인과 상품 입금을 별도 상태로 표시한다. [StoreKit In-App Purchase](https://developer.apple.com/documentation/storekit/in-app-purchase)

서버 후보는 검증된 트랜잭션과 App Store Server API 조회를 사용해 앱/환경·제품·거래 ID·계정 바인딩·권한 기간을 대조한다. App Store Server Notifications V2의 서명 데이터는 이벤트 확인 후 최신 거래 상태에 반영한다. 소모성은 거래별 재화 지급, 비소모성은 영구 권리, 비갱신 기간 상품은 상품 정책 기반 만료, 자동 갱신은 원본 구독 계열과 단일 갱신 거래를 각각 추적한다. 거래를 finish하는 시점은 원장의 자원 또는 복구 가능한 서버 수령 상태가 보존된 뒤다. [Apple 서버 API](https://developer.apple.com/documentation/appstoreserverapi) · [서버 알림](https://developer.apple.com/documentation/appstoreservernotifications)

기기 변경 시 활성 비소모성·구독의 현재 권리는 같은 구매 자격과 게임 계정 매핑으로 복원한다. 필요한 경우 사용자 주도 복원 절차에서 StoreKit 동기화를 요청한다. 소모된 상품 잔액·비갱신 상품 기간은 공통 지급 및 권한 원장에서 조정한다. 복원, 알림 재전송과 정상 구매가 동시에 도착해도 보상을 재발행하지 않는다. 서명 데이터 보존은 업무상 필요한 최소한과 테스트/실환경 분리로 제한한다. 결제 SDK를 설치하거나 실제 거래·상품을 만들지 않았다.
