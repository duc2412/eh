import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import NewsClient from "./NewsClient";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import { getNews, getHeroSlides, getCompanyInfo } from '@/lib/data-service';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Nguyen Minh Khang - Tin Tức Kiến Trúc & Xây Dựng | Xu Hướng Thiết Kế 2026",
  description: "Nguyen Minh Khang - Cập nhật tin tức mới nhất về kiến trúc, xây dựng, xu hướng thiết kế nhà hiện đại, nhà phố. Chia sẻ kiến thức chuyên sâu từ chuyên gia.",
  keywords: ["Nguyen Minh Khang", "tin tức Nguyen Minh Khang", "tin tức kiến trúc", "tin tức xây dựng", "xu hướng thiết kế", "kiến thức xây dựng"],
  openGraph: {
    title: "Nguyen Minh Khang - Tin Tức Kiến Trúc & Xây Dựng",
    description: "Cập nhật tin tức và xu hướng thiết kế từ Nguyen Minh Khang",
  },
};

export const revalidate = 1800;

export default async function NewsPage() {
  const [news, heroSlides, companyInfo] = await Promise.all([
    getNews(),
    getHeroSlides('news'),
    getCompanyInfo()
  ]);

  return (
    <main className="min-h-screen">
      <FadeIn>
        {heroSlides.length > 0 && <HeroSection slides={heroSlides} />}
      </FadeIn>

      <NewsClient initialNews={news} />

      <section className="relative h-auto mb-12 w-full">
        <div className="absolute inset-0">
          <div className="sticky top-0 h-screen w-full">
            <Image src="/images/page/quy-trinh-background.jpg" alt="overlay-image" fill className="object-cover" />
            <div className="absolute inset-0 bg-[#1f2020]/75"></div>
          </div>
        </div>

        <div className="relative z-10">
          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>
    </main >
  );
}
