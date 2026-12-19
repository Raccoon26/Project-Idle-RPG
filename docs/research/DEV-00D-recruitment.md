# DEV-00D — 일반 병사 모집

| 검토 항목 | 원본의 공개 근거 | 상태 |
|---|---|---|
| 최초 비용·증가식 | 코인으로 계약하고 고용 수와 함께 증가한다. 첫 비용·단계별 표·반올림·감면은 U02. | CORROBORATED · S10 S15 / USER_VERIFICATION_REQUIRED · U02 |
| 후보군·중복 | 기본 병종과 잠금 해제 병종이 나오며 동일 직업을 여러 명 고용할 수 있다. 잠금 및 특정 효과로 후보가 달라진다. | CORROBORATED · S10 S12 S14 |
| 직업·희귀도 확률 | 화면에서 후보 확률을 읽을 수 있다. 효과·해금 구성에 의존하며 항상 적용되는 전체 표와 난수 구현은 U03·U10. | CORROBORATED · S10 S12 |
| 획득·광고 재추첨 | 첫 결과의 수락 또는 광고 재추첨. 공략은 최대 2회, 다른 후보가 있으면 직전 병종 제외라고 안내한다. A→B→A, 유일 후보와 실패 시 횟수 차감은 U03·U06. | CORROBORATED · S10 S11 S12 |
| 상한 | GameWith가 3.10.4 기준 초기 20명·확장 69명을 제시한다. 최신 3.19.2·모드별 값은 U02. MetaLore는 근거 간 값 차이 때문에 고정 수치를 제시하지 않는다. | ESTIMATED · S10 S11 |
| 확장 | 원정 아티팩트, 특정 보스 아티팩트 및 모드 상점의 확장 사례가 있다. 출전 엔티티 수와 고용 슬롯은 다른 지표다. | CORROBORATED · S10 S26 S33 |
| 상한 도달·교체·해고·비용 리셋 | 재소환으로 다시 배치되는 병사는 확인된다. 상한에서의 UI, 자진 해고 및 자동 모집, 최초 비용 리셋의 상세는 U02·U11. | USER_VERIFICATION_REQUIRED · S12 U02 U11 |
| 확률·비용 보정 | 예언서 및 편성 효과로 확률을 바꾸는 사례가 있다. 비용 감면과 적용 순서·한계는 U02. | CORROBORATED · S10 S12 |

| 신규 후보 | 이점 | 비용 및 조건 |
|---|---|---|
| 고정 상한 30 | 낮은 화면 밀도와 단순한 튜닝 | 수집 후반 변주 약함 |
| 고정 상한 50 | 중복과 조합 실험 여유 | 타깃 탐색·FX·정체 및 저사양 프레임 검증 |
| 구간 확장 24→36→50 | 초반 가독성, 장기 성장 동기 | 용량 보정 및 스테이지별 튜닝 비용 |
| 역할 슬롯과 총량 동시 제한 | 빌드 다양성, 특정 역할 쏠림 방지 | 규칙 설명과 접근성 비용 |

수치는 프로토타입 후보이고 공통 경쟁 상한은 일반 성장과 독립적으로 버전 관리한다. 최소 30·50 및 72 슬롯 스트레스 케이스를 비교하고 고용 슬롯과 소환물 활성 수를 분리한다.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 코인 무작위 계약·비용 증가 | CORROBORATED | S10 S12 S15 |
| 중복·후보 확률 및 보정 | CORROBORATED | S10 S12 S14 |
| 광고 재추첨·문서상 2회 | CORROBORATED | S10 S11 S12 |
| 3.10.4 상한 69·초기 20 | ESTIMATED | S10 S11 U02 |
| 최신 상한·단계별 비용 | USER_VERIFICATION_REQUIRED | S10 U02 |
| 50석 설계 비교 | PROPOSED |  |

## 출처

- S10 [GameWith 모집 상한·병사 계약](https://gamewith.jp/roguewithdead/555872)
- S11 [MetaLore 계약 가이드](https://metaloreguide.com/ja/games/rogwiz/system/contract-gacha-guide)
- S12 [일본 DB 위키 병사](https://wikiwiki.jp/rwtd_db/%E5%85%B5%E5%A3%AB/%E5%85%B5%E5%A3%AB%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S14 [별도 일본 위키 계약](https://wikiwiki.jp/rwd/%E5%A5%91%E7%B4%84%E3%82%AC%E3%83%81%E3%83%A3)
- S15 [Talk Android 초반 공략·화면](https://www.talkandroid.com/18559-rogue-with-the-dead-ultimate-walkthrough-and-gameplay-guide/)
- S26 [GameWith 원정](https://gamewith.jp/roguewithdead/548857)
- S33 [일본 DB 위키 숲 방어전](https://wikiwiki.jp/rwtd_db/%E6%A3%AE%E3%81%AE%E9%98%B2%E8%A1%9B%E6%88%A6)
