# DEV-00E — 경제 및 성장

| 재화군 | 공급 → 소비 | 근거·상태 |
|---|---|---|
| 런 코인 | 처치·퀘스트 → 계약, 병사·퀘스트 레벨 | S08 S10 S21 · VERIFIED/CORROBORATED |
| 환생·모드 통화 | 거리·정산 → 해당 모드 상점/AF. 젬, 에메랄드, 오팔, 헤마타이트는 공개 표 예시. | S13 S20 S34 · CORROBORATED |
| 프리미엄/특수 아이템 | 다이아·루비 표기, 구매·이벤트·랭킹에서 일부 획득, 소환·단축·사이드 콘텐츠에 소비. 버전·언어별 통화 대응은 U05. | S03 S08 S13 S32 · VERIFIED/CORROBORATED |
| 에인헤랴르·이벤트 | 과일, 주점 경험치, 메달·이벤트 재화 → 강화 또는 전용 상점. | S24 S25 S27 S33 · CORROBORATED |

퀘스트에는 선행 거리, 시작 비용, 타이머, 지급액, 강화, 자동 반복 및 일부 단축이 있다. S21의 표와 S30의 변화 기록은 그대로 재현하기보다 버전 검증용으로 사용한다. 처치 수익은 퀘스트로 정체를 넘기고, 영구 수익 보너스는 초반 재돌파 시간을 줄인다. 배율이 동시에 증가하면 수익이 비용을 앞질러 인플레이션이 생긴다. S22의 커뮤니티 추정식은 직업·효과별 합산과 배율 관찰이며 내부 정식 공식은 U10이다. 전체 재화·모든 단계와 장기 플레이 커브는 U05다.

신규 설계는 런 골드, 영구 재화, 경쟁 보상 원장부터 시작한다. 모집 단조 증가, 퀘스트 투자 회수 시간, 정체 구간, 환생 보상, 정수 기반 큰 수 표현은 [게임 설계](../architecture/GAME-DESIGN.md)의 실험식으로 다룬다.

별도 코인 공략에서도 환생 시 코인·강화 초기화, 거리·시간·퀘스트 상태에 따른 방치 코인을 설명한다. 커뮤니티 가이드는 방치 코인과 자동 퀘스트 지급이 별도로 보인다고 보고한다(CORROBORATED · S40 S42).

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 퀘스트 타이머·자동 반복 | CORROBORATED | S15 S21 S30 |
| 환생·모드 재화 | CORROBORATED | S13 S20 S34 |
| 기간·특수 재화 | VERIFIED | S08 |
| 전체 재화·장기 성장 관측 | USER_VERIFICATION_REQUIRED | S21 U05 |
| 경제 내부식·반올림 | UNVERIFIED | S22 U10 |

## 출처

- S03 [공식 플레이 가이드](https://www.rwtd.net/tutorial)
- S08 [미국 App Store 설명·패치·IAP](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)
- S10 [GameWith 모집 상한·병사 계약](https://gamewith.jp/roguewithdead/555872)
- S13 [일본 DB 위키 랭킹](https://wikiwiki.jp/rwtd_db/%E3%83%A9%E3%83%B3%E3%82%AD%E3%83%B3%E3%82%B0)
- S15 [Talk Android 초반 공략·화면](https://www.talkandroid.com/18559-rogue-with-the-dead-ultimate-walkthrough-and-gameplay-guide/)
- S20 [장기 플레이 EX 공략](https://www.reddit.com/r/roguewiththedead/comments/1imh8f7/ex_dungeon_guide/)
- S21 [일본 DB 위키 퀘스트](https://wikiwiki.jp/rwtd_db/%E3%82%AF%E3%82%A8%E3%82%B9%E3%83%88%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S22 [일본 위키 커뮤니티 산식](https://wikiwiki.jp/rwd/%E8%A8%88%E7%AE%97%E5%BC%8F)
- S24 [GameWith 영웅 운영](https://gamewith.jp/roguewithdead/500093)
- S25 [GameWith 영웅 강화](https://gamewith.jp/roguewithdead/503624)
- S27 [room6 3.5주년 원정 공지](https://prtimes.jp/main/html/rd/p/000000140.000045335.html)
- S30 [일본 위키 역사 패치](https://wikiwiki.jp/rwd/table/%E3%82%A2%E3%83%83%E3%83%97%E3%83%87%E3%83%BC%E3%83%88%E6%83%85%E5%A0%B11)
- S32 [일본 DB 위키 보스](https://wikiwiki.jp/rwtd_db/%E5%BC%B7%E3%81%84%E3%83%9C%E3%82%B9%E3%81%A8%E3%81%AE%E6%88%A6%E3%81%84%E6%96%B9)
- S33 [일본 DB 위키 숲 방어전](https://wikiwiki.jp/rwtd_db/%E6%A3%AE%E3%81%AE%E9%98%B2%E8%A1%9B%E6%88%A6)
- S34 [GameWith You 모드 공략](https://gamewith.jp/roguewithdead/503191)
- S40 [GameWith 코인과 방치 보상](https://gamewith.jp/roguewithdead/503909)
- S42 [별도 일본 위키 코인과 퀘스트](https://wikiwiki.jp/rwd/%E3%82%B3%E3%82%A4%E3%83%B3%E3%81%A8%E3%82%AF%E3%82%A8%E3%82%B9%E3%83%88)
