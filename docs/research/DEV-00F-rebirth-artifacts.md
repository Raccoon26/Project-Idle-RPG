# DEV-00F — 환생과 아티팩트

| 데이터 | 귀환·사망 전후 원본 근거 | 신규 제안 |
|---|---|---|
| 일반 병사·코인·런 아이템 | 사망 시 초기화, 새 런은 처음부터 (VERIFIED, S08). 자발 귀환 차이는 U05. | 모든 런 한정 상태를 초기화 |
| 거리 및 진행 | 새 런은 0에서 시작하며 모드가 잠금 해제됨 (VERIFIED, S03 S08). | 런 거리는 초기화, 최고 기록은 유지 |
| 아티팩트 | 사망 뒤 유지 (VERIFIED, S08). 중복과 중첩 규칙은 효과별로 다름 (ESTIMATED, S23). | 중복은 단계 승급, 상한 초과는 영구 재화 |
| 영구 통화·상점 | 거리 정산과 영구 쇼핑 (CORROBORATED, S13 S15 S19) | 정산 식별자로 1회 지급 |
| 희귀 영웅 | 주점 기반으로 관리되며 전사·수명·불사 규칙이 개체에 적용 (CORROBORATED, S24 S27). | 보존 목록과 이번 런 출전 상태를 분리 |
| 구매·계정·순위 | 스토어 영수증, 백업 및 별도 랭킹 존재 (VERIFIED, S06 S08). | 환생에서 독립된 로컬·서버 원장 |

상자는 일반 진행과 특별 보스 등에서 획득한다. 선택형 상자·일괄 개봉의 존재는 버전 기록에서 확인된다. 영구 보상으로 계약 상한, 후보군 및 모드를 확장하는 구조가 확인됐다. 정확한 귀환 거리 문턱·패배 차이·중복 상한·상자별 전체 확률·개봉 가능 시점은 U05·U10.

S39는 상자 보상 등급(희소~신), 보스 전리품과 귀환·사망 정산, 해당 상자/아티팩트 조건에 따른 확률 차이를 열거한다. 확률 표는 특정 보정 아이템을 이미 가지고 있는 상태를 전제로 하므로 원본 기본값으로 사용할 수 없다(ESTIMATED). S40의 코인·강화 초기화는 S08의 사망 설명과 별도로 환생 사례를 보강한다.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 아티팩트 사망 후 보존 | VERIFIED | S08 |
| 보상·영구 상점 | CORROBORATED | S13 S15 S19 |
| 선택형 상자·일괄 개봉 | VERIFIED | S08 |
| 아티팩트 전수 확률·중복 규칙 | USER_VERIFICATION_REQUIRED | S23 U05 U10 |

## 출처

- S03 [공식 플레이 가이드](https://www.rwtd.net/tutorial)
- S06 [영어 FAQ](https://rwtd-support.net/faq/en/)
- S08 [미국 App Store 설명·패치·IAP](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)
- S13 [일본 DB 위키 랭킹](https://wikiwiki.jp/rwtd_db/%E3%83%A9%E3%83%B3%E3%82%AD%E3%83%B3%E3%82%B0)
- S15 [Talk Android 초반 공략·화면](https://www.talkandroid.com/18559-rogue-with-the-dead-ultimate-walkthrough-and-gameplay-guide/)
- S19 [공개 초반 영상 설명·챕터](https://www.youtube.com/watch?v=cV6K_6G3BQ0)
- S23 [일본 DB 위키 중첩 실험](https://wikiwiki.jp/rwtd_db/%E7%89%B9%E6%AE%8A%E5%8A%B9%E6%9E%9C)
- S24 [GameWith 영웅 운영](https://gamewith.jp/roguewithdead/500093)
- S27 [room6 3.5주년 원정 공지](https://prtimes.jp/main/html/rd/p/000000140.000045335.html)
- S39 [DB 위키 상자·보상 표](https://wikiwiki.jp/rwtd_db/%E5%AE%9D%E7%AE%B1%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S40 [GameWith 코인과 방치 보상](https://gamewith.jp/roguewithdead/503909)
