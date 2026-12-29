# 수업 실습 #7 · 로그아웃 구현하기

- 구분: 수업 실습 (6분)
- 목표: 로그아웃 요청으로 서버가 쿠키를 지우게 하고 Context의 유저 데이터를 비웁니다. 이 브랜치에는 강사 시연 #6의 완성 코드가 들어 있습니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c practice-7 origin/7-logout
npm install
cp .env.example .env   # 처음 한 번
npm run dev
```

## 수정할 파일

- `src/lib/authService.js`: `logout` 메서드 추가 (TODO 주석 위치)
- `src/providers/AuthProvider.jsx`: `logout` 함수 구현 (TODO 주석 위치)

## 구현할 내용

1. API 문서를 보고 `defaultFetch`와 `cookieFetch` 가운데 알맞은 것으로 `DELETE /auth/logout`을 보냅니다.
2. `logout()`은 요청에 성공하면 `user`를 비웁니다.
3. Nav의 로그아웃 버튼은 이미 `useAuth()`의 `logout`에 연결되어 있습니다.

## 완료 조건

- [ ] 로그인한 상태에서 로그아웃 버튼을 누르면 로그인 버튼이 다시 보인다.
- [ ] Network 탭에 `DELETE /auth/logout` 요청이 200으로 보인다.
- [ ] Application 탭 → Cookies에서 쿠키 두 개가 사라진다.
- [ ] 로그아웃한 뒤 `/me`로 들어가면 로그인 페이지로 이동한다.
- [ ] 새로 고침해도 로그아웃 상태가 유지된다.

## 확인 방법

- 쿠키는 HttpOnly라서 자바스크립트로 지울 수 없습니다. 반드시 서버에 요청합니다.

## 완성 코드

슬라이드에는 풀이가 없습니다. 실습을 마친 뒤 다음 브랜치 `8-googleLogin`의 아래 파일과 비교합니다.

- `src/lib/authService.js`
- `src/providers/AuthProvider.jsx`

```bash
git fetch origin
git diff origin/8-googleLogin -- src/lib/authService.js
git diff origin/8-googleLogin -- src/providers/AuthProvider.jsx
```
