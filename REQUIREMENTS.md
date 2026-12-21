# 수업 실습 #5 · 리다이렉트 구현하기

- 구분: 수업 실습 (20분)
- 목표: 로그인 여부에 따라 보호 경로와 비로그인 전용 경로를 나눠 리다이렉트합니다. 이 브랜치에는 실습 #4의 완성 코드가 들어 있습니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c practice-5 origin/5-redirect
npm install
cp .env.example .env   # 처음 한 번
npm run dev
```

## 수정할 파일

- `src/providers/AuthProvider.jsx`: `isPending` 추가
- `src/providers/RouteGuard.jsx` (새로 만들기, `"use client"`)
- `src/app/providers.jsx`: RouteGuard를 AuthProvider 안쪽에 배치

## 구현할 내용

1. AuthProvider가 유저 데이터를 확인하는 중인지 알려 주는 `isPending`을 함께 내려 줍니다. `user`와 `isPending`은 하나의 State로 묶습니다.
2. 경로 목록을 RouteGuard 한곳에서 관리합니다. 보호 경로 `/me`(하위 경로 포함), 비로그인 전용 경로 `/`, `/login`, `/register`.
3. `isPending`인 동안은 기다립니다. 확인이 끝난 뒤에만 `router.replace("/login")` 또는 `router.replace("/me")`로 이동합니다.
4. 확인하는 중이거나 곧 이동할 예정이면 `null`을 반환합니다.

## 완료 조건

- [ ] 로그아웃 상태에서 `/me`, `/me/edit` → `/login`
- [ ] 로그인 상태에서 `/`, `/login`, `/register` → `/me`
- [ ] 로그인 상태로 `/me`에서 새로 고침해도 그대로다.
- [ ] 리다이렉트 후 뒤로 가기를 눌러도 다시 튕기지 않는다.
- [ ] 확인하는 동안 보호된 내용이 잠깐도 보이지 않는다.

## 확인 방법

- 로그아웃 기능은 아직 없으므로 Application 탭 → Cookies에서 쿠키 두 개를 모두 지우고 새로 고침합니다.
- `access-token`만 지우면 다음 단계의 토큰 갱신 때문에 결과가 달라질 수 있습니다.

## 완성 코드

슬라이드에는 풀이가 없습니다. 실습을 마친 뒤 다음 브랜치 `6-refreshToken`의 아래 파일과 비교합니다.

- `src/providers/RouteGuard.jsx`
- `src/providers/AuthProvider.jsx`

```bash
git fetch origin
git diff origin/6-refreshToken -- src/providers/RouteGuard.jsx
git diff origin/6-refreshToken -- src/providers/AuthProvider.jsx
```
