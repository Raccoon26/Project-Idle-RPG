# DEV-00L — 저장과 계정

| 항목 | 원본 공개 근거 |
|---|---|
| 로컬 저장·자동 저장 | 약관은 기기 보존을 설명(VERIFIED, S31). 자동 저장 주기·원자성·손상 복구 정책은 U14. |
| 클라우드·이전 | 설정에서 Cloud Save → ID/백업 키, 새 기기 Cloud Load. 동시 다중 기기 사용 비지원, 무결성 실패 시 이전 제한(VERIFIED, S06). 약관 일반 설명으로 현재 백업 기능을 배제할 수 없으므로 FAQ 절차를 적용한다. |
| 가입·계정 연결 | 연결 관련 FAQ와 ID 표시는 확인(VERIFIED, S06). 플랫폼 계정·이메일 방식 및 iOS↔Android 전송 범위는 U14. |
| 구매·오프라인 | 구매 누락 문의와 계정 간 구매 이전 제한, 온라인 연결 오류는 알려져 있다(VERIFIED, S05 S06). 복원과 콘텐츠별 오프라인 허용 범위는 U07·U14. |
| 계정 삭제·개인정보 | FAQ는 앱 내부 데이터 삭제 UI가 없다고 서술한다. 기기 데이터 삭제와 서버 계정/개인정보 삭제는 별개이며 후자 실제 절차는 U14. 스토어는 신고된 데이터 사용을 표시한다. |
| 경쟁 데이터 | 모드별 순위는 공개 자료에 존재한다. 서버 보관 기간·삭제 연계·정확한 제출 실패 정책은 U08·U14. |

신규 프로젝트는 앱 로컬 세이브와 온라인 경쟁 계정을 선택적으로 연결한다. 로컬 자동 저장·버전 마이그레이션, 소유 데이터 삭제, 계정 연결 해제, 스토어 복원 규칙은 [기술 설계](../architecture/TECHNICAL-ARCHITECTURE.md) 참조.

한국어와 영어 공식 FAQ는 같은 지원 주체의 번역판으로 활용했다. 현재 저장 방식에서 서로 다른 버전의 클라이언트가 덮어쓰는 동작은 U14의 검증 범위에 남는다.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 기기 저장·수동 클라우드 이전 | VERIFIED | S06 S31 |
| 인증 오류·동시 사용 제한 | VERIFIED | S06 |
| 개인정보 스토어 표기 | VERIFIED | S08 S09 |
| 이기종 이전·서버 삭제·저장 복구 | USER_VERIFICATION_REQUIRED | S06 U14 |

## 출처

- S05 [일본 FAQ](https://rwtd-support.net/faq/ja/)
- S06 [영어 FAQ](https://rwtd-support.net/faq/en/)
- S08 [미국 App Store 설명·패치·IAP](https://apps.apple.com/us/app/rogue-with-the-dead-idle-rpg/id1515542137)
- S09 [Google Play 미국 등록 정보](https://play.google.com/store/apps/details?id=net.room6.horizon&hl=en_US)
- S31 [room6 일본 이용약관](https://www.rwtd.net/terms-of-service-ja)
- S37 [한국어 공식 FAQ](https://rwtd-support.net/faq/ko/)
