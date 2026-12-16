# Rogue with the Dead 전체 게임 구조

2026-12-16 JST 공개 근거 기준이다. 미국 iOS 페이지는 3.19.2를 표시했다. Google Play는 별도 업데이트 스냅샷이며 Android 버전 번호를 iOS와 같게 간주하지 않았다. 타이틀은 일본어 ローグウィズデッド, 공식 영어 Rogue with the Dead, 한국어 페이지에서는 환생용병단이다. 개발사는 반복 진군·영구 성장 중심의 전략 방치 RPG로 소개한다. 신규 프로젝트는 기존 확정 요구사항을 유지한다. [S02](https://www.room6.net/theroguewithdead) [S08](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137) [S09](https://play.google.com/store/apps/details?id=net.room6.horizon&hl=en_US) [A49](https://play.google.com/store/apps/details?id=net.room6.horizon&hl=ko) [A50](https://www.rwtd.net/ko)

## 첫 실행부터 런 반복까지

1. 초기 공략에서 유저는 병사를 계약한 뒤 자동 진군·처치로 코인을 얻고, 퀘스트와 병사 강화를 익힌다. 현재 새 계정의 동의 화면, 최초 로그인·튜토리얼 순서, 스킵 여부는 [사용자 검증](USER-VERIFICATION.md) B01에 있다. [S15](https://www.talkandroid.com/18559-rogue-with-the-dead-ultimate-walkthrough-and-gameplay-guide/) [A06](https://wikiwiki.jp/rwtd_db/%E3%82%B2%E3%83%BC%E3%83%A0%E3%81%AE%E9%80%B2%E3%82%81%E6%96%B9) [S19](https://www.youtube.com/watch?v=cV6K_6G3BQ0)
2. 일본 가이드의 초반 목표는 300km 지점의 마왕이다. 영어 가이드는 대응하는 숫자를 300 miles로 표기한다. 화면상의 거리 숫자를 내부 SI 수치로 환산하지 않았다. 유저는 탭 공격·스킬, 고용 풀 구성, 퀘스트와 강화에 개입한다. [S03](https://www.rwtd.net/tutorial) [A51](https://www.rwtd.net/en/tutorial) [S08](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137) [A11](https://wikiwiki.jp/rwtd_db/%E3%82%BF%E3%83%83%E3%83%97%E3%83%BB%E3%82%B9%E3%82%AD%E3%83%AB%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
3. 지휘관 사망과 자발 귀환은 정산으로 이어진다. 일반 병사는 전투 중 죽어도 재소환될 수 있다. 코인과 런 강화가 초기화되고 아티팩트는 다음 런에 영향을 준다. 모드별 분기, 귀환 조건과 상자 개봉 세부는 F01~F02의 검증 대상이다. [S03](https://www.rwtd.net/tutorial) [S08](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137) [S12](https://wikiwiki.jp/rwtd_db/%E5%85%B5%E5%A3%AB/%E5%85%B5%E5%A3%AB%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6) [S40](https://gamewith.jp/roguewithdead/503909)
4. 메인 진행, 특정 보스·아티팩트, 이벤트 연구/스토리 조합으로 새 기능을 이용할 수 있다. 주점 영웅은 별도 성장·수명과 편성을 가지며 본대와 별동대의 육성 동선을 만든다. [S27](https://prtimes.jp/main/html/rd/p/000000140.000045335.html) [A19](https://gamewith.jp/roguewithdead/520650) [S28](https://prtimes.jp/main/html/rd/p/000000151.000045335.html) [A14](https://gamewith.jp/roguewithdead/572400)
5. 거울편·천추편, EX와 반복 보스, 도감 달성, 주점 이야기, 영웅 원정, 복각형 콘텐츠가 장기 목표를 제공한다. 3.13.0에서 추가된 심연 관측자는 별도의 장기 목표이며, 3.19.2가 모든 운영상의 최종 콘텐츠를 확정하는 근거는 아니다. [A01](https://prtimes.jp/main/html/rd/p/000000112.000045335.html) [S27](https://prtimes.jp/main/html/rd/p/000000140.000045335.html) [S28](https://prtimes.jp/main/html/rd/p/000000151.000045335.html) [A34](https://www.reddit.com/r/roguewiththedead/comments/1yccdm8/how_to_beat_mirror_world_and_progress_stuck_need/)

## 획득과 소비

| 입력 | 다음 행동 | 출력 |
|---|---|---|
| 처치·퀘스트·방치 코인 | 일반 고용, 병사·퀘스트 성장 | 진행 거리, 런 강화 |
| 상자 및 모드별 정산 재화 | 아티팩트 수집, 환생·모드 상점 | 신규 기능·후보군·장기 성장 |
| 프리미엄 재화·영웅 자원 | 소환, 아이템·상점, 개체 성장 | 별도 영웅·편의 및 대기 단축 |
| 특정 이벤트 재화 | 이벤트 교환·도전/보상 수정의 소비 | 기간 품목 또는 성장 재료 |
| 모드 기록·한정 랭킹 | 조건별 랭킹·보상 정산 | 해당 회차 보상 사례 |

모집 정원의 존재와 확장은 확인했다. GameWith의 20→69는 3.10.4 사례이고, MetaLore는 최신 고정 상한을 제시하지 않는다. 신규 게임의 50명은 별도 후보 상태다. 원본의 타임어택 발동과 10분 사례는 확인 근거의 수준이 다르며, 신규 게임의 일일 10분·유효 참가자 전체 백분율·차등 보상은 확정 요구사항이다. [S10](https://gamewith.jp/roguewithdead/555872) [S11](https://metaloreguide.com/ja/games/rogwiz/system/contract-gacha-guide) [S05](https://rwtd-support.net/faq/ja/) [S13](https://wikiwiki.jp/rwtd_db/%E3%83%A9%E3%83%B3%E3%82%AD%E3%83%B3%E3%82%B0) [S41](https://gamewith.jp/roguewithdead/545318)

[기능 카탈로그](FEATURE-CATALOG.md) · [진행 구조](PLAYER-PROGRESSION.md) · [모드 카탈로그](GAME-MODES.md) · [기존 요구사항](../../../requirements/USER-REQUIREMENTS.md)
