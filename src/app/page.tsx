import { Masthead } from "@/app/_components/portfolio/masthead";
import { TitleBlock } from "@/app/_components/portfolio/title-block";
import { PipelineSheet } from "@/app/_components/portfolio/pipeline-sheet";
import { CareerRegister } from "@/app/_components/portfolio/career-register";
import { ProjectSheets } from "@/app/_components/portfolio/project-sheets";
import {
  ClosingSheet,
  DocumentFooter,
} from "@/app/_components/portfolio/closing-sheet";
import portfolioData from "@/data/portfolio.json";

export default function Index() {
  const { profile, experience, projects } = portfolioData;

  return (
    <div className="min-h-screen bg-paper">
      <Masthead />
      <main className="relative">
        <div
          aria-hidden
          className="ground-grid pointer-events-none absolute inset-0"
        />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-24 pt-8 md:px-10 md:pt-12">
          <div className="flex flex-col gap-8 md:gap-10">
            <TitleBlock profile={profile} />
            <PipelineSheet />
            <ProjectSheets projects={projects} />
            <CareerRegister experiences={experience} />
            <ClosingSheet
              email={profile.email}
              github={profile.github}
              linkedin={profile.linkedin}
            />
          </div>
          <DocumentFooter />
        </div>
      </main>
    </div>
  );
}
