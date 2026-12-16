# DEV-00G — 광고와 과금

| 항목 | 확인 결과 |
|---|---|
| 보상형·광고 재추첨 | 스토어는 광고 표시(VERIFIED, S09). 가이드는 결과 재추첨(CORROBORATED, S10 S12). 영웅 소환과 단축은 버전별로 확인하며 8시간은 역사적 2.0.1 규칙(S30). |
| 강제 및 배너, 광고 소진 | 광고 배치, 무보상 강제 광고·배너 존재 여부, 횟수와 대기시간, 광고 실패 및 대체 광고는 U06. S35는 일부 실패의 대체 광고 패치를 기록한다. |
| 광고 제거·가속 | 영구/30일 제거 및 별도 배속 팩, 1일 체험(VERIFIED, S05 S07 S08). 제거로 받는 보상 범위·제한 변화는 U07. |
| 가격 예시 | JP iOS 영구 제거 ¥4,900·¥3,400 두 표기, 30일 ¥1,480, 초보 ¥240, 배속 ¥3,900·¥2,700. US iOS 영구 $32.49, 30일 $9.99, 초보 $1.99, 배속 $25.99. 가격은 스냅샷이며 JP 중복 표기의 SKU 차이·현재 가용성은 U07. |
| 상품 종류 | US 스토어에 격주 시즌 패스·한정 아티팩트 묶음. 시즌·시한 팩 및 루비 팩은 패치에 기록. Google Play는 무작위 아이템 포함이라고 표기. 월 30일 이용권과 자동갱신 구독의 구분, 확률·구성·KR 실구매 가격은 U07. |
| 복원·과금 차이 | FAQ에 누락·중복 및 계정 간 구매 이동 제한. 광고 마찰·탭 편의·배속 차이는 확인되며, 등수·성장 격차는 수치화할 근거가 부족하다. |

신규 프로젝트는 보상형 광고와 비소모성 편의 상품을 먼저 검토한다. AdMob 완료 이벤트와 광고 제거 권한으로 재추첨을 처리하며 StoreKit와 Play Billing 복원을 별도 검증한다. 경쟁은 광고·유료 권한 효과 없이 공통 조건을 사용한다.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 광고 게재와 인앱 구매 | VERIFIED | S08 S09 |
| 광고 제거·배속·체험 | VERIFIED | S05 S07 S08 |
| 스타터·시즌 패스·한정 팩 | VERIFIED | S07 S08 |
| 유료 무작위 아이템 표시 | VERIFIED | S09 |
| 배너·강제·광고 한도·실패 | USER_VERIFICATION_REQUIRED | S35 U06 |
| 복원·국가별 SKU·제거 범위 | USER_VERIFICATION_REQUIRED | S06 S07 S08 U07 U14 |

## 출처

- S05 [일본 FAQ](https://rwtd-support.net/faq/ja/)
- S06 [영어 FAQ](https://rwtd-support.net/faq/en/)
- S07 [일본 App Store IAP·호환성](https://apps.apple.com/jp/app/id1515542137)
- S08 [미국 App Store 설명·패치·IAP](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)
- S09 [Google Play 미국 등록 정보](https://play.google.com/store/apps/details?id=net.room6.horizon&hl=en_US)
- S10 [GameWith 모집 상한·병사 계약](https://gamewith.jp/roguewithdead/555872)
- S12 [일본 DB 위키 병사](https://wikiwiki.jp/rwtd_db/%E5%85%B5%E5%A3%AB/%E5%85%B5%E5%A3%AB%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S30 [일본 위키 역사 패치](https://wikiwiki.jp/rwd/table/%E3%82%A2%E3%83%83%E3%83%97%E3%83%87%E3%83%BC%E3%83%88%E6%83%85%E5%A0%B11)
- S35 [GameWith 이전 업데이트](https://gamewith.jp/roguewithdead/594048)
