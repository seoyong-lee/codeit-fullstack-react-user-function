# 수업 실습 #1 · 회원가입 구현하기

- 구분: 수업 실습 (15분)
- 목표: 회원가입 폼에서 입력값 검사, API 요청, 이동, 로딩과 오류 표시를 구현합니다.

## 준비

```bash
git branch   # * 1-signup 확인 (기본 브랜치)
npm install
npm run dev  # http://localhost:3000/register
```

## 수정할 파일

- `src/components/pages/RegisterPage.js`의 `handleSubmit` (TODO 주석 순서대로)

## 구현할 내용

1. 빈 값이 있으면 "모든 필드를 입력해주세요."를 표시합니다.
2. 비밀번호와 비밀번호 확인이 다르면 "비밀번호가 일치하지 않습니다."를 표시합니다.
3. fetch로 `POST https://learn.codeit.kr/api/link-service/users` 요청을 보냅니다. (JSON 바디: name, email, password)
4. `res.ok`가 아니면 에러를 던집니다. 성공하면 `/login`으로 이동합니다.
5. 로딩 중에는 버튼을 비활성화하고 문구를 "가입 중..."으로 바꿉니다.
6. 실패하면 에러 메시지를 버튼 바로 위에 표시합니다. (try/catch/finally)

## 완료 조건

- [ ] 빈 칸이 있으면 "모든 필드를 입력해주세요."가 보인다.
- [ ] 비밀번호가 다르면 메시지가 보이고 요청이 가지 않는다.
- [ ] 올바르게 입력하면 "가입 중..." 뒤 `/login`으로 이동한다.
- [ ] 같은 이메일로 다시 가입하면 실패 메시지가 버튼 위에 보인다.

## 확인 방법

- 개발자 도구 Network 탭에서 `POST /users`가 201(성공) 또는 409(이미 가입된 이메일)인지 확인합니다.
- 로딩 문구가 너무 빨리 지나가면 Network 탭의 Throttling을 Slow 4G로 바꿔 봅니다.

## 완성 코드

슬라이드에는 풀이가 없습니다. 실습을 마친 뒤 다음 브랜치 `2-login`의 아래 파일과 비교합니다.

- `src/components/pages/RegisterPage.js`

```bash
git fetch origin
git diff origin/2-login -- src/components/pages/RegisterPage.js
```
