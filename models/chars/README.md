# 대원 캐릭터 GLB (사용자 제작 에셋)

데스크톱 PC에서 만든 캐릭터(Hunyuan 3D → Mixamo 리깅·동작 → 정리). 공개 라이선스 없음 — 이 게임 전용. 원본·다시 뽑기는 데스크톱 PC에 요청(전달 설명: 작업 폴더 `기타/PC/README.md`·`<id>.json`).

| 파일 | 판 | 무기 노드 | 클립 |
|---|---|---|---|
| `rhea.glb` | v3(2026-12-16) | `weapon` 저격총(오른손) | idle walk run fire kneel hit(0.47초) down getup cheer |
| `kai.glb` | v3(2026-12-16) | `weapon_sword`(오른손)·`weapon_shield`(왼손) | idle walk run attack1~3 skill ult hit down getup cheer |
| `mir.glb` | v1(2026-12-16) | `weapon` 번개 지팡이(오른손, 구슬 머리 = 로컬 +X 끝) | idle(11.3초) walk run attack1~3 skill(2.63초) hit down getup cheer |
| `sera.glb` | v1(2026-12-16) | `weapon_bell` 손종(오른손)·`weapon_kit` 구급함(왼손) | idle walk run attack1~3 skill(2.17초) hit down getup cheer |
| `eve.glb` | v2(2026-12-16) | `weapon` 인형(**손이 아니라 루트 `character` 아래** — 몸 오른옆에 떠 있음, 키의 0.45) + 표식 빈 노드 `doll_front`(인형 정면 = 로컬 +Z)·`doll_string`(줄 매는 머리 위 점) | idle walk run attack1~3 skill(0.73초) hit down getup cheer(1.87초) |
| `nox.glb` | v1(2026-12-16) | `weapon` 대낫(오른손, 메시 긴 축 = 로컬 X, 날은 −Z 쪽으로 뻗음) | idle walk run attack1~3 skill(3.53초 — 베기 3 + 회전) ult(총공격 도약 내려찍기) hit down getup cheer |
| `leon.glb` | v1(2026-12-17) | `weapon` 양손 장창(오른손, 길이 = 키의 1.31, 날 = 손에서 먼 끝 · 물미가 뒤) | idle walk run(창끝을 뒤로 든 달리기) attack1~3 skill(1.7초 — 머리 위로 돌려 휩쓸고 세워 듦, 돌파 끝 자세에 씀) hit down getup cheer |
| `orca.glb` | v1(2026-12-17) | `weapon` 작살포(오른손, 길이 = 키의 0.95, 포구 = 손에서 먼 끝 · 개머리가 뒤) | idle walk run fire(허리 사격 + 큰 반동) attack3(포를 세웠다 내려 겨눔) skill(어깨 겨눔) kneel(안 씀) hit down getup cheer |
| `coral.glb` | v1(2026-12-17) | `weapon_staff` 산호 지팡이(오른손, 키의 0.6, 가운데를 쥠 · 산호 머리 = 메시 로컬 +X 끝)·`weapon_flask` 거품 약병(왼손, 키의 0.16 — 코드로 만든 불투명 플라스크) | idle walk run attack1(지팡이) attack2(약병 손) attack3(약병 언더스로) attack3_over(오버스로 — 안 씀) skill(웅크렸다 두 팔 머리 위로) hit(아주 작음) down getup cheer(가벼운 몸짓) |
| `mare.glb` | v1(2026-12-18) | `weapon` 쇠사슬 닻(오른손 `mixamorigRightHand`, 길이 = 키의 0.8, 로컬 +X 끝이 갈고리) | idle walk run attack1~3 skill(자루 밀치기) ult(회전 베기) hit down getup cheer |
| `bruno.glb` | v1(2026-12-18) | 무기 노드 없음. 몸에 붙은 곰발 건틀릿의 기준점은 `mixamorigLeftHand`·`mixamorigRightHand` | idle walk run attack1~3 skill(도발) ult(두 주먹 내려찍기) hit down getup cheer |

- 모든 클립 제자리(골반 X·Z 고정, 높이 Y는 그대로), 30fps 격자.
- 구조: 씬 루트 `character`(키 1.0, 정면 +Z, 발바닥 y = 0) → Mixamo 뼈대 + 스킨 메시 `body`, 분리 무기는 손 뼈 아래 무기 노드. 게임 키는 `GLB_CHARS[id].height`(코랄 1.45, 레아·미르·세라·이브·녹스·오르카 1.6, 레온·마레 1.65, 카이 1.7, 브루노 1.76 — looks.ts `scale`(임시 VRM용)은 GLB에 곱하지 않는다).
- 무기 노드 규칙: 하나면 `weapon`, 여럿이면 `weapon_<이름>`(예: `weapon_sword`·`weapon_shield`) — 전부 무기로 인식(승리 중 숨김·발광).
  근접 대원은 이름에 `sword`/`blade`가 든 노드의 메시 끝(손에서 먼 끝)이 검 끝, `shield`가 든 노드의 메시 가운데가 방패 자리(이펙트 기준점).
  낫처럼 날이 자루 옆으로 뻗는 무기는 `GLB_CHARS`의 `tip: 'blade'` — 자루 축에서 가장 멀리 떨어진 정점들(최대 거리의 60% 이상)의 가운데가 타격점(녹스).
  총은 메시 긴 축 끝 중 조준 자세에서 앞쪽 끝이 총구(총구 노드 없어도 됨). 지팡이(시전 대원)는 긴 축 + 끝 12% 안 정점들의 가운데 = 구슬 가운데가 번개 출발점.
- 클립 이름은 `next/src/render/glbavatar.ts`의 `GLB_CHARS` 표에서 게임 동작에 연결한다. idle만 필수, 나머지는 있으면 쓴다:
  walk·run(이동) · aim·kneel(총) · attacks[](근접·시전 1·2·3타 — 타격 시점 `peaks`) · hit(짧으면 통째로) · cheer(승리)
  · skill(스킬 자세, 끝 자세 유지 후 풀림 — 긴 준비 동작은 `skillFrom`으로 건너뜀) · ult(총공격 일격 — 타격 시점 `ultPeak`)
  · down(쓰러짐, 끝 자세 유지 — 없으면 절차 쓰러짐) · getup(부활 때 일어나기 → idle로 섞임).
- 스타일: `gun`(레아 — 조준·사격 자세 순환) / `melee`(카이·녹스·레온·마레·브루노 — sim swingT로 다음 타 예비 동작, 녹스·레온·마레·브루노는 타마다 `preWin`·`preLead`) / `cast`(미르·세라·이브·오르카·코랄 — sim cd로 다음 타 예비 동작, 근접 타격점 처리 없음. 오르카·세라는 `tip: 'far'` = 무기 긴 축의 손에서 먼 끝이 포구·종 입구).
- 브루노(19,396면, 2.54MB → 818KB)는 임시 VRM 배율 1.10을 기준으로 키 1.76m다. 디딤발 속도는 걷기 0.624·달리기 1.32키/초, 왼발 최전방 위상차는 10/42 − 6/25 ≡ 0.998이다.
  콤보 간격 0.30·0.30·0.50초에 맞춰 `preWin` 0.28·0.21·0.22초, `preLead` 0.267·0.367·0.333초. 왼훅·오른훅·오른 어퍼컷이 정면으로 나오는 0.467·0.600·0.600초가 `peaks`다.
  `fists: true`는 손 뼈를 쓴다. `offSteps: [0]`은 왼손 1타, 2·3타와 반격은 오른손이다. 3타 섬광은 주먹, 균열은 그 아래 바닥에서 시작한다.
  도전의 포효는 `skill` 0.7초에 두 손에서 빛을 내고 범위는 시전자 중심이다. 곰가죽 버티기는 `cheer` 0.467초부터 상체만 0.35초간 섞는다. 총공격은 `ult` 1.7초에 두 주먹이 가장 낮다.
  `sole`로 발목·발끝, `floor`로 쓰러짐·기상 중 등과 골반, `handLift`로 총공격 중 손목 높이를 보정한다. 어두운 가죽에는 `tone: 1`, `rim: 0.3`을 쓴다.
  v1 T포즈에서 장갑·발톱과 떨어져 떠 있는 두 조각이 팔을 굽히면 얼굴을 가린다. 원본과 압축본은 보존하고 로드 때 `hideLooseClaws`로 640면만 제외한다. 다음 판에서 조각과 손목 웨이트가 고쳐지면 이 처리를 뺀다.
  대기·이동·총공격·보조기 비교는 `?members&m=bruno&sheet&view=front&rows=idle,walk,run,ao,sub&times=0.05,0.125,0.6,1.2`에서 할 수 있다.
- 마레(22,310면, 2.90MB → 887KB)는 임시 VRM 배율 1.03을 기준으로 키를 1.65m로 맞췄다. 디딤발 속도는 걷기 0.593·달리기 2.57키/초, 왼발 최전방 위상차는 8/41 − 4/18을 한 주기로 환산한 0.973이다.
  콤보 간격 0.42·0.42·0.65초에 맞춰 `preWin`은 0.26·0.22·0.28초다. `peaks`와 `preLead`는 닻 끝이 정면을 지나는 0.267·0.217·0.317초다. 참격과 3타 사슬은 타격 자세에서 읽은 `weapon`의 먼 끝을 기준으로 한다.
  닻의 방파제는 `fire(wave)` 틱에 `skill` 0.35초부터 밀친다. 물막이는 `attack3` 0.317초, 총공격 닻 낙하는 `ult` 0.767초에 맞춘다.
  달릴 때는 `runLift`로 5.2~6.1cm를 올리고, 내려찍기와 회전 때는 `sole`로 발목·발끝이 바닥에 잠기는 만큼만 보정한다. 닻 원점이 손에서 약 40cm 떨어져 있어 쓰러짐·기상 때는 `handLift`로 손목과 닻을 함께 든다.
- 세라(25,424면, 3.24 → 1.02MB)는 걷기·달리기 디딤발 속도 0.745·1.89키/초, 왼발 위상차 0.027이다. `preWin`은 0.3초, `peaks`와 `preLead`는 0.267·0.217·0.25초다.
  달리기 때 보폭이 커지고 몸이 앞으로 기울어 신발이 땅에 잠기는 만큼 `runLift`로 높이를 보정한다(직립 2.3cm, 최대 전경사 11.2cm).
  2타는 구급함을 내밀지만 세 타 모두 오른손 종에서 빛이 난다. 3타는 종이 정면을 지나갈 때 4m 울림·성가가 발동한다. 범위 표시는 시전자, 회복 표시는 받는 대원 기준이다.
  승리의 종과 총공격 축복의 종은 `skill` 1.25초에 맞춘다. 응급 처치에는 `cheer` 0.45초부터 상체만 0.35초간 섞는다. 쓰러짐·기상 때는 `handLift`로 손목과 소품 끝을 들어 올려 손잡이가 빠지지 않게 한다.
- 떠 있는 인형(`doll: true` — 이브): 손 뼈가 아닌 곳에 달린 무기 노드를 게임이 움직인다(둥실 떠다님 · 타격마다 표적 쪽으로 튀어 나갔다 돌아옴, 3타는 표적까지 날아가 내려침 ·
  스킬 = 앞위로 던져 올려 돌며 발광 · 쓰러지면 바닥에 떨어져 눕고 기상 때 다시 떠오름 · 승리 때 몸 앞에서 통통 뜀). 이펙트 출발점 = 손끝(1타 오른손 · 2타 왼손 · 3타 두 손 가운데).
  v2부터 손끝 ↔ `doll_string` 사이에 가는 실 1~2가닥(메시 하나, 평소 느슨·흐림, 타격·스킬 때 팽팽·밝게). 인형 방향은 `doll_front`, 바닥 높이는 메시 바닥으로 잰다.
- 녹스 스킬(모으기)은 클립 2.05초부터 1.6배로 틀어 sim의 끌어당김(시전) → 0.35초 뒤 360° 베기가 클립 마지막 베기(2.62초)에 맞는다.
- 레온 콤보: 1타 attack1(찌르기) → 2타 attack3(낮게 휩쓸기) → 3타 attack2(깊은 찌르기 + 피벗 디딤 'lunge'). 물미가 바닥에 묻히는 자세는 `weaponSlide`(0.15 — 창을 자루 따라 날 쪽으로 밀고, 그래도 물미가 바닥 아래면 더 밀어 올림. 창끝·이펙트 기준점도 같이 이동).
- 레온 스킬(돌파 — sim은 발동 틱에 판정 + 0.28초 7m 돌진): fire 'charge' → `dashPose`(돌진 동안 attack2 0.29초 = 창을 앞으로 뻗은 장면을 상반신에 유지, 다리는 달리기, 몸 기울기 합은 avatar.ts `DASH_TILT`로 제한)
  → 도착 뒤 스킬 클립 0.85초부터 1.15배(창을 세운 끝 자세). 클립 앞쪽의 머리 위 휘두르기는 쓰지 않는다.
- 오르카(작살포): 1·2타 = fire 클립 정점 0.25초(포가 수평), 3타(작살 끌어오기) = skill 클립 0.3초(어깨 겨눔), 스킬 심해 포격 = attack3 클립 처음부터(포를 세워 쏘아 올림 — sim 3발 착탄 0.9·1.25·1.6초, 발사 반동 `skillKicks` 0.06·0.18·0.3초). 기상·승리 중 포구가 바닥 아래로 가면 들어 올림.
- 코랄(지팡이 + 약병, cast): `main: 'weapon_staff'`(무기 끝·발광 기준) · `offSteps: [1, 2]`(2타 거품탄·3타 정화 거품의 이펙트 출발점 = 약병 가운데) · 1타 attack1 0.283 · 2타 attack2 0.25 · 3타 attack3 0.317(언더스로 — 손을 놓는 순간).
  3타 오버스로(attack3_over, 놓는 순간 0.75초)는 캡처 비교 뒤 안 씀: 0.5초 넘게 등을 돌려 감는 예비 동작이 콤보 간격(0.75초)을 거의 다 먹고, 보조기(예비 동작 없이 바로 타격 장면)에선 던지는 동작이 안 보인다.
  `lift: 0.08` = 지팡이 머리가 바닥 + 8cm 아래면 손 기준으로 들어 올림(쓰러짐 클립 0.9초에 머리가 키의 0.135 아래) + 약병도 손에서 먼 끝 기준으로(기상 클립 처음 0.9초 약병이 0.1 아래).
  키 1.45(작은 체구 — 임시 VRM scale 0.90). 보조기 거품 방울은 data skill2.clip 'attack3' → 3타 클립.
- 새 대원 GLB를 넣을 땐 파일만 여기 두고 `GLB_CHARS`에 한 줄 추가. 임시 VRM과 비교하려면 주소에 `?vrm=mir`(그 대원만 VRM). 동작 낱장 확인: `?members&m=mir&sheet&view=front&rows=0,1,2,skill,hit,down,getup,cheer&times=…`.
- 용량은 원본 파일당 약 2.54~3.24MB(텍스처 JPEG 2048, 분리 무기는 1024 추가) → 압축본 0.82~1.05MB다(아래 파이프라인).

## 압축 파이프라인(`npm run models` — scripts/pack-models.mjs)

이 폴더의 `.glb`는 **압축본**이다(배포·커밋 대상). 원본은 저장소 `assets3d/chars/`(public 밖 — 빌드 결과에 안 들어감, 비공개 소스 저장소에만).

- 새 GLB가 `기타/PC`에서 오면 원본을 `assets3d/chars/<id>.glb`에 복사하고 `npm run models`(또는 `npm run models -- <id>`)을 실행한다. 세라는 이 폴더의 압축본만 커밋 대상이다.
  마레·브루노는 `assets3d/chars/<id>.glb` 원본과 이 폴더의 압축본을 함께 관리한다.
  이 폴더에 원본을 그냥 넣고 돌려도 된다(압축 안 된 파일은 `assets3d`로 옮겨 원본으로 삼는다).
- 하는 일: 중복 제거·prune(빈 잎 노드 `doll_*` 유지) → 텍스처 webp(EXT_texture_webp, 몸 1024 · 무기 512 — 재질 이름에 `weapon`) →
  meshopt(EXT_meshopt_compression, level medium: 위치 14비트·법선 8비트·UV 12비트 양자화 + 무손실 압축). 애니메이션 트랙은 양자화·필터 없이 무손실.
  노드·뼈·무기·표식·클립 이름은 그대로. 양자화 보정 배율은 무기 메시 노드(`weapon_mesh` 등 잎)·스킨 역바인드 행렬에 들어간다(게임 코드는 메시 로컬 → 월드 변환으로 재므로 영향 없음).
- 로더: glbavatar.ts·avatar.ts·anim.ts가 `MeshoptDecoder`를 붙인 GLTFLoader로 읽는다(바이트는 `next/src/preload.ts` 캐시 — 출격 로딩 화면이 파티 모델을 미리 받아 파싱).
- 1-4와 3-4는 출격 로딩 때 각각 `../boss/colossus.glb`, `../boss/quarrygiant.glb`도 읽는다. 로비에서 파티를 미리 받을 때는 제외한다.
- 임시 VRM(`../bench/*.vrm`)은 VRM 확장을 지키려고 GLB 바이너리를 직접 고친다: 이미지만 webp(긴 변 1024), 정점·인덱스는 meshopt 무손실(필터 없음), JSON은 그대로.
