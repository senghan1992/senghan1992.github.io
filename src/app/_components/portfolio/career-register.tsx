"use client";

import { useState } from "react";
import { CheckIcon, ChevronIcon } from "./icons";
import { Sheet } from "./sheet";

interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  description: string;
  achievements: string[];
}

export function CareerRegister({ experiences }: { experiences: ExperienceItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Sheet id="career" className="scroll-mt-24 overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-rule px-6 py-5 md:px-8 md:py-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 className="text-doc-head font-bold leading-[1.15] tracking-tightest text-ink">
            경력
          </h2>
          <p className="label">2019.04 – 현재</p>
        </div>
        <p className="max-w-[72ch] text-doc-body leading-[1.85] text-ink-2">
          조직마다 어떤 병목을 발견했고, 그 문제를 어떻게 구조화해 풀었는지
          시간순으로 정리했습니다.
        </p>
      </div>

      <ul className="px-0">
        {experiences.map((exp, index) => {
          const expanded = open === index;
          const panelId = `career-panel-${index}`;
          return (
            <li key={exp.company} className="border-b border-rule last:border-b-0">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(expanded ? null : index)}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 gap-y-2 px-6 py-6 text-left transition-colors hover:bg-sheet-2 md:grid-cols-[160px_minmax(0,1fr)_auto] md:px-8"
                >
                  <span className="mono col-span-2 text-doc-small leading-relaxed text-ink-3 md:col-span-1">
                    {exp.period}
                  </span>
                  <span className="flex flex-col gap-1.5">
                    <span className="text-doc-lead font-semibold tracking-tight text-ink">
                      {exp.company}
                    </span>
                    <span className="text-doc-body font-medium text-stamp">
                      {exp.position}
                    </span>
                    <span className="max-w-[68ch] text-doc-body leading-[1.75] text-ink-2">
                      {exp.description}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className={`mt-1 flex h-8 w-8 items-center justify-center rounded-lg border border-rule text-ink-2 transition-transform ${
                      expanded ? "rotate-180 border-stamp text-stamp" : ""
                    }`}
                  >
                    <ChevronIcon className="h-4 w-4" />
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                className={
                  expanded
                    ? "px-6 pb-7 md:grid md:grid-cols-[160px_minmax(0,1fr)] md:gap-6 md:px-8"
                    : "hidden"
                }
              >
                <p className="label pt-1">해결한 문제</p>
                <ul className="mt-3 space-y-3 md:mt-0">
                  {exp.achievements.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-[3px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border border-rule text-stamp">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span className="text-doc-body leading-[1.75] text-ink-2">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}
