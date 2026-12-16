# 미확인 기능과 조건

`ESTIMATED` 10개는 공개 자료가 제공하는 사례를 남겼다. `UNVERIFIED`, `USER_VERIFICATION_REQUIRED`, `CONFLICTING` 22개는 확인 기능 수에 포함하지 않았다. 아래 32개는 원본의 기능 존재 또는 적용 범위에 대한 미확인 후보로 집계한다. 이와 별개로 확인 기능의 세부 공식·현행 한도도 [매트릭스](FEATURE-MATRIX.csv)에 남아 있다.

| 기능 ID | 항목 | 상태 | 검증할 사항 | 후속 |
|---|---|---|---|---|
| FEATURE-CORE-002 | 최초 실행 단계 | USER_VERIFICATION_REQUIRED | 최신 순서 및 필수/선택 여부 | `B01` · UV01 |
| FEATURE-COMBAT-011 | 캐릭터 직접 이동 | UNVERIFIED | 현재 조이스틱·경로 지정의 존재 | `C01` · UV12 |
| FEATURE-COMBAT-012 | 자동·수동 표적 지정 | UNVERIFIED | 표적 로직, 수동 고정 여부 | `C01` · UV12 |
| FEATURE-COMBAT-021 | 독·동결 등 상태 효과 범위 | ESTIMATED | 실제 적용 상태 ID 및 지속 | `C02` · UV12 |
| FEATURE-COMBAT-026 | 개별 스킬 강화 | UNVERIFIED | 탭 공격, 스킬 해금 및 레벨 분리 | `C01` · UV12 |
| FEATURE-RECRUIT-016 | 고용된 일반 병사 교체 | USER_VERIFICATION_REQUIRED | 현 런 교체·취소 | `D02` · UV02 |
| FEATURE-RECRUIT-017 | 고용된 일반 병사 해고 | USER_VERIFICATION_REQUIRED | 정원 도달 시 해고 버튼 | `D02` · UV02 |
| FEATURE-RECRUIT-018 | 자동 모집 | USER_VERIFICATION_REQUIRED | 현재 옵션·해금 후 지원 | `K02` · UV08 |
| FEATURE-RECRUIT-019 | 복수 계약 일괄 모집 | USER_VERIFICATION_REQUIRED | 모집 버튼의 수량 선택 유무 | `D02` · UV02 |
| FEATURE-REBIRTH-008 | 독립 아티팩트 세트 보너스 | USER_VERIFICATION_REQUIRED | 독립 세트 보너스 존재 | `F02` · UV07 |
| FEATURE-HERO-016 | 특성·스탯의 직접 계승 | USER_VERIFICATION_REQUIRED | 별도 계승 UI | `I02` · UV06 |
| FEATURE-HERO-019 | 독립 장비 슬롯 | USER_VERIFICATION_REQUIRED | 캐릭터별 장비 슬롯 현실 여부 | `I02` · UV06 |
| FEATURE-HERO-023 | 원정 복귀 시 자동 육성 | ESTIMATED | 지원 버전, 기본 설정과 대상 | `K02` |
| FEATURE-HERO-024 | 시리우스 팔씨름 대결 | ESTIMATED | 현행 조건·보상의 버전 확인 | `J02` · UV11 |
| FEATURE-COMPETITION-002 | 10분 거리 경쟁·일일 첫 보상 | ESTIMATED | 현행 한 라운드 시간, 발동과 대상 모드 | `H01` · UV04 |
| FEATURE-COMPETITION-003 | 원본 재도전 | ESTIMATED | 현재 모드·재도전 한도 | `H01` · UV04 |
| FEATURE-COMPETITION-007 | 전체 참가자 대비 백분율 | USER_VERIFICATION_REQUIRED | 원본 백분율 미확인, 신규 요구 그대로 유지 | `H02` · UV05 |
| FEATURE-COMPETITION-008 | 과거 라운드 기록 | USER_VERIFICATION_REQUIRED | 과거 회차·누적 기록의 UI | `H02` · UV05 |
| FEATURE-MONETIZATION-008 | 자동 갱신 구독 | USER_VERIFICATION_REQUIRED | 구독 관리에 등록되는지 | `G02` · UV09 |
| FEATURE-MONETIZATION-010 | 스토어 구매 복원 | USER_VERIFICATION_REQUIRED | 실결제 없이 버튼·도움말만 확인 | `L02` · UV13 |
| FEATURE-SERVICE-002 | 앱 언어와 전환 | ESTIMATED | 한국어 지원 목록·언어 변경 UI | `B01` |
| FEATURE-SERVICE-003 | 음악 볼륨 조절 | USER_VERIFICATION_REQUIRED | 볼륨·음소거 항목 | `M01` · UV01 |
| FEATURE-SERVICE-004 | 효과음 볼륨 조절 | USER_VERIFICATION_REQUIRED | BGM과 별도 조절 | `M01` · UV01 |
| FEATURE-SERVICE-006 | 슬립·절전 | ESTIMATED | 전투·시간 계산 계속 여부 | `K01` · UV08 |
| FEATURE-SERVICE-007 | 접근성 설정 및 지원 | USER_VERIFICATION_REQUIRED | 자막·텍스트·색각·화면읽기 | `B01` · UV01 |
| FEATURE-SERVICE-008 | 자동 귀환·자동 강화 전역 옵션 | USER_VERIFICATION_REQUIRED | 자동 귀환, 일반 병사 강화 옵션 | `K01` · UV08 |
| FEATURE-SERVICE-009 | 오프라인 실제 전투 진행 | USER_VERIFICATION_REQUIRED | 비행기 모드에서 거리와 보상 | `K01` · UV08 |
| FEATURE-SERVICE-018 | 숨겨진 메뉴 | USER_VERIFICATION_REQUIRED | 해금 목록과 입력 기반 메뉴 분리 | `B02` · UV01 |
| FEATURE-SERVICE-020 | 포털·지휘관 카메라 이동 | ESTIMATED | 현행 UI·기본 위치 | `K01` |
| FEATURE-COMBAT-030 | 오버힐 | ESTIMATED | 상한·보호막과의 구별 | `C02` |
| FEATURE-COMBAT-032 | 존 효과 | ESTIMATED | 도전별 적용과 지속시간 | `C02` |
| FEATURE-SERVICE-023 | PC 공식 지원 범위 | CONFLICTING | 설치 가능성과 운영 지원 정책을 라이브로 분리 확인 | `L01` · UV10 |

[사용자 검증 방법](USER-VERIFICATION.md) · [후속 연구 대기열](FOLLOW-UP-RESEARCH.csv) · [출처 차이](SOURCE-CONFLICTS.md)
