# DEV-00A — 전체 기능 조사

초기 흐름은 코인 수급 → 병사 모집·강화 → 자동 전투·진군 → 상자 → 귀환 또는 사망 → 환생이다. 후반에는 모드, 에인헤랴르, 원정, 도감과 특별 보스가 추가된다. 해금은 영구 데이터가 런 구성에 영향을 주는 지점이다. 일반 런과 별도 모드에서는 병종 규칙이나 재화가 달라질 수 있다.

| 선행 상태 | 기능 | 결과 |
|---|---|---|
| 시작 및 안내 | 병사 첫 계약, 퀘스트, 자동 전투 | 코인과 거리의 사용법 학습 |
| 진행 거리·보스 | 상자·아티팩트 | 장기 보상과 전투 강화 |
| 귀환·사망 | 환생 상점·새 런 | 후보군·영구 효과 확장 |
| 주점 및 모집 해금 | 에인헤랴르 편성·특성·수명 | 장기 육성, 원정 인력 |
| 모드별 해금 | 타임어택·보드·이벤트 | 순위, 보상 및 특수 콘텐츠 |
| 연결·저장 | 전송·랭킹·결제 | 네트워크 필요한 기능 제공 |

정확한 시작 이벤트, 동의 화면, 업적 조건 전체, 숨겨진 모드 및 저장 실패 흐름은 U01·U09·U14의 확인 범위다.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 자동전투 | VERIFIED | S03 S08 |
| 자동진군·거리 | VERIFIED | S03 S09 |
| 귀환·사망·환생 | VERIFIED | S03 S08 |
| 상자·아티팩트 | VERIFIED | S03 S08 |
| 처치·퀘스트 코인 | VERIFIED | S08 |
| 일반병 강화 | VERIFIED | S03 S08 |
| 초반 모집·퀘스트 안내 | CORROBORATED | S15 S19 |
| 영구 해금·모드 | CORROBORATED | S13 S34 |
| 도감·몬스터 기록 | VERIFIED | S08 S28 |
| 탄생 업적·프로필 타이틀 및 미션 | VERIFIED | S08 |
| 시즌 이벤트 | VERIFIED | S04 S08 |
| 원본 최신 화면 전체 | USER_VERIFICATION_REQUIRED | S15 U01 |

## 출처

- S03 [공식 플레이 가이드](https://www.rwtd.net/tutorial)
- S04 [공식 뉴스 목록](https://www.rwtd.net/newscontent)
- S08 [미국 App Store 설명·패치·IAP](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)
- S09 [Google Play 미국 등록 정보](https://play.google.com/store/apps/details?id=net.room6.horizon&hl=en_US)
- S13 [일본 DB 위키 랭킹](https://wikiwiki.jp/rwtd_db/%E3%83%A9%E3%83%B3%E3%82%AD%E3%83%B3%E3%82%B0)
- S15 [Talk Android 초반 공략·화면](https://www.talkandroid.com/18559-rogue-with-the-dead-ultimate-walkthrough-and-gameplay-guide/)
- S19 [공개 초반 영상 설명·챕터](https://www.youtube.com/watch?v=cV6K_6G3BQ0)
- S28 [room6 도감·심연 관측자 공지](https://prtimes.jp/main/html/rd/p/000000151.000045335.html)
- S34 [GameWith You 모드 공략](https://gamewith.jp/roguewithdead/503191)
