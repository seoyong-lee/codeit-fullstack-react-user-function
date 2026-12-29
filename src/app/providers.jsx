"use client";

import AuthProvider from "@/providers/AuthProvider";

// (제공) Context를 쓰는 Provider는 클라이언트 컴포넌트로 분리합니다
export default function Providers({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
