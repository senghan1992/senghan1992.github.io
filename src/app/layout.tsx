import type { Metadata } from "next";
import { ThemeSwitcher } from "./_components/theme-switcher";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://korea-seunghwan.github.io"),
  title: "변승환 — Data / AI Platform Engineer",
  description:
    "데이터 요청이 AI 추론까지 이어지는 파이프라인을 설계·배포하는 플랫폼 엔지니어. LG전자 Self-Service Data Platform, 딜리버러 운영 플랫폼, 핏펫 Backend 구축 경험.",
  keywords: [
    "Data Platform Engineer",
    "AI Agent",
    "Data Pipeline",
    "FastAPI",
    "Next.js",
    "n8n",
    "변승환",
  ],
  openGraph: {
    title: "변승환 — Data / AI Platform Engineer",
    description:
      "데이터 요청이 AI 추론까지 이어지는 파이프라인을 설계·배포하는 플랫폼 엔지니어.",
    images: ["/images/lg-self-service-platform.png"],
    type: "profile",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" data-mode="system" suppressHydrationWarning>
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <link
          rel="mask-icon"
          href="/favicon/safari-pinned-tab.svg"
          color="#000000"
        />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta
          name="msapplication-config"
          content="/favicon/browserconfig.xml"
        />
        <meta name="theme-color" content="#E4E6E3" />
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" />
      </head>
      <body className="bg-paper font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-ink focus:bg-sheet focus:px-4 focus:py-2 focus:text-sm"
        >
          본문으로 건너뛰기
        </a>
        <ThemeSwitcher />
        <div id="main" className="min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
