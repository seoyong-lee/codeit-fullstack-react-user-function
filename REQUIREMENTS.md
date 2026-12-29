# 강사 시연 #8 · 구글 로그인 연동하기

- 구분: 강사 시연 (14분, 수강생은 따라 하지 않습니다)
- 목표: 로컬 백엔드와 프록시(rewrites)로 구글 로그인 전체 흐름을 관찰합니다. 이 브랜치에는 수업 실습 #7의 완성 코드가 들어 있습니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c demo-8 origin/8-googleLogin
npm install
cp .env.example .env   # 처음 한 번
npm run dev
```

## 수정할 파일

- `next.config.mjs`: `/api/:path*` → `http://localhost:3001/api/:path*` rewrites (이미 들어 있음)
- `.env`: `NEXT_PUBLIC_API_URL=http://localhost:3000/api`로 바꿈
- 구글 로그인 버튼: `${NEXT_PUBLIC_API_URL}/auth/google`로 이동하는 `<a>` 링크 (Hard Navigation)

## 구현할 내용

1. 시연용 백엔드(https://github.com/seoyong-lee/codeit-fullstack-user-api)를 Next.js 프로젝트 밖의 폴더에 클론하고 `npm install`을 실행합니다. `.env`에 `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`을 넣은 뒤 `npm start`(3001번)로 실행합니다.
2. Google Cloud Console의 승인된 JavaScript 원본은 `http://localhost:3000`, 승인된 리디렉션 URI는 `http://localhost:3000/api/auth/google/callback`입니다.
3. 앱 게시 상태가 테스트이면 시연에 쓸 구글 계정을 테스트 사용자로 추가합니다.
4. 이 저장소의 `.env`를 로컬 백엔드 주소로 바꾸고 개발 서버를 다시 시작합니다.

## 완료 조건

- [ ] 구글로 시작하기 → 구글 로그인 → 홈을 거쳐 `/me`에 도착한다.
- [ ] Preserve log를 켠 Network 탭에 `GET /api/auth/google 302 → 구글 → GET /api/auth/google/callback 302 + Set-Cookie`가 보인다.

## 확인 방법

- Client Secret이 화면에 보이지 않게 주의합니다.
- 시연용 백엔드는 학습용입니다. 쿠키의 HttpOnly가 꺼져 있고 OAuth state 검증이 없으며 구글 사용자를 이메일로 찾습니다. 실제 서비스에서는 HttpOnly 쿠키, state(또는 PKCE) 검증, `iss + sub`로 사용자 식별이 필요합니다.
- 코드잇 실습 서버로 되돌리려면 `.env`의 `NEXT_PUBLIC_API_URL`을 `.env.example`의 첫 번째 값으로 바꿉니다.
