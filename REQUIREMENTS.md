# 강사 시연 #6 · Access Token 자동 갱신

- 구분: 강사 시연 (12분, 수강생은 따라 하지 않습니다)
- 목표: `cookieFetch`에서 401을 받으면 토큰을 갱신하고 원래 요청을 다시 보냅니다. 이 브랜치에는 실습 #5의 완성 코드(isPending, RouteGuard)가 들어 있습니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c demo-6 origin/6-refreshToken
npm install
cp .env.example .env   # 처음 한 번
npm run dev
```

## 수정할 파일

- `src/lib/fetchClient.js`의 `cookieFetch` (TODO 주석 위치)

## 구현할 내용

1. 401이면 `POST /auth/token/refresh`로 토큰을 갱신하고 원래 요청을 **한 번만** 다시 보냅니다.
2. 로그인 요청(`/auth/login`)과 갱신 요청 자신(`/auth/token/refresh`)은 갱신 대상에서 뺍니다.
3. 여러 요청이 동시에 401을 받아도 갱신 요청은 한 번만 보냅니다. (진행 중인 갱신 Promise 공유)
4. 갱신이 실패하면 다시 시도하지 않고 원래의 401 에러를 던집니다.

## 완료 조건

- [ ] `access-token`만 지우고 브라우저를 새로고침하면 Network 탭에 `me 401 → refresh 200 → me 200`이 보인다.
- [ ] 두 토큰을 모두 지우고 새로고침하면 `refresh 401` 뒤 재요청 없이 `/login`으로 이동한다.
- [ ] 틀린 비밀번호로 로그인하면 갱신 요청이 가지 않는다.

## 확인 방법

- 로그인한 뒤 `/me`에 들어가고 Network 탭을 열어 둡니다.
- 개발자 도구 Application 탭 → Cookies에서 `access-token`만 삭제합니다.
- 브라우저를 새로고침합니다. 로고 링크로 이동하면 클라이언트 쪽 이동이라 AuthProvider가 다시 마운트되지 않고 `me` 요청도 다시 가지 않습니다.
- `me 401 → refresh 200 → me 200` 순서와 `access-token` 쿠키가 다시 생긴 것을 확인합니다.
- `access-token`과 `refresh-token`을 모두 삭제하고 다시 새로고침합니다.
- `refresh 401` 뒤 재요청 없이 `/login`으로 이동하는지 확인합니다.
- 완성 코드는 `7-logout` 브랜치의 `src/lib/fetchClient.js`에 있습니다.
