import type { Metadata } from "next";
import Container from "@/app/_components/container";
import { UndockPro } from "@/app/_components/portfolio/undock-pro";

export const metadata: Metadata = {
  title: "Undock Pro — 외장 SSD를 안전하게 뽑는 macOS 앱",
  description:
    "외장 SSD를 뽑을 때 터미널 세션을 잃지 않는 macOS 메뉴바 앱. $9.99 평생 라이선스, 최대 5대 기기 활성화.",
  keywords: [
    "Undock Pro",
    "외장 SSD",
    "안전 eject",
    "safe eject",
    "터미널 세션",
    "macOS 메뉴바",
    "외장하드",
  ],
  openGraph: {
    title: "Undock Pro — 외장 SSD를 안전하게 뽑는 macOS 앱",
    description:
      "터미널 세션을 살려둔 채 외장 SSD를 안전하게 분리하세요. $9.99 평생 라이선스.",
    images: ["/images/undock-pro/icon.png"],
    type: "website",
  },
};

export default function UndockProPage() {
  return (
    <main>
      <Container>
        <UndockPro />
      </Container>
    </main>
  );
}
