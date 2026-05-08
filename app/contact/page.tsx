import ContactSection from "@/components/ContactSection";
import FadeIn from "@/components/FadeIn";
import { getHeroSlides, getCompanyInfo } from '@/lib/data-service';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Nguyen Minh Khang - Liên Hệ Tư Vấn Thiết Kế Xây Dựng & Báo Giá TP.HCM",
  description: "Nguyen Minh Khang - Liên hệ để được tư vấn miễn phí về thiết kế xây dựng, báo giá chi phí thiết kế nhà phố. Hotline 24/7 tại TP.HCM.",
  keywords: ["Nguyen Minh Khang", "liên hệ Nguyen Minh Khang", "công ty Nguyen Minh Khang", "tư vấn thiết kế xây dựng", "báo giá xây dựng", "chi phí thiết kế nhà phố"],
  openGraph: {
    title: "Nguyen Minh Khang - Liên Hệ Tư Vấn Thiết Kế Xây Dựng",
    description: "Liên hệ Nguyen Minh Khang để được tư vấn miễn phí về thiết kế và thi công xây dựng",
  },
};

export const revalidate = 1800; // Revalidate every 30 minutes

export default async function ContactPage() {
  const [heroSlides, companyInfo] = await Promise.all([
    getHeroSlides('contact'),
    getCompanyInfo()
  ]);

  return (
    <FadeIn>
      <section className="w-full bg-linear-to-b flex items-center justify-center relative h-auto md:h-screen xl:h-auto overflow-hidden pb-12 pt-12 md:pt-20 2xl:pt-36">
        <div className="absolute inset-0 -z-10">
          {heroSlides.length > 0 && heroSlides[0].video ? (
            <video className="w-full h-full object-cover" src={heroSlides[0].video} autoPlay loop muted playsInline />
          ) : heroSlides.length > 0 && heroSlides[0].image ? (
            <img src={heroSlides[0].image || '/images/page/image-not-found.jpg'} alt={heroSlides[0].title} className="w-full h-full object-cover" />
          ) : (
            <video className="w-full h-full object-cover" src="/videos/contact-video.mp4" autoPlay loop muted playsInline />
          )}
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="w-full z-10">
          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>
    </FadeIn>
  );
}
