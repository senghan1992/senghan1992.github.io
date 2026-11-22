import { ArrowOutIcon } from "./icons";

const NAV = [
  { href: "#overview", label: "소개" },
  { href: "#approach", label: "문제 해결" },
  { href: "#projects", label: "프로젝트" },
  { href: "#career", label: "경력" },
  { href: "#contact", label: "연락" },
];

export function Masthead() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        <a
          href="#overview"
          className="flex shrink-0 items-center gap-2.5 text-doc-small font-semibold tracking-tight text-ink transition-colors hover:text-stamp"
        >
          <span
            aria-hidden
            className="h-2.5 w-2.5 rounded-full border border-stamp bg-stamp"
          />
          <span>변승환</span>
        </a>

        <nav aria-label="페이지 섹션" className="min-w-0 flex-1">
          <ul className="flex items-center gap-5 overflow-x-auto md:justify-center md:gap-8">
            {NAV.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  className="text-doc-small font-medium tracking-tight text-ink-2 transition-colors hover:text-stamp"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="https://github.com/korea-seunghwan"
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden shrink-0 items-center gap-1.5 text-doc-small font-medium text-ink-2 transition-colors hover:text-stamp sm:flex"
        >
          GitHub
          <ArrowOutIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </header>
  );
}
