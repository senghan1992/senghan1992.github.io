import { ArrowOutIcon, GithubIcon, LinkedinIcon } from "./icons";
import { PolicyLinks } from "./policy-links";

interface ClosingSheetProps {
  email: string;
  github: string;
  linkedin: string;
}

export function ClosingSheet({ email, github, linkedin }: ClosingSheetProps) {
  return (
    <section
      id="contact"
      className="scroll-mt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)]"
    >
      <div className="bg-paper px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <h2 className="max-w-[18em] text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-[1.3] tracking-tightest text-ink">
          데이터·AI 플랫폼이나 제품 구조에 대해 이야기 나눌 일이 있다면 편하게
          연락 주세요.
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${email}`}
            className="border-b-2 border-transparent bg-ink px-6 py-3 text-doc-small font-medium tracking-[0.04em] text-paper transition-colors hover:border-stamp"
          >
            이메일 보내기
          </a>
          <a
            href={`mailto:${email}`}
            className="mono border-b border-rule pb-1 text-doc-body text-ink-2 transition-colors hover:border-stamp hover:text-stamp"
          >
            {email}
          </a>
        </div>
      </div>

      <div aria-hidden className="hidden bg-rule lg:block" />

      <div className="flex flex-col justify-between bg-sheet-2 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <dl className="border-t border-rule">
          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-rule py-3.5">
            <dt className="label pt-0.5">기반</dt>
            <dd className="text-doc-small text-ink-2">서울 · 대한민국</dd>
          </div>
          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-rule py-3.5">
            <dt className="label pt-0.5">관심 분야</dt>
            <dd className="text-doc-small text-ink-2">
              데이터 자동화 · AI Agent · 독립 소프트웨어
            </dd>
          </div>
          <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-rule py-3.5">
            <dt className="label pt-0.5">이력서</dt>
            <dd className="text-doc-small text-ink-2">이메일 요청 시 전달</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-doc-small text-ink-3">
          <div className="flex items-center gap-6">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-2 transition-colors hover:text-stamp"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
              <ArrowOutIcon className="h-3 w-3" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-2 transition-colors hover:text-stamp"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
              <ArrowOutIcon className="h-3 w-3" />
            </a>
          </div>
          <span className="label">© 2026 변승환</span>
        </div>

        <div className="mt-5 border-t border-rule pt-5">
          <PolicyLinks />
        </div>
      </div>
    </section>
  );
}
