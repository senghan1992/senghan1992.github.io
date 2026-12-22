import { EditorialSpread } from "@/app/_components/portfolio/editorial-spread";
import { CareerRegister } from "@/app/_components/portfolio/career-register";
import { ClosingSheet } from "@/app/_components/portfolio/closing-sheet";
import portfolioData from "@/data/portfolio.json";

export default function Index() {
  const { profile, experience, projects, education } = portfolioData;

  return (
    <main className="min-h-screen bg-paper">
      <div className="mx-auto max-w-[1440px] border-x border-rule">
        <EditorialSpread profile={profile} projects={projects} />
        <CareerRegister
          experiences={experience}
          education={education}
          profileImage={profile.profileImage}
        />
        <ClosingSheet
          email={profile.email}
          github={profile.github}
          linkedin={profile.linkedin}
        />
      </div>
    </main>
  );
}
