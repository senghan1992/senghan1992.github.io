import Image from "next/image";
import Link from "next/link";
import { ArrowOutIcon, ArrowRightIcon, CheckIcon } from "./icons";
import { FigureCaption, Sheet } from "./sheet";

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
    <div className="flex flex-col gap-8 pb-24">
      <nav className="flex items-center justify-between gap-4 border-b border-rule pb-4">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-doc-small font-medium text-ink-2 transition-colors hover:text-stamp"
        >
          <span aria-hidden>←</span>
          프로젝트 목록
        </Link>
        <span className="label">CASE STUDY</span>
      </nav>

      <Sheet className="overflow-hidden">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-rule px-6 py-5 md:px-10 md:py-7">
          <h1 className="text-[clamp(1.8rem,3.6vw,2.6rem)] font-bold leading-[1.15] tracking-tightest text-ink">
            {title}
          </h1>
          <p className="label">
            {[duration, role].filter(Boolean).join(" · ")}
          </p>
        </div>

        <div className="grid gap-px bg-rule lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="bg-sheet p-6 md:p-10">
            {image ? (
              <figure className="flex flex-col gap-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-white">
                  <Image
                    src={image}
                    alt={`${title} 시스템 구조`}
                    fill
                    sizes="(max-width: 1024px) 92vw, 46vw"
                    className="object-contain"
                    priority
                  />
                </div>
                <FigureCaption index="그림 1">
                  {title} 구조 개요
                </FigureCaption>
              </figure>
            ) : null}

            <p className="mono mt-6 text-doc-micro text-ink-3">
              {tags.join(" · ")}
            </p>
          </div>

          <div className="bg-sheet p-6 md:p-10">
            <p className="text-doc-lead leading-[1.85] text-ink">
              {description}
            </p>
            {fullDescription ? (
              <p className="mt-4 text-doc-body leading-[1.85] text-ink-2">
                {fullDescription}
              </p>
            ) : null}

            <div className="mt-8 grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[108px_minmax(0,1fr)]">
              <p className="label pt-1">해결할 문제</p>
              <ul className="space-y-2.5">
                {challenges.map((c) => (
                  <li
                    key={c}
                    className="text-doc-body leading-[1.75] text-ink-2"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[108px_minmax(0,1fr)]">
              <p className="label pt-1">접근과 해결</p>
              <ul className="space-y-2.5">
                {solutions.map((s) => (
                  <li
                    key={s}
                    className="text-doc-body leading-[1.75] text-ink"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[108px_minmax(0,1fr)]">
              <p className="label pt-1">구현 결과</p>
              <ul className="space-y-2.5">
                {features.map((f) => (
                  <li key={f} className="flex gap-2.5">
                    <span className="mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border border-rule text-stamp">
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span className="text-doc-body leading-[1.75] text-ink-2">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {screenshots?.length ? (
          <div className="border-t border-rule bg-sheet px-6 py-8 md:px-10">
            <p className="label">화면</p>
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
              {screenshots.map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[3/4] overflow-hidden rounded-xl border border-rule bg-white"
                >
                  <Image
                    src={src}
                    alt={`${title} 화면 ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 45vw, 30vw"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-rule bg-sheet-2 px-6 py-6 md:px-10">
          {repoNote ? (
            <p className="max-w-[54ch] text-doc-small leading-[1.8] text-ink-2">
              {repoNote}
            </p>
          ) : null}
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-ink px-4 py-2.5 text-doc-body font-semibold text-ink transition-colors hover:bg-ink hover:text-sheet"
            >
              연락하기
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            {links.github ? (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-doc-small font-medium text-ink-2 underline-offset-4 transition-colors hover:text-stamp hover:underline"
              >
                GitHub
                <ArrowOutIcon className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>
      </Sheet>
    </div>
  );
}
