import Link from "next/link";
import { ArrowRightIcon } from "./icons";
import { ThemeToggle } from "../theme-switcher";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

interface LegalDocumentProps {
  title: string;
  updated: string;
  summary?: string;
  sections: LegalSection[];
}

/**
 * 약관·방침 문서 시트 — Dodo Payments 도메인 심사가 요구하는
 * 약관 / 개인정보처리방침 / 환불정책을 담는 공통 레이아웃.
 */
export function LegalDocument({
  title,
  updated,
  summary,
  sections,
}: LegalDocumentProps) {
  return (
    <div className="pb-20 pt-8">
      <nav className="flex items-center justify-between gap-4 border-b border-rule pb-5">
        <Link
          href="/undock_pro"
          className="inline-flex items-center gap-2 text-doc-small font-medium text-ink-2 transition-colors hover:text-stamp"
        >
          <span aria-hidden>←</span>
          Undock Pro로 돌아가기
        </Link>
        <div className="flex items-center gap-5">
          <span className="font-display text-doc-small tracking-[0.16em] text-ink-3">
            DOCUMENT
          </span>
          <ThemeToggle />
        </div>
      </nav>

      <article className="mt-8 border border-rule bg-sheet">
        <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-rule px-6 py-7 md:px-10 md:py-9">
          <h1 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.15] tracking-tightest text-ink">
            {title}
          </h1>
          <p className="label">개정일 {updated}</p>
        </header>

        {summary ? (
          <p className="border-b border-rule bg-sheet-2 px-6 py-6 text-doc-lead leading-[1.8] text-ink md:px-10">
            {summary}
          </p>
        ) : null}

        <div className="px-6 py-8 md:px-10 md:py-10">
          {sections.map((section, index) => (
            <section
              key={section.heading}
              className={`grid gap-x-6 gap-y-2 ${
                index > 0 ? "mt-8 border-t border-rule pt-8" : ""
              } sm:grid-cols-[124px_minmax(0,1fr)]`}
            >
              <h2 className="label pt-1">{section.heading}</h2>
              <div className="space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-doc-small leading-[1.85] text-ink-2"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.list?.length ? (
                  <ul className="space-y-2 pt-1">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-doc-small leading-[1.8] text-ink-2"
                      >
                        <span
                          aria-hidden
                          className="mt-2.5 h-px w-3 shrink-0 bg-rule-2"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-rule bg-sheet-2 px-6 py-6 md:px-10">
          <p className="max-w-[54ch] text-doc-small leading-[1.75] text-ink-2">
            문의는{" "}
            <a
              href="mailto:senghan1992@gmail.com"
              className="border-b border-rule pb-0.5 text-ink transition-colors hover:border-stamp hover:text-stamp"
            >
              senghan1992@gmail.com
            </a>
            로 보내주세요.
          </p>
          <Link
            href="/undock_pro"
            className="inline-flex items-center gap-2 border-b-2 border-transparent bg-ink px-5 py-2.5 text-doc-small font-medium text-paper transition-colors hover:border-stamp"
          >
            Undock Pro 소개
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </article>
    </div>
  );
}
