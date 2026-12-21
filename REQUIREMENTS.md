# 수업 실습 #4 · 인증 Context 구현하기

- 구분: 수업 실습 (30분)
- 목표: 유저 데이터를 Context 하나로 모으고 새로 고침해도 로그인 상태가 유지되게 합니다. 이 브랜치에는 강사 시연 #3의 완성 코드가 들어 있습니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c practice-4 origin/4-context
npm install
cp .env.example .env   # 처음 한 번
npm run dev
```

## 수정할 파일

- `src/providers/AuthProvider.jsx` (새로 만들기, 맨 위에 `"use client"`)
- `src/app/providers.jsx` (새로 만들기)와 `src/app/layout.js`
- `src/components/Nav.js`
- `src/components/pages/LoginPage.js`, `RegisterPage.js`, `src/app/(mypage)/me/page.js`

## 구현할 내용

1. AuthProvider가 `user`, `login`, `register`를 제공합니다. `useAuth()`로 꺼내 씁니다.
2. `getUser()`는 `userService.getMe()`로 `user`를 바꿉니다. 실패하면(로그아웃 상태면 401) `null`로 둡니다.
3. `login()`은 `authService.login` 뒤 `getUser()`를 호출합니다. `register()`는 가입한 뒤 곧바로 `login()`을 호출합니다.
4. 처음 렌더링될 때(새로 고침 포함) `useEffect`로 유저 데이터를 받아 옵니다.
5. `layout.js`의 `children`을 `Providers`로 감쌉니다.
6. Nav: `user`가 있으면 이름 · 아바타 · 로그아웃 버튼, 없으면 로그인 · 회원가입 버튼을 보여 줍니다.
7. LoginPage와 RegisterPage는 `useAuth()`의 `login`, `register`를 씁니다. 회원가입에 성공하면 `/me`로 이동합니다.
8. 마이 페이지는 `getMe` 요청 대신 `useAuth()`의 `user`를 씁니다.

## 완료 조건

- [ ] 로그인 전 Nav에 로그인 · 회원가입 버튼이 보인다.
- [ ] 로그인하면 바로 이름 · 아바타 · 로그아웃으로 바뀐다.
- [ ] 마이 페이지에 내 이름과 이메일이 보인다.
- [ ] 새로 고침해도 로그인 상태가 유지된다.
- [ ] 회원가입 직후에도 로그인 상태가 되어 `/me`로 이동한다.

## 확인 방법

- 새로 고침 직후 Network 탭에서 `GET /users/me`가 AuthProvider에서만 나가는지 확인합니다. (개발 모드에서는 Strict Mode 때문에 두 번 보일 수 있습니다.)
- 프로필 편집 페이지(`/me/edit`)는 AuthProvider가 필요해 이 브랜치에서는 임시 페이지입니다. 완성본은 `5-redirect`부터 있습니다.

## 완성 코드

슬라이드에는 풀이가 없습니다. 실습을 마친 뒤 다음 브랜치 `5-redirect`의 아래 파일과 비교합니다.

- `src/providers/AuthProvider.jsx`
- `src/app/providers.jsx`
- `src/components/Nav.js`

```bash
git fetch origin
git diff origin/5-redirect -- src/providers/AuthProvider.jsx
git diff origin/5-redirect -- src/app/providers.jsx
git diff origin/5-redirect -- src/components/Nav.js
```
