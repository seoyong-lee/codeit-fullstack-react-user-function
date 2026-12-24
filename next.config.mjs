/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // npm run dev를 실행할 때 AGENTS.md 파일이 자동으로 만들어지지 않게 합니다
  agentRules: false,
  experimental: { agentUpgrade: false },
  // 강사 시연 #8: /api로 시작하는 요청을 로컬 백엔드(3001번)로 넘깁니다.
  // 브라우저는 localhost:3000만 보므로 프론트엔드와 백엔드가 같은 Origin이 됩니다.
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:3001/api/:path*",
      },
    ];
  },
};

export default nextConfig;
