import { getHeroSlides, getInteriorStyles, getArchitectureTypes, getCompanyInfo } from '@/lib/data-service';
import HomeClient from './HomeClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://nmkarch.com',
  },
};

export const dynamic = 'force-dynamic'; // Force dynamic rendering
export const revalidate = 0; // Disable caching during build

export default async function HomePage() {
  const [heroSlides, interiorStyles, architectureTypes, companyInfo] = await Promise.all([
    getHeroSlides('home'),
    getInteriorStyles(),
    getArchitectureTypes(),
    getCompanyInfo(),
  ]);

  return (
    <HomeClient heroSlides={heroSlides} interiorStyles={interiorStyles} architectureTypes={architectureTypes} companyInfo={companyInfo} />
  );
}
