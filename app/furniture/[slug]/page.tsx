import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import ConstructionFurnitureSection from "@/components/ConstructionFurnitureSection";
import FadeIn from "@/components/FadeIn";

import {
  getInteriorStyles,
  getInteriorStyleBySlug,
  getCompanyInfo,
} from "@/lib/data-service";

import { ArrowUpRight } from "lucide-react";

interface PageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 1800;
export const dynamic = "force-dynamic";
export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;

  const style = await getInteriorStyleBySlug(slug);

  if (!style) {
    return {
      title: "Không tìm thấy",
    };
  }

  return {
    title: `Nguyen Minh Khang - Thiết Kế Nội Thất ${style.name} Chuyên Nghiệp`,
    description: `Thiết kế nội thất ${style.name.toLowerCase()} hiện đại và cao cấp tại TP.HCM.`,
  };
}

export default async function FurnitureDetailPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const [currentStyle, allStyles, companyInfo] = await Promise.all([
    getInteriorStyleBySlug(slug),
    getInteriorStyles(),
    getCompanyInfo(),
  ]);

  if (!currentStyle) {
    notFound();
  }

  const otherStyles = allStyles.filter(
    (s) => s.slug !== slug
  );

  return (
    <main className="bg-white overflow-hidden">
      <FadeIn>
        {/* HERO */}
        <section className="relative h-screen w-full">
          <Image
            src={
              currentStyle.image ||
              "/images/page/image-not-found.jpg"
            }
            alt={currentStyle.name}
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/60"></div>

          <div className="relative z-10 flex items-center h-full">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
              <div className="max-w-4xl">
                <p className="uppercase tracking-[6px] text-gray-300 text-sm mb-6">
                  Interior Design
                </p>

                <h1 className="text-white text-5xl md:text-7xl font-light leading-tight">
                  Nội thất {currentStyle.name}
                </h1>

                <div className="w-32 h-[2px] bg-white my-8"></div>

                <p className="text-gray-200 text-lg md:text-xl leading-relaxed max-w-2xl">
                  Thiết kế không gian sống hiện đại,
                  tinh tế và mang đậm dấu ấn kiến trúc.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECT SECTION */}
        <section className="py-24 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-20">
              <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-5">
                Featured Projects
              </p>

              <h2 className="text-4xl lg:text-6xl font-light text-[#111] leading-tight max-w-4xl">
                Không gian nội thất đẳng cấp và hiện đại
              </h2>
            </div>

            <ConstructionFurnitureSection
              interiorStyleId={currentStyle.id}
            />
          </div>
        </section>
      </FadeIn>

      {/* OTHER STYLES */}
      <FadeIn delay={100}>
        <section className="bg-[#f7f7f7] py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-20">
              <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-5">
                Other Styles
              </p>

              <h2 className="text-4xl lg:text-6xl font-light text-[#111] leading-tight">
                Các phong cách nội thất khác
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
              {otherStyles.map((item, index) => (
                <Link
                  key={item.id}
                  href={`/furniture/${item.slug}`}
                  className={`group block ${
                    index % 2 === 1
                      ? "xl:translate-y-20"
                      : ""
                  }`}
                >
                  <div className="relative overflow-hidden">
                    <div className="relative h-[500px]">
                      <Image
                        src={
                          item.image ||
                          "/images/page/image-not-found.jpg"
                        }
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-all duration-700"
                      />

                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500"></div>
                    </div>

                    <div className="absolute top-6 left-6">
                      <span className="text-white text-sm tracking-[3px]">
                        0{item.order}
                      </span>
                    </div>
                  </div>

                  <div className="pt-8 flex items-center justify-between border-b border-gray-200 pb-6">
                    <div>
                      <h3 className="text-2xl text-[#111] font-light mb-2">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-sm uppercase tracking-[3px]">
                        Interior Design
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-300">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>

      {/* CONTACT */}
      <section className="relative py-24 bg-[#111111] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/page/quy-trinh-background.jpg"
            alt="Background"
            fill
            className="object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="uppercase tracking-[5px] text-gray-400 text-sm mb-5">
              Contact
            </p>

            <h2 className="text-4xl lg:text-6xl text-white font-light leading-tight max-w-4xl">
              Đồng hành cùng bạn kiến tạo không gian sống đẳng cấp
            </h2>
          </div>

          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>

      {/* NEWS */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-5">
              News & Insights
            </p>

            <h2 className="text-4xl lg:text-6xl font-light text-[#111]">
              Tin tức & xu hướng nội thất
            </h2>
          </div>

          <NewsSection />
        </div>
      </section>
    </main>
  );
}