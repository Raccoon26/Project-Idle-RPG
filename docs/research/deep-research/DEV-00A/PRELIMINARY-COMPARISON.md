# 예비 조사와의 비교

[예비 기능 매트릭스](../../../requirements/FEATURE-MATRIX.csv)는 역사 자료로 유지한다. 예비 전체 77행 중 확인 등급 51행, A–M 원본 관련 확인 46행이다. 예비 A의 확인 행은 11개였다. 예비 표는 복합 기능·메뉴·정책 항목을 함께 세던 표이므로 차이 수는 단순 132−46로 계산하지 않았다.

46행을 아래 표의 현행 기능에 교차 매핑했다. 44행이 84개 연결을 만들었으며 고유 ID로 정규화하면 71개다. 중복 연결 13개를 합쳐 동일 기능을 두 번 세지 않았다. L03의 스토어 개인정보 표기와 M01의 시각 제작 표기는 이번 게임 기능 생명주기의 개별 동작 ID에서 제외해 따로 범위를 명시했다. 나머지 매핑 이외의 확인 ID **61개**를 이번에 보강한 신규 확인 기능으로 센다. 이는 게임에서 최근 추가된 기능 수가 아니라 기존 확인 행과 직접 대응하지 않는 세분화·추가 조사 결과다.

| 예비 ID | 심층 기능 ID 또는 처리 |
|---|---|
| `A01` | FEATURE-COMBAT-009 |
| `A02` | FEATURE-COMBAT-008 FEATURE-CORE-004 |
| `A03` | FEATURE-REBIRTH-001 FEATURE-COMBAT-027 FEATURE-REBIRTH-002 |
| `A04` | FEATURE-REBIRTH-009 FEATURE-REBIRTH-005 |
| `A05` | FEATURE-ECONOMY-001 FEATURE-ECONOMY-007 |
| `A06` | FEATURE-RECRUIT-013 |
| `A07` | FEATURE-CORE-003 |
| `A08` | FEATURE-CORE-005 FEATURE-CORE-007 |
| `A09` | FEATURE-REBIRTH-013 FEATURE-REBIRTH-014 |
| `A10` | FEATURE-ECONOMY-017 FEATURE-SERVICE-016 |
| `A11` | FEATURE-ECONOMY-016 FEATURE-MONETIZATION-006 |
| `B01` | FEATURE-RECRUIT-005 FEATURE-RECRUIT-004 |
| `B02` | FEATURE-SERVICE-016 FEATURE-SERVICE-017 |
| `B03` | FEATURE-HERO-002 FEATURE-HERO-020 |
| `B04` | FEATURE-SERVICE-001 FEATURE-SERVICE-014 |
| `C01` | FEATURE-COMBAT-023 FEATURE-COMBAT-027 |
| `C02` | FEATURE-COMBAT-013 FEATURE-COMBAT-014 FEATURE-COMBAT-016 |
| `C03` | FEATURE-COMBAT-018 FEATURE-COMBAT-005 |
| `D01` | FEATURE-RECRUIT-001 FEATURE-RECRUIT-002 FEATURE-RECRUIT-003 |
| `D02` | FEATURE-RECRUIT-010 FEATURE-RECRUIT-004 |
| `D03` | FEATURE-RECRUIT-006 |
| `E01` | FEATURE-ECONOMY-007 FEATURE-ECONOMY-009 |
| `E02` | FEATURE-ECONOMY-003 |
| `E03` | FEATURE-ECONOMY-005 FEATURE-ECONOMY-006 |
| `F01` | FEATURE-REBIRTH-003 FEATURE-REBIRTH-005 |
| `F02` | FEATURE-REBIRTH-004 FEATURE-REBIRTH-003 |
| `F03` | FEATURE-REBIRTH-010 FEATURE-REBIRTH-011 |
| `G01` | FEATURE-MONETIZATION-001 FEATURE-MONETIZATION-005 |
| `G02` | FEATURE-MONETIZATION-004 FEATURE-MONETIZATION-013 |
| `G03` | FEATURE-MONETIZATION-005 FEATURE-MONETIZATION-007 FEATURE-MONETIZATION-006 |
| `G04` | FEATURE-MONETIZATION-009 |
| `H01` | FEATURE-COMPETITION-001 |
| `I01` | FEATURE-HERO-002 FEATURE-HERO-003 FEATURE-HERO-020 |
| `I02` | FEATURE-HERO-008 FEATURE-ECONOMY-004 FEATURE-HERO-006 |
| `I03` | FEATURE-HERO-012 FEATURE-HERO-013 FEATURE-HERO-014 |
| `I04` | FEATURE-HERO-017 FEATURE-HERO-018 |
| `J01` | FEATURE-CORE-007 |
| `J02` | FEATURE-COMBAT-029 |
| `J03` | FEATURE-HERO-022 |
| `J04` | FEATURE-COMBAT-005 FEATURE-COMBAT-006 |
| `K01` | FEATURE-ECONOMY-014 |
| `K02` | FEATURE-MONETIZATION-013 FEATURE-SERVICE-005 |
| `L01` | FEATURE-SERVICE-010 FEATURE-SERVICE-011 |
| `L02` | FEATURE-SERVICE-012 FEATURE-SERVICE-013 |
| `L03` | 스토어의 데이터 고지는 정책·저장 조사에 유지, 원본 기능 ID로는 미집계 |
| `M01` | 표현·제작 항목은 DEV-00M으로 유지 |

## 조정 결과

- **잘못된 범주 1건.** GM12의 성야 이벤트·출석·소환 묶음을 독립 모드로 집계하던 방식에서 운영 트랙 X02로 정정했다. 기능과 공식 패치 근거는 유효하다. 기존 사실이 명백히 틀렸다고 입증된 기능은 0개이며, 현재 버전 수치에 대한 과도한 해석은 아래의 보류 항목으로 조정했다.
- **기존 후보의 근거 강화 4개.** 아토리 GM03→M03, 아스모데우스 GM06→M09, 명계의 감옥 GM07→M10, 거울편 GM13→M04의 존재 및 역할을 보강했다.
- **신규 확인 모드 4개.** 천추편 M05, 잠든 신들의 도전 M12, 상야의 나라 M13, 던전밥 협업 EX M15. 시리우스 팔씨름 M16은 신규 후보이며 단일 편집 근거라 확인 집계에서 제외했다. M17 원정은 병행 파견, M06은 기본 런의 변형이다.
- **정원과 경쟁.** 예비 D04의 20→69는 당시 근거에만 대응한다. H02의 10분, H03의 순위 기준은 모드별 성격이 달라 고유 기능과 사례를 나눴다. R09의 광고 재추첨, R13의 일일 10분, R14의 전체 유효 참가자 대비 백분율은 설계 요구사항으로 유지한다.
- **요구사항과 잠정안 유지.** [요구사항 원문](../../../requirements/USER-REQUIREMENTS.md) 및 [추적표](../../../requirements/REQUIREMENTS-TRACEABILITY.csv)의 25개 요구사항, [잠정 로드맵](../../../roadmap/DEVELOPMENT-ROADMAP.md) 및 기존 설계 문서를 편집하지 않았다. 게임 세계관·명칭·엔진·신규 모집 상한·콘텐츠 수량은 확정하지 않는다.
