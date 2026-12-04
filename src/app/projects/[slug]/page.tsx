import { notFound } from "next/navigation";
import { ResearchProjectArticle } from "@/components/research/research-project-article";
import { getProjectBySlug, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const Content = await getProjectContent(slug);

  if (!project || !Content) notFound();

  return <ResearchProjectArticle project={project} Content={Content} />;
}

async function getProjectContent(slug: string) {
  switch (slug) {
    case "neurojscc-ldpc":
      return (await import("@/content/projects/neurojscc-ldpc.mdx")).default;
    case "co2-fem-simulator":
      return (await import("@/content/projects/co2-fem-simulator.mdx")).default;
    default:
      return null;
  }
}
