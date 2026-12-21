# React 유저 기능 만들기 · 수업 실습 저장소

링크 공유 서비스에 회원가입, 로그인, 유저 데이터 관리, 리다이렉트, 토큰 갱신, 로그아웃, 구글 로그인을 붙여 보는 수업 실습 저장소입니다. Next.js(App Router)와 fetch로 만듭니다.

## 브랜치

실습 단계마다 브랜치가 있습니다. 각 브랜치는 **그 단계의 시작 코드**입니다. 다음 브랜치에는 직전 단계의 완성 코드가 들어 있습니다. 브랜치마다 `REQUIREMENTS.md`에 실습 목표와 완료 조건을 적어 두었습니다.

| 브랜치 | 단계 | 완성 코드가 있는 브랜치 |
| --- | --- | --- |
| `1-signup` (기본) | 수업 실습 #1 회원가입 | `2-login` |
| `2-login` | 수업 실습 #2 로그인 | `3-fetch-improve` |
| `3-fetch-improve` | 강사 시연 #3 공통 요청 함수 | `4-context` |
| `4-context` | 수업 실습 #4 인증 Context | `5-redirect` |
| `5-redirect` | 수업 실습 #5 리다이렉트 | `6-refreshToken` |
| `6-refreshToken` | 강사 시연 #6 토큰 자동 갱신 | `7-logout` |
| `7-logout` | 자율 실습 #7 로그아웃 (선택) | `8-googleLogin` |
| `8-googleLogin` | 강사 시연 #8 구글 로그인 | - |

## 실행하기

```bash
npm install
cp .env.example .env   # 3-fetch-improve 브랜치부터 필요합니다
npm run dev            # http://localhost:3000
```

`3-fetch-improve`부터는 API 주소를 환경 변수 `NEXT_PUBLIC_API_URL`로 읽습니다. `.env`가 없으면 요청 주소가 `undefined/...`가 되어 모든 요청이 실패합니다.

## 브랜치 바꾸기

작업한 내용이 지워지지 않도록 먼저 커밋한 뒤 원격 브랜치에서 새 브랜치를 만듭니다.

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c practice-2 origin/2-login   # 예: 실습 #2
npm install
npm run dev
```

## 완성 코드 확인하기

수업 슬라이드에는 실습 풀이를 싣지 않습니다. 실습을 마친 뒤 위 표의 '완성 코드가 있는 브랜치'와 내 코드를 비교합니다. 수업에서는 강사가 그 브랜치의 파일을 열어 풀이를 시연합니다.

```bash
git fetch origin
# 예: 실습 #1을 마친 뒤 내 코드와 완성 코드 비교
git diff origin/2-login -- src/components/pages/RegisterPage.js
# 완성 코드 파일 내용만 보기
git show origin/2-login:src/components/pages/RegisterPage.js
```

브랜치별로 비교할 파일은 각 브랜치의 `REQUIREMENTS.md` 맨 아래에 있습니다.

## 주의

- 실습 서버(`https://learn.codeit.kr/api/link-service`)에 **실제로 쓰는 비밀번호나 개인 정보를 넣지 않습니다.**
- 링크 추가와 수정 페이지는 이번 실습 범위가 아니라서 비활성화해 두었습니다. 마이 페이지의 링크 목록 조회와 삭제는 동작합니다.
- 화면의 리다이렉트(RouteGuard)는 사용자 경험을 위한 처리입니다. 실제 데이터 보호는 서버가 401로 합니다.
