# DEV-00B — 화면과 메뉴

기능 단위 인벤토리이며 이름은 한국어 설명이다. 구버전 매체와 공식 패치 기록을 포함하므로 현재 위치, 탭 순서 및 동시 노출을 확정하려면 U01이 필요하다.

| 화면 ID | 목적과 조작 경로 | 상태 | 근거 |
|---|---|---|---|
| UI01 | 메인 전투 HUD에서 거리·부대 위치·코인을 읽고 전선에 개입 | VERIFIED | S03 S08 |
| UI02 | 병사 탭에서 병종, 강화·잠금 해제, 모집 진입 | CORROBORATED | S10 S15 |
| UI03 | 계약 결과에서 수락 또는 재추첨 | CORROBORATED | S10 S12 |
| UI04 | 계약 아이콘에서 후보별 확률 읽기 | CORROBORATED | S10 S14 |
| UI05 | 퀘스트 목록에서 시작·업그레이드 및 자동화 확인 | CORROBORATED | S15 S21 |
| UI06 | 스킬 및 탭 공격에서 전투 개입·재사용 대기 확인 | CORROBORATED | S15 S32 |
| UI07 | 귀환 선택 및 정산 보상 확인 | CORROBORATED | S15 S19 |
| UI08 | 환생 상점에서 영구 효과·잠금 상태 변경 | VERIFIED | S05 S08 |
| UI09 | 상자 목록 및 일괄 개봉 | VERIFIED | S08 |
| UI10 | 아티팩트 획득처 및 도감 확인 | VERIFIED | S08 S28 |
| UI11 | 프로필·통계와 타이틀 확인 | VERIFIED | S08 |
| UI12 | 설정·게임 옵션·알림 | VERIFIED | S05 S08 |
| UI13 | 설정 → 클라우드 저장 또는 불러오기 | VERIFIED | S06 |
| UI14 | 설정 → 사용자 ID·문의 | VERIFIED | S06 |
| UI15 | 주점 → 에인헤랴르 목록·필터 | VERIFIED | S08 |
| UI16 | 주점 → 파티 편성 및 개체 상세 | CORROBORATED | S24 S25 |
| UI17 | 이벤트·제한 상점 상품 안내 | VERIFIED | S08 |
| UI18 | 모드별 순위·랭킹 보상 | CORROBORATED | S08 S13 |
| UI19 | 원정 파견·회수 | VERIFIED | S27 |
| UI20 | 인앱 구매 확인·복원 경로 | USER_VERIFICATION_REQUIRED | S06 U07 U14 |
| UI21 | 최초 실행·단계별 튜토리얼 현재 순서 | USER_VERIFICATION_REQUIRED | S03 S15 U01 |
| UI22 | 재추첨 광고 실패·복귀 및 버튼 상태 | USER_VERIFICATION_REQUIRED | S35 U06 |

전투 → 병사 → 계약 → 확률/결과 → 전투의 루프와, 전투 → 귀환 → 정산 → 환생 상점 → 새 런의 루프가 핵심이다. 설정 → 클라우드 저장/불러오기는 플레이와 독립적으로 접근한다. 모드 및 주점이 해금되면 전투 외 항목으로 이동하는 기능이 생긴다. 상단 아이콘, 하단 전체 탭, 세부 팝업의 변경 시점은 실기기 기록으로 보완한다.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 계약 결과·확률 UI | CORROBORATED | S10 S12 S14 |
| 프로필·정보 UI | VERIFIED | S08 |
| 주점·영웅 필터 UI | VERIFIED | S08 |
| 설정·지원 UI | VERIFIED | S05 S06 |
| 정확한 화면 위치·잠금 전후 | USER_VERIFICATION_REQUIRED | S15 U01 |

## 출처

- S03 [공식 플레이 가이드](https://www.rwtd.net/tutorial)
- S05 [일본 FAQ](https://rwtd-support.net/faq/ja/)
- S06 [영어 FAQ](https://rwtd-support.net/faq/en/)
- S08 [미국 App Store 설명·패치·IAP](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)
- S10 [GameWith 모집 상한·병사 계약](https://gamewith.jp/roguewithdead/555872)
- S12 [일본 DB 위키 병사](https://wikiwiki.jp/rwtd_db/%E5%85%B5%E5%A3%AB/%E5%85%B5%E5%A3%AB%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S13 [일본 DB 위키 랭킹](https://wikiwiki.jp/rwtd_db/%E3%83%A9%E3%83%B3%E3%82%AD%E3%83%B3%E3%82%B0)
- S14 [별도 일본 위키 계약](https://wikiwiki.jp/rwd/%E5%A5%91%E7%B4%84%E3%82%AC%E3%83%81%E3%83%A3)
- S15 [Talk Android 초반 공략·화면](https://www.talkandroid.com/18559-rogue-with-the-dead-ultimate-walkthrough-and-gameplay-guide/)
- S19 [공개 초반 영상 설명·챕터](https://www.youtube.com/watch?v=cV6K_6G3BQ0)
- S21 [일본 DB 위키 퀘스트](https://wikiwiki.jp/rwtd_db/%E3%82%AF%E3%82%A8%E3%82%B9%E3%83%88%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S24 [GameWith 영웅 운영](https://gamewith.jp/roguewithdead/500093)
- S25 [GameWith 영웅 강화](https://gamewith.jp/roguewithdead/503624)
- S27 [room6 3.5주년 원정 공지](https://prtimes.jp/main/html/rd/p/000000140.000045335.html)
- S28 [room6 도감·심연 관측자 공지](https://prtimes.jp/main/html/rd/p/000000151.000045335.html)
- S32 [일본 DB 위키 보스](https://wikiwiki.jp/rwtd_db/%E5%BC%B7%E3%81%84%E3%83%9C%E3%82%B9%E3%81%A8%E3%81%AE%E6%88%A6%E3%81%84%E6%96%B9)
- S35 [GameWith 이전 업데이트](https://gamewith.jp/roguewithdead/594048)
