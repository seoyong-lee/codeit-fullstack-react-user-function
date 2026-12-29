# 수업 실습 #4 · 인증 Context 구현하기

- 구분: 수업 실습 (30분)
- 목표: 유저 데이터를 Context 하나로 모으고 새로 고침해도 로그인 상태가 유지되게 합니다. 이 브랜치에는 강사 시연 #3의 완성 코드가 들어 있습니다.
- 진행 방식: 뼈대 코드가 작성되어 있습니다. 파일 안의 `TODO 1`~`TODO 6`을 번호 순서대로 채웁니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c practice-4 origin/4-context
npm install
cp .env.example .env   # 처음 한 번
npm run dev
```

## 이미 작성되어 있는 코드

- `src/providers/AuthProvider.jsx`: `AuthContext`, `useAuth()`, `user` 상태, Provider의 `value`
- `src/app/providers.jsx`와 `src/app/layout.js`: 앱 전체를 `Providers`로 감싼 코드
- `src/app/(mypage)/me/page.js`: `useAuth()`의 `user`를 쓰도록 바꾼 마이 페이지
- `src/components/Nav.js`: 로그인 전과 로그인 후의 메뉴 JSX (로그인 후 메뉴는 주석으로 들어 있습니다)

시작 코드에서는 로그인해도 Nav가 바뀌지 않고 마이 페이지에 내 정보가 보이지 않습니다. `user`를 채우는 코드가 아직 비어 있기 때문입니다.

## 채울 곳

`TODO`를 검색하면 채울 곳이 순서대로 나옵니다.

### `src/providers/AuthProvider.jsx`

1. `TODO 1` `getUser()`: `userService.getMe()`로 `user`를 바꿉니다. 실패하면(로그아웃 상태면 401) `null`로 둡니다.
2. `TODO 2` `login()`: `authService.login` 뒤 `getUser()`를 호출합니다.
3. `TODO 3` `register()`: 가입한 뒤 곧바로 `login()`을 호출합니다.
4. `TODO 4` 처음 렌더링될 때(새로 고침 포함) `useEffect`로 `getUser()`를 호출합니다.

### `src/components/Nav.js`

5. `TODO 5` `useAuth()`의 `user`가 있으면 이름 · 아바타 · 로그아웃 버튼, 없으면 로그인 · 회원가입 버튼을 보여 줍니다. 로그아웃 버튼은 표시만 합니다.

### `src/components/pages/LoginPage.js`, `RegisterPage.js`

6. `TODO 6` `authService`를 직접 호출하던 코드를 `useAuth()`의 `login`, `register`로 바꿉니다. 회원가입에 성공하면 `/me`로 이동합니다.

## 완료 조건

- [ ] 로그인 전 Nav에 로그인 · 회원가입 버튼이 보인다.
- [ ] 로그인하면 바로 이름 · 아바타 · 로그아웃으로 바뀐다.
- [ ] 마이 페이지에 내 이름과 이메일이 보인다.
- [ ] 새로 고침해도 로그인 상태가 유지된다.
- [ ] 회원가입 직후에도 로그인 상태가 되어 `/me`로 이동한다.

## 확인 방법

- `TODO 1`~`TODO 4`를 채운 뒤 로그인한 상태로 새로 고침하면 Network 탭에 `GET /users/me`가 보이고 마이 페이지에 내 정보가 나타납니다.
- 새로 고침 직후 Network 탭에서 `GET /users/me`가 AuthProvider에서만 나가는지 확인합니다. (개발 모드에서는 Strict Mode 때문에 두 번 보일 수 있습니다.)
- 프로필 편집 페이지(`/me/edit`)는 이 브랜치에서는 임시 페이지입니다. 완성본은 `5-redirect`부터 있습니다.

## 완성 코드

슬라이드에는 풀이가 없습니다. 실습을 마친 뒤 다음 브랜치 `5-redirect`의 아래 파일과 비교합니다.

- `src/providers/AuthProvider.jsx`
- `src/components/Nav.js`
- `src/components/pages/LoginPage.js`
- `src/components/pages/RegisterPage.js`

```bash
git fetch origin
git diff origin/5-redirect -- src/providers/AuthProvider.jsx
git diff origin/5-redirect -- src/components/Nav.js
git diff origin/5-redirect -- src/components/pages
```
