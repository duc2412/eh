"use client";

import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import ConstructionFurnitureSection from "@/components/ConstructionFurnitureSection";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";
import type { ArchitectureType, CompanyInfo } from "@/types";

interface ConstructionDetailContentProps {
  currentType: ArchitectureType;
  otherTypes: ArchitectureType[];
  companyInfo: CompanyInfo;
}

export default function ConstructionDetailContent({ currentType, otherTypes, companyInfo }: ConstructionDetailContentProps) {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-white">
      <FadeIn>
        <section className="relative overflow-hidden bg-white pt-20 md:pt-28 pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-6 xl:px-0">
            <p className="text-sm uppercase tracking-[0.35em] text-gray-400 font-medium mb-4">
              {t('construction', 'heroLabel')}
            </p>

            <h1 className="text-4xl md:text-6xl xl:text-7xl font-bold uppercase tracking-tight leading-tight text-[#1a2540] mb-6">
              {t('construction', 'title')} {currentType.name}
            </h1>

            <div className="w-28 h-1 bg-[#1a2540] mb-8" />

            <p className="max-w-4xl text-gray-600 text-base md:text-lg leading-8 mb-12">
              {t('construction', 'detailDescription')} {currentType.name.toLowerCase()}.
            </p>

            <div className="mt-8">
              <ConstructionFurnitureSection architectureTypeId={currentType.id} />
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={100}>
        <section className="bg-white pb-20 md:pb-28">
          <div className="max-w-7xl mx-auto px-6 xl:px-0">
            <div className="mb-14 md:mb-20">
              <p className="text-sm uppercase tracking-[0.35em] text-gray-400 font-medium mb-3">
                {t('construction', 'relatedTypesLabel')}
              </p>

              <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold uppercase tracking-tight leading-tight text-[#1a2540] mb-6">
                {t('construction', 'relatedTypesTitle')}
              </h2>

              <div className="w-24 h-1 bg-[#1a2540] mb-6" />

              <p className="max-w-4xl text-gray-600 text-base md:text-lg leading-8">
                {t('construction', 'relatedTypesDescription')}
              </p>
            </div>

            {otherTypes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 xl:gap-12">
                {otherTypes.map((item) => (
                  <Link key={item.id} href={`/construction/${item.slug}`} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                      <Image
                        src={item.image || "/images/page/image-not-found.jpg"}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        quality={85}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-8">
                        <h3 className="text-2xl md:text-3xl font-bold uppercase tracking-tight text-white leading-tight mb-4">
                          {item.name}
                        </h3>
                        <div className="inline-flex items-center gap-3 text-white font-semibold uppercase tracking-[0.15em] text-sm">
                          <span>{t('construction', 'explore')}</span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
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

      <section className="relative h-auto w-full">
        <div className="absolute inset-0">
          <div className="sticky top-0 h-screen w-full">
            <Image
              src="/images/page/quy-trinh-background.jpg"
              alt={t('construction', 'contactTitle')}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#1f2020]/75" />
          </div>
        </div>

        <div className="relative z-10">
          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>

      <section className="w-full bg-white py-12 relative z-10">
        <NewsSection />
      </section>
    </main>
  );
}
