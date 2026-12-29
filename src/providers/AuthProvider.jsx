"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "@/lib/authService";
import { userService } from "@/lib/userService";

// (제공) 기본값을 null로 두어 Provider 밖에서 useAuth를 쓰면 바로 알 수 있게 합니다
const AuthContext = createContext(null);

// (제공) Context 값을 꺼내는 Custom Hook입니다
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth는 AuthProvider 안에서만 사용할 수 있습니다.");
  }
  return context;
}

export default function AuthProvider({ children }) {
  // (제공) 로그인한 사용자 정보입니다. 로그아웃 상태면 null입니다
  const [user, setUser] = useState(null);

  // TODO 1: 쿠키로 내 정보를 받아 와 user에 저장합니다
  //  - userService.getMe()의 결과를 setUser에 넣습니다
  //  - 요청이 실패하면(로그아웃 상태면 401) user를 null로 둡니다 (try / catch)
  const getUser = async () => {};

  // TODO 2: 로그인 요청을 보낸 뒤 내 정보를 받아 옵니다
  //  - authService.login(email, password)이 끝난 다음 getUser()를 호출합니다
  //  - 두 호출 모두 await를 붙입니다
  const login = async (email, password) => {};

  // TODO 3: 회원가입에 성공하면 곧바로 로그인합니다
  //  - authService.register(name, email, password)이 끝난 다음 login(email, password)을 호출합니다
  const register = async (name, email, password) => {};

  // (제공) 로그아웃은 수업 실습 #7에서 구현합니다
  const logout = async () => {};

  // TODO 4: 처음 렌더링될 때(새로 고침 포함) 내 정보를 받아 옵니다
  //  - 의존성 배열이 빈 useEffect 안에서 getUser()를 호출합니다

  // (제공) value에 담은 값만 useAuth()로 꺼낼 수 있습니다
  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
