import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Container from "@/app/_components/container";
import { ProjectDetail } from "@/app/_components/portfolio/project-detail";
import portfolioData from "@/data/portfolio.json";

const SLUG = "clavis-pass";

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

export default function ClavisPassPage() {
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
        <nav
          aria-label="Clavis Pass 법적 문서"
          className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 border-t border-rule py-6"
        >
          <Link
            href="/clavis-pass/privacy.html"
            className="text-doc-small font-medium text-ink-2 underline-offset-4 transition-colors hover:text-stamp hover:underline"
          >
            개인정보처리방침
          </Link>
          <Link
            href="/clavis-pass/terms.html"
            className="text-doc-small font-medium text-ink-2 underline-offset-4 transition-colors hover:text-stamp hover:underline"
          >
            서비스 약관
          </Link>
        </nav>
      </Container>
    </main>
  );
}
