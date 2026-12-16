# DEV-00O — 스토어 정책과 지식재산권

| 분야 | 정책 근거 및 적용 | 출시 위험 |
|---|---|---|
| Apple 4.1·Google 사칭 및 반복 콘텐츠 | 제목·아이콘·상점 문구·UI 구성·인물·플롯·레벨·음악을 독립 제작하고 시안으로 비교 검토. (P01 P02 P03 P09) | 높음 |
| 기능 아이디어와 표현 | P07은 미국법의 아이디어·절차와 표현 구분을 설명한다. 이를 다른 국가의 심사·권리 결론으로 확대하지 않는다. 브랜드·유사 인상·시장 혼동 및 계약도 고려. | 높음 |
| 결제·확률 표시 | Apple 3.1 및 Google Payments에 따라 적용되는 스토어 결제 경로. 구매로 얻는 무작위 가상 아이템은 구매 직전 확률을 표시하고 지역 예외를 출시 시 검토. 초기 유료 상품 설계에는 확정형 상품을 배치. (P01 P04) | 높음 |
| 광고·미성년자 | 자발적 선택, 명확한 보상, 동의 상태 기반 요청, 광고 신고·접근성을 검증. 대상으로 정한 연령과 지역 기준에 따라 스토어 가족 정책·Apple Kids 제한 및 SDK 선택을 재검토. (P01 P08 P10 T17 T21) | 높음 |
| 개인정보·계정 삭제 | Apple 5.1.1(v)의 인앱 삭제와 Google의 인앱 경로 및 외부 웹 링크 요구를 계정 도입에 반영. 데이터 안전·개인정보 라벨, 보존 기간·삭제·추적 동의를 운영에 반영. (P01 P02 P05 P11) | 높음 |
| AI 소재 | OpenAI 약관은 당사자 사이 출력 권리 귀속과 결과 비고유 가능성을 명시한다. 상표·저작권·음성·모델 계약, 입력 권리 및 지역별 보호 가능성은 독립 심사. 음악 샘플·폰트 라이선스까지 대장에 기록. (P06 P07) | 중~높음 |
| 검증 및 등록 | 스토어 미리보기·계정 삭제 테스트·동의·결제 복원·패밀리 여부·실기기 배포를 체크한다. 적용되는 Google 신규 개인 계정은 12명·14일 연속 비공개 테스트 요건을 확인한다. (T16 P01 P02) | 높음 |

법적 적합성과 심사 통과의 최종 판단은 관할 기관과 스토어에서 결정된다. 실제 출시 지역, 연령정책, 유료 SKU와 이용약관은 사용자 승인 및 출시 시점의 정책 재검토 대상이다.

## 기능 매트릭스 연결

| 항목 | 상태 | 근거 |
|---|---|---|
| 스토어 모방·지식재산 지침 | VERIFIED | P01 P02 P03 P07 |
| 확률 표시·결제·계정 삭제 | VERIFIED | P01 P04 P05 |
| AI 출력 계약 조건 | VERIFIED | P06 |
| 신규 게임 지역별 정책 적합성 | UNVERIFIED | P01 P02 U16 |

## 출처

- P01 [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- P02 [Google Play 정책 센터](https://play.google/developer-content-policy/)
- P03 [Google Play 지식재산권](https://support.google.com/googleplay/android-developer/answer/9888072)
- P04 [Google Play 결제](https://support.google.com/googleplay/android-developer/answer/9858738)
- P05 [Google Play 계정 삭제](https://support.google.com/googleplay/android-developer/answer/13327111)
- P06 [OpenAI 이용약관](https://openai.com/policies/terms-of-use/)
- P07 [미국 저작권청 Circular 33](https://www.copyright.gov/circs/circ33.pdf)
- T16 [Play 개인 개발자 테스트](https://support.google.com/googleplay/android-developer/answer/14151465)
- T17 [AdMob Android 보상형](https://developers.google.com/admob/android/rewarded)
- T21 [AdMob UMP iOS](https://developers.google.com/admob/ios/privacy)
- P08 [Google Play 광고](https://support.google.com/googleplay/android-developer/answer/9857753)
- P09 [Google Play 사칭](https://support.google.com/googleplay/android-developer/answer/9888374)
- P10 [Google Play Families](https://support.google.com/googleplay/android-developer/answer/9893335)
- P11 [Google Play 사용자 데이터](https://support.google.com/googleplay/android-developer/answer/10144311)
