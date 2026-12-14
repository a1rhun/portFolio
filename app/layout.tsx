import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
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
    default: "공기훈 | 프론트엔드 개발자",
    template: "%s | 공기훈",
  },
  description:
    "프론트엔드 개발자 공기훈의 포트폴리오. 어린이집 행정 데스크톱 앱, 농업 진단 PWA, 자영업자 멘토링 앱을 만들었습니다.",
  keywords: ["공기훈", "프론트엔드", "포트폴리오", "Next.js", "React", "Vue"],
  authors: [{ name: "공기훈", url: "https://github.com/a1rhun" }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    title: "공기훈 | 프론트엔드 개발자",
    description:
      "어린이집 교사, 농민, 자영업자가 매일 쓰는 화면을 만든 프론트엔드 개발자 공기훈의 포트폴리오입니다.",
    siteName: "공기훈 포트폴리오",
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
            <GlobalNav />
            <main>{children}</main>
            <Footer />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
