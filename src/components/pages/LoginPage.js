"use client";

import { useState } from "react";
import Label from "../Label";
import Input from "../Input";
import Button from "../Button";
import HorizontalRule from "../HorizontalRule";
import Link from "next/link";
import styles from "./LoginPage.module.css";
import { useRouter } from "next/navigation";

function LoginPage() {
  const [values, setValues] = useState({
    email: "",
    password: "",
  });
  // (제공) 요청 중인지와 오류 메시지를 담는 State, 페이지 이동에 쓰는 router입니다
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();
  function handleChange(e) {
    const { name, value } = e.target;

    setValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // TODO 1: 이메일이나 비밀번호가 비어 있으면 "이메일과 비밀번호를 입력해주세요."를 표시하고 return합니다
    //  - 확인할 값: values.email, values.password

    try {
      // (제공) 요청을 시작하면 이전 오류 메시지를 지우고 로딩을 켭니다
      setError(null);
      setLoading(true);

      // TODO 2: fetch로 POST /auth/login 요청을 보내고 응답을 response 변수에 담습니다 (await)
      //  - 주소: "https://learn.codeit.kr/api/link-service/auth/login"
      //  - 실습 #1의 회원가입 요청과 같은 모양입니다 (method, headers, body)
      //  - body: JSON.stringify({ email: values.email, password: values.password })

      // TODO 3: 위 fetch 옵션에 credentials: "include"를 추가합니다
      //  - 출처(Origin)가 다른 서버이므로 이 옵션이 있어야 응답의 쿠키가 저장됩니다

      // TODO 4: response.ok가 false이면 "로그인에 실패했습니다." 오류를 던집니다

      // TODO 5: 성공하면 router.push("/me")로 마이 페이지로 이동합니다
    } catch (error) {
      // (제공) try 안에서 던진 오류의 메시지를 버튼 위에 표시합니다
      setError(error.message);
    } finally {
      // (제공) 성공 여부와 관계없이 로딩을 끕니다
      setLoading(false);
    }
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
        {/* (제공) 오류 메시지는 버튼 위에 표시하고, 요청 중에는 버튼을 비활성화합니다 */}
        {error && <div className={styles.Error}>{error}</div>}
        <Button className={styles.Button} disabled={loading}>
          {loading ? "로그인 중..." : "로그인"}
        </Button>
        <HorizontalRule className={styles.HorizontalRule}>또는</HorizontalRule>
        <Button
          className={styles.GoogleButton}
          type="button"
          appearance="outline"
          as="a"
          href={`${process.env.NEXT_PUBLIC_API_URL}/auth/google`}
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
