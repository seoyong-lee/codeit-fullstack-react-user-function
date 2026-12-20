"use client";

import AuthProvider from "@/providers/AuthProvider";

// TODO(실습 #5): RouteGuard를 만들고 AuthProvider 안쪽에 배치합니다
export default function Providers({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
