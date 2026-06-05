import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import ConstructionFurnitureSection from "@/components/ConstructionFurnitureSection";
import FadeIn from "@/components/FadeIn";
import {
  getArchitectureTypes,
  getArchitectureTypeBySlug,
  getCompanyInfo,
} from "@/lib/data-service";

interface PageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 1800;
export const dynamic = "force-dynamic";
export const dynamicParams = true;

// Metadata động theo slug
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const type = await getArchitectureTypeBySlug(slug);

  if (!type) {
    return {
      title: "Không tìm thấy",
    };
  }

  return {
    title: `Nguyen Minh Khang - Thiết Kế Kiến Trúc ${type.name} Chuyên Nghiệp TP.HCM`,
    description: `Nguyen Minh Khang - Thiết kế kiến trúc ${type.name.toLowerCase()} chuyên nghiệp, hiện đại và bền vững. Dịch vụ thiết kế và thi công xây dựng trọn gói tại TP.HCM.`,
    keywords: [
      "Nguyen Minh Khang",
      "thiết kế kiến trúc Nguyen Minh Khang",
      "xây dựng Nguyen Minh Khang",
      `thiết kế kiến trúc ${type.name.toLowerCase()}`,
      "thiết kế nhà phố",
      "thi công xây dựng trọn gói",
    ],
    openGraph: {
      title: `Nguyen Minh Khang - Thiết Kế Kiến Trúc ${type.name}`,
      description: `Thiết kế kiến trúc ${type.name.toLowerCase()} chuyên nghiệp bởi Nguyen Minh Khang`,
      images: type.image ? [{ url: type.image }] : [],
    },
  };
}

export default async function ConstructionDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const [currentType, allTypes, companyInfo] = await Promise.all([
    getArchitectureTypeBySlug(slug),
    getArchitectureTypes(),
    getCompanyInfo(),
  ]);

  if (!currentType) {
    notFound();
  }

  const otherTypes = allTypes.filter((item) => item.slug !== slug);

  return (
    <main className="min-h-screen bg-white">
      {/* HERO SECTION */}
      <FadeIn>
        <section className="relative overflow-hidden bg-white pt-20 md:pt-28 pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-6 xl:px-0">
            {/* Breadcrumb */}
            <p className="text-sm uppercase tracking-[0.35em] text-gray-400 font-medium mb-4">
              Nguyen Minh Khang Construction
            </p>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl xl:text-7xl font-bold uppercase tracking-tight leading-tight text-[#1a2540] mb-6">
              Kiến Trúc {currentType.name}
            </h1>

            {/* Divider */}
            <div className="w-28 h-1 bg-[#1a2540] mb-8"></div>

            {/* Description */}
            <p className="max-w-4xl text-gray-600 text-base md:text-lg leading-8 mb-12">
              Khám phá các thiết kế kiến trúc {currentType.name.toLowerCase()} hiện đại,
              tối ưu công năng và mang tính thẩm mỹ cao do Nguyen Minh Khang
              thực hiện.
            </p>

            {/* Main Content */}
            <div className="mt-8">
              <ConstructionFurnitureSection
                architectureTypeId={currentType.id}
              />
            </div>
          </div>
        </section>
      </FadeIn>

      {/* OTHER ARCHITECTURE TYPES */}
      <FadeIn delay={100}>
        <section className="bg-white pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-6 xl:px-0">
            {/* Section Header */}
            <div className="mb-14 md:mb-20">
              <p className="text-sm uppercase tracking-[0.35em] text-gray-400 font-medium mb-3">
                Related Architecture Types
              </p>

              <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold uppercase tracking-tight leading-tight text-[#1a2540] mb-6">
                Các Kiến Trúc Khác
              </h2>

              <div className="w-24 h-1 bg-[#1a2540] mb-6"></div>

              <p className="max-w-4xl text-gray-600 text-base md:text-lg leading-8">
                Khám phá thêm các phong cách thiết kế kiến trúc đa dạng và đẳng
                cấp của Nguyen Minh Khang.
              </p>
            </div>

            {/* Grid Cards */}
            {otherTypes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 xl:gap-12">
                {otherTypes.map((item) => (
                  <Link
                    key={item.id}
                    href={`/construction/${item.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                      {/* Image */}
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

                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                      {/* Content */}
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
      </FadeIn>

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

      {/* NEWS SECTION */}
      <section className="w-full bg-white py-12 relative z-10">
        <NewsSection />
      </section>
    </main>
  );
}