import type { Metadata } from "next";
import { Noto_Sans_KR, Playfair_Display, Roboto_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "이미지 & 폰트 최적화",
  description: "최적화를 통해 성능을 개선하세요.",
};

/**
 * 최적화: next/font/google로 google fonts 최적화
 * 빌드 시점에 폰트 다운로드 -> 정적 에셋 (런타임 네트워크 요청 없음)
 * 스스로 셀프 호스팅을 하고 있는 것!
 */

// Noto Sans KR 구글 폰트 객체 생성
const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"], //글꼴에 포함할 문자 집합
  weight: ["400", "700"], //폰트 굵기
  display: "swap",
  variable: "--font-noto-sans", //CSS에서 var(변수명)으로 접근 가능
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-playfair-display",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-roboto-mono",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      {/* ⚠️ 최적화 안됨: 외부 CDN에서 폰트 로드 - 렌더링 블로킹 발생 */}

      {/* <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;700;900&family=Playfair+Display:wght@400;700;900&family=Roboto+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head> */}
      <body
        className={`${notoSansKR.variable} ${playfairDisplay.variable} ${robotoMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
