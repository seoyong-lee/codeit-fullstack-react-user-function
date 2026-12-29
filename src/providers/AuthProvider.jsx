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

// (제공) 쿠키로 내 정보를 받아 옵니다. 로그아웃 상태면 401이므로 null을 돌려줍니다
async function fetchUser() {
  try {
    return await userService.getMe();
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }) {
  // (제공) user와 isPending을 하나의 State로 묶어 두 값이 함께 바뀌게 합니다
  // 처음 들어오면 곧바로 유저 데이터를 요청하므로 isPending은 true로 시작합니다
  const [values, setValues] = useState({ user: null, isPending: true });

  const getUser = async () => {
    const user = await fetchUser();
    // TODO 1-1: 조회가 끝났으므로 user와 함께 isPending도 false로 바꿉니다
    //  - 성공해서 user가 있을 때와 실패해서 null일 때 모두 false로 바꿉니다
    //  - 두 값을 객체 하나로 한 번에 저장합니다
    setValues((prev) => ({ ...prev, user }));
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
    // TODO(수업 실습 #7): authService로 로그아웃을 구현합니다
  };

  const updateMe = async (formData) => {
    // (제공) 수정된 사용자 정보로 user만 바꿉니다
    const user = await userService.updateMe(formData);
    setValues((prev) => ({ ...prev, user }));
  };

  // 처음 렌더링될 때(새로 고침 포함) 쿠키로 유저 데이터를 다시 받아 옵니다
  useEffect(() => {
    // TODO 1-2: 여기서도 조회가 끝나면 isPending을 false로 바꿉니다
    fetchUser().then((user) => setValues((prev) => ({ ...prev, user })));
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user: values.user,
        // TODO 2: isPending도 Context로 내려 줍니다 (values.isPending)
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
