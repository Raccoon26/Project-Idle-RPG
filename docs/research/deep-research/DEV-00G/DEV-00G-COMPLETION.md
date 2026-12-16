# DEV-00G 완료 보고

**READY_WITH_LIMITATIONS · 2026-12-17 JST.** 연구 기준은 USB `E:/Project-Idle-RPG`의 `99e3aea41cce5d9ad7a3bf21a5440a9a234280f2`다. 프로젝트 구현·광고 시청·SDK 설치·결제·상품 등록·클라우드 생성 없이 공개 조사와 계산을 완료했다.

- 수익화 규칙 52건 중 VERIFIED 12건과 CORROBORATED 20건, 총 32건을 공개 근거로 확인했다. 신규 세부 기능 2건은 광고를 생략한 스킬 재사용 사례와 광고 5회 집계 일일 미션이다. 보상형 광고 형식 1개, 확인·교차 확인된 목적 7개와 직접 광고에 연결된 위치 9개를 등록했다. [배치와 제한](AD-PLACEMENT-MATRIX.csv) · [전체 규칙](MONETIZATION-RULE-MATRIX.csv)
- 골드 일반 계약, 계약당 최대 2회·직전 병종 제외, 추가 코인 계약과 광고 재추첨을 구분했다. p=1%에서 2회 직전 제외의 목표 확보는 4.155%, 하루 12계약의 예상 광고 시간은 약 11.8분이다. 무광고 무료 진행과 50 정원 후보를 유지했다. [재추첨 검산](AD-REROLL-PROBABILITY-ANALYSIS.md)
- 무기한·30일 제거, 무료 1일 체험, 선택형 보상 대체와 범위 미확인 사항을 기록했다. 공개 상품·역사 관찰·미확인 IAP는 71개 기록으로 정리했다. 그중 공식 공개 표기 30개, 공개 교차 근거 12개다. 스토어의 비공개 SKU 및 동명 가격의 매핑은 미확인이다. 이어서 공개 스토어 가격을 JP·KR·US·TW·HK·DE·FR·GB에서 현지 통화로 확인했다. 무료/유료 다이아, 기간 상설 입장 및 순위/재화의 별도 권리를 검토했다. [제거권](AD-REMOVAL-PRODUCTS.md) · [상품](IAP-PRODUCT-CATALOG.csv) · [국가 가격](IAP-PRICE-COMPARISON.csv) · [상설 권리](EVENT-ENTITLEMENTS.md)
- G-A~D, 9개 DAU와 6개 MAU 및 4개 운영 곡선을 계산했다. 10,000 DAU 모델에서 기준 3회 요청 월 광고는 약 162,947엔이고 MAU 100,000·전환 1%·ARPPU 2,000엔·유효 수수료 15%의 월 결제 순수령은 약 149.9만엔이다. ¥1,980 제거권의 가상 손익분기 606일, G-B 유지 모형의 1/3/5년 세전 운영 잔액 618/1,797/2,954만엔을 비교했다. [광고](AD-REVENUE-MODELS.md) · [IAP](IAP-REVENUE-MODELS.md) · [손익](AD-REMOVAL-BREAK-EVEN.md) · [장기](LONG-TERM-REVENUE.md)
- 일본 Apple IAP의 10/21% 커미션과 5% 결제처리, Google의 지역·설치·프로그램별 요금을 조사했다. SDK 3개와 두 플랫폼 거래·복원·환불·멱등 상태를 검토했다. Cloudflare 보상·구매 검증 모델의 월 비용은 기준 10,000 DAU USD 5, 1M DAU USD 79.84다. 무료 공유량이나 실측 성능 결과는 아니다. [수수료](IAP-REVENUE-MODELS.md) · [SDK](AD-SDK-COMPARISON.md) · [서버](MONETIZATION-SERVER-COST.md) · [무결성](MONETIZATION-INVARIANTS.md)
- 일일 600초 광고·유료 효과 격리와 공통 무료 재추첨 후보를 H로, 영웅 지갑은 I, 이벤트 상설 권리는 J, 오프라인 광고는 K, 복원과 원장은 L, 상점 UI는 M, SDK·비용은 N, 법·동의는 O, 재감사는 P, 사용자 최종 승인은 Q로 전달했다. [경쟁](TIME-ATTACK-FAIRNESS.md) · [요구사항](MONETIZATION-REQUIREMENTS.md) · [인계](FOLLOW-UP-RESEARCH.csv)

요청 산출물 40개, 상대 링크 67개, 출처 102건(이번 추가 67건, 공식 원장 항목 72건), 광고·수익·비용 결과 1,761행과 재추첨 84행을 검증했다. 공개 가격·이용자 후기·가상 사례를 따로 추적하고 현재 비공개 SKU에 이름이나 식별자를 부여하지 않았다. [감사 기록](COVERAGE-AUDIT.md) · [출처](SOURCE-REGISTER.csv)

최신 지역 인게임 가격·구독 여부, SSV 지연, 구매 복원, 광고 위치·한도, 무과금과 수익 균형 및 개인정보에 대한 실제 값은 검증 대기다. 저장소는 승인된 USB 내부와 100MB 한도에서 확인했고, OS·브라우저·Codex 자체 로그는 별도다. 최종 커밋·용량·원격·Draft PR·작업 환경은 완료 응답에 기록한다. DEV-00H는 사용자 승인 대기다.
