"use client";

import React from "react";
import Link from "next/link";
import styles from "./Nav.module.css";
import Button from "./Button";
import Avatar from "./Avatar";
import { useAuth } from "@/providers/AuthProvider";

export function PublicNav() {
  return (
    <header className={styles.Container}>
      <nav className={`${styles.Nav} ${styles.public}`}>
        <Link href="/">
          <img className={styles.Logo} src="/images/logo.svg" alt="logo" />
        </Link>
      </nav>
    </header>
  );
}

function Nav() {
  // TODO 5-1: useAuth()에서 user와 logout을 꺼냅니다
  return (
    <header className={styles.Container}>
      <nav className={styles.Nav}>
        <Link href="/">
          <img className={styles.Logo} src="/images/logo.svg" alt="logo" />
        </Link>
        <div className={styles.Menu}>
          {/* TODO 5-2: user가 있으면 아래 주석 안의 메뉴를, 없으면 로그인 · 회원가입 버튼을 보여 줍니다
              - 주석을 풀고 삼항 연산자(user ? ... : ...)로 두 메뉴를 나눕니다
              - 로그아웃 버튼은 표시만 합니다. 동작은 수업 실습 #7에서 구현합니다

          <>
            {user.name}
            <Avatar src={user.avatar} size="small" alt={user.name} />
            <div className={styles.Divider} />
            <Button appearance="secondary" onClick={logout}>
              로그아웃
            </Button>
          </>
          */}
          <>
            <Button as={Link} appearance="secondary" href="/login">
              로그인
            </Button>
            <Button as={Link} appearance="primary" href="/register">
              회원가입
            </Button>
          </>
        </div>
      </nav>
    </header>
  );
}

export default Nav;
