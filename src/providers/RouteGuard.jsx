"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

// 로그인한 사용자만 들어갈 수 있는 경로 (하위 경로 포함: /me/edit)
const protectedPaths = ["/me"];

// 로그인하지 않은 사용자만 들어갈 수 있는 경로
const publicPaths = ["/", "/login", "/register"];

// 정확히 일치하거나 하위 경로일 때 true ('/'는 정확히 일치할 때만)
function matches(paths, pathname) {
  return paths.some(
    (route) =>
      pathname === route ||
      (route !== "/" && pathname.startsWith(route + "/")),
  );
}

export default function RouteGuard({ children }) {
  const { user, isPending } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const needLogin = matches(protectedPaths, pathname) && !user;
  const needLogout = matches(publicPaths, pathname) && Boolean(user);

  useEffect(() => {
    if (isPending) return; // 유저 데이터를 확인하는 중이면 기다립니다
    // replace는 방문 기록을 남기지 않아 뒤로 가기로 다시 튕기지 않습니다
    if (needLogin) router.replace("/login");
    else if (needLogout) router.replace("/me");
  }, [isPending, needLogin, needLogout, router]);

  // 확인하는 중이거나 곧 이동할 예정이면 아무것도 보여 주지 않습니다
  if (isPending || needLogin || needLogout) return null;

  return children;
}
