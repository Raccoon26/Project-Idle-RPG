# 전투 상태 전환

아래 상태도는 사용자에게 보이는 진행과 종료를 요약한다. 병사 재소환, 코인 획득 및 부대 강화는 같은 런에서 병행된다. 공식 300km 목표의 첫 클리어와 후반 반복 귀환은 서로 다른 전이 조건이다. [공식 가이드](https://www.rwtd.net/tutorial) · [병사 DB](https://wikiwiki.jp/rwtd_db/兵士/兵士について)

```mermaid
flowchart TD
    Load["경로 선택·첫 런·저장 재진입"] --> Setup["지휘관 및 초기 개체"]
    Setup --> Advance["자동 진군·퀘스트·병사 계약"]
    Advance --> Encounter["자동 교전·탭·스킬·강화"]
    Encounter -->|"병사 사망"| Reserve["대기 후 포털 재소환"]
    Reserve --> Encounter
    Encounter -->|"길이 열림"| Advance
    Encounter -->|"구간·희귀 조건"| Boss["보스·특수 조우"]
    Boss -->|"처치"| Loot["상자·해금·거리 기록"]
    Loot --> Advance
    Encounter -->|"지휘관 사망"| End["런 종료·결과"]
    Boss -->|"지휘관 사망"| End
    Boss -->|"특수 조우 포기 가능"| Advance
    Advance -->|"귀환 해금·확인"| End
    End --> META["정산·환생·영구 성장"]
    META --> Load
```

특수 조우 포기 뒤의 정확한 위치·생존자·전리품은 확인 대기다. 일시 중단·백그라운드 전환·실행 복구는 유저 관점에서 재진입할 수 있으며, 어떤 타이머·투사체·시드가 복원되는지는 공개 근거가 부족하다. [FAQ](https://rwtd-support.net/faq/ja/) · [습격 절차](https://gamewith.jp/roguewithdead/539801)

| 변형 | 일반 진군과 다른 상태 전이 |
|---|---|
| M06 | 나침반·설정 조건에서 경쟁 계측이 붙는 변형. 종목별 시간 측정과 보상 처리를 분리한다. |
| M07 | 거리를 계속 여는 흐름 대신 방어 웨이브를 반복한다. 통과 및 종료 키는 웨이브에 종속된다. |
| M09 | 미궁 경로에서 파생되는 별도 보스전이다. 보스전의 준비·결과를 연속 탐색과 분리한다. |
| M12 / X04 | 첫 소울 선택 → 직접 교전 → 소울/존과 보스 HP 소진 단계 반복 → 시간 소진, 지휘관 사망 또는 3.11.0부터 가능한 임의 종료 → 전과. |
| M16 / M17 | 팔씨름 입력 또는 편성 후 시간 경과·회수. 전투 루프 적용 범위 외 활동으로 추적한다. |

[모드 매트릭스](MODE-COMBAT-MATRIX.csv) · [잠든 신들의 도전 공식 가이드](https://www.rwtd.net/post/how-to-play-the-trials-of-the-slumbering-dieties-event)
