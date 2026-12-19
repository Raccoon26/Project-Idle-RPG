# 진입과 복귀 경로

[동선 매트릭스](TRANSITION-MATRIX.csv)에 방향별 관계 115개를 기록했다. 64개는 근거로 확인된 조작 또는 상태 변화이며, 상위 맥락 연결이나 최신 복귀가 남은 경로는 추정/미확인이다. 동일 화면 내 루프도 별도 방향 관계로 한 번 기록한다. 공통 종료는 각 호출 경로와 짝을 이루며 임의로 모든 화면의 뒤로가기 동작을 가정하지 않는다.

```mermaid
flowchart TD
  HUD["메인 전투"] --> Troops["병사 탭"]
  Troops --> Odds["확률표"]
  Odds -->|OK| Troops
  Troops -->|코인 계약| Result["계약 결과"]
  Result -->|추가 코인 추첨| Result
  Result -->|재추첨 선택| Result
  Result -. 실패·취소 .-> AdFail["원래 결과 복귀 검증"]
  Result -->|수락 흐름| Troops
  HUD --> Quests["퀘스트 목록"]
  Quests --> Auto["자동화·단축"]
  HUD --> Power["강화 탭/스킬"]
  Power --> Return["귀환 사전 확인"]
  Return -->|닫기| Power
  Return --> Final["정산"]
  HUD -. 지휘관 사망 .-> Final
  Final --> Shop["환생 상점"]
  Shop --> Change["다음 런 또는 모드"]
  Change --> HUD
  HUD --> Box["상자 진입"]
  Box --> AF["보상/도감 연계"]
  HUD --> Inn["주점"]
  Inn --> Summon["영혼 선택 → 결과"]
  Inn --> Party["편성/영웅 정보"]
  Inn --> Sortie["원정 → 복귀 확인"]
  HUD --> Event["이벤트 하위 탭"]
  Event --> Mode["모드 조건·입장"]
  Mode --> HUD
  HUD -. 나침반·옵션 .-> TA["타임어택 발동"]
  TA --> Reward["보상 팝업"]
  HUD --> Rank["랭킹"]
  Rank --> RankReward["보상 안내"]
  HUD --> Store["상점"]
  Store --> Product["상품·광고 안내"]
  Product -. 플랫폼 확인 .-> Purchase["결제 결과 확인 후보"]
  HUD --> Options["옵션"]
  Options --> Data["저장/로드/ID"]
  Options --> Help["문의·선물함"]
```

- **귀환·수집.** 2023 확인 팝업에는 보상 양·리셋·유지 설명이 있다. 현대 3.19.2는 상자 일괄과 삼지선다 조합의 오류 수정 기록이 있다. 미획득 명칭 가림과 모드 전리품의 새 진입은 도감 경로에서 확인한다. [B104](https://www.talkandroid.com/wp-content/uploads/2023/06/Screenshot_20230622-014729-1-461x1024.jpg) [S08](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137) [S28](https://prtimes.jp/main/html/rd/p/000000151.000045335.html) [B001](https://gamewith.jp/roguewithdead/564977)
- **경쟁·상점.** 별도의 시즌·결제 행동 이후 정확한 복귀는 상태 매트릭스의 미확인으로 남겼다. [B113](https://img.gamewith.jp/img/a5343468ef49a1e3cbd6deb1c7340294.PNG) [B116](https://img.gamewith.jp/img/925ef4c29dcd55517a960c4f54fe1e23.png) [S37](https://rwtd-support.net/faq/ko/) [A30](https://gamewith.jp/roguewithdead/574284)
- **최초 실행.** [튜토리얼 동선](TUTORIAL-FLOW.md)은 최신 동의·계정의 표시 순서와 역사적 가이드가 혼재하지 않도록 표시한다.
