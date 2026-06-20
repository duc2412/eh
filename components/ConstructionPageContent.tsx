"use client";

import ContactSection from "@/components/ContactSection";
import ConstructionHeroSlider from "@/components/ConstructionHeroSlider";
import NewsSection from "@/components/NewsSection";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";
import Link from "next/link";
import type { ArchitectureType, CompanyInfo, HeroSlide } from "@/types";

interface ConstructionPageContentProps {
  architectureTypes: ArchitectureType[];
  hero?: HeroSlide | null;
  companyInfo: CompanyInfo;
}

export default function ConstructionPageContent({ architectureTypes, hero, companyInfo }: ConstructionPageContentProps) {
  const { t } = useLanguage();

  return (
    <main className="min-h-screen bg-white">
      <FadeIn>
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
            <div className="max-w-4xl">
              <div className="overflow-hidden">
                <div className="project-reveal-title project-reveal-title--short">
                  <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-[#00B0B9] sm:text-xs">
                    {t('construction', 'title')}
                  </p>
                </div>
              </div>
              <div className="mt-6 overflow-visible">
                <div className="project-reveal-title project-reveal-title--long">
                  <h1 className="flex flex-col gap-1 text-[2.2rem] font-light uppercase leading-[1.1] tracking-[0.02em] text-[#0e2150] sm:text-[2.8rem] lg:text-[3.5rem]">
                    <span className="block font-semibold tracking-[0.01em]">
                      {t('construction', 'title').toUpperCase()}
                    </span>
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ConstructionHeroSlider architectureTypes={architectureTypes} hero={hero} />

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <div className="overflow-hidden">
                <div className="project-reveal-title project-reveal-title--short">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.35em] text-[#00B0B9] sm:text-sm">
                    {t('construction', 'sectionLabel')}
                  </p>
                </div>
              </div>
              <div className="mt-3 overflow-hidden">
                <div className="project-reveal-title project-reveal-title--long">
                  <h2 className="text-[2rem] font-semibold uppercase tracking-[0.02em] text-[#0e2150] sm:text-[2.6rem] lg:text-[3.2rem]">
                    {t('construction', 'sectionTitle')}
                  </h2>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 pb-10 sm:mt-10 sm:pt-10 sm:pb-14 has-animated-lines animated-section-border overflow-hidden">
            {architectureTypes.length === 0 ? (
              <div className="text-center py-16 border border-gray-200 rounded-2xl bg-gray-50">
                <h3 className="text-2xl font-bold text-[#1a2540] mb-4">{t('construction', 'noData')}</h3>
                <p className="text-gray-600">{t('construction', 'noDataHint')}</p>
              </div>
            ) : (
              <div className="w-full border-t border-black">
                <div className="grid grid-cols-1 md:grid-cols-3 hover-dim-group">
                  {architectureTypes.map((item, index) => {
                    const columnIndex = index % 3;
                    const paddingClass =
                      columnIndex === 0 ? 'pr-6 md:pr-8' : columnIndex === 1 ? 'px-6 md:px-8' : 'pl-6 md:pl-8';
                    const borderClass =
                      columnIndex === 2
                        ? 'border-b-2 border-black'
                        : 'border-b-2 border-black md:border-r-2 border-black';

                    return (
                      <FadeIn
                        key={item.id}
                        direction="up"
                        delay={120}
                        className={`${borderClass} pt-8 pb-10 cursor-pointer group ${paddingClass}`}
                      >
                        <Link
                          href={`/construction/${item.slug}`}
                          className="group/card construction-card block h-full overflow-hidden bg-white transition-all duration-500 ease-out hover:opacity-100 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)]"
                        >
                          <div className="relative w-full aspect-[4/3] mb-6 overflow-hidden bg-gray-50">
                            <Image
                              src={item.image || '/images/page/image-not-found.jpg'}
                              alt={item.name}
                              fill
                              className="object-cover transition duration-500 group-hover/card:scale-[1.03]"
                            />
                            <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover/card:opacity-100 bg-white/15 backdrop-blur-sm" />
                          </div>

                          <div>
                            <div className="flex justify-between items-center mb-3">
                              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{item.name}</span>
                              <span className="text-[11px] font-bold text-gray-400 tracking-widest">{item.name}</span>
                            </div>
                            <h3 className="text-base md:text-lg font-bold text-[#1b365d] uppercase mb-3 leading-snug min-h-[50px] group-hover/card:text-[#00B0B9] transition-colors">
                              {item.name}
                            </h3>
                            <p className="text-sm text-gray-400 leading-relaxed mb-4">
                              {item.description || t('construction', 'cardDescriptionFallback')}
                            </p>
                            <span className="text-xs font-bold text-[#00B0B9] uppercase tracking-wider inline-flex items-center gap-2 group-hover/card:translate-x-1 transition-transform">
                              {t('construction', 'viewDetail')} →
                            </span>
                          </div>
                        </Link>
                      </FadeIn>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>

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

      <section className="w-full bg-white py-12 relative z-10">
        <NewsSection />
      </section>
    </main>
  );
}
