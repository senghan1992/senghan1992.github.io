import type { Metadata } from "next";
import Container from "@/app/_components/container";
import {
  LegalDocument,
  type LegalSection,
} from "@/app/_components/portfolio/legal-document";

export const metadata: Metadata = {
  title: "Undock Pro 환불정책",
  description: "Undock Pro 구매 후 환불 요청 방법과 처리 절차.",
};

const SECTIONS: LegalSection[] = [
  {
    heading: "제1조 (환불 대상 기간)",
    paragraphs: [
      "Undock Pro는 $9.99 USD의 일회성 구매 상품입니다. 구독이 아니므로 주기적 결제나 자동 갱신이 발생하지 않으며, 별도로 해지할 절차도 없습니다.",
      "구매일로부터 7일 이내에는 고객이 직접 환불을 요청할 수 있습니다. Dodo Payments의 고객 포털에 로그인하면 결제 내역과 함께 Refunds 메뉴에서 직접 요청할 수 있습니다.",
    ],
  },
  {
    heading: "제2조 (환불 요청 방법)",
    paragraphs: ["환불은 다음 두 가지 경로로 요청하실 수 있습니다."],
    list: [
      "고객 포털: Dodo Payments 고객 포털의 Refunds 섹션에서 직접 요청",
      "이메일: senghan1992@gmail.com으로 구매일과 사용 중인 메일 주소, 라이선스 키(앞뒤 4자리를 가린 상태)를 함께 알려주시면 처리해 드립니다.",
    ],
  },
  {
    heading: "제3조 (환불 처리)",
    paragraphs: [
      "환불 요청이 접수되면 결제 금액 전액이 원래 사용한 결제 수단으로 반환됩니다. 실제 환불까지 걸리는 시간은 결제 수단과 은행에 따라 달라지며, 카드 사체의 환불 처리 기준이 그대로 적용됩니다.",
      "환불이 처리되면 해당 라이선스 키는 자동으로 비활성화됩니다. 앱은 7일마다 라이선스를 재검증하므로, 다음 재검증 시점(최대 7일 이내)에 Pro 권한이 자동으로 해제됩니다.",
    ],
  },
  {
    heading: "제4조 (7일이 지난 이후의 요청)",
    paragraphs: [
      "Dodo Payments의 고객 요청 환불 창고는 구매일로부터 7일로 규정되어 있어, 이 기간이 지난 요청은 유효한 환불 요청으로 처리되지 않을 수 있습니다.",
      "다만 본 소프트웨어가 정상 동작하지 않거나 사용자가 주요 기능을 이용할 수 없는 등 기술적 사유가 있는 경우에는 기간 이후에도 요청을 접수해 검토합니다. 개별 건에 대해 전액 또는 부분 환불 여부를 결정해 회신드립니다.",
    ],
  },
  {
    heading: "제5조 (평가판)",
    paragraphs: [
      "본 소프트웨어는 7일간의 무료 평가판을 제공합니다. 평가판은 유료 구매가 아니므로 별도의 환불 절차가 필요하지 않으며, 평가판이 끝나도 자동으로 과금이 발생하지 않습니다.",
    ],
  },
  {
    heading: "제6조 (문의)",
    paragraphs: [
      "환불과 관련한 문의는 senghan1992@gmail.com으로 보내주십시오. 요청 처리 결과는 요청하신 메일 주소로 회신드립니다.",
    ],
  },
];

export default function UndockProRefundPage() {
  return (
    <main>
      <Container>
        <LegalDocument
          title="Undock Pro 환불정책"
          updated="2026.12.28"
          summary="Undock Pro는 일회성 구매 상품입니다. 이 문서는 환불 요청 가능 기간, 요청 방법, 처리 절차와 라이선스 회수 시점을 명시합니다."
          sections={SECTIONS}
        />
      </Container>
    </main>
  );
}
