import ProjectsClient from '../ProjectsClient';
import { getProjects, getProjectCategories } from '@/lib/data-service';

export const revalidate = 1800;

export default async function CategoryIndexPage() {
  const [projects, categories] = await Promise.all([
    getProjects(),
    getProjectCategories(),
  ]);

  return (
    <main className="min-h-screen bg-white">
      <ProjectsClient initialProjects={projects} categories={categories} isCategoryPage />
    </main>
  );
}
