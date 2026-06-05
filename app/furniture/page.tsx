import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import FadeIn from "@/components/FadeIn";
import {
  getInteriorStyles,
  getHeroSlides,
  getCompanyInfo,
} from "@/lib/data-service";

import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title:
    "Nguyen Minh Khang - Thiết Kế Nội Thất Hiện Đại | Đa Dạng Phong Cách TP.HCM",
  description:
    "Nguyen Minh Khang - Thiết kế nội thất hiện đại, tối giản, cổ điển, Scandinavian.",
};

export const revalidate = 1800;

export default async function FurniturePage() {
  const [interiorStyles, heroSlides, companyInfo] = await Promise.all([
    getInteriorStyles(),
    getHeroSlides("furniture"),
    getCompanyInfo(),
  ]);

  const hero = heroSlides?.[0];

  return (
    <main className="bg-white overflow-hidden">
      <FadeIn>
        {/* HERO SECTION */}
        <section className="relative h-screen w-full">
          <Image
            src={hero?.image || "/images/page/overlay-noithat.jpg"}
            alt="Interior Hero"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/60"></div>

          <div className="relative z-10 flex h-full items-center">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
              <div className="max-w-4xl">
                <p className="uppercase tracking-[6px] text-gray-300 text-sm mb-6">
                  Interior Design & Construction
                </p>

                <h1 className="text-white text-5xl md:text-7xl font-light leading-tight tracking-tight">
                  {hero?.title || "Thiết Kế Nội Thất Đẳng Cấp"}
                </h1>

                <div className="w-32 h-[2px] bg-white my-8"></div>

                <p className="text-gray-200 text-lg md:text-xl leading-relaxed max-w-2xl">
                  {hero?.description ||
                    "Kiến tạo không gian sống hiện đại với phong cách thiết kế tối giản và sang trọng."}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 left-10 z-20">
            <div className="flex items-center gap-3 text-white">
              <div className="w-16 h-[1px] bg-white"></div>

              <span className="uppercase text-xs tracking-[4px]">
                Scroll Down
              </span>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="py-24 lg:py-36 bg-[#f5f5f3]">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <p className="text-sm tracking-[5px] uppercase text-gray-500 mb-5">
                  About Us
                </p>

                <h2 className="text-4xl lg:text-6xl font-light text-[#111] leading-tight mb-8">
                  Không gian sống mang dấu ấn kiến trúc hiện đại
                </h2>

                <p className="text-gray-600 leading-8 text-lg">
                  Chúng tôi chuyên thiết kế và thi công nội thất cao cấp,
                  tạo nên những không gian sống hiện đại, tinh tế và đầy cảm hứng.
                </p>
              </div>

              <div className="relative h-[600px] overflow-hidden">
                <Image
                  src="/images/page/overlay-noithat.jpg"
                  alt="Interior"
                  fill
                  className="object-cover hover:scale-105 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </section>

        {/* INTERIOR STYLES */}
        <section className="bg-white py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-20">
              <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-5">
                Interior Styles
              </p>

              <h2 className="text-4xl lg:text-6xl font-light text-[#111] max-w-4xl leading-tight">
                Đa dạng phong cách nội thất cao cấp
              </h2>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
              {interiorStyles.map((item, index) => (
                <Link
                  key={item.id}
                  href={`/furniture/${item.slug}`}
                  className={`group block ${
                    index % 2 === 1 ? "xl:translate-y-20" : ""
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

        {/* CONTACT */}
        <section className="bg-[#111111] py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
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
        <section className="bg-[#f7f7f7] py-24">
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
      </FadeIn>
    </main>
  );
}