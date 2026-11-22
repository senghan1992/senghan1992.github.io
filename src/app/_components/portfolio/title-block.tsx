import Image from "next/image";
import { GithubIcon, LinkedinIcon, MailIcon } from "./icons";

interface TitleBlockProps {
  profile: {
    name: string;
    title: string;
    bio: string;
    email: string;
    github: string;
    linkedin: string;
    profileImage: string;
  };
}

const META: { label: string; value: string }[] = [
  { label: "현직", value: "LG전자 · Data / AI Platform Engineer" },
  { label: "경력", value: "2019.04 – 현재 (창업 · 백엔드 · 플랫폼)" },
  { label: "포지션", value: "기획 · UI/UX · 풀스택 · Data/AI 올라운더" },
  { label: "학력", value: "고려대학교 컴퓨터공학 석사" },
];

const SUMMARY = [
  {
    key: "WHAT I'VE DONE",
    label: "해온 일",
    text: "창업 멤버로 모바일·웹·백엔드를 직접 만들었고, 현재는 보안이 엄격한 사내 환경에서 데이터 자동화와 AI Agent 플랫폼을 설계·운영합니다.",
  },
  {
    key: "WHAT I CAN DO",
    label: "할 수 있는 일",
    text: "서비스 기획과 UI/UX 설계부터 프론트·앱, 백엔드, 데이터 파이프라인, AI 워크플로우까지 끊김 없이 혼자서도 끝까지 완성합니다.",
  },
  {
    key: "WHAT I WANT",
    label: "하고 싶은 일",
    text: "단순 구현보다 사용자의 진짜 병목을 찾고, 기획과 UI/UX, 데이터와 AI가 자연스럽게 맞물리는 제품을 만들고 싶습니다.",
  },
];

export function TitleBlock({ profile }: TitleBlockProps) {
  return (
    <section id="overview" className="scroll-mt-24">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule shadow-sheet lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-between gap-8 bg-sheet p-7 md:p-10">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h1 className="text-[clamp(2.5rem,5vw,3.8rem)] font-extrabold leading-[1.04] tracking-tightest text-ink">
                {profile.name}
              </h1>
              <span className="font-display text-doc-small font-semibold uppercase tracking-[0.14em] text-stamp">
                All-Rounder Engineer
              </span>
            </div>

            <p className="max-w-[28em] text-doc-lead font-semibold leading-[1.55] tracking-tight text-ink md:text-doc-title">
              기획과 UI/UX부터 데이터·AI 파이프라인까지, 문제를 끝까지 푸는
              올라운더 개발자입니다.
            </p>
          </div>

          <dl className="divide-y divide-rule/70 border-y border-rule">
            {SUMMARY.map((item) => (
              <div
                key={item.label}
                className="grid gap-x-5 gap-y-1.5 py-4 sm:grid-cols-[108px_minmax(0,1fr)]"
              >
                <dt className="pt-0.5 text-doc-small font-semibold text-stamp">
                  {item.label}
                </dt>
                <dd className="text-doc-body leading-[1.75] text-ink-2">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-stamp px-5 py-3 text-doc-body font-semibold text-white transition-colors hover:bg-stamp/90"
            >
              <MailIcon className="h-4 w-4" />
              이메일로 연락
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-rule px-4 py-3 text-doc-body font-medium text-ink transition-colors hover:border-ink hover:bg-sheet-2"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-rule px-4 py-3 text-doc-body font-medium text-ink transition-colors hover:border-ink hover:bg-sheet-2"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}?subject=${encodeURIComponent("이력서 요청")}`}
              className="inline-flex items-center gap-2 px-1 py-3 text-doc-body font-medium text-ink-2 underline-offset-4 transition-colors hover:text-stamp hover:underline"
            >
              이력서 요청
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-8 bg-sheet-2 p-7 md:p-10">
          <figure className="flex items-start gap-5">
            <div className="relative h-[168px] w-[126px] shrink-0 overflow-hidden rounded-xl border border-rule bg-sheet">
              <Image
                src={profile.profileImage}
                alt={`${profile.name} 프로필 사진`}
                fill
                sizes="126px"
                className="object-cover object-[50%_22%]"
                priority
              />
            </div>
            <figcaption className="pt-1 text-doc-small leading-[1.8] text-ink-3">
              <span className="block font-semibold text-ink">
                {profile.name}
              </span>
              <span className="block">{profile.title}</span>
              <span>서울 · 대한민국</span>
            </figcaption>
          </figure>

          <dl className="border-t border-rule">
            {META.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[80px_minmax(0,1fr)] gap-3 border-b border-rule/70 py-3.5 last:border-b-0"
              >
                <dt className="label pt-0.5">{row.label}</dt>
                <dd className="text-doc-body leading-relaxed text-ink-2">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
