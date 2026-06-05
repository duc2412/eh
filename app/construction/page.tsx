import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import FadeIn from "@/components/FadeIn";
import { getArchitectureTypes, getHeroSlides, getCompanyInfo } from "@/lib/data-service";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Nguyen Minh Khang - Thiết Kế Kiến Trúc Nhà Phố | Biệt Thự Hiện Đại TP.HCM",
  description:
    "Nguyen Minh Khang - Thiết kế kiến trúc nhà phố, biệt thự, nhà hiện đại. Công ty thiết kế và thi công xây dựng trọn gói chuyên nghiệp tại TP.HCM.",
  keywords: [
    "Nguyen Minh Khang",
    "thiết kế kiến trúc Nguyen Minh Khang",
    "xây dựng Nguyen Minh Khang",
    "thiết kế nhà phố",
    "thiết kế biệt thự",
    "thi công xây dựng trọn gói",
  ],
  openGraph: {
    title: "Nguyen Minh Khang - Thiết Kế Kiến Trúc Nhà Phố",
    description:
      "Thiết kế và thi công xây dựng bởi Nguyen Minh Khang tại TP.HCM",
  },
};

export const revalidate = 1800; // Revalidate every 30 minutes

export default async function ConstructionPage() {
  const [architectureTypes, heroSlides, companyInfo] = await Promise.all([
    getArchitectureTypes(),
    getHeroSlides("construction"),
    getCompanyInfo(),
  ]);

  const hero = heroSlides[0];

  return (
    <main className="min-h-screen bg-white">
      <FadeIn>
        {/* HERO SECTION */}
        <section className="relative min-h-screen overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0">
            {hero?.image ? (
              <Image
                src={hero.image}
                alt={hero.title || "Construction Hero"}
                fill
                priority
                className="object-cover"
              />
            ) : (
              <Image
                src="/images/page/overlay-kientruc.jpg"
                alt="Construction Hero"
                fill
                priority
                className="object-cover"
              />
            )}

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/70" />

            {/* Bottom Gradient */}
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/80 to-transparent" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 xl:px-0 min-h-screen flex flex-col justify-center">
            <div className="max-w-5xl pt-20">
              <p className="text-sm md:text-base uppercase tracking-[0.45em] text-gray-300 font-medium mb-6">
                Nguyen Minh Khang Construction
              </p>

              <h1 className="text-4xl md:text-6xl xl:text-7xl font-bold uppercase tracking-tight leading-tight text-white mb-8">
                {hero?.title || "Kiến Trúc"}
              </h1>

              <div className="w-28 h-1 bg-white mb-8" />

              {hero?.subtitle && (
                <p className="text-xl md:text-2xl italic text-gray-200 mb-6 max-w-4xl leading-relaxed">
                  {hero.subtitle}
                </p>
              )}

              {hero?.description && (
                <p className="text-base md:text-lg xl:text-xl text-gray-200 leading-9 max-w-4xl">
                  {hero.description}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* ARCHITECTURE TYPES SECTION */}
        <section className="bg-white py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-6 xl:px-0">
            {/* Section Header */}
            <div className="mb-16 md:mb-20">
              <p className="text-sm uppercase tracking-[0.35em] text-gray-400 font-medium mb-3">
                Iconic Projects Style
              </p>

              <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold uppercase tracking-tight leading-tight text-[#1a2540] mb-6">
                Loại Kiến Trúc
              </h2>

              <div className="w-24 h-1 bg-[#1a2540] mb-6" />

              <p className="max-w-4xl text-gray-600 text-base md:text-lg leading-8">
                Khám phá các phong cách thiết kế kiến trúc hiện đại, nhà phố,
                biệt thự và công trình cao cấp do Nguyen Minh Khang thực hiện.
              </p>
            </div>

            {/* Grid */}
            {architectureTypes.length === 0 ? (
              <div className="text-center py-24 border border-gray-200 rounded-2xl bg-gray-50">
                <h3 className="text-2xl font-bold text-[#1a2540] mb-4">
                  Không có dữ liệu
                </h3>
                <p className="text-gray-600">
                  Hiện tại chưa có loại kiến trúc nào.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 xl:gap-12">
                {architectureTypes.map((item) => (
                  <Link
                    key={item.id}
                    href={`/construction/${item.slug}`}
                    className="group block"
                  >
                    {/* Image Card */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                      <Image
                        src={
                          item.image ||
                          "/images/page/image-not-found.jpg"
                        }
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        quality={85}
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                      {/* Text on Image */}
                      <div className="absolute inset-x-0 bottom-0 p-8">
                        <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white leading-tight mb-4">
                          {item.name}
                        </h3>

                        <div className="inline-flex items-center gap-3 text-white font-semibold uppercase tracking-[0.15em] text-sm">
                          <span>Khám phá</span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="relative h-auto w-full">
          <div className="absolute inset-0">
            <div className="sticky top-0 h-screen w-full">
              <Image
                src="/images/page/quy-trinh-background.jpg"
                alt="Contact Background"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#1f2020]/75"></div>
            </div>
          </div>

          <div className="relative z-10">
            <ContactSection companyInfo={companyInfo} />
          </div>
        </section>
      </FadeIn>

      {/* NEWS SECTION */}
      <section className="w-full bg-white py-12 relative z-10">
        <NewsSection />
      </section>
    </main>
  );
}