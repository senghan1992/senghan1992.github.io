import { Container } from "@/components/container";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import portfolioData from "@/data/portfolio.json";

export default function Index() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[100px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/10 blur-[100px] animate-blob animation-delay-2000" />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] rounded-full bg-purple-500/10 blur-[100px] animate-blob animation-delay-4000" />
      </div>

      <div className="relative z-10">
        <Container>
          <Hero
            name={portfolioData.profile.name}
            title={portfolioData.profile.title}
            bio={portfolioData.profile.bio}
            profileImage={portfolioData.profile.profileImage}
            email={portfolioData.profile.email}
            github={portfolioData.profile.github}
            linkedin={portfolioData.profile.linkedin}
          />

          <div className="space-y-32 pb-32">
            <About
              description={portfolioData.about.description}
              highlights={portfolioData.about.highlights}
            />

            <Experience experiences={portfolioData.experience} />

            <Skills skills={portfolioData.skills} />

            <Projects projects={portfolioData.projects} />

            <Contact
              email={portfolioData.profile.email}
              github={portfolioData.profile.github}
              linkedin={portfolioData.profile.linkedin}
            />
          </div>
        </Container>
      </div>
    </main>
  );
}
