'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { Navigation, EffectCoverflow, Keyboard } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import ProjectSection from '@/components/ProjectSection';
import ContactSection from '@/components/ContactSection';
import FadeIn from '@/components/FadeIn';
import SchemaMarkup from '@/components/SchemaMarkup';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProjectDetailContentProps {
  project: any;
  companyInfo: any;
}

export default function ProjectDetailContent({ project, companyInfo }: ProjectDetailContentProps) {
  const { t } = useLanguage();
  const [isMounted, setIsMounted] = useState(false);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const [swiperNavigation, setSwiperNavigation] = useState<{ prevEl: HTMLElement | null; nextEl: HTMLElement | null }>({
    prevEl: null,
    nextEl: null,
  });
  const heroImage = project.thumbnailUrl || project.images?.[0] || '/images/page/image-not-found.jpg';
  const galleryImages = useMemo(() => {
    const sectionImages = (project.sections || [])
      .map((section: { imageUrl?: string }) => section.imageUrl)
      .filter(Boolean) as string[];

    const combinedImages = [heroImage, ...(project.images || []), ...sectionImages].filter(Boolean) as string[];
    return Array.from(new Set(combinedImages));
  }, [heroImage, project.images, project.sections]);

  const mainGalleryImage = galleryImages[0] || heroImage;
  const completedDate = project.completionDate || project.completedDate;

  const formatDate = (date: string | undefined) => {
    if (!date) return t('projects', 'updated');
    const d = new Date(date);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  const detailItems = [
    { label: t('projects', 'investor'), value: project.investor || '—' },
    { label: t('projects', 'category'), value: project.category?.name || t('projects', 'projects') },
    { label: t('projects', 'address'), value: project.location || '—' },
    { label: t('projects', 'area'), value: project.area ? `${project.area} m²` : '—' },
    { label: t('projects', 'completionDate'), value: formatDate(completedDate) },
    { label: t('projects', 'budget'), value: project.budget || '—' },
  ];

  useEffect(() => {
    setIsMounted(true);

    const elems = document.querySelectorAll<HTMLElement>('.has-animated-lines');
    if (!elems.length) return;

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('lines-active');
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    elems.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setSwiperNavigation({
      prevEl: prevRef.current,
      nextEl: nextRef.current,
    });
  }, [isMounted]);

  return (
    <main className="min-h-screen bg-white text-[#1a2540]">
      {project.structuredData && <SchemaMarkup data={project.structuredData} />}

      <FadeIn>
        <section className="relative h-[85vh] min-h-[560px] overflow-hidden">
          <Image src={heroImage} alt={project.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-black/20" />
          <div className="absolute inset-0 flex items-end justify-end p-6 sm:p-10 lg:p-16">
            <div className="w-full max-w-[560px] rounded-[2rem] border border-white/20 bg-[#2143b5]/95 p-8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.25)] backdrop-blur-sm sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#cfe5ff]">
                {project.category?.name || t('projects', 'projects')}
              </p>
              <h1 className="mt-4 text-2xl font-semibold uppercase leading-[1.15] sm:text-3xl lg:text-[2.5rem]">
                {project.title}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#e7efff] sm:text-[0.95rem]">
                {project.description}
              </p>
            </div>
          </div>
        </section>
      </FadeIn>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-10 xl:grid-cols-[1.15fr_0.85fr]">
          <div>
            <FadeIn direction="up" delay={120}>
              <div className="overflow-hidden rounded-[1.5rem] border border-[#e8ebf0] bg-white">
                <Image
                  src={mainGalleryImage}
                  alt={project.title}
                  width={1200}
                  height={760}
                  className="h-[320px] w-full object-cover sm:h-[420px]"
                  priority
                />
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={180}>
              <div className="mt-8">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#00B0B9]">
                  {t('projects', 'projectSummary')}
                </p>
                <h2 className="mt-3 text-2xl font-semibold uppercase text-[#1b365d] sm:text-3xl">
                  {project.title}
                </h2>
                <div
                  className="mt-5 text-base leading-8 text-[#55617b]"
                  dangerouslySetInnerHTML={{ __html: project.content || project.description || '' }}
                />
              </div>
            </FadeIn>
          </div>

          <div>
            <FadeIn direction="up" delay={140}>
              <div className="rounded-[1.5rem] border border-[#e8ebf0] bg-[#f7f9fc] p-8 shadow-sm">
                <h2 className="text-xl font-semibold uppercase tracking-[0.2em] text-[#1b365d]">
                  {t('projects', 'projectOverview')}
                </h2>
                <ul className="detail-list mt-8">
                  {detailItems.map((item, index) => (
                    <li
                      key={item.label}
                      className="relative py-5 has-animated-lines"
                      style={{ ['--line-delay' as any]: `${index * 120}ms`, ['--line-delay-2' as any]: `${index * 120 + 80}ms` } as React.CSSProperties}
                    >
                      <dl className="content-row items-center gap-4">
                        <dt className="label text-[11px] font-semibold uppercase tracking-[0.35em] text-[#8a94a6]">
                          {item.label}
                        </dt>
                        <dd className="value text-[15px] font-semibold leading-7 text-[#1a2540]">
                          {item.value}
                        </dd>
                      </dl>
                      {/* lines now handled via pseudo-elements on .has-animated-lines */}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={220}>
              <div className="mt-8 rounded-[1.5rem] border border-[#e8ebf0] bg-white p-8 shadow-sm">
                <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-[#1b365d]">
                  {t('projects', 'consultation')}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#55617b]">{t('projects', 'contactNow')}</p>
                <div className="mt-5 space-y-2 text-sm text-[#1a2540]">
                  {companyInfo.hotlines?.map((phone: string, index: number) => (
                    <p key={`hotline-${phone}-${index}`}>
                      <span className="font-semibold">Hotline:</span> {phone}
                    </p>
                  ))}
                  {companyInfo.emails?.map((email: string, index: number) => (
                    <p key={`email-${email}-${index}`}>
                      <span className="font-semibold">Email:</span> {email}
                    </p>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="flex items-center justify-between gap-4 border-b border-[#e8ebf0] pb-5">
          <h2 className="text-2xl font-semibold uppercase tracking-[0.08em] text-[#1b365d]">
            {t('projects', 'projectDetails') || 'Ảnh dự án'}
          </h2>
        </div>

        {isMounted && galleryImages.length > 1 ? (
          <div className="mt-8">
            <div className="overflow-hidden rounded-[1.25rem] border border-[#e8ebf0] bg-[#f8fafc] p-2 sm:p-3">
              <div className="relative pt-12"> {/* outer wrapper with relative + top padding for nav */}
                {/* NAV CONTROLS (moved to top-right) */}
                <div className="absolute top-0 right-0 z-20 flex gap-3 p-3">
                  <button type="button" ref={prevRef} className="arrow-btn" aria-label="Previous image">
                    <span aria-hidden="true">←</span>
                  </button>
                  <button type="button" ref={nextRef} className="arrow-btn" aria-label="Next image">
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                <div className="gallery-coverflow-swiper">
                  <Swiper
                  modules={[EffectCoverflow, Navigation, Keyboard]}
                  effect="coverflow"
                  grabCursor={true}
                  centeredSlides={true}
                  slidesPerView="auto"
                  loop={galleryImages.length > 1}
                  navigation={swiperNavigation}
                  onBeforeInit={(swiper) => {
                    if (!swiper.params.navigation || typeof swiper.params.navigation === 'boolean') return;
                    const nav = swiper.params.navigation as any;
                    nav.prevEl = prevRef.current;
                    nav.nextEl = nextRef.current;
                  }}
                  keyboard={{ enabled: true }}
                  coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 120,
                    modifier: 1.6,
                    slideShadows: false,
                  }}
                  className="!overflow-visible"
                >
                  {galleryImages.map((image: string, index: number) => (
                    <SwiperSlide key={`${image}-${index}`} className="swiper-slide">
                      <div className="relative h-[240px] w-full overflow-hidden rounded-[1rem] sm:h-[300px] lg:h-[340px]">
                        <Image
                          src={image}
                          alt={`${project.title} ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-[1.25rem] border border-[#e8ebf0] bg-[#f8fafc] p-2 sm:p-3">
            <div className="relative h-[240px] w-full overflow-hidden rounded-[1rem] sm:h-[300px] lg:h-[340px]">
              <Image
                src={mainGalleryImage}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-[#e8ebf0] bg-[#f8fafc] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <ProjectSection />
          </FadeIn>
        </div>
      </section>

      <section className="relative mb-12 h-auto w-full">
        <div className="absolute inset-0">
          <div className="sticky top-0 h-screen w-full">
            <Image src="/images/page/quy-trinh-background.jpg" alt="overlay-image" fill loading="lazy" className="object-cover" />
            <div className="absolute inset-0 bg-[#1f2020]/75"></div>
          </div>
        </div>

        <div className="relative z-10">
          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>
    </main>
  );
}
