# 재화의 획득·소비와 저장 경계

```mermaid
flowchart LR
  Kill[처치와 거리] --> Run[런 코인]
  Quest[완료 퀘스트] --> Run
  Away[미접속 정산] --> Run
  Run --> Hire[모집 및 정원]
  Run --> Level[병종 및 지휘관 강화]
  Run --> Quest
  Hire --> Kill
  Level --> Kill
  Kill --> Chest[보스 상자와 수집]
  Kill --> Rebirth[귀환 정산]
  Rebirth --> Wallet[모드 장기 재화]
  Wallet --> Artifact[상점 AF와 편의]
  Chest --> Artifact
  Artifact --> Quest
  Artifact --> Kill
  Event[기간 및 특수 활동] --> EventWallet[회차 재화 또는 모드 교환]
  Score[순위 및 참가 결과] --> Reward[계정 보상 지갑]
```

일반 적 처치·퀘스트·자동 반복·방치 코인은 누적 게임 내 수급을 늘린다. 보스 전리품·거리 달성·최초 승리·주간 순위·이벤트·광고는 출처와 지급 조건을 별도 기록한다. 공개 장기 플레이 자료는 퀘스트와 처치의 중요도가 구간·모드마다 바뀐다고 설명한다. 방치 코인/자동 퀘스트의 별도 지급과 공개 광고 배율은 자료별 범위를 유지한다. [코인 안내](https://gamewith.jp/roguewithdead/503909) · [퀘스트 위키](https://wikiwiki.jp/rwd/コインとクエスト) · [전용 보상](MODE-ECONOMY-MATRIX.csv)

신규 후보는 런 골드와 영구 마크를 기본 플레이에, 경쟁용 격리 지갑을 경기 안에 둔다. 경쟁 보상은 결과 원장을 통해 계정 지갑에 지급하며 그 지갑은 새 경쟁 런의 재원이 되지 않는다. 기간 이벤트에는 전용 품목이 실제 필요할 때만 회차 ID·만료 정책을 가진 단일 지갑을 추가한다. 영웅 경험치·SP와 식재료는 상점 화폐처럼 합산 잔액을 하나 더 늘리기보다 대상과 재료 상태로 표시할 수 있다.

수급 테이블의 설계 필드는 `source_id, currency_id, wallet_scope, mode, eligibility, base_units, effect_group, ceiling, claim_key, expiry, version`이다. 모드별 가중 비율은 수급 총량을 고정한 합성 예에서 처치 45·퀘스트 40·정산/거리 15로 비교할 수 있다. 광고나 상설 권한은 기본 수급의 회수시간을 늘리는 전제 조건이 되지 않게 평가한다. 같은 처치·퀘스트·복귀 이벤트를 둘 이상의 지급 버킷이 공유하면 각각의 지급 기준과 키를 검증한다. [출처·소비 목록](ECONOMY-SOURCES-SINKS.csv) · [불변 조건](ECONOMY-INVARIANTS.md)

보옥·일부 EX 보옥을 쓰는 시즌 상점은 주간 단계 가격으로 다이아·아이템을 공급한다. 보석 상점 DB에는 다이아를 써 즉시 코인 또는 일부 보옥을 받는 별도 경로가 있다. 모드 보옥은 You 젬, 엘리 에메랄드, 아토리 오팔, 거울편 문스톤, 천추 라피스라줄리, EX의 설령 아쿠아마린처럼 구분된다. 서로 다른 방향의 전환 기능은 지갑과 상점 재고를 따라 제한되므로 동일 환율·무제한 순환으로 볼 수 없다. [보옥 DB](https://wikiwiki.jp/rwtd_db/宝玉について) · [시즌 상점](https://wikiwiki.jp/rwtd_db/シーズンショップ) · [보석 상점](https://wikiwiki.jp/rwtd_db/お店について)
