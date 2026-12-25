import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ProjectPage } from "@/components/projects/ProjectPage";
import { getProjectBySlug, projects } from "@/data/projects";
import { getStory } from "@/data/stories";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title}, Colby Cadden`,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  return <ProjectPage story={story} />;
}
