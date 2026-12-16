# 최초 실행과 튜토리얼 · B01

| 단계 | 관찰된 범위 | 확인해야 할 변화 |
|---|---|---|
| 앱 시작 | 2023 영어판에 두 표현 선택과 설정 재변경 안내. 최신 iOS는 로딩 그림 변경 기능 기록 | 타이틀/로그인, 약관·개인정보, 첫 언어 확정, 스킵/재보기 |
| 첫 등장 | 영어 공략에서 안내 인물의 대화와 초기 전투 진입. 현재 HUD의 동일 순서는 미확인 | 자동 진군 개시, 잠금 상태 및 첫 탭의 강제 선택 |
| 첫 모집 | 약 0 miles 예시에서 병사 탭이 선택되고 고용 버튼에 화살표가 붙는다. 퀘스트·요리·상점·이벤트는 당시 잠금 예시 | 신규 런에 초기 비용과 병사 후보 고정 여부. 신규 계정 실제 순서 |
| 첫 퀘스트/강화 | 약 7 miles 스틸에 코인 부족 시 퀘스트를 보라는 대화. 공략의 첫 작업 흐름은 고용→의뢰→강화 | 처음 자동 퀘스트, 최초 강화·보상 수령의 화면 초점 |
| 첫 보스·상자 | 공식 플레이 가이드는 거리·보스·상자 흐름을 확인. 첫 보스 대화/첫 AF 팝업은 실물 확인 대기 | 시작·보스 대화, 해금 직후 어떤 탭이 잠금에서 바뀌는지 |
| 첫 귀환·환생 | 2023 스틸에서 귀환 전 예상 상자·영구 재화 및 리셋 문구. 일본 편집 공략의 100km는 초반 구간 서술 | 신규 계정의 정확한 종료 거리, 첫 자발/실패 갈림, 새 런·정산 |
| 일반 플레이 진입 | 해금 이후 상점과 이벤트, 이후 주점·모드 확장 | 설치 없이 실기기 기록으로 UI 변화 판독 예정 |

초기 플레이는 공개 자료 한 장이 보여 주는 상황과 순서를 분리해서 기록했다. 최신 신규 계정의 타이틀·동의·언어·계정 및 스킵은 [B-UV01](USER-VERIFICATION.md)에서 확인한다. [S03](https://www.rwtd.net/tutorial) [S15](https://www.talkandroid.com/18559-rogue-with-the-dead-ultimate-walkthrough-and-gameplay-guide/) [B101](https://www.talkandroid.com/wp-content/uploads/2023/06/Screenshot_20230622-002700-461x1024.jpg) [B102](https://www.talkandroid.com/wp-content/uploads/2023/06/Screenshot_20230622-004044-461x1024.jpg) [B103](https://www.talkandroid.com/wp-content/uploads/2023/06/Screenshot_20230622-004356-461x1024.jpg) [B104](https://www.talkandroid.com/wp-content/uploads/2023/06/Screenshot_20230622-014729-1-461x1024.jpg) [B002](https://gamewith.jp/roguewithdead/498088) [A06](https://wikiwiki.jp/rwtd_db/%E3%82%B2%E3%83%BC%E3%83%A0%E3%81%AE%E9%80%B2%E3%82%81%E6%96%B9) [S08](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)

```mermaid
flowchart LR
  App["앱 실행"] -. 초기 순서 확인 필요 .-> Consent["타이틀·동의·계정·언어 후보"]
  App -. 2023 사례 .-> Style["표현 방식 선택"]
  Style --> Intro["가이드 대화·전투"]
  Intro --> Hire["병사 탭·첫 계약"]
  Hire --> Quest["퀘스트 안내·강화"]
  Quest --> Boss["보스·상자"]
  Boss --> Return["귀환 또는 사망"]
  Return --> Rebirth["정산·환생 상점"]
  Rebirth --> Fight["일반 런"]
  Intro -. 현재 스킵 미확인 .-> Fight
```
