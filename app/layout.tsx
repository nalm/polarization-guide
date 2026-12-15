import Script from "next/script";
import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "빛·파동·편광",
  description: "빛의 편광과 반사·굴절을 시뮬레이션으로 살펴봅니다. 말뤼스 법칙과 브루스터 각이 빛의 세기와 방향에 어떻게 연결되는지 직접 조절해 보세요.",
  alternates: {
    canonical: "https://polarization-guide.vercel.app/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "nalm",
    url: "https://polarization-guide.vercel.app/",
    title: "빛·파동·편광",
    description: "빛의 편광과 반사·굴절을 시뮬레이션으로 살펴봅니다. 말뤼스 법칙과 브루스터 각이 빛의 세기와 방향에 어떻게 연결되는지 직접 조절해 보세요.",
    images: [{"url": "https://www.nalm.info/assets/work-og/polarization.png", "alt": "빛·파동·편광"}],
  },
  twitter: {
    card: "summary_large_image",
    title: "빛·파동·편광",
    description: "빛의 편광과 반사·굴절을 시뮬레이션으로 살펴봅니다. 말뤼스 법칙과 브루스터 각이 빛의 세기와 방향에 어떻게 연결되는지 직접 조절해 보세요.",
    images: ["https://www.nalm.info/assets/work-og/polarization.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}<Script src="/public-project-analytics.js" strategy="lazyOnload" /></body>
    </html>
  );
}
