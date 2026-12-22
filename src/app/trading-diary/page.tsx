import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/app/_components/container";
import { ProjectDetail } from "@/app/_components/portfolio/project-detail";
import portfolioData from "@/data/portfolio.json";

const SLUG = "trading-diary";

function getProject() {
  const project = portfolioData.projects.find((p) => p.slug === SLUG);
  if (!project || !("url" in project)) return undefined;
  return project;
}

export async function generateMetadata(): Promise<Metadata> {
  const project = getProject();

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} - Portfolio`,
    description: project.description,
  };
}

export default function TradingDiaryPage() {
  const project = getProject();

  if (!project) {
    notFound();
  }

  return (
    <main>
      <Container>
        <ProjectDetail
          slug={project.slug}
          title={project.title}
          description={project.description}
          image={project.image}
          tags={project.tags}
          links={project.links}
          featured={project.featured}
          fullDescription={project.fullDescription}
          duration={project.duration}
          role={project.role}
          challenges={project.challenges}
          solutions={project.solutions}
          features={project.features}
          techStack={project.techStack}
          screenshots={project.screenshots}
          repoNote={"repoNote" in project ? project.repoNote : undefined}
        />
      </Container>
    </main>
  );
}
