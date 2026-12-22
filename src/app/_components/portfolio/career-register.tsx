"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronIcon } from "./icons";

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  description: string;
  achievements: string[];
}

interface EducationItem {
  school: string;
  degree: string;
  period: string;
}

export function CareerRegister({
  experiences,
  education,
  profileImage,
}: {
  experiences: ExperienceItem[];
  education?: EducationItem[];
  profileImage?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="career"
      className="scroll-mt-8 border-b border-rule lg:grid lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)]"
    >
      {/* Left page: Portrait + Summary + Education */}
      <div className="flex flex-col justify-between bg-paper px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <div>
          <div className="flex items-baseline justify-between border-b border-rule pb-4">
            <h2 className="text-doc-head font-semibold tracking-tightest text-ink">
              경력
            </h2>
            <span className="label">2019.04 — 현재</span>
          </div>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            {profileImage ? (
              <div className="relative h-36 w-28 shrink-0 overflow-hidden border border-rule bg-sheet-2">
                <Image
                  src={profileImage}
                  alt="변승환 프로필 사진"
                  fill
                  sizes="112px"
                  className="object-cover object-top"
                />
              </div>
            ) : null}
            <p className="max-w-[44ch] text-doc-body leading-[1.8] text-ink-2">
              엔터프라이즈 보안 환경의 데이터·AI 플랫폼부터 스타트업의 풀스택
              운영 SaaS까지, 병목을 구조화해 끝까지 제품으로 연결해왔습니다.
            </p>
          </div>
        </div>

        {education?.length ? (
          <div className="mt-10 border-t border-rule pt-6">
            <p className="label">Education</p>
            <ul className="mt-4 space-y-3">
              {education.map((edu) => (
                <li
                  key={edu.degree}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-doc-small"
                >
                  <span className="font-medium text-ink">
                    {edu.school} ·{" "}
                    <span className="font-normal text-ink-2">{edu.degree}</span>
                  </span>
                  <span className="mono text-doc-micro text-ink-3">
                    {edu.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {/* Central Vertical Gutter */}
      <div aria-hidden className="hidden bg-rule lg:block" />

      {/* Right page: Expandable Career Ledger */}
      <div className="bg-sheet-2 px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
        <ul className="border-t border-rule">
          {experiences.map((exp, index) => {
            const expanded = open === index;
            const panelId = `career-panel-${index}`;
            return (
              <li key={exp.company} className="border-b border-rule">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(expanded ? null : index)}
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="mono block text-doc-micro text-ink-3">
                        {exp.period}
                      </span>
                      <span
                        className={`mt-1 block text-doc-lead font-semibold tracking-tight transition-colors ${
                          expanded
                            ? "text-stamp"
                            : "text-ink group-hover:text-stamp"
                        }`}
                      >
                        {exp.company}
                      </span>
                      <span className="mt-0.5 block text-doc-small text-ink-2">
                        {exp.position}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center border border-rule text-ink-2 transition-transform duration-200 ${
                        expanded
                          ? "rotate-180 border-stamp text-stamp"
                          : "group-hover:border-ink"
                      }`}
                    >
                      <ChevronIcon className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </h3>

                <div id={panelId} className={expanded ? "pb-6" : "hidden"}>
                  <p className="text-doc-body leading-[1.75] text-ink-2">
                    {exp.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-rule/70 pt-4">
                    {exp.achievements.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-doc-small leading-[1.7] text-ink-2"
                      >
                        <span
                          aria-hidden
                          className="mt-2.5 h-px w-3 shrink-0 bg-stamp"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
