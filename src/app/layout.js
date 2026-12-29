import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Link Service App",
  description: "Link Service for saving and sharing links",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      {/* (제공) 앱 전체를 Providers(src/app/providers.jsx)로 감쌌습니다 */}
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
