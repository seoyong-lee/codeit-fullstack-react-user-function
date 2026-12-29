# 수업 실습 #1 · 회원가입 구현하기

- 구분: 수업 실습 (15분)
- 목표: 회원가입 폼에서 입력값 검사, API 요청, 응답 확인, 페이지 이동을 구현합니다.
- 진행 방식: 뼈대 코드가 작성되어 있습니다. `handleSubmit` 안의 `TODO 1`~`TODO 5`를 번호 순서대로 채웁니다.

## 준비

```bash
git branch   # * 1-signup 확인 (기본 브랜치)
npm install
npm run dev  # http://localhost:3000/register
```

## 수정할 파일

- `src/components/pages/RegisterPage.js`의 `handleSubmit`

## 이미 작성되어 있는 코드

- `values` State와 `handleChange`, 회원가입 폼
- `loading`, `error` State와 `useRouter()`
- `handleSubmit`의 `try / catch / finally` 틀 (로딩 켜고 끄기, 오류 메시지 저장)
- 오류 메시지를 버튼 위에 표시하고 로딩 중에 버튼을 비활성화하며 문구를 "가입 중..."으로 바꾸는 JSX

## 채울 곳

1. `TODO 1` 빈 값이 있으면 "모든 필드를 입력해주세요."를 표시하고 요청을 보내지 않습니다.
2. `TODO 2` 비밀번호와 비밀번호 확인이 다르면 "비밀번호가 일치하지 않습니다."를 표시하고 요청을 보내지 않습니다.
3. `TODO 3` fetch로 `POST https://learn.codeit.kr/api/link-service/users` 요청을 보냅니다. (JSON 바디: name, email, password)
4. `TODO 4` `response.ok`가 아니면 에러를 던집니다.
5. `TODO 5` 성공하면 `/login`으로 이동합니다.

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
