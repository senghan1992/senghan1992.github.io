import type { Metadata } from "next";
import Container from "@/app/_components/container";
import {
  LegalDocument,
  type LegalSection,
} from "@/app/_components/portfolio/legal-document";

export const metadata: Metadata = {
  title: "Undock Pro 개인정보처리방침",
  description: "Undock Pro가 수집·전송하는 데이터와 그 처리 방법.",
};

const SECTIONS: LegalSection[] = [
  {
    heading: "제1조 (수집하는 정보)",
    paragraphs: [
      "본 소프트웨어는 사용자의 기기에서만 동작하는 로컬 앱입니다. 별도의 통계·광고·행동 분석 SDK를 포함하지 않으며, 사용자 데이터가 자동으로 수집되어 서버로 전송되는 기능은 없습니다.",
      "본 소프트웨어가 외부로 전송하는 정보는 다음과 같으며, 모두 사용자가 직접 조작을 일으켰을 때에만 전송됩니다.",
    ],
    list: [
      "라이선스 키: 사용자가 설정 화면에서 ‘인증’을 누르거나 7일 주기의 재검증이 실행될 때 전송됩니다. 대상은 Dodo Payments 라이선스 API입니다.",
      "컴퓨터 이름: 최초 활성화(activate) 시에만 기기의 호스트 이름이 Dodo Payments에 전송되어 활성화 이력의 표시 이름으로 사용됩니다.",
      "버전 정보: 자동 업데이트 확인 시 User-Agent에 앱 버전이 포함되어 GitHub API로 요청됩니다.",
    ],
  },
  {
    heading: "제2조 (기기에만 저장되는 정보)",
    paragraphs: [
      "다음 정보는 사용자의 Mac 내부에만 저장되며 외부로 전송되지 않습니다.",
    ],
    list: [
      "외장 드라이브를 점유하는 프로세스 목록과 파일 경로 — 진단 정보 복사 기능으로 클립보드에 옮길 때만 사용됩니다.",
      "진단 로그(버전, 최근 이벤트 기록 등) — 로컬 로그 파일에 기록됩니다.",
      "평가판 설치 일자·활성화 횟수·설정 값 — UserDefaults와 로컬 파일에 저장됩니다.",
      "진단 정보는 사용자가 ‘진단 정보 복사’를 눌러 클립보드로 직접 옮기는 경우를 제외하고 외부로 나가지 않습니다.",
    ],
  },
  {
    heading: "제3조 (전송 목적과 수신자)",
    paragraphs: [
      "라이선스 키와 컴퓨터 이름은 Dodo Payments(https://dodopayments.com)로 전송되어 라이선스 유효성 확인, 기기별 활성화 슬롯 관리, 환불 시 키 비활성화에 사용됩니다. Dodo Payments는 해당 목적의 범위에서만 데이터를 처리합니다.",
      "결제 정보(카드 정보, 청구 주소, 영수증 등)는 Dodo Payments가 Merchant of Record로 직접 수집·처리합니다. 본 소프트웨어는 결제 정보를 취급하거나 저장하지 않으며, Dodo Payments에 API 키나 결제 정보를 보관하지 않습니다.",
      "버전 정보가 포함된 업데이트 확인 요청은 GitHub API로 전송됩니다.",
    ],
  },
  {
    heading: "제4조 (보관 기간)",
    paragraphs: [
      "라이선스 키와 활성화 이력은 Dodo Payments의 라이선스 관리 기능에 따라 구매 시점부터 라이선스 만료 또는 환불 처리 시점까지 보관되며, 이는 라이선스 유효성 확인 및 환불 후 권한 회수를 위해 필요합니다.",
      "기기에 저장된 라이선스 키와 활성화 정보는 ‘해제’ 기능을 사용하거나 앱을 삭제하면 함께 제거됩니다.",
    ],
  },
  {
    heading: "제5조 (제3자 제공)",
    paragraphs: [
      "본 소프트웨어는 광고·추적·분석 목적의 제3자에게 데이터를 제공하지 않습니다.",
      "법적으로 요구되는 경우를 제외하고 판매자는 수집된 개인정보를 제3자에게 판매·제공하지 않습니다.",
    ],
  },
  {
    heading: "제6조 (고객의 권리)",
    paragraphs: [
      "고객은 개인정보의 열람·정정·삭제 요청을 할 수 있습니다. 앱에 저장된 라이선스 정보는 설정 화면의 ‘해제’로 직접 삭제할 수 있고, 결제 및 라이선스 이력 관련 요청은 아래 주소로 보내주십시오.",
    ],
    list: [
      "개인정보 문의: senghan1992@gmail.com",
    ],
  },
  {
    heading: "제7조 (보안)",
    paragraphs: [
      "본 소프트웨어는 라이선스 키 외의 개인정보를 수집하지 않으며, 앱이 저장하는 라이선스 키는 운영체제 표준 저장소(UserDefaults)를 사용합니다.",
    ],
  },
  {
    heading: "제8조 (방침의 변경)",
    paragraphs: [
      "본 소프트웨어가 전송하는 정보의 종류나 처리 방식이 변경되면 본 페이지를 갱신합니다.",
    ],
  },
];

export default function UndockProPrivacyPage() {
  return (
    <main>
      <Container>
        <LegalDocument
          title="Undock Pro 개인정보처리방침"
          updated="2026.12.28"
          summary="Undock Pro는 사용자의 기기에서만 동작하는 로컬 앱입니다. 이 문서는 앱이 외부로 전송하는 정보와, 기기 안에만 남는 정보를 구분해 명시합니다."
          sections={SECTIONS}
        />
      </Container>
    </main>
  );
}
