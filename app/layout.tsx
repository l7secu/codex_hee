import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "엘세븐시큐리티 | AI OCR 개인정보 보호",
  description: "이미지와 스캔 문서 속 개인정보까지 탐지하는 AI OCR 보안 솔루션",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
