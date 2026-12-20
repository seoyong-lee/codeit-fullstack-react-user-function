"use client";

import AuthProvider from "@/providers/AuthProvider";
import RouteGuard from "@/providers/RouteGuard";

// RouteGuard는 useAuth()를 쓰므로 반드시 AuthProvider 안쪽에 둡니다
export default function Providers({ children }) {
  return (
    <AuthProvider>
      <RouteGuard>{children}</RouteGuard>
    </AuthProvider>
  );
}
