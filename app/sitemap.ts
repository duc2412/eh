import { getProjects, getNews, getInteriorStyles, getArchitectureTypes } from '@/lib/data-service';

const BASE_URL = 'https://nmkarch.com';

export default async function sitemap() {
  // Static routes
  const staticRoutes = [
    '',
    '/introduction',
    '/projects',
    '/furniture',
    '/construction',
    '/news',
    '/contact',
  ].map(route => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic project routes
  const projects = await getProjects();
  const projectRoutes = projects.map(project => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Dynamic news routes
  const news = await getNews();
  const newsRoutes = news.map(article => ({
    url: `${BASE_URL}/news/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // Interior styles routes
  const interiorStyles = await getInteriorStyles();
  const interiorRoutes = interiorStyles.map(style => ({
    url: `${BASE_URL}/furniture/${style.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // Architecture types routes
  const architectureTypes = await getArchitectureTypes();
  const architectureRoutes = architectureTypes.map(type => ({
    url: `${BASE_URL}/construction/${type.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...newsRoutes,
    ...interiorRoutes,
    ...architectureRoutes,
  ];
}
