# DEV-00K — 오프라인과 편의 기능

| 범위 | 상태와 근거 |
|---|---|
| 미접속 보상 | 장시간 대기 보상 사례와 퀘스트 자동 반복 패치가 있음(CORROBORATED, S30 S32 S34). 보상 상한·시각·타이머 소스·전진 여부 U11. |
| 자동 전투·퀘스트 | 자동 전투 VERIFIED(S08), 퀘스트 자동 반복 CORROBORATED(S21 S30). |
| 자동 모집·강화·귀환 | 전체 모드에서 지원되는지 확인 필요(USER_VERIFICATION_REQUIRED, U11). |
| 배속·알림 | 공식 FAQ 배속 및 iOS 3.14 알림 옵션 기록(VERIFIED, S05 S08). |
| 절전·화면 잠금·장시간 | 위키에 절전/대기 활용 사례(S32). 백그라운드와 OS 프로세스 종료에서 실제 연산 지속 여부, 발생 보상, 배터리는 U11. |

신규 프로젝트에서 저장된 생산 기준으로 상한 있는 차액 정산을 적용한다. 백그라운드에서 전투를 계속 계산할 필요 없이 종료와 재실행을 같은 상태로 처리한다. 출시 후보는 자동 퀘스트와 저전력 표시이며 자동 모집·강화·귀환은 출시 후 사용자 제어 옵션을 실험한다.

오프라인 수익의 거리·시간·퀘스트 조건을 S40에서 확인했고, S42의 보너스 팝업은 UI 후보 사례다. 반복 퀘스트 정산과 순수 방치 보너스는 별개의 지급 줄로 추적한다.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 오프라인 보상 사례 | CORROBORATED | S30 S32 S34 |
| 배속·알림 설정 | VERIFIED | S05 S08 |
| 오프라인 상한·자동화 목록·절전 상태 | USER_VERIFICATION_REQUIRED | S32 U11 |

## 출처

- S05 [일본 FAQ](https://rwtd-support.net/faq/ja/)
- S08 [미국 App Store 설명·패치·IAP](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)
- S21 [일본 DB 위키 퀘스트](https://wikiwiki.jp/rwtd_db/%E3%82%AF%E3%82%A8%E3%82%B9%E3%83%88%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6)
- S30 [일본 위키 역사 패치](https://wikiwiki.jp/rwd/table/%E3%82%A2%E3%83%83%E3%83%97%E3%83%87%E3%83%BC%E3%83%88%E6%83%85%E5%A0%B11)
- S32 [일본 DB 위키 보스](https://wikiwiki.jp/rwtd_db/%E5%BC%B7%E3%81%84%E3%83%9C%E3%82%B9%E3%81%A8%E3%81%AE%E6%88%A6%E3%81%84%E6%96%B9)
- S34 [GameWith You 모드 공략](https://gamewith.jp/roguewithdead/503191)
- S40 [GameWith 코인과 방치 보상](https://gamewith.jp/roguewithdead/503909)
- S42 [별도 일본 위키 코인과 퀘스트](https://wikiwiki.jp/rwd/%E3%82%B3%E3%82%A4%E3%83%B3%E3%81%A8%E3%82%AF%E3%82%A8%E3%82%B9%E3%83%88)
