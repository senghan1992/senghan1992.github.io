import Link from "next/link";

/**
 * 정책 문서 링크 모음 — Dodo Payments 도메인 심사가 요구하는
 * 약관·개인정보처리방침·환불정책이 모든 페이지에서 도달 가능한
 * 일관된 위치(푸터)에 노출되도록 한다.
 */
export function PolicyLinks({ className = "" }: { className?: string }) {
  return (
    <nav
      aria-label="약관 및 정책"
      className={`flex flex-wrap items-center gap-x-6 gap-y-2 ${className}`}
    >
      <span className="label">POLICY</span>
      <Link
        href="/undock_pro/terms"
        className="text-doc-small text-ink-2 transition-colors hover:text-stamp"
      >
        이용약관
      </Link>
      <Link
        href="/undock_pro/privacy"
        className="text-doc-small text-ink-2 transition-colors hover:text-stamp"
      >
        개인정보처리방침
      </Link>
      <Link
        href="/undock_pro/refund"
        className="text-doc-small text-ink-2 transition-colors hover:text-stamp"
      >
        환불정책
      </Link>
    </nav>
  );
}
