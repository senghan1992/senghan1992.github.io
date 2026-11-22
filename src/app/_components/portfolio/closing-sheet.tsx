import { ArrowOutIcon, GithubIcon, LinkedinIcon, MailIcon } from "./icons";
import { Sheet } from "./sheet";

interface ClosingSheetProps {
  email: string;
  github: string;
  linkedin: string;
}

export function ClosingSheet({ email, github, linkedin }: ClosingSheetProps) {
  return (
    <Sheet id="contact" className="scroll-mt-24 overflow-hidden">
      <div className="grid gap-px bg-rule lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className="bg-sheet p-7 md:p-12">
          <h2 className="max-w-[18em] text-[clamp(1.6rem,3.2vw,2.35rem)] font-bold leading-[1.28] tracking-tightest text-ink">
            풀어야 할 데이터·AI 병목이 있다면, 함께 구조를 잡을 수 있습니다.
          </h2>
          <p className="mt-5 max-w-[56ch] text-doc-body leading-[1.85] text-ink-2">
            반복되는 데이터 요청의 자동화, AI Agent 워크플로우 설계, 혹은
            제품화 단계에서 구조 정리가 필요할 때 편하게 연락 주세요.
          </p>

          <a
            href={`mailto:${email}`}
            className="group mt-9 inline-flex items-center gap-3 border-b-2 border-stamp pb-2 font-mono text-[clamp(1rem,2.4vw,1.4rem)] font-medium tracking-tight text-ink transition-colors hover:text-stamp"
          >
            <MailIcon className="h-5 w-5 shrink-0 text-stamp" />
            {email}
          </a>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-doc-body font-medium text-ink-2 transition-colors hover:text-stamp"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
              <ArrowOutIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-doc-body font-medium text-ink-2 transition-colors hover:text-stamp"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
              <ArrowOutIcon className="h-3.5 w-3.5" />
            </a>
            <span className="label">이력서는 요청 시 별도 회신드립니다</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 bg-sheet-2 p-7 md:p-10">
          <div>
            <p className="label">연락 안내</p>
            <p className="mt-4 text-doc-body leading-[1.85] text-ink-2">
              이메일로 간단한 배경이나 논의하고 싶은 주제를 보내주시면 확인 후
              회신드리겠습니다.
            </p>
          </div>

          <dl className="border-t border-rule">
            <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-3 border-b border-rule/70 py-3">
              <dt className="label pt-0.5">기반</dt>
              <dd className="text-doc-body text-ink-2">서울 · 대한민국</dd>
            </div>
            <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-3 border-b border-rule/70 py-3">
              <dt className="label pt-0.5">관심 주제</dt>
              <dd className="text-doc-body text-ink-2">
                데이터 자동화 · AI Agent · 플랫폼 설계
              </dd>
            </div>
            <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-3 py-3">
              <dt className="label pt-0.5">이력서</dt>
              <dd className="text-doc-body text-ink-2">이메일 요청 시 전달</dd>
            </div>
          </dl>
        </div>
      </div>
    </Sheet>
  );
}

export function DocumentFooter() {
  return (
    <footer className="mt-12 border-t border-rule py-8">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <p className="label">© 2026 변승환 · Data / AI Platform Engineer</p>
        <p className="label">직접 설계·운영한 프로젝트 기준으로 작성했습니다</p>
      </div>
    </footer>
  );
}
