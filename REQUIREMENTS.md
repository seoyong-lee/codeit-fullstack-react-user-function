# 강사 시연 #3 · 공통 요청 함수

- 구분: 강사 시연 (12분, 수강생은 따라 하지 않습니다)
- 목표: 요청마다 반복하던 주소, 헤더, 쿠키 옵션을 공통 함수(`src/lib/fetchClient.js`)에 모으고 페이지가 서비스 함수를 쓰게 바꿉니다. 이 브랜치에는 실습 #2의 완성 코드와 공통 함수(`fetchClient.js`, `authService.js`, `userService.js`)가 들어 있습니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c demo-3 origin/3-fetch-improve
npm install
cp .env.example .env   # 처음 한 번
npm run dev
```

## 수정할 파일

- `src/lib/fetchClient.js` · `authService.js` · `userService.js` (읽으며 설명)
- `src/components/pages/LoginPage.js`, `RegisterPage.js`: fetch 대신 `authService` 사용
- `src/app/(mypage)/me/page.js`: `userService.getMe`, `getMyLinks` 사용

## 구현할 내용

1. 인증이 필요 없는 요청은 `defaultFetch`, 쿠키가 필요한 요청은 `cookieFetch`로 보냅니다.
2. `cookieFetch`에는 `credentials: "include"`와 `cache: "no-store"`가 기본으로 들어 있습니다.
3. 응답은 `res.ok`를 확인한 뒤 바디를 꺼냅니다. 바디가 없는 응답(204)도 처리합니다.
4. FormData를 보낼 때는 `Content-Type`을 직접 적지 않습니다.

## 완료 조건

- [ ] 로그인 뒤 Network 탭의 `GET /users/me` 요청에 `Cookie` 헤더가 붙는다.
- [ ] 페이지 코드에 API 주소가 직접 적혀 있지 않다.

## 확인 방법

- `.env`가 없으면 요청 주소가 `undefined/...`가 됩니다. `cp .env.example .env`부터 확인합니다.
- 시연을 시작할 때 `src/components/pages/MyPage.js`의 fetch에서 `credentials: "include"`를 잠시 지우고 로그인하면 `GET /users/me`가 401로 실패합니다. 요청마다 옵션을 적어야 하는 문제를 확인한 뒤 되돌립니다.

## 완성 코드

슬라이드에는 풀이가 없습니다. 실습을 마친 뒤 다음 브랜치 `4-context`의 아래 파일과 비교합니다.

- `src/lib/fetchClient.js`
- `src/lib/authService.js`
- `src/lib/userService.js`

```bash
git fetch origin
git diff origin/4-context -- src/lib/fetchClient.js
git diff origin/4-context -- src/lib/authService.js
git diff origin/4-context -- src/lib/userService.js
```
