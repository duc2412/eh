import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import FadeIn from "@/components/FadeIn";
import { GiClick } from "react-icons/gi";
import { getArchitectureTypes, getHeroSlides, getCompanyInfo } from "@/lib/data-service";
import Image from "next/image";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Nguyen Minh Khang - Thiết Kế Kiến Trúc Nhà Phố | Biệt Thự Hiện Đại TP.HCM",
  description: "Nguyen Minh Khang - Thiết kế kiến trúc nhà phố, biệt thự, nhà hiện đại. Công ty thiết kế và thi công xây dựng trọn gói chuyên nghiệp tại TP.HCM.",
  keywords: ["Nguyen Minh Khang", "thiết kế kiến trúc Nguyen Minh Khang", "xây dựng Nguyen Minh Khang", "thiết kế nhà phố", "thiết kế biệt thự", "thi công xây dựng trọn gói"],
  openGraph: {
    title: "Nguyen Minh Khang - Thiết Kế Kiến Trúc Nhà Phố",
    description: "Thiết kế và thi công xây dựng bởi Nguyen Minh Khang tại TP.HCM",
  },
};

export const revalidate = 1800; // Revalidate every 30 minutes

export default async function ConstructionPage() {
  const [architectureTypes, heroSlides, companyInfo] = await Promise.all([
    getArchitectureTypes(),
    getHeroSlides('construction'),
    getCompanyInfo()
  ]);

  return (
    <main className="min-h-screen">
      <FadeIn>
        <section className="w-full bg-linear-to-b from-gray-800 to-gray-900 relative">
          <div className="absolute inset-0">
            <div className="sticky top-0 h-screen w-full">
              {heroSlides.length > 0 && heroSlides[0].image ? (
                <Image src={heroSlides[0].image || '/images/page/image-not-found.jpg'} alt="overlay-image" fill className="object-cover" priority />
              ) : (
                <Image src="/images/page/overlay-kientruc.jpg" alt="overlay-image" fill className="object-cover" priority />
              )}
              <div className="absolute inset-0 bg-[#1f2020]/75"></div>
            </div>
          </div>

          {heroSlides.length > 0 && (
            <div className="relative z-10 flex flex-col items-center justify-center px-6 md:px-4 text-center pt-46">
              <h2 className="text-xl md:text-2xl font-bold text-white mb-4 leading-10">{heroSlides[0].title}</h2>
              {heroSlides[0].subtitle && (
                <h3 className="text-lg text-white italic max-w-3xl pb-4">{heroSlides[0].subtitle}</h3>
              )}
              <div className='w-[300px] h-px rounded-full bg-white'></div>
              {heroSlides[0].description && (
                <p className="max-w-3xl 2xl:max-w-4xl mt-4 text-gray-100 text-lg leading-relaxed">{heroSlides[0].description}</p>
              )}
            </div>
          )}

          <div className="relative z-10 h-full flex flex-col items-center justify-end pb-10 text-center">
            {architectureTypes.length === 0 ? (
              <div className="w-full py-20 text-center">
                <p className="text-xl text-white">Không có dữ liệu</p>
                <p className="mt-2 text-gray-300">Hiện tại chưa có loại kiến trúc nào.</p>
              </div>
            ) : (
              <div className="w-full h-full grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 border-y border-white mt-20">
                {architectureTypes.map((item, idx) => (
                  <a key={item.id} href={`/construction/${item.slug}`} className="group border-r border-white h-full p-3 flex flex-col items-start justify-start gap-2 cursor-pointer">
                    <div className="w-full overflow-hidden flex items-center justify-center h-[55vh] lg:h-[60vh] relative">
                      <Image src={item.image || '/images/page/image-not-found.jpg'} alt={item.name} fill className="object-cover group-hover:scale-105 transition-all duration-300" sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 16vw" quality={75} />
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white rounded-full p-3 bg-[#1a2540] text-xl" style={{ animation: 'scaleUpDown 1.1s ease-in-out infinite' }}><GiClick /></span>
                      </div>
                    </div>
                    <h3 className={`text-gray-200 w-full text-center text-xl xl:text-lg 2xl:text-2xl italic font-semibold`}>{item.name}</h3>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="relative z-10">
            <ContactSection companyInfo={companyInfo} />
          </div>
        </section>
      </FadeIn>

      <section className="w-full bg-white py-12 relative z-10">
        <NewsSection />
      </section>
    </main>
  );
}
