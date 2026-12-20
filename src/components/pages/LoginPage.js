"use client";

import { useState } from "react";
import Label from "../Label";
import Input from "../Input";
import Button from "../Button";
import HorizontalRule from "../HorizontalRule";
import Link from "next/link";
import styles from "./LoginPage.module.css";

function LoginPage() {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // TODO: 로그인 처리 (실습 #2)
    // 1. loading, error State와 useRouter()를 준비합니다.
    // 2. 이메일이나 비밀번호가 비어 있으면 "이메일과 비밀번호를 입력해주세요."를 표시하고 return합니다.
    // 3. fetch로 POST /auth/login 요청을 보냅니다. (JSON 바디: email, password)
    // 4. fetch 옵션에 credentials: "include"를 넣어 응답의 쿠키를 저장합니다.
    // 5. res.ok가 아니면 에러를 던집니다. 성공하면 router.push("/me")로 이동합니다.
    // 6. 에러 메시지는 버튼 바로 위에 표시합니다. 로딩 중에는 버튼을 비활성화하고 문구를 "로그인 중..."으로 바꿉니다.
  }

  return (
    <>
      <h1 className={styles.Heading}>로그인</h1>
      <form className={styles.Form} onSubmit={handleSubmit}>
        <Label className={styles.Label} htmlFor="email">
          이메일
        </Label>
        <Input
          id="email"
          className={styles.Input}
          name="email"
          type="email"
          placeholder="이메일"
          value={values.email}
          onChange={handleChange}
        />
        <Label className={styles.Label} htmlFor="password">
          비밀번호
        </Label>
        <Input
          id="password"
          className={styles.Input}
          name="password"
          type="password"
          placeholder="비밀번호"
          value={values.password}
          onChange={handleChange}
        />
        <Button className={styles.Button}>로그인</Button>
        <HorizontalRule className={styles.HorizontalRule}>또는</HorizontalRule>
        <Button
          className={styles.GoogleButton}
          type="button"
          appearance="outline"
          as="a"
          href="https://learn.codeit.kr/api/link-service/auth/google"
        >
          <img src="/images/google.svg" alt="Google" />
          구글로 시작하기
        </Button>
        <div>
          회원이 아니신가요? <Link href="/register">회원가입하기</Link>
        </div>
      </form>
    </>
  );
}

export default LoginPage;
