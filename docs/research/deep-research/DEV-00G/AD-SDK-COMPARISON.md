# 광고 SDK 비교

| 환경 | AdMob | Unity LevelPlay | AppLovin MAX | 다른 공급자 후보 |
|---|---|---|---|---|
| Godot 4 | Poing Studios 커뮤니티 플러그인, Godot 4.2+ Android/iOS 표기 | 공식 Unity·네이티브, GodotLevelPlay 커뮤니티 Android 브리지; iOS는 별도 실증 | AppLovin 공식 Godot 저장소 Android/iOS. 내보내기/Android 플러그인 세대의 최신 호환성 확인 필요 | Unity Ads 직접 연동은 Unity 환경 또는 네이티브 브리지의 현재 지원·Godot 호환성 실증 필요 |
| Unity/네이티브 | 공식 Unity/Android/iOS SDK | 공식 Unity/Android/iOS | 공식 Unity/Android/iOS 제품군, 버전별 어댑터 | 하나의 온디바이스·정산 공급자 연결을 검토 |
| 보상·미디에이션 | 보상형 및 미디에이션, SSV 공식 안내 | 보상형 미디에이션, 서버 콜백 설정 | 보상형 미디에이션과 MAX 콜백 | Unity Ads 보상형 및 서버 콜백 공식 문서 있음. 별도 중재 스택·Godot 브리지는 실증 |
| 개인정보 | UMP·개인정보 옵션, 내보내기 빌드별 ID 표시 | 중재 파트너로 전달되는 동의/아동 플래그 확인 | 네트워크별 동의·광고 분류·데이터 표기 대조 | 일반 플레이 0회와 탈퇴 지원이 동일해야 함 |
| 비용·작업 | SDK 자체, 시장 매칭·예상 eCPM 변동; 검증 서버 별도 | 어댑터와 계약·앱 용량 및 보상 이벤트 보전 | Godot 유지보수와 네이티브 대응, 비용 추정 조건 확인 | 공식 공지상 2026-04 이후 Legacy 직접 SDK의 성과 변동 가능. 수익·계약 단가는 미확인 |

Google 문서는 Android/iOS/Unity를 지원한다. 별도 커뮤니티 Poing은 MIT v5.1.0(2026-09-13), 저장소 push는 2026-12-16 UTC에 확인했다. LevelPlay 커뮤니티 등록은 Android 및 MIT, 2026-11-05 표기다. AppLovin 공식 MIT 브리지의 현재 공개 릴리스 release_1_2_0은 2025-04-24, 마지막 push는 2025-05-16 UTC다. 최신 Godot 내보내기와 유지보수 실증이 필요하다. 실제 iOS 서명, Android 플러그인 v2, 병행 설치 어댑터, UMP·아동 제한·재시도·동의 철회를 검증할 때까지 단독 공급자도 확정하지 않는다. 앱 크기 증가는 공식 합산값을 얻지 못했으며, 엔진 동일 샘플에서 SDK·중재 어댑터 개수별 APK/AAB/IPA 다운로드 크기와 초기 로딩·메모리를 측정할 항목이다.

[Google Android](https://developers.google.com/admob/android/rewarded) · [Google Unity](https://developers.google.com/admob/unity/rewarded) · [Poing 등록](https://store.godotengine.org/asset/poingstudios/admob/) · [LevelPlay 네이티브](https://docs.unity.com/grow/levelplay/sdk/ios/sdk-integration) · [GodotLevelPlay 등록](https://store.godotengine.org/asset/dev-sf/godotlevelplay/) · [MAX Godot](https://github.com/AppLovin/AppLovin-MAX-Godot) · [MAX 보상 콜백](https://support.applovin.com/en/max/faq/how-server-to-server-callback-works) · [Unity Ads 직접 SDK](https://docs.unity.com/en-us/grow/ads/Changelog) · [Unity Ads 직접 보상 콜백](https://docs.unity.com/en-us/grow/ads/mediation/s2s-redeem-callbacks)

Godot 4 우선 엔진 후보를 유지한다. DEV-00N에서 라이선스와 릴리스·서명 호환, 원본 패키지 대비 용량, 서버 측 보상 검증과 iOS/Android 동의 실증 후 사용자에게 선택을 올린다. 공개 문서 범위의 비교만 수행했다.
