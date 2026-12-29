"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Label from "../Label";
import Input from "../Input";
import Button from "../Button";
import Link from "next/link";
import HorizontalRule from "../HorizontalRule";
import styles from "./RegisterPage.module.css";

function RegisterPage() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    passwordRepeat: "",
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

    // TODO 1: 빈 값이 하나라도 있으면 "모든 필드를 입력해주세요."를 표시하고 return합니다
    //  - 확인할 값: values.name, values.email, values.password, values.passwordRepeat
    //  - setError("...")로 메시지를 저장한 뒤 return하면 요청을 보내지 않습니다

    // TODO 2: 비밀번호와 비밀번호 확인이 다르면 "비밀번호가 일치하지 않습니다."를 표시하고 return합니다

    try {
      // (제공) 요청을 시작하면 로딩을 켜고 이전 오류 메시지를 지웁니다
      setLoading(true);
      setError(null);

      // TODO 3: fetch로 POST /users 요청을 보내고 응답을 response 변수에 담습니다 (await)
      //  - 주소: "https://learn.codeit.kr/api/link-service/users"
      //  - method: "POST"
      //  - headers: { "Content-Type": "application/json" }
      //  - body: JSON.stringify({ name: values.name, email: values.email, password: values.password })

      // TODO 4: response.ok가 false이면 오류를 던집니다
      //  - fetch는 409 같은 실패 응답에도 오류를 던지지 않으므로 직접 확인합니다
      //  - 서버가 보낸 메시지는 await response.text()로 읽습니다
      //  - throw new Error(message || "회원가입에 실패했습니다.")

      // TODO 5: 성공하면 router.push("/login")으로 로그인 페이지로 이동합니다
    } catch (error) {
      // (제공) try 안에서 던진 오류의 메시지를 버튼 위에 표시합니다
      setError(error.message || "회원가입에 실패했습니다.");
    } finally {
      // (제공) 성공 여부와 관계없이 로딩을 끕니다
      setLoading(false);
    }
  }

  return (
    <>
      <h1 className={styles.Heading}>회원가입</h1>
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
      <HorizontalRule className={styles.HorizontalRule}>또는</HorizontalRule>
      <form className={styles.Form} onSubmit={handleSubmit}>
        <Label className={styles.Label} htmlFor="name">
          이름
        </Label>
        <Input
          id="name"
          className={styles.Input}
          name="name"
          type="text"
          placeholder="김링크"
          value={values.name}
          onChange={handleChange}
        />
        <Label className={styles.Label} htmlFor="email">
          이메일
        </Label>
        <Input
          id="email"
          className={styles.Input}
          name="email"
          type="email"
          placeholder="example@email.com"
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
        <Label className={styles.Label} htmlFor="passwordRepeat">
          비밀번호 확인
        </Label>
        <Input
          id="passwordRepeat"
          className={styles.Input}
          name="passwordRepeat"
          type="password"
          placeholder="비밀번호 확인"
          value={values.passwordRepeat}
          onChange={handleChange}
        />
        {/* (제공) 오류 메시지는 버튼 위에 표시하고, 요청 중에는 버튼을 비활성화합니다 */}
        {error && <div className={styles.Error}>{error}</div>}
        <Button className={styles.Button} disabled={loading}>
          {loading ? "가입 중..." : "회원가입"}
        </Button>
        <div>
          이미 회원이신가요? <Link href="/login">로그인하기</Link>
        </div>
      </form>
    </>
  );
}

export default RegisterPage;
