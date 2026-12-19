# 주요 기능 의존 관계

화살표는 대표 진행 및 자원 연결이다. 서비스 전체의 필수·유일 조건을 의미하지 않는다. [기능 매트릭스](FEATURE-MATRIX.csv)의 선행 기능 열과 모드별 해금 설명을 함께 본다.

```mermaid
flowchart LR
  battle["자동 전투·진군"] -->|처치| gold["런 코인"]
  quest["퀘스트"] -->|정산| gold
  gold --> recruit["무작위 일반 계약"]
  gold --> upgrade["런 병사·퀘스트 강화"]
  recruit --> battle
  upgrade --> distance["진행 거리"]
  battle --> distance
  distance --> boss["구간 보스"]
  boss --> chest["보물상자"]
  chest --> artifact["아티팩트·수집"]
  artifact -->|영구 효과| battle
  boss --> unlock["모드·병종·영웅 해금"]
  distance --> returnHome["귀환·전투 실패"]
  returnHome --> rebirth["환생·영구 재화"]
  rebirth --> permanent["환생 상점·영구 성장"]
  permanent --> battle
  unlock --> heroes["주점·영웅 육성"]
  heroes -->|편성| battle
  heroes --> expedition["별동대 원정"]
  expedition --> artifact
  ad["보상형 광고"] --> reroll["계약 결과 재추첨"]
  reroll --> recruit
  ad -->|보상 수급| gold
  purchase["스토어 상품"] --> convenience["광고 제거·배속·홀드"]
  unlock --> ladder["타임어택·랭킹"]
  distance -->|해당 모드 기록| ladder
  ladder --> prize["거리 보상 또는 순위 보상"]
```

| 연결 | 추적 예 |
|---|---|
| 코인·퀘스트·고용·전투 강화 | `FEATURE-ECONOMY-001` / `FEATURE-ECONOMY-007` / `FEATURE-RECRUIT-001` / `FEATURE-RECRUIT-013` |
| 거리·보스·수집과 해금 | `FEATURE-CORE-004` → `FEATURE-COMBAT-004` → `FEATURE-REBIRTH-009` / `FEATURE-CORE-005` |
| 귀환·환생·영구 효과 | `FEATURE-REBIRTH-001` → `FEATURE-REBIRTH-002` → `FEATURE-REBIRTH-003` / `FEATURE-REBIRTH-005` |
| 주점·장기 육성·파견 | `FEATURE-HERO-002` → `FEATURE-HERO-001` → `FEATURE-HERO-017` / `FEATURE-HERO-022` |
| 광고, 과금 편의 | `FEATURE-MONETIZATION-001` → `FEATURE-RECRUIT-006` / `FEATURE-MONETIZATION-002`, `FEATURE-MONETIZATION-005` → `FEATURE-MONETIZATION-004` / `FEATURE-MONETIZATION-013` |
| 기록과 지급 | `FEATURE-COMPETITION-001` / `FEATURE-COMPETITION-004` → `FEATURE-COMPETITION-005` / `FEATURE-COMPETITION-006` |

랭킹이 있는 모드와 차등 보상을 지급하는 모드는 범위가 다를 수 있다. 원정·메인·EX가 같은 아티팩트 또는 통화를 공유한다는 뜻은 아니다. [S03](https://www.rwtd.net/tutorial) [S08](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137) [S10](https://gamewith.jp/roguewithdead/555872) [S13](https://wikiwiki.jp/rwtd_db/%E3%83%A9%E3%83%B3%E3%82%AD%E3%83%B3%E3%82%B0) [S27](https://prtimes.jp/main/html/rd/p/000000140.000045335.html) [S28](https://prtimes.jp/main/html/rd/p/000000151.000045335.html) [A25](https://gamewith.jp/roguewithdead/518823) [A30](https://gamewith.jp/roguewithdead/574284)
