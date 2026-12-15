import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import CustomCursor from "@/components/common/CustomCursor";
import Footer from "@/components/layout/Footer";
import GlobalNav from "@/components/layout/GlobalNav";
import LenisProvider from "@/components/providers/LenisProvider";
// Pretendard 동적 서브셋: 글자 범위(unicode-range)별로 잘린 조각 중 화면에 실제로 쓰인 것만 받는다.
// 이전에는 2MB 전체 가변 폰트를 preload 해서, 첫 진입 대역폭을 폰트가 독차지하고
// 늦게 도착한 폰트로 글자가 교체되며 화면이 한 번 더 끊겼다.
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio",
    template: "%s | Portfolio",
  },
  description: "Frontend Developer Portfolio",
  keywords: ["portfolio", "frontend", "developer", "next.js", "react"],
  authors: [{ name: "Portfolio" }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: "Portfolio",
    description: "Frontend Developer Portfolio",
    siteName: "Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LenisProvider>
            <CustomCursor />
            <GlobalNav />
            <main>{children}</main>
            <Footer />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
