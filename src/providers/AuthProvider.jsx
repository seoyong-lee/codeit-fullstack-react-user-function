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

// 쿠키로 내 정보를 받아 옵니다. 로그아웃 상태면 401이므로 null을 돌려줍니다
async function fetchUser() {
  try {
    return await userService.getMe();
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }) {
  // user와 isPending을 하나의 State로 묶어 두 값이 함께 바뀌게 합니다
  // 처음 들어오면 곧바로 유저 데이터를 요청하므로 isPending은 true로 시작합니다
  const [values, setValues] = useState({ user: null, isPending: true });

  const getUser = async () => {
    const user = await fetchUser();
    setValues({ user, isPending: false });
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
    await authService.logout(); // 서버가 쿠키를 지웁니다
    setValues({ user: null, isPending: false }); // Context의 유저 데이터도 비웁니다
  };

  const updateMe = async (formData) => {
    const user = await userService.updateMe(formData);
    setValues((prev) => ({ ...prev, user }));
  };

  // 처음 렌더링될 때(새로 고침 포함) 쿠키로 유저 데이터를 다시 받아 옵니다
  useEffect(() => {
    fetchUser().then((user) => setValues({ user, isPending: false }));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: values.user,
        isPending: values.isPending,
        login,
        register,
        logout,
        updateMe,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
