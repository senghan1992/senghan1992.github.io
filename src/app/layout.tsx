import type { Metadata } from "next";
import { ThemeSwitcher } from "./_components/theme-switcher";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://senghan1992.github.io"),
  title: "변승환 — Data / AI Platform Engineer",
  description:
    "데이터 요청이 AI 추론까지 이어지는 플랫폼을 설계·운영하고, 네이티브·모바일 앱을 직접 만드는 엔지니어 변승환의 포트폴리오.",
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
      "데이터 파이프라인과 AI Agent 플랫폼을 설계하고, 독립 소프트웨어를 직접 만드는 엔지니어 변승환.",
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
          color="#0B0B0B"
        />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <meta name="msapplication-TileColor" content="#0B0B0B" />
        <meta
          name="msapplication-config"
          content="/favicon/browserconfig.xml"
        />
        <meta name="theme-color" content="#F7F5F1" />
      </head>
      <body className="bg-paper font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-ink focus:bg-paper focus:px-4 focus:py-2 focus:text-sm"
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
