# 수업 실습 #5 · 리다이렉트 구현하기

- 구분: 수업 실습 (20분)
- 목표: 로그인 여부에 따라 보호 경로와 비로그인 전용 경로를 나눠 리다이렉트합니다. 이 브랜치에는 실습 #4의 완성 코드가 들어 있습니다.
- 진행 방식: 뼈대 코드가 작성되어 있습니다. 파일 안의 `TODO 1`~`TODO 6`을 번호 순서대로 채웁니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c practice-5 origin/5-redirect
npm install
cp .env.example .env   # 처음 한 번
npm run dev
```

## 이미 작성되어 있는 코드

- `src/providers/AuthProvider.jsx`: `user`와 `isPending`을 묶은 `values` State, 내 정보를 받아 오는 `fetchUser()`
- `src/providers/RouteGuard.jsx`: 경로 목록(`protectedPaths`, `publicPaths`), 경로를 확인하는 `matches()`, `useAuth()` · `useRouter()` · `usePathname()` 호출
- `src/app/providers.jsx`: `RouteGuard` import

시작 코드에서는 `isPending`이 계속 `true`이고 RouteGuard가 적용되어 있지 않습니다. 그래서 로그아웃 상태로 `/me`에 들어가도 로그인 페이지로 이동하지 않습니다.

## 채울 곳

`TODO`를 검색하면 채울 곳이 순서대로 나옵니다.

### `src/providers/AuthProvider.jsx`

1. `TODO 1` 유저 데이터 조회가 끝나면 `isPending`을 `false`로 바꿉니다. `getUser()`와 `useEffect` 두 곳입니다. 조회에 실패했을 때도 바꿉니다.
2. `TODO 2` `isPending`을 Context로 함께 내려 줍니다.

### `src/providers/RouteGuard.jsx`

3. `TODO 3` 이동 조건 `needLogin`, `needLogout`을 계산합니다. 보호 경로 `/me`(하위 경로 포함), 비로그인 전용 경로 `/`, `/login`, `/register`.
4. `TODO 4` `isPending`인 동안은 기다립니다. 확인이 끝난 뒤에만 `router.replace("/login")` 또는 `router.replace("/me")`로 이동합니다.
5. `TODO 5` 확인하는 중이거나 곧 이동할 예정이면 `null`을 반환합니다.

### `src/app/providers.jsx`

6. `TODO 6` RouteGuard를 AuthProvider 안쪽에 배치합니다.

## 완료 조건

- [ ] 로그아웃 상태에서 `/me`, `/me/edit` → `/login`
- [ ] 로그인 상태에서 `/`, `/login`, `/register` → `/me`
- [ ] 로그인 상태로 `/me`에서 새로 고침해도 그대로다.
- [ ] 리다이렉트 후 뒤로 가기를 눌러도 다시 튕기지 않는다.
- [ ] 확인하는 동안 보호된 내용이 잠깐도 보이지 않는다.

## 확인 방법

- 로그아웃 기능은 아직 없으므로 Application 탭 → Cookies에서 쿠키 두 개를 모두 지우고 새로 고침합니다.
- `access-token`만 지우면 다음 단계의 토큰 갱신 때문에 결과가 달라질 수 있습니다.
- `access-token`은 발급 후 1시간이 지나면 만료됩니다. 자동 갱신은 다음 단계에서 만들므로 실습을 시작할 때 다시 로그인합니다. 로그인 상태인데 `/me`에서 로그인 페이지로 이동한다면 Network 탭에서 `GET /users/me`가 401인지 먼저 확인합니다.

## 완성 코드

슬라이드에는 풀이가 없습니다. 실습을 마친 뒤 다음 브랜치 `6-refreshToken`의 아래 파일과 비교합니다.

- `src/providers/AuthProvider.jsx`
- `src/providers/RouteGuard.jsx`
- `src/app/providers.jsx`

```bash
git fetch origin
git diff origin/6-refreshToken -- src/providers/AuthProvider.jsx
git diff origin/6-refreshToken -- src/providers/RouteGuard.jsx
git diff origin/6-refreshToken -- src/app/providers.jsx
```
