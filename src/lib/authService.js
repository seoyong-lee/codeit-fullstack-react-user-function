import { defaultFetch, cookieFetch } from "@/lib/fetchClient";

export const authService = {
  // 회원가입: 인증이 필요 없으므로 defaultFetch
  register: (name, email, password) =>
    defaultFetch("/users", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),

  // 로그인: 응답의 Set-Cookie를 저장해야 하므로 cookieFetch
  login: (email, password) =>
    cookieFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  // TODO(자율 실습 #7): 로그아웃 메서드를 정의합니다.
  // API 문서를 보고 defaultFetch와 cookieFetch 가운데 알맞은 것을 고릅니다.
};
