"use client";

import AuthProvider from "@/providers/AuthProvider";
import RouteGuard from "@/providers/RouteGuard";

// TODO 6: RouteGuard로 children을 감쌉니다
//  - RouteGuard는 useAuth()를 쓰므로 반드시 AuthProvider 안쪽에 둡니다
export default function Providers({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
