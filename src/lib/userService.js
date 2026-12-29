import { cookieFetch } from "@/lib/fetchClient";

export const userService = {
  // 내 정보 조회
  getMe: () => cookieFetch("/users/me"),

  // 내 정보 수정: 아바타 파일이 있으므로 FormData로 보냅니다
  updateMe: (formData) =>
    cookieFetch("/users/me", { method: "PATCH", body: formData }),

  // 내 링크 목록 조회
  getMyLinks: () => cookieFetch("/users/me/links"),

  // 내 링크 삭제
  deleteLink: (linkId) =>
    cookieFetch(`/users/me/links/${linkId}`, { method: "DELETE" }),
};
