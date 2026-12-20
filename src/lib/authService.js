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

  // 로그아웃: 서버가 어떤 유저의 쿠키를 지울지 알아야 하므로 cookieFetch
  logout: () => cookieFetch("/auth/logout", { method: "DELETE" }),
};
