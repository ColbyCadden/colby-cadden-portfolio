import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, projects } from "@/data/projects";
import { getCaseStudy } from "@/data/case-studies/registry";
import { CaseStudyPage } from "@/components/projects/case-study/CaseStudyPage";
import { PortfolioProjectPage } from "@/components/projects/PortfolioProjectPage";
import { HackathonsProjectPage } from "@/components/projects/HackathonsProjectPage";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title}, Colby Cadden`,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const caseStudy = getCaseStudy(slug);
  if (caseStudy) return <CaseStudyPage content={caseStudy} />;
  if (project.home.layout === "hackathon") return <HackathonsProjectPage project={project} />;
  return <PortfolioProjectPage project={project} />;
}
