import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "BE:MATE 비메이트 | 알러지자극 ZERO 강아지 샴푸",
  description:
    "후각이 예민한 우리 아이를 위해 알러지 유발 성분을 배제한 BE:MATE 올인원 강아지 샴푸. 앰버 바닐라 향의 포근한 휴식.",
  keywords: [
    "강아지샴푸",
    "저자극강아지샴푸",
    "알러지프리샴푸",
    "비메이트",
    "BE:MATE",
    "올인원펫샴푸",
    "앰버바닐라",
  ],
  openGraph: {
    title: "BE:MATE 비메이트 | 알러지자극 ZERO 강아지 샴푸",
    description:
      "우리 아이에게 선물하는 가장 포근한 순간. 독보적인 앰버 바닐라 향의 휴식.",
    images: ["/images/product-package.png"],
    type: "website",
    locale: "ko_KR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#FDFBF6",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
        {/* Pretendard - 가장 선명한 한글 가변 폰트 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        {/* 손글씨 강조용 보조 폰트 */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Gaegu:wght@400;700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-cream-50 text-cocoa-500 font-sans antialiased">
        <Header />
        <main className="pt-[5.25rem] md:pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
