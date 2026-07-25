import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const title = "든든보험연구소 | 보험 전문가 최주연";
const description =
  "실손·암·법인보험부터 보험 리모델링, 무료 보장분석까지 — 신뢰할 수 있는 보험 전문가와 상담하세요.";

export const metadata: Metadata = {
  // 실제 배포 도메인이 정해지면 이 값을 교체하세요. (카카오톡 등에서 og:image 절대경로를 만드는 데 사용됩니다)
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "든든보험연구소",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
