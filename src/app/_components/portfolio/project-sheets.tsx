"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowOutIcon, ArrowRightIcon, CheckIcon, CloseIcon } from "./icons";
import { FigureCaption, Sheet } from "./sheet";

interface Project {
  slug: string;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  links: { github?: string; demo?: string };
  featured?: boolean;
  url?: string;
  repoNote?: string;
  fullDescription?: string;
  duration?: string;
  role?: string;
  features?: string[];
  challenges?: string[];
  solutions?: string[];
  techStack?: Record<string, string[] | undefined>;
}

export function ProjectSheets({ projects }: { projects: Project[] }) {
  const ordered = [
    ...projects.filter((p) => p.featured),
    ...projects.filter((p) => !p.featured),
  ];

  const [selected, setSelected] = useState<Project | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selected) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <>
      <Sheet id="projects" className="scroll-mt-24 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-rule px-6 py-5 md:px-8 md:py-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 className="text-doc-head font-bold leading-[1.15] tracking-tightest text-ink">
              주요 프로젝트
            </h2>
            <p className="label">{ordered.length}건 · 클릭하여 상세 보기</p>
          </div>
          <p className="max-w-[72ch] text-doc-body leading-[1.85] text-ink-2">
            핵심 요약만 먼저 추렸습니다. 각 프로젝트를 누르면 문제 정의,
            해결 과정, 세부 구현 내용을 자세히 볼 수 있습니다.
          </p>
        </div>

        <div className="grid gap-px bg-rule lg:grid-cols-3">
          {ordered.map((project, index) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between bg-sheet p-6 transition-colors hover:bg-sheet-2 md:p-7"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="mono text-doc-small font-semibold text-stamp">
                    0{index + 1}
                  </span>
                  <span className="label">{project.duration}</span>
                </div>

                {project.image ? (
                  <div className="relative mt-4 aspect-[16/10] overflow-hidden rounded-xl border border-rule bg-white">
                    <Image
                      src={project.image}
                      alt={`${project.title} 구조 개요`}
                      fill
                      sizes="(max-width: 1024px) 90vw, 28vw"
                      className="object-contain"
                    />
                  </div>
                ) : null}

                <h3 className="mt-5 text-doc-title font-bold tracking-tight text-ink">
                  {project.title}
                </h3>
                {project.role ? (
                  <p className="mt-1 text-doc-small font-medium text-ink-3">
                    {project.role}
                  </p>
                ) : null}
                <p className="mt-3 text-doc-body leading-[1.75] text-ink-2">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-rule pt-4">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-2 rounded-lg border border-ink px-4 py-2 text-doc-small font-semibold text-ink transition-colors hover:bg-ink hover:text-sheet"
                >
                  자세히 보기
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
                {project.challenges?.[0] ? (
                  <span className="label hidden xl:inline">
                    문제 · 해결 {project.challenges.length}건
                  </span>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Sheet>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px] md:p-8"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-rule bg-sheet shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-rule bg-sheet px-6 py-5 md:px-8">
              <div>
                <p className="label">
                  {[selected.duration, selected.role].filter(Boolean).join(" · ")}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-doc-head font-bold leading-tight tracking-tightest text-ink"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setSelected(null)}
                aria-label="프로젝트 상세 닫기"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rule text-ink-2 transition-colors hover:border-stamp hover:text-stamp"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-7 p-6 md:p-8">
              {selected.image ? (
                <figure className="flex flex-col gap-3">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-rule bg-white">
                    <Image
                      src={selected.image}
                      alt={`${selected.title} 시스템 구조`}
                      fill
                      sizes="(max-width: 900px) 92vw, 820px"
                      className="object-contain"
                    />
                  </div>
                  <FigureCaption index="구조">
                    {selected.title} 개요
                  </FigureCaption>
                </figure>
              ) : null}

              <div className="space-y-3">
                <p className="text-doc-lead leading-[1.8] text-ink">
                  {selected.description}
                </p>
                {selected.fullDescription ? (
                  <p className="text-doc-body leading-[1.85] text-ink-2">
                    {selected.fullDescription}
                  </p>
                ) : null}
              </div>

              {selected.challenges?.length ? (
                <div className="grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[112px_minmax(0,1fr)]">
                  <p className="label pt-1">해결할 문제</p>
                  <ul className="space-y-2.5">
                    {selected.challenges.map((c) => (
                      <li
                        key={c}
                        className="text-doc-body leading-[1.75] text-ink-2"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {selected.solutions?.length ? (
                <div className="grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[112px_minmax(0,1fr)]">
                  <p className="label pt-1">접근과 해결</p>
                  <ul className="space-y-2.5">
                    {selected.solutions.map((s) => (
                      <li
                        key={s}
                        className="text-doc-body leading-[1.75] text-ink"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {selected.features?.length ? (
                <div className="grid gap-x-6 gap-y-2 border-t border-rule pt-5 sm:grid-cols-[112px_minmax(0,1fr)]">
                  <p className="label pt-1">구현 결과</p>
                  <ul className="space-y-2.5">
                    {selected.features.map((f) => (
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
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                {selected.repoNote ? (
                  <p className="text-doc-small text-ink-3">
                    {selected.repoNote}
                  </p>
                ) : null}
                <div className="flex flex-wrap items-center gap-4">
                  <p className="mono text-doc-micro text-ink-3">
                    {selected.tags.join(" · ")}
                  </p>
                  {selected.url ? (
                    <Link
                      href={selected.url}
                      className="inline-flex items-center gap-1.5 text-doc-small font-semibold text-ink underline-offset-4 transition-colors hover:text-stamp hover:underline"
                    >
                      페이지로 이동
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                  {selected.links.github ? (
                    <a
                      href={selected.links.github}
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
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
