"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import ConstructionFurnitureSection from "@/components/ConstructionFurnitureSection";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";
import type { CompanyInfo, InteriorStyle } from "@/types";

interface FurnitureDetailContentProps {
  currentStyle: InteriorStyle;
  otherStyles: InteriorStyle[];
  companyInfo: CompanyInfo;
}

export default function FurnitureDetailContent({ currentStyle, otherStyles, companyInfo }: FurnitureDetailContentProps) {
  const { t } = useLanguage();

  return (
    <main className="bg-white overflow-hidden">
      <FadeIn>
        <section className="py-24 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-20">
              <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-5">
                {t('furniture', 'featuredProjectsTitle')}
              </p>

              <h2 className="text-4xl lg:text-6xl font-light text-[#111] leading-tight max-w-4xl">
                {t('furniture', 'detailHeading')}
              </h2>
            </div>

            <ConstructionFurnitureSection
              interiorStyleId={currentStyle.id}
            />
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={100}>
        <section className="bg-[#f7f7f7] py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="mb-20">
              <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-5">
                {t('furniture', 'otherStylesLabel')}
              </p>

              <h2 className="text-4xl lg:text-6xl font-light text-[#111] leading-tight">
                {t('furniture', 'otherStylesTitle')}
              </h2>
            </div>

            <div className="group grid grid-cols-1 gap-10 xl:grid-cols-4">
              {otherStyles.map((item, index) => {
                const isFirst = index === 0;
                const cardHeight = isFirst ? "h-[680px]" : "h-[520px]";
                const colSpan = isFirst ? "xl:col-span-2" : "xl:col-span-1";

                return (
                  <Link
                    key={item.id}
                    href={`/furniture/${item.slug}`}
                    className={`group/card block ${colSpan} transition-opacity duration-300 opacity-100 group-hover:opacity-70 hover:opacity-100`}
                  >
                    <div className="relative overflow-hidden">
                      <div className={`relative ${cardHeight}`}>
                        <Image
                          src={
                            item.image ||
                            "/images/page/image-not-found.jpg"
                          }
                          alt={item.name}
                          fill
                          className="object-cover group-hover/card:scale-105 transition-all duration-700"
                        />

                        <div className="absolute inset-0 bg-black/20 group-hover/card:bg-black/40 transition-all duration-500"></div>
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
                          {t('furniture', 'designLabel')}
                        </p>
                      </div>

                      <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center group-hover/card:bg-black group-hover/card:text-white transition-all duration-300">
                        <ArrowUpRight size={20} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </FadeIn>

      <section className="relative py-24 bg-[#111111] overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/page/quy-trinh-background.jpg"
            alt={t('furniture', 'contactTitle')}
            fill
            className="object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="uppercase tracking-[5px] text-gray-400 text-sm mb-5">
              {t('furniture', 'contactTitle')}
            </p>

            <h2 className="text-4xl lg:text-6xl text-white font-light leading-tight max-w-4xl">
              {t('furniture', 'contactTitle')}
            </h2>
          </div>

          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-5">
              {t('furniture', 'newsTitle')}
            </p>

            <h2 className="text-4xl lg:text-6xl font-light text-[#111]">
              {t('furniture', 'newsTitle')}
            </h2>
          </div>

          <NewsSection />
        </div>
      </section>
    </main>
  );
}
