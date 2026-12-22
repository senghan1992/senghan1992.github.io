"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowOutIcon, ArrowRightIcon } from "./icons";
import { ThemeToggle } from "../theme-switcher";

export interface SpreadProject {
  slug: string;
  url?: string;
  title: string;
  description: string;
  image?: string;
  tags: string[];
  duration?: string;
  role?: string;
}

interface EditorialSpreadProps {
  profile: {
    name: string;
    title: string;
    bio: string;
    email: string;
    github: string;
    linkedin: string;
  };
  projects: SpreadProject[];
}

function projectHref(project: SpreadProject) {
  return project.url ?? `/projects/${project.slug}`;
}

export function EditorialSpread({ profile, projects }: EditorialSpreadProps) {
  const personalApps = projects.filter((p) => Boolean(p.url));
  const enterpriseSystems = projects.filter((p) => !p.url);
  const allOrdered = [...personalApps, ...enterpriseSystems];

  const [activeSlug, setActiveSlug] = useState<string>(
    allOrdered[0]?.slug ?? "",
  );

  const activeProject =
    allOrdered.find((p) => p.slug === activeSlug) ?? allOrdered[0];

  const renderGroup = (
    heading: string,
    items: SpreadProject[],
    indexOffset: number,
  ) => (
    <div className="mt-6 first:mt-7">
      <div className="flex items-baseline justify-between border-b border-rule pb-2">
        <h2 className="text-doc-small font-semibold tracking-[0.04em] text-ink">
          {heading}
        </h2>
        <span className="label">{String(items.length).padStart(2, "0")}</span>
      </div>
      <ul>
        {items.map((project, idx) => {
          const isActive = activeProject?.slug === project.slug;
          const displayNum = String(indexOffset + idx + 1).padStart(2, "0");
          return (
            <li key={project.slug}>
              <Link
                href={projectHref(project)}
                onMouseEnter={() => setActiveSlug(project.slug)}
                onFocus={() => setActiveSlug(project.slug)}
                className={`group flex items-baseline justify-between gap-4 border-b py-3 transition-colors ${
                  isActive
                    ? "border-stamp"
                    : "border-rule/75 hover:border-stamp"
                }`}
              >
                <span className="flex min-w-0 items-baseline gap-3.5">
                  <span
                    className={`mono shrink-0 text-doc-micro transition-colors ${
                      isActive
                        ? "text-stamp"
                        : "text-ink-3 group-hover:text-stamp"
                    }`}
                  >
                    {displayNum}
                  </span>
                  <span
                    className={`truncate text-doc-body font-medium tracking-tight transition-colors ${
                      isActive
                        ? "text-stamp"
                        : "text-ink group-hover:text-stamp"
                    }`}
                  >
                    {project.title}
                  </span>
                </span>

                <span className="flex shrink-0 items-center gap-3">
                  <span className="mono hidden text-doc-micro text-ink-3 sm:inline">
                    {project.tags.slice(0, 2).join(" · ")}
                  </span>
                  <ArrowRightIcon
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isActive
                        ? "translate-x-0.5 text-stamp"
                        : "text-ink-3 group-hover:translate-x-0.5 group-hover:text-stamp"
                    }`}
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <section
      id="projects"
      className="border-b border-rule lg:grid lg:min-h-[100svh] lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)]"
    >
      {/* ── Left Page: Identity + Separated Compact Project Index ── */}
      <div className="flex flex-col justify-between bg-paper px-6 py-6 sm:px-10 lg:px-14 lg:py-9">
        <div>
          <header className="flex min-h-[44px] items-center justify-between gap-4 border-b border-rule pb-4">
            <span className="font-display text-doc-small tracking-[0.18em] text-ink">
              SEUNGHWAN BYEON
            </span>
            <nav
              aria-label="모바일 섹션 이동"
              className="flex items-center gap-3.5 lg:hidden"
            >
              <a
                href="#career"
                className="text-doc-small text-ink-2 transition-colors hover:text-stamp"
              >
                경력
              </a>
              <ThemeToggle />
              <a
                href={`mailto:${profile.email}`}
                className="bg-ink px-3 py-1 text-doc-micro font-medium text-paper transition-colors hover:bg-stamp"
              >
                문의
              </a>
            </nav>
            <span className="label hidden lg:inline">2019 — 2026</span>
          </header>

          <div className="mt-6 lg:mt-8">
            <h1 className="text-[clamp(2.25rem,4.2vw,3.5rem)] font-semibold leading-[1.06] tracking-tightest text-ink">
              {profile.name}
            </h1>
            <p className="font-display mt-2 text-doc-lead font-medium tracking-[0.04em] text-stamp">
              {profile.title}
            </p>
            <p className="mt-3 max-w-[48ch] text-doc-body leading-[1.7] text-ink-2">
              {profile.bio}
            </p>
          </div>

          <div className="mt-1">
            {renderGroup("개인 앱", personalApps, 0)}
            {renderGroup("회사 시스템", enterpriseSystems, personalApps.length)}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4 text-doc-small text-ink-3">
          <a
            href={`mailto:${profile.email}`}
            className="mono transition-colors hover:text-stamp"
          >
            {profile.email}
          </a>
          <div className="flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-stamp"
            >
              GitHub
              <ArrowOutIcon className="h-3 w-3" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-stamp"
            >
              LinkedIn
              <ArrowOutIcon className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* ── Central Vertical Gutter ── */}
      <div aria-hidden className="hidden bg-rule lg:block" />

      {/* ── Right Page: Quiet Navigation + Active Project Visual Plate ── */}
      <div className="hidden flex-col justify-between bg-sheet-2 px-10 py-9 lg:flex lg:px-14">
        <nav
          aria-label="주요 섹션"
          className="flex min-h-[44px] items-center justify-end gap-7 border-b border-rule pb-4"
        >
          <a
            href="#career"
            className="text-doc-small font-medium text-ink-2 transition-colors hover:text-stamp"
          >
            경력
          </a>
          <a
            href="#contact"
            className="text-doc-small font-medium text-ink-2 transition-colors hover:text-stamp"
          >
            연락
          </a>
          <ThemeToggle />
          <a
            href={`mailto:${profile.email}`}
            className="border-b-2 border-transparent bg-ink px-5 py-1.5 text-doc-small font-medium tracking-[0.04em] text-paper transition-colors hover:border-stamp"
          >
            이메일 문의
          </a>
        </nav>

        {activeProject ? (
          <div className="my-auto py-8">
            <Link
              href={projectHref(activeProject)}
              className="group block border border-rule bg-sheet transition-colors hover:border-ink"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white dark:bg-[#141312]">
                {activeProject.image ? (
                  <Image
                    key={activeProject.slug}
                    src={activeProject.image}
                    alt={`${activeProject.title} 대표 화면`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.015]"
                    priority
                  />
                ) : null}
              </div>
            </Link>

            <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-rule pt-5">
              <div className="min-w-0">
                <h3 className="text-doc-title font-semibold tracking-tight text-ink">
                  {activeProject.title}
                </h3>
                <p className="label mt-1">
                  {[activeProject.duration, activeProject.role]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
              <Link
                href={projectHref(activeProject)}
                className="inline-flex shrink-0 items-center gap-1.5 border-b border-stamp pb-1 text-doc-small font-semibold text-ink transition-colors hover:text-stamp"
              >
                상세 페이지 열기
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-3 max-w-[54ch] text-doc-body leading-[1.75] text-ink-2">
              {activeProject.description}
            </p>
          </div>
        ) : null}

        <div className="flex items-center justify-between border-t border-rule pt-4 text-doc-small text-ink-3">
          <span className="label">LG Electronics · Deliverer · Fitpet</span>
        </div>
      </div>
    </section>
  );
}
