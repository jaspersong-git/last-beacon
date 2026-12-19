# 대원 애니메이션 (CC0)

- `ual.glb` = Quaternius 「Universal Animation Library」(Standard) 의 Godot용 glb에서 **애니메이션만** 남긴 파일.
  - 제작: Quaternius (https://quaternius.com/packs/universalanimationlibrary.html)
  - 받은 곳: https://opengameart.org/content/universal-animation-library (`universal_animation_librarystandard.zip`, 2026-12-14)
  - 라이선스: **CC0 1.0 Universal (퍼블릭 도메인 기증)** — https://creativecommons.org/publicdomain/zero/1.0/ . 압축 파일 안 `License.txt`에 같은 문구("License: CC0 1.0 Universal (CC0 1.0) Public Domain Dedication … Models by @Quaternius"). 출처 표기 의무는 없지만 기록해 둔다.
- 손질(원본 6.6MB → 0.57MB): 마네킹 메시·스킨 제거, 뼈대 노드만 유지, 클립 13개만 남김, 채널은 회전 + `DEF-hips`/`root` 위치만(스케일·다른 위치 트랙 제거). 키프레임 값은 원본 그대로.
  - 남긴 클립: `Idle_Loop`, `Jog_Fwd_Loop`, `Sprint_Loop`, `Hit_Chest`, `Death01`, `Pistol_Idle_Loop`, `Pistol_Aim_Neutral`, `Pistol_Shoot`, `Sword_Idle`, `Sword_Attack`, `Punch_Cross`, `Punch_Jab`, `Spell_Simple_Shoot`
- 원본 리그: Rigify식 `DEF-*` 뼈대(rest = T자세, 정면 +Z, 왼팔 +X — VRM 1.0과 같은 방향). 런타임 리타깃은 `next/src/render/anim.ts`.
- 더 필요한 클립이 생기면 같은 압축 파일의 glb에서 이름만 추가해 다시 뽑는다(원본 46클립: 구르기·점프·웅크리기·칼 공격 RM 등).
