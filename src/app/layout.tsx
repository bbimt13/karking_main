import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import AOSProvider from "@/components/AOSProvider";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-noto-sans-kr",
});

export const metadata: Metadata = {
  title: "카킹 - AI 스마트 공유주차 플랫폼",
  description: "AI 기반 스마트 공유주차 플랫폼 카킹. 주차 공간을 공유하고 수익을 창출하세요.",
  keywords: "카킹, 공유주차, 스마트주차, AI주차, 주차플랫폼",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className={`${notoSansKr.variable} font-sans antialiased`}>
        <AOSProvider>
          {children}
        </AOSProvider>
      </body>
    </html>
  );
}
