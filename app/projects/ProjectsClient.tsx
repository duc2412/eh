"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import Paginate from "@/components/Paginate";
import FadeIn from "@/components/FadeIn";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { useRouter } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import type { Project, ProjectCategory } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface ProjectsClientProps {
  initialProjects: Project[];
  categories: ProjectCategory[];
  initialCategory?: string;
  isCategoryPage?: boolean;
}

export default function ProjectsClient({ initialProjects, categories, initialCategory, isCategoryPage = false }: ProjectsClientProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedProgress, setSelectedProgress] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mounted, setMounted] = useState(false);
  const itemsPerPage = 6;
  const { t, language } = useLanguage();
  const currentCategory = initialCategory || '';

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const elems = document.querySelectorAll<HTMLElement>('.animated-section-border');
    if (!elems.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('lines-active');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -100px 0px', threshold: 0.1 }
    );

    elems.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [mounted]);

  const getDisplayCategoryName = (category?: { name?: string; slug?: string } | null) => {
    if (!category) {
      return t('projects', 'projects');
    }

    const translationKeyBySlug: Record<string, string> = {
      'thuong-mai': 'commercialCategory',
      'khu-dan-cu': 'residentialCategory',
      'ha-tang': 'infrastructureCategory',
      'khach-san-nghi-duong': 'hospitalityCategory',
      'khu-cong-nghiep': 'industrialCategory',
      'truong-hoc-benh-vien': 'educationHealthcareCategory',
    };

    if (language === 'en' && category.slug && translationKeyBySlug[category.slug]) {
      return t('projects', translationKeyBySlug[category.slug]);
    }

    return category.name || t('projects', 'projects');
  };

  const yearOptions = useMemo(() => {
    const years = initialProjects
      .map((project) => new Date(project.completedDate).getFullYear())
      .filter((year) => !Number.isNaN(year))
      .sort((a, b) => b - a);

    return Array.from(new Set(years)).map((year) => year.toString());
  }, [initialProjects]);

  const locationOptions = useMemo(() => {
    return Array.from(
      new Set(
        initialProjects
          .map((project) => project.location?.trim())
          .filter((location): location is string => Boolean(location))
      )
    ).sort((a, b) => a.localeCompare(b));
  }, [initialProjects]);

  const hasActiveFilters = Boolean(selectedYear || selectedLocation || selectedProgress || currentCategory);

  const filteredProjects = useMemo(() => {
    let result = [...initialProjects];

    if (!isCategoryPage && currentCategory) {
      result = result.filter((project) => project.category?.slug === currentCategory);
    }

    if (selectedYear) {
      result = result.filter((project) => new Date(project.completedDate).getFullYear().toString() === selectedYear);
    }

    if (selectedLocation) {
      result = result.filter((project) => project.location?.toLowerCase().includes(selectedLocation.toLowerCase()));
    }

    if (selectedProgress) {
      const now = new Date();
      result = result.filter((project) => {
        const completedDate = new Date(project.completedDate);
        return selectedProgress === 'completed' ? completedDate <= now : completedDate > now;
      });
    }

    return result;
  }, [initialProjects, currentCategory, isCategoryPage, selectedYear, selectedLocation, selectedProgress]);

  const safeCurrentPage = Math.min(currentPage, Math.max(Math.ceil(filteredProjects.length / itemsPerPage), 1));
  const startIndex = (safeCurrentPage - 1) * itemsPerPage;
  const currentProjects = filteredProjects.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const featuredProject = filteredProjects[0] || initialProjects[0];
  const displayProjects = currentProjects.filter((project) => project.id !== featuredProject?.id);

  const heroProjects = useMemo(() => {
    return initialProjects.slice(0, 6);
  }, [initialProjects]);

  const handleSelectCategory = (slug: string) => {
    setCurrentPage(1);

    if (slug) {
      router.push(`/projects/category/${slug}`);
      return;
    }

    if (isCategoryPage) {
      router.push('/projects/category');
      return;
    }

    router.push('/projects');
  };

  const resetFilters = () => {
    setCurrentPage(1);
    setSelectedYear('');
    setSelectedLocation('');
    setSelectedProgress('');

    if (isCategoryPage) {
      router.push('/projects/category');
      return;
    }

    router.push('/projects');
  };

  const sectorCards = useMemo(() => {
    const fallbackCards = [
      { title: t('projects', 'commercialCategory'), subtitle: t('projects', 'commercialSectorSubtitle'), slug: 'thuong-mai', icon: 'commercial' },
      { title: t('projects', 'residentialCategory'), subtitle: t('projects', 'residentialSectorSubtitle'), slug: 'khu-dan-cu', icon: 'residential' },
      { title: t('projects', 'infrastructureCategory'), subtitle: t('projects', 'infrastructureSectorSubtitle'), slug: 'ha-tang', icon: 'infrastructure' },
      { title: t('projects', 'hospitalityCategory'), subtitle: t('projects', 'hospitalitySectorSubtitle'), slug: 'khach-san-nghi-duong', icon: 'hospitality' },
      { title: t('projects', 'industrialCategory'), subtitle: t('projects', 'industrialSectorSubtitle'), slug: 'khu-cong-nghiep', icon: 'industrial' },
      { title: t('projects', 'educationHealthcareCategory'), subtitle: t('projects', 'educationHealthcareSectorSubtitle'), slug: 'truong-hoc-benh-vien', icon: 'public' },
    ];

    if (categories.length) {
      return categories.slice(0, 6).map((category, index) => ({
        title: getDisplayCategoryName(category),
        subtitle: category.description || t('projects', 'sectorDefaultSubtitle'),
        slug: category.slug,
        icon: fallbackCards[index]?.icon || 'commercial',
      }));
    }

    return fallbackCards;
  }, [categories, getDisplayCategoryName, t]);

  const renderSectorIcon = (icon: string) => {
    const imageMap: Record<string, string> = {
      commercial: 'https://www.coteccons.vn/wp-content/smush-webp/2022/09/Group-15570-1.png.webp',
      residential: 'https://www.coteccons.vn/wp-content/smush-webp/2022/09/Group-15569-2.png.webp',
      infrastructure: 'https://www.coteccons.vn/wp-content/uploads/2022/08/Group-15565-1.png',
      hospitality: 'https://www.coteccons.vn/wp-content/uploads/2022/08/Group-15567-1.png',
      industrial: 'https://www.coteccons.vn/wp-content/uploads/2022/08/Group-15568-1.png',
      public: 'https://www.coteccons.vn/wp-content/uploads/2022/08/Group-15566-1.png',
    };

    const src = imageMap[icon] || imageMap.commercial;

    return (
      <img
        loading="lazy"
        decoding="async"
        src={src}
        alt="Sector icon"
        className="h-full w-full object-contain object-left"
      />
    );
  };

  return (
    <FadeIn>
      <main className="min-h-screen bg-white text-[#1a2540]">
        {!isCategoryPage ? (
          <>
            <section className="bg-white">
              <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
                <FadeIn direction="up" delay={80} className="max-w-4xl text-left">
                  <div className="overflow-hidden">
                    <div className="project-reveal-title project-reveal-title--short">
                      <p className="text-[11px] font-medium uppercase tracking-[0.42em] text-[#00B0B9] sm:text-xs">{t('projects', 'projects')}</p>
                    </div>
                  </div>
                  <div className="mt-12 overflow-visible sm:mt-14 lg:mt-16">
                    <div className="project-reveal-title project-reveal-title--long">
                      <h1 className="flex flex-col gap-1 text-[1.9rem] font-light uppercase leading-[1.1] tracking-[0.02em] text-[#0e2150] sm:text-[2.8rem] lg:text-[3.5rem]">
                        <span className="block font-semibold tracking-[0.01em]">{t('projects', 'featuredProjectsTitle')}</span>
                      </h1>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </section>

            <section className="relative overflow-hidden bg-[#07111f] py-0">
              <FadeIn direction="up" delay={140} className="block w-full">
                <div className="relative h-[calc(100vh-90px)] w-screen -ml-[calc(50vw-50%)] overflow-hidden">
                  {mounted ? (
                    <Swiper
                      modules={[Autoplay, Navigation]}
                      slidesPerView={1}
                      centeredSlides
                      loop
                      spaceBetween={0}
                      speed={1100}
                      autoplay={{ delay: 3200, disableOnInteraction: false }}
                      navigation
                      className="full-screen-center-swiper h-full"
                    >
                      {heroProjects.map((project) => (
                        <SwiperSlide key={project.id} className="h-full w-full">
                          <Link href={`/projects/${project.slug}`} className="group block h-full">
                            <div className="relative h-full min-h-[560px] overflow-hidden bg-black">
                              <SafeImage
                                src={project.thumbnail || project.images?.[0]}
                                alt={project.title || t('projects', 'heroFallbackTitle')}
                                fill
                                className="object-cover transition duration-700 group-hover:scale-105"
                                quality={85}
                                sizes="100vw"
                              />
                              <div className="overlay absolute inset-0 bg-black/20 transition duration-500" />

                              <div className="absolute bottom-4 right-4 z-10 max-w-[90%] rounded-[1.25rem] bg-[#00B0B9] px-5 py-4 text-white shadow-[0_16px_36px_rgba(0,0,0,0.22)] sm:bottom-6 sm:right-6 sm:max-w-[420px] sm:px-6 sm:py-5 lg:max-w-[480px] lg:px-8 lg:py-6">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/80 sm:text-[11px]">
                                  {project.location || t('projects', 'projects')}
                                </p>
                                <h3 className="mt-2 text-lg font-semibold uppercase tracking-[0.02em] sm:text-xl lg:text-2xl">
                                  {project.title || t('projects', 'heroFallbackTitle')}
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-white/90 sm:text-[0.95rem]">
                                  {project.description || t('projects', 'heroFallbackDescription')}
                                </p>
                              </div>
                            </div>
                          </Link>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  ) : heroProjects[0] ? (
                    <Link href={`/projects/${heroProjects[0].slug}`} className="group block h-full">
                      <div className="relative h-full min-h-[560px] overflow-hidden bg-black">
                        <SafeImage
                          src={heroProjects[0].thumbnail || heroProjects[0].images?.[0]}
                          alt={heroProjects[0].title || t('projects', 'heroFallbackTitle')}
                          fill
                          className="object-cover"
                          quality={85}
                          sizes="100vw"
                        />
                        <div className="overlay absolute inset-0 bg-black/20" />
                        <div className="absolute bottom-4 right-4 z-10 max-w-[90%] rounded-[1.25rem] bg-[#00B0B9] px-5 py-4 text-white shadow-[0_16px_36px_rgba(0,0,0,0.22)] sm:bottom-6 sm:right-6 sm:max-w-[420px] sm:px-6 sm:py-5 lg:max-w-[480px] lg:px-8 lg:py-6">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/80 sm:text-[11px]">
                            {heroProjects[0].location || t('projects', 'projects')}
                          </p>
                          <h3 className="mt-2 text-lg font-semibold uppercase tracking-[0.02em] sm:text-xl lg:text-2xl">
                            {heroProjects[0].title || t('projects', 'heroFallbackTitle')}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-white/90 sm:text-[0.95rem]">
                            {heroProjects[0].description || t('projects', 'heroFallbackDescription')}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ) : null}
                </div>
              </FadeIn>
            </section>
          </>
        ) : (
          <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
            <div className="max-w-4xl text-left pt-24">
              <p className="text-2xl font-semibold uppercase tracking-[0.42em] text-[#00B0B9] sm:text-3xl">Tất cả</p>
              <h1 className="mt-4 flex flex-col gap-1 text-[2.75rem] font-light uppercase leading-[0.95] tracking-[0.01em] text-[#0e2150] sm:text-[4rem] lg:text-[5rem]">
                <span className="block text-[5rem] font-semibold">DỰ ÁN</span>
              </h1>
            </div>
          </section>
        )}

        {isCategoryPage ? (
          <section className="w-full bg-white pt-16">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
              <div className="w-full border-t border-b border-black py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-4">
                  <div className="relative min-w-0">
                    <select
                      id="project-category-filter"
                      value={currentCategory}
                      onChange={(e) => handleSelectCategory(e.target.value)}
                      className="w-full appearance-none rounded-full border border-transparent bg-transparent px-4 py-3 text-xs md:text-[13px] font-bold uppercase tracking-widest text-gray-800 hover:text-[#00B0B9] transition-colors"
                    >
                      <option value="">Tất cả</option>
                      {categories.map((category) => (
                        <option key={category.id} value={category.slug}>
                          {getDisplayCategoryName(category)}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </svg>
                    </div>
                  </div>

                  <div className="relative min-w-0">
                    <select
                      id="project-year-filter"
                      value={selectedYear}
                      onChange={(e) => {
                        setSelectedYear(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full appearance-none rounded-full border border-transparent bg-transparent px-4 py-3 text-xs md:text-[13px] font-bold uppercase tracking-widest text-gray-800 hover:text-[#00B0B9] transition-colors"
                    >
                      <option value="">NĂM</option>
                      {yearOptions.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </svg>
                    </div>
                  </div>

                  <div className="relative min-w-0">
                    <select
                      id="project-location-filter"
                      value={selectedLocation}
                      onChange={(e) => {
                        setSelectedLocation(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full appearance-none rounded-full border border-transparent bg-transparent px-4 py-3 text-xs md:text-[13px] font-bold uppercase tracking-widest text-gray-800 hover:text-[#00B0B9] transition-colors"
                    >
                      <option value="">VỊ TRÍ</option>
                      {locationOptions.map((location) => (
                        <option key={location} value={location}>
                          {location}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </svg>
                    </div>
                  </div>

                  <div className="relative min-w-0">
                    <select
                      id="project-progress-filter"
                      value={selectedProgress}
                      onChange={(e) => {
                        setSelectedProgress(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full appearance-none rounded-full border border-transparent bg-transparent px-4 py-3 text-xs md:text-[13px] font-bold uppercase tracking-widest text-gray-800 hover:text-[#00B0B9] transition-colors"
                    >
                      <option value="">TIẾN ĐỘ</option>
                      <option value="completed">{t('projects', 'completed')}</option>
                      <option value="ongoing">{t('projects', 'ongoing')}</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-5 border-t border-gray-100 pt-3 md:border-t-0 md:pt-0">
                  <button
                    onClick={() => setViewMode('list')}
                    className={`transition-colors p-0.5 ${
                      viewMode === 'list' ? 'text-black' : 'text-gray-300 hover:text-gray-600'
                    }`}
                    title="Xem dạng danh sách"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`transition-colors p-0.5 ${
                      viewMode === 'grid' ? 'text-black' : 'text-gray-300 hover:text-gray-600'
                    }`}
                    title="Xem dạng lưới"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-[22px] h-[22px]">
                      <path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {!isCategoryPage ? (
          <section className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-8">
            <div className="py-8 sm:py-10 lg:py-12">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
                <div className="max-w-2xl">
                  <div className="overflow-hidden">
                    <div className="project-reveal-title project-reveal-title--short">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.35em] text-[#00B0B9] sm:text-sm">
                        {t('projects', 'sectorsTitle')}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 overflow-hidden">
                    <div className="project-reveal-title project-reveal-title--long">
                      <h2 className="text-[2rem] font-semibold uppercase tracking-[0.02em] text-[#0e2150] sm:text-[2.6rem] lg:text-[3.2rem]">
                        LĨNH VỰC XÂY DỰNG
                      </h2>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 pb-10 sm:mt-10 sm:pt-10 sm:pb-14 has-animated-lines animated-section-border overflow-hidden">
                <div className="grid grid-cols-2 gap-x-0 gap-y-0 sm:grid-cols-3 lg:grid-cols-6">
                  {sectorCards.map((sector, index) => {
                    const isActive = currentCategory === sector.slug;

                    return (
                      <FadeIn key={sector.title} direction="up" delay={120 + index * 70}>
                        <button
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => handleSelectCategory(isActive ? '' : sector.slug)}
                          className={`relative has-animated-lines group flex h-full min-h-[220px] w-full flex-col items-start justify-start px-5 py-7 text-left transition-all duration-500 ease-out hover:bg-[#f7fdfe] ${isActive ? 'bg-[#f7fdfe]' : 'bg-transparent'}`}
                          style={{ ['--line-delay' as any]: `${index * 120}ms`, ['--line-delay-2' as any]: `${index * 120 + 80}ms` } as React.CSSProperties}
                        >
                          <div className={`flex h-[100px] w-[100px] items-start justify-start bg-transparent transition duration-300 group-hover:-translate-y-2 group-hover:scale-105 ${isActive ? 'text-[#0e2150]' : 'text-[#00B0B9]'}`}>
                            {renderSectorIcon(sector.icon)}
                          </div>
                          <h3 className="mt-5 whitespace-pre-line text-left text-[1.15rem] font-semibold leading-7 text-[#0e2150] transition-colors duration-300 group-hover:text-[#00B0B9] sm:text-[1.3rem]">
                            {sector.title}
                          </h3>
                          {/* lines rendered via pseudo-elements on .has-animated-lines */}
                        </button>
                      </FadeIn>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className={`mx-auto max-w-7xl px-6 py-16 lg:px-8 ${isCategoryPage ? 'py-0' : ''}`}>
          {!isCategoryPage ? (
            <div className="max-w-4xl text-left">
              <FadeIn direction="up" delay={120} className="space-y-4">
                <div className="overflow-hidden">
                  <div className="project-reveal-title project-reveal-title--short">
                    <p className="text-sm uppercase tracking-[0.35em] text-[#00B0B9]">{t('projects', 'projects')}</p>
                  </div>
                </div>
                <div className="overflow-hidden">
                  <div className="project-reveal-title project-reveal-title--long">
                    <h2 className="text-4xl font-bold uppercase text-[#1a2540] sm:text-5xl">
                      {t('projects', 'listTitle')}
                    </h2>
                  </div>
                </div>
              </FadeIn>
            </div>
          ) : null}

          <div className={`group project-list-grid ${!isCategoryPage ? 'mt-12' : ''} border-t-2 border-black`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
              {displayProjects.slice(0, 6).map((project, index) => {
                const columnIndex = index % 3;
                const paddingClass =
                  columnIndex === 0 ? 'pr-6 md:pr-8' : columnIndex === 1 ? 'px-6 md:px-8' : 'pl-6 md:pl-8';
                const borderClass =
                  columnIndex === 2
                    ? 'border-b-2 border-black'
                    : 'border-b-2 border-black md:border-r-2 border-black';

                return (
                  <div
                    key={project.id}
                    className={`${borderClass} pt-8 pb-8 px-6 md:px-8`}
                    style={{ ['--line-delay' as any]: `${index * 120}ms`, ['--line-delay-2' as any]: `${index * 120 + 80}ms` } as React.CSSProperties}
                  >
                    <FadeIn direction="up" delay={120 + index * 70} className="h-full">
                      <a href={`/projects/${project.slug}`} className="flex flex-col cursor-pointer group transition-transform duration-300 hover:-translate-y-2 h-full">
                        <div className="relative w-full aspect-[4/3] mb-6 overflow-hidden bg-gray-50">
                          <SafeImage src={project.thumbnail} alt={project.title} width={800} height={520} className="object-cover transition-transform duration-700 group-hover:scale-105 h-[260px] w-full sm:h-[320px]" sizes="(max-width: 768px) 100vw, 33vw" quality={85} />
                        </div>

                        <div className="mt-5 flex flex-1 flex-col">
                          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.25em] text-[#555]">
                            <span>{getDisplayCategoryName(project.category)}</span>
                            <span>{project.completedDate ? new Date(project.completedDate).getFullYear() : ''}</span>
                          </div>
                          <h3 className="mt-4 text-lg font-semibold uppercase leading-[1.35] text-[#1a2540] transition-colors group-hover:text-[#00B0B9]">{project.title}</h3>
                          <p className="mt-3 text-sm leading-7 text-[#55617b] line-clamp-3">{project.description || t('projects', 'projectCardFallbackDescription')}</p>
                          <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#00B0B9]">{t('projects', 'viewDetail')}<span className="transition group-hover:translate-x-1">→</span></div>
                        </div>
                      </a>
                    </FadeIn>
                  </div>
                );
              })}
            </div>
          </div>

          {displayProjects.length === 0 ? (
            <div className="mt-6 rounded-[1.25rem] border border-dashed border-slate-200 bg-[#f7f9fc] p-6 text-center text-sm text-[#55617b]">
              {t('projects', 'noProjects')}
            </div>
          ) : null}

          <div className="mt-10">
            <Paginate currentPage={safeCurrentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        </section>
      </main>
    </FadeIn>
  );
}
