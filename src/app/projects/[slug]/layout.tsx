import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PROJECT_CASE_STUDIES,
  getProjectBySlug,
} from "@/data/projects";

export function generateStaticParams() {
  return PROJECT_CASE_STUDIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      images: "/opengraph-image",
      title: `${project.title} | Sarathy.me`,
      description: project.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Sarathy.me`,
      description: project.summary,
    },
  };
}

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  return <>{children}</>;
}
