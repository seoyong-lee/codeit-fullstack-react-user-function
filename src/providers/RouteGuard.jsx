"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

// (제공) 로그인한 사용자만 들어갈 수 있는 경로 (하위 경로 포함: /me/edit)
const protectedPaths = ["/me"];

// (제공) 로그인하지 않은 사용자만 들어갈 수 있는 경로
const publicPaths = ["/", "/login", "/register"];

// (제공) 경로가 목록과 정확히 일치하거나 하위 경로일 때 true ('/'는 정확히 일치할 때만)
function matches(paths, pathname) {
  return paths.some(
    (route) =>
      pathname === route ||
      (route !== "/" && pathname.startsWith(route + "/")),
  );
}

export default function RouteGuard({ children }) {
  // (제공) 인증 상태와 현재 경로를 가져옵니다. isPending은 TODO 2를 채워야 값이 들어옵니다
  const { user, isPending } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // TODO 3: 이동이 필요한지 계산합니다 (false를 알맞은 조건으로 바꿉니다)
  //  - needLogin: 보호 경로(protectedPaths)인데 user가 없을 때 true
  //  - needLogout: 비로그인 전용 경로(publicPaths)인데 user가 있을 때 true
  //  - 경로는 matches(목록, pathname)으로 확인합니다
  const needLogin = false;
  const needLogout = false;

  // TODO 4: 인증 확인이 끝난 뒤에만 이동합니다 (useEffect)
  //  - isPending이면 아무것도 하지 않고 return합니다
  //  - needLogin이면 router.replace("/login"), needLogout이면 router.replace("/me")
  //  - 의존성 배열: [isPending, needLogin, needLogout, router]

  // TODO 5: 확인하는 중이거나 곧 이동할 예정이면 children 대신 null을 반환합니다
  //  - isPending, needLogin, needLogout 가운데 하나라도 true인 경우입니다

  return children;
}
