"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { authService } from "@/lib/authService";
import { userService } from "@/lib/userService";

// 기본값을 null로 두어 Provider 밖에서 useAuth를 쓰면 바로 알 수 있게 합니다
const AuthContext = createContext(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth는 AuthProvider 안에서만 사용할 수 있습니다.");
  }
  return context;
}

export default function AuthProvider({ children }) {
  // TODO(실습 #5): 유저 데이터를 확인하는 중인지 알려 주는 isPending을 함께 관리합니다
  const [user, setUser] = useState(null);

  // 쿠키로 내 정보를 받아 옵니다. 로그아웃 상태면 401이므로 null로 둡니다
  const getUser = async () => {
    try {
      setUser(await userService.getMe());
    } catch {
      setUser(null);
    }
  };

  const login = async (email, password) => {
    await authService.login(email, password);
    await getUser();
  };

  // 회원가입에 성공하면 곧바로 로그인합니다
  const register = async (name, email, password) => {
    await authService.register(name, email, password);
    await login(email, password);
  };

  const logout = async () => {
    // TODO(자율 실습 #7): authService로 로그아웃을 구현합니다
  };

  const updateMe = async (formData) => {
    setUser(await userService.updateMe(formData));
  };

  // 처음 렌더링될 때(새로 고침 포함) 쿠키로 유저 데이터를 다시 받아 옵니다
  useEffect(() => {
    userService
      .getMe()
      .then(setUser)
      .catch(() => setUser(null)); // 로그아웃 상태면 401
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateMe }}>
      {children}
    </AuthContext.Provider>
  );
}
