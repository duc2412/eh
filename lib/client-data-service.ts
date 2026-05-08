// Client-side data fetching functions that call API routes
import type { InteriorStyle, ArchitectureType, CompanyInfo, ProjectCategory, Project, News } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || '';

// Simple in-memory cache
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 60000; // 1 minute

async function fetchWithCache<T>(url: string, cacheKey: string): Promise<T> {
  // Check cache first
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  const res = await fetch(url, {
    next: { revalidate: 3600 }, // Use Next.js cache
  });
  
  if (!res.ok) {
    throw new Error(`Failed to fetch ${cacheKey}`);
  }
  
  const data = await res.json();
  
  // Update cache
  cache.set(cacheKey, { data, timestamp: Date.now() });
  
  return data;
}

export async function getInteriorStyles(): Promise<InteriorStyle[]> {
  return fetchWithCache(`${API_BASE}/api/interior-styles`, 'interior-styles');
}

export async function getArchitectureTypes(): Promise<ArchitectureType[]> {
  return fetchWithCache(`${API_BASE}/api/architecture-types`, 'architecture-types');
}

export async function getCompanyInfo(): Promise<CompanyInfo> {
  return fetchWithCache(`${API_BASE}/api/company-info`, 'company-info');
}

export async function getProjectCategories(): Promise<ProjectCategory[]> {
  return fetchWithCache(`${API_BASE}/api/project-categories`, 'project-categories');
}

export async function getProjects(limit?: number): Promise<Project[]> {
  const url = limit 
    ? `${API_BASE}/api/projects?limit=${limit}` 
    : `${API_BASE}/api/projects`;
  const cacheKey = `projects${limit ? `-${limit}` : ''}`;
  return fetchWithCache(url, cacheKey);
}

export async function getNews(limit?: number): Promise<News[]> {
  const url = limit 
    ? `${API_BASE}/api/news?limit=${limit}` 
    : `${API_BASE}/api/news`;
  const cacheKey = `news${limit ? `-${limit}` : ''}`;
  return fetchWithCache(url, cacheKey);
}
