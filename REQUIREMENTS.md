# 수업 실습 #2 · 로그인 구현하기

- 구분: 수업 실습 (20분)
- 목표: 로그인 요청으로 쿠키를 저장하고 마이 페이지로 이동합니다. 이 브랜치에는 실습 #1의 완성 코드가 들어 있습니다.
- 진행 방식: 뼈대 코드가 작성되어 있습니다. `handleSubmit` 안의 `TODO 1`~`TODO 5`를 번호 순서대로 채웁니다.

## 준비

```bash
git add . && git commit -m "실습 저장"
git fetch origin
git switch -c practice-2 origin/2-login
npm install
npm run dev
```

## 수정할 파일

- `src/components/pages/LoginPage.js`의 `handleSubmit`

## 이미 작성되어 있는 코드

- `values` State와 `handleChange`, 로그인 폼
- `loading`, `error` State와 `useRouter()`
- `handleSubmit`의 `try / catch / finally` 틀 (로딩 켜고 끄기, 오류 메시지 저장)
- 오류 메시지를 버튼 위에 표시하고 로딩 중에 버튼을 비활성화하며 문구를 "로그인 중..."으로 바꾸는 JSX

## 채울 곳

1. `TODO 1` 이메일이나 비밀번호가 비어 있으면 "이메일과 비밀번호를 입력해주세요."를 표시하고 요청을 보내지 않습니다.
2. `TODO 2` fetch로 `POST https://learn.codeit.kr/api/link-service/auth/login` 요청을 보냅니다. (JSON 바디: email, password)
3. `TODO 3` fetch 옵션에 `credentials: "include"`를 넣습니다. Origin이 다르므로 이 옵션이 없으면 쿠키가 저장되지 않습니다.
4. `TODO 4` `response.ok`가 아니면 에러를 던집니다.
5. `TODO 5` 성공하면 `/me`로 이동합니다.

## 완료 조건

- [ ] 빈 칸으로 제출하면 안내 메시지가 보인다.
- [ ] 틀린 비밀번호면 401이고 버튼 위에 실패 메시지가 보인다.
- [ ] 올바르면 "로그인 중..." 뒤 `/me`로 이동해 내 정보가 보인다.
- [ ] Application 탭 → Cookies에 `access-token`, `refresh-token`이 있다.

## 확인 방법

- Network 탭에서 `POST /auth/login` 응답의 `Set-Cookie` 헤더를 확인합니다.
- 쿠키가 저장되지 않으면 `credentials` 옵션부터 확인합니다.

## 완성 코드

슬라이드에는 풀이가 없습니다. 실습을 마친 뒤 다음 브랜치 `3-fetch-improve`의 아래 파일과 비교합니다.

- `src/components/pages/LoginPage.js`

```bash
git fetch origin
git diff origin/3-fetch-improve -- src/components/pages/LoginPage.js
```
