import { notFound } from 'next/navigation';
import ProjectsClient from '../../ProjectsClient';
import { getProjects, getProjectCategories } from '@/lib/data-service';

interface CategoryPageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

export const revalidate = 1800;

export default async function CategoryProjectsPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const [projects, categories] = await Promise.all([
    getProjects(),
    getProjectCategories(),
  ]);

  const filteredProjects = projects.filter((project) => project.category?.slug === slug);

  if (!filteredProjects.length && !categories.some((category) => category.slug === slug)) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <ProjectsClient initialProjects={filteredProjects} categories={categories} initialCategory={slug} isCategoryPage />
    </main>
  );
}
