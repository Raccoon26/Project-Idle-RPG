# DEV-00C — 전투

| 관찰 항목 | 조사 결과 | 상태·근거 |
|---|---|---|
| 진행·자동 이동·공격 | 병력이 선두 지역으로 진군하고 자동 공격한다. 탭과 스킬로 개입한다. | VERIFIED · S03 S08 |
| 근접·원거리·범위 | 직업 역할과 범위 스킬, 보스 가드가 전략에 영향을 준다. | CORROBORATED · S12 S15 S32 |
| 적 탐색·사거리·공격·이동 속도 | 패치 및 공략에서 위치·이동과 공격 속도의 사례가 있다. 정확한 타깃 순서·단위·속도식은 확인 필요. | USER_VERIFICATION_REQUIRED · S08 U04 |
| HP·방어·치명타·상태이상·피해 | HP·가드·공격 속도 감소 및 발동 효과 예시는 있다. 전체 호출 순서, 방어·치명타·상태 적용 및 반올림은 내부식 미공개. | UNVERIFIED · S22 S23 S32 U10 |
| 보스·지역 | 공식 초반 목표는 일본 가이드 기준 300km의 보스다. 중후반에는 별도 보스 계열과 가드가 등장한다. 다른 지역 단위·웨이브는 U04. | VERIFIED · S03 S08 S28 |
| 병사 사망·부활·런 실패 | 일반 병사 재소환, 지휘관 사망 시 런 종료. 희귀 영웅은 별도 규칙을 따른다. | VERIFIED · S08 S27 |
| 배속·자동화 | FAQ에 유료 배속과 1일 체험, 자료에 퀘스트 자동화가 있다. 배속 계수 및 모드 적용 범위는 U11. | VERIFIED · S05 / CORROBORATED · S21 S30 |

신규 프로젝트 전투는 정수 거리와 시간, 명시적 타깃·충돌 순서, 재소환 큐로 검증 가능한 모델을 설계한다. [기술 설계](../architecture/TECHNICAL-ARCHITECTURE.md)

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 재소환·지휘관 사망 | VERIFIED | S08 |
| 근접·원거리·광역 역할 | CORROBORATED | S12 S15 |
| 가드·특수 보스 | CORROBORATED | S28 S32 |
| 전투 내부 산식 | UNVERIFIED | S22 U10 |
| 타깃 우선순위와 타이밍 | USER_VERIFICATION_REQUIRED | S08 U04 |

## 출처

- S03 [공식 플레이 가이드](https://www.rwtd.net/tutorial)
- S05 [일본 FAQ](https://rwtd-support.net/faq/ja/)
- S08 [미국 App Store 설명·패치·IAP](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)
- S12 [일본 DB 위키 병사](https://wikiwiki.jp/rwtd_db/%E5%85%B5%E5%A3%AB/%E5%85%B5%E5%A3%AB%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S15 [Talk Android 초반 공략·화면](https://www.talkandroid.com/18559-rogue-with-the-dead-ultimate-walkthrough-and-gameplay-guide/)
- S21 [일본 DB 위키 퀘스트](https://wikiwiki.jp/rwtd_db/%E3%82%AF%E3%82%A8%E3%82%B9%E3%83%88%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S22 [일본 위키 커뮤니티 산식](https://wikiwiki.jp/rwd/%E8%A8%88%E7%AE%97%E5%BC%8F)
- S23 [일본 DB 위키 중첩 실험](https://wikiwiki.jp/rwtd_db/%E7%89%B9%E6%AE%8A%E5%8A%B9%E6%9E%9C)
- S27 [room6 3.5주년 원정 공지](https://prtimes.jp/main/html/rd/p/000000140.000045335.html)
- S28 [room6 도감·심연 관측자 공지](https://prtimes.jp/main/html/rd/p/000000151.000045335.html)
- S30 [일본 위키 역사 패치](https://wikiwiki.jp/rwd/table/%E3%82%A2%E3%83%83%E3%83%97%E3%83%87%E3%83%BC%E3%83%88%E6%83%85%E5%A0%B11)
- S32 [일본 DB 위키 보스](https://wikiwiki.jp/rwtd_db/%E5%BC%B7%E3%81%84%E3%83%9C%E3%82%B9%E3%81%A8%E3%81%AE%E6%88%A6%E3%81%84%E6%96%B9)
