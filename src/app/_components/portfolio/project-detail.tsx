import Image from "next/image";
import Link from "next/link";
import { ArrowOutIcon, ArrowRightIcon } from "./icons";
import { FigureCaption } from "./sheet";
import { PolicyLinks } from "./policy-links";
import { ThemeToggle } from "../theme-switcher";

interface ProjectDetailProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: {
    github?: string;
    demo?: string;
  };
  featured?: boolean;
  fullDescription: string;
  duration: string;
  role: string;
  challenges: string[];
  solutions: string[];
  features: string[];
  techStack?: Record<string, string[] | undefined>;
  screenshots?: string[];
  repoNote?: string;
}

export function ProjectDetail({
  title,
  description,
  image,
  tags,
  links,
  fullDescription,
  duration,
  role,
  challenges,
  solutions,
  features,
  screenshots,
  repoNote,
}: ProjectDetailProps) {
  return (
    <div className="pb-20 pt-8">
      <nav className="flex items-center justify-between gap-4 border-b border-rule pb-5">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-doc-small font-medium text-ink-2 transition-colors hover:text-stamp"
        >
          <span aria-hidden>←</span>
          포트폴리오로 돌아가기
        </Link>
        <div className="flex items-center gap-5">
          <span className="font-display text-doc-small tracking-[0.16em] text-ink-3">
            MONOGRAPH
          </span>
          <ThemeToggle />
        </div>
      </nav>

      <article className="mt-8 border border-rule bg-sheet">
        <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-rule px-6 py-7 md:px-10 md:py-9">
          <h1 className="text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-[1.15] tracking-tightest text-ink">
            {title}
          </h1>
          <p className="label">
            {[duration, role].filter(Boolean).join(" · ")}
          </p>
        </header>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)]">
          <div className="bg-sheet-2 p-6 md:p-10">
            {image ? (
              <figure className="flex flex-col gap-3">
                <div className="relative aspect-[16/10] overflow-hidden border border-rule bg-white dark:bg-[#141312]">
                  <Image
                    src={image}
                    alt={`${title} 구조 개요`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 46vw"
                    className="object-contain p-3"
                    priority
                  />
                </div>
                <FigureCaption index="PLATE 01">
                  {title} 구조 개요
                </FigureCaption>
              </figure>
            ) : null}

            <p className="mono mt-6 text-doc-micro text-ink-3">
              {tags.join(" · ")}
            </p>
          </div>

          <div aria-hidden className="hidden bg-rule lg:block" />

          <div className="bg-sheet p-6 md:p-10">
            <p className="text-doc-lead leading-[1.8] text-ink">
              {description}
            </p>
            {fullDescription ? (
              <p className="mt-4 text-doc-body leading-[1.8] text-ink-2">
                {fullDescription}
              </p>
            ) : null}

            <div className="mt-8 grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[104px_minmax(0,1fr)]">
              <p className="label pt-1">해결할 문제</p>
              <ul className="space-y-2">
                {challenges.map((c) => (
                  <li
                    key={c}
                    className="text-doc-small leading-[1.75] text-ink-2"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[104px_minmax(0,1fr)]">
              <p className="label pt-1">접근과 해결</p>
              <ul className="space-y-2">
                {solutions.map((s) => (
                  <li
                    key={s}
                    className="text-doc-small leading-[1.75] text-ink"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[104px_minmax(0,1fr)]">
              <p className="label pt-1">구현 결과</p>
              <ul className="space-y-2">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-3 text-doc-small leading-[1.75] text-ink-2"
                  >
                    <span
                      aria-hidden
                      className="mt-2.5 h-px w-3 shrink-0 bg-stamp"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {screenshots?.length ? (
          <div className="border-t border-rule bg-paper px-6 py-8 md:px-10">
            <p className="label">화면</p>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-3">
              {screenshots.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[3/4] overflow-hidden border border-rule bg-white dark:bg-[#141312]"
                >
                  <Image
                    src={src}
                    alt={`${title} 화면 ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 45vw, 30vw"
                    className="object-contain p-2"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-rule bg-sheet-2 px-6 py-6 md:px-10">
          {repoNote ? (
            <p className="max-w-[54ch] text-doc-small leading-[1.75] text-ink-2">
              {repoNote}
            </p>
          ) : (
            <span className="label">{title}</span>
          )}
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 border-b-2 border-transparent bg-ink px-5 py-2.5 text-doc-small font-medium text-paper transition-colors hover:border-stamp"
            >
              연락하기
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
            {links.github ? (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-rule pb-0.5 text-doc-small font-medium text-ink-2 transition-colors hover:border-stamp hover:text-stamp"
              >
                GitHub
                <ArrowOutIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule bg-sheet px-6 py-5 md:px-10">
          <PolicyLinks />
          <span className="label">© 2026 변승환</span>
        </div>
      </article>
    </div>
  );
}
