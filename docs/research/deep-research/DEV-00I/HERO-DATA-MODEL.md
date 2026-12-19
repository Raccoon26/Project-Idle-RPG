# 데이터 구조 및 일관성

| 논리 영역 | 식별자 및 주요 값 | 저장 범위, 제약 |
|---|---|---|
| HeroDefinition | definitionId, version, role, rarity, growthCurve, skillIds, flags | 읽기 전용 콘텐츠 manifest |
| HeroInstance | accountId, instanceId, definitionId, acquiredAt, provenance, state, revision | 영구 고유 ID, 삭제 대신 tombstone |
| HeroGrowth | instanceId, level, xpFree, xpSpent, ap/sp, choices, bond | 정수·비음수 및 레벨 한도 |
| HeroSkill | skillId, version, tier, effectGroup, cooldownTicks, targetFlags | 정의 데이터, instance의 선택만 저장 |
| Equipment | itemInstanceId, definitionId, equippedHeroId, revision | 슬롯 unique, 계정 소유 검사 |
| LifeCycle | instanceId, tenureCounter, status, restUntil, policyVersion, retiredAt | 시간·전투 카운터, 아카이브 기록 |
| BattleRoster | modeId, runId, formationRevision, ordinary/hero IDs, skill snapshot | 회차, 구분 정원, 필드 중복 금지 |
| Expedition | missionId, accountId, team, startAt/endAt, status, seed, rewardVersion | active 영웅 unique, 보상 키 |
| Inheritance | transferId, sourceId, targetId, amount, state, versions | 출처 차감·지급 원자적 |
| RewardLedger | eventId, account, kind, amount, item/instance, sourceRef, status | UNIQUE(account,eventId,kind), 정산 재시도 |

카탈로그·스키마 버전 분리, 계정별 optimistic revision 및 pending operation IDs. 일반 회차와 경쟁 데이터 별도 scope. 저장은 로컬 저널(write→checksum→atomic rename 후보) 및 이전 snapshot 복구, 계정 권위 거래에 서버 revision 조회. 출장/계승/구매 중 재실행은 원장 CLOSED 또는 fail/resume 기록 확인. 마이그레이션은 기존 id·직업·장비 슬롯/상태를 보존하며 신규 필드 default와 콘텐츠 tombstone 지원. 단계적 schema N→N+1 dual read, backup manifest checksum, 복구 시 무효화된 지급 키도 보존. 서버 D1 파티션 계정 해시, cold archive R2 객체/버전·암호화·삭제정책, 백업 포인터와 checksum의 원자 변경 후보. D1 외부 객체와의 원자성은 outbox 및 재시도 검증 필요. L에서 구체 데이터 복구와 보안 승인. [비용](HERO-SERVER-COST-ESTIMATION.md).
