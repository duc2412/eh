import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import HeroSection from "@/components/HeroSection";
import FadeIn from "@/components/FadeIn";
import ProjectsClient from "./ProjectsClient";
import { getProjects, getProjectCategories, getHeroSlides, getCompanyInfo } from '@/lib/data-service';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Nguyen Minh Khang - Dự Án Thiết Kế Xây Dựng Trọn Gói | Nhà Phố, Biệt Thự TP.HCM",
  description: "Nguyen Minh Khang - Khám phá các dự án thiết kế nhà phố, biệt thự, nhà hiện đại đã hoàn thành. Thi công xây dựng trọn gói chất lượng cao tại TP.HCM.",
  keywords: ["Nguyen Minh Khang", "dự án Nguyen Minh Khang", "thiết kế xây dựng Nguyen Minh Khang", "dự án thiết kế xây dựng", "thiết kế nhà phố", "thi công xây dựng trọn gói"],
  openGraph: {
    title: "Nguyen Minh Khang - Dự Án Thiết Kế Xây Dựng Trọn Gói",
    description: "Dự án thiết kế và thi công xây dựng của Nguyen Minh Khang tại TP.HCM",
  },
};

export const revalidate = 1800;

export default async function ProjectsPage() {
  const [projects, categories, heroSlides, companyInfo] = await Promise.all([
    getProjects(),
    getProjectCategories(),
    getHeroSlides('projects'),
    getCompanyInfo()
  ]);

  return (
    <main className="min-h-screen">
      <FadeIn>
        {heroSlides.length > 0 && <HeroSection slides={heroSlides} />}
      </FadeIn>

      <ProjectsClient initialProjects={projects} categories={categories} />

      <section className="relative h-auto mb-12 w-full">
        <div className="absolute inset-0">
          <div className="sticky top-0 h-screen w-full">
            <img src="/images/page/quy-trinh-background.jpg" alt="Dự án thiết kế xây dựng trọn gói" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#1f2020]/75"></div>
          </div>
        </div>

        <div className="relative z-10">
          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>

      <section className="w-full bg-white py-6 md:py-12 relative z-10">
        <NewsSection />
      </section>
    </main >
  );
}
