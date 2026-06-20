'use client';

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import DropdownCard from "@/components/DropdownCard";
import ContactSection from "@/components/ContactSection";
import ConstructionFurnitureSection from "@/components/ConstructionFurnitureSection";
import FadeIn from "@/components/FadeIn";
import type { HeroSlide, InteriorStyle, ArchitectureType, CompanyInfo, News } from "@/types";
import { getNews } from "@/lib/client-data-service";
import { useLanguage } from "@/contexts/LanguageContext";

// ─── Icons inline để tránh import thêm package ───────────────────
const IconChevronLeft = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);
const IconChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const IconArrow = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

// ─── Props ────────────────────────────────────────────────────────
interface HomeProps {
  heroSlides: HeroSlide[];
  interiorStyles: InteriorStyle[];
  architectureTypes: ArchitectureType[];
  companyInfo: CompanyInfo;
}

// ─────────────────────────────────────────────────────────────────
// SECTION 1 — HERO với ticker ngang phía dưới (giống Coteccons)
// Coteccons: fullscreen slide, chữ lớn góc dưới trái, ticker chạy ngang
// ─────────────────────────────────────────────────────────────────
function HeroSection({ slides }: { slides: HeroSlide[] }) {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const [tickerIdx, setTickerIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((next: number) => {
    if (animating || next === current) return;
    setPrev(current);
    setAnimating(true);
    setCurrent(next);
    setTimeout(() => { setPrev(null); setAnimating(false); }, 900);
  }, [animating, current]);

  const goPrev = () => goTo((current - 1 + slides.length) % slides.length);
  const goNext = useCallback(() => goTo((current + 1) % slides.length), [current, slides.length, goTo]);

  // Auto-play 7 giây
  useEffect(() => {
    if (slides.length < 2) return;
    timerRef.current = setInterval(goNext, 7000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [goNext, slides.length]);

  // Ticker tự chạy
  useEffect(() => {
    if (slides.length === 0) return;
    const t = setInterval(() => setTickerIdx(p => (p + 1) % slides.length), 4000);
    return () => clearInterval(t);
  }, [slides.length]);

  if (!slides.length) return null;

  return (
    // Hero: 100vh, không có pt vì header là fixed
    <section className="relative w-full overflow-hidden bg-[#0f1829]" style={{ height: "100vh" }}>

      {/* ── Slides ── */}
      {slides.map((slide, i) => {
        const isActive = i === current;
        const isLeaving = i === prev;
        return (
          <div
            key={slide.id}
            className="absolute inset-0 transition-opacity"
            style={{
              opacity: isActive ? 1 : isLeaving ? 0 : 0,
              transitionDuration: isLeaving ? "900ms" : isActive ? "900ms" : "0ms",
              zIndex: isActive ? 10 : isLeaving ? 9 : 0,
            }}
          >
            {slide.video ? (
              <video src={slide.video} className="absolute inset-0 w-full h-full object-cover" autoPlay loop muted playsInline />
            ) : (
              <Image
                src={slide.image || "/images/page/image-not-found.jpg"}
                alt={slide.title || ""}
                fill className="object-cover"
                priority={i === 0}
                sizes="100vw"
                quality={i === 0 ? 90 : 70}
              />
            )}
            {/* Gradient dưới — để ticker + text đọc được */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            {/* Gradient trên nhẹ — để logo header đọc được */}
            <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-black/50 to-transparent" />
          </div>
        );
      })}

      {/* ── Text góc dưới trái — đúng style Coteccons ── */}
      {/* Coteccons đặt title/subtitle ở góc dưới trái, chữ rất to */}
      <div className="absolute bottom-[64px] left-0 right-0 z-20 px-8 md:px-14 pb-8">
        <div
          key={current}
          style={{ animation: "heroTextIn 0.8s cubic-bezier(0.4,0,0.2,1) both" }}
        >
          {/* Số thứ tự slide kiểu Coteccons — 01 / 04 */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[#00B0B9] text-xs font-black tracking-[0.4em] uppercase tabular-nums">
              {String(current + 1).padStart(2, "0")} — {String(slides.length).padStart(2, "0")}
            </span>
            <div className="flex-1 h-px bg-white/20 max-w-[60px]" />
          </div>

          {/* Tiêu đề lớn — Coteccons chữ rất to, nhiều dòng */}
          {slides[current]?.title && (
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black text-white
              leading-[1.05] mb-4 max-w-4xl uppercase tracking-tight drop-shadow-2xl">
              {slides[current].title}
            </h1>
          )}

          {/* Subtitle */}
          {slides[current]?.subtitle && (
            <p className="text-white/60 text-base md:text-lg max-w-xl leading-relaxed mb-6">
              {slides[current].subtitle}
            </p>
          )}

          {/* CTA button — viền trắng, hover fill trắng */}
          <Link href="/projects"
            className="inline-flex items-center gap-3 px-7 py-3 border border-white/60
              text-white text-xs font-black uppercase tracking-[0.2em]
              hover:bg-white hover:text-[#1a2540] hover:border-white
              transition-all duration-300 group">
            {t('home', 'viewProjects')}
            <span className="group-hover:translate-x-1 transition-transform duration-200">
              <IconArrow size={12} />
            </span>
          </Link>
        </div>
      </div>

      {/* ── Điều hướng: nút trái/phải kiểu Coteccons ── */}
      {/* Coteccons: nút vuông nhỏ, viền trắng mờ, góc phải giữa */}
      <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2">
        <button onClick={goPrev}
          className="w-11 h-11 flex items-center justify-center border border-white/30
            text-white/70 hover:text-white hover:border-white hover:bg-white/10
            transition-all duration-200 cursor-pointer backdrop-blur-sm"
          aria-label="Slide trước">
          <IconChevronLeft />
        </button>
        <button onClick={goNext}
          className="w-11 h-11 flex items-center justify-center border border-white/30
            text-white/70 hover:text-white hover:border-white hover:bg-white/10
            transition-all duration-200 cursor-pointer backdrop-blur-sm"
          aria-label="Slide tiếp">
          <IconChevronRight />
        </button>
      </div>

      {/* ── Dots dọc — Coteccons đặt dots bên phải theo chiều dọc ── */}
      <div className="absolute left-8 md:left-14 bottom-[80px] z-20 flex items-center gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
            className={`transition-all duration-400 cursor-pointer
              ${i === current ? "w-8 h-[2px] bg-[#00B0B9]" : "w-4 h-[2px] bg-white/30 hover:bg-white/60"}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* ── TICKER ngang phía dưới — đúng kiểu Coteccons ── */}
      {/* Coteccons: dải navy full width, số thứ tự + tiêu đề cuộn */}
      <div className="absolute bottom-0 inset-x-0 z-30 flex" style={{ height: "64px", background: "#111c30" }}>

        {/* Số thứ tự highlight */}
        <div className="flex items-center shrink-0 px-5 border-r border-white/10"
          style={{ minWidth: "56px", background: "#00B0B9" }}>
          <span className="text-white text-base font-black tabular-nums">
            {String(tickerIdx + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Nội dung tiêu đề cuộn */}
        <div className="flex-1 flex items-center px-5 overflow-hidden">
          <div key={tickerIdx} style={{ animation: "tickerSlideIn 0.5s ease-out both" }}>
            <Link href="/news"
              className="text-white/80 text-sm font-medium uppercase tracking-wide
                hover:text-[#00B0B9] transition-colors duration-200 line-clamp-1">
              {slides[tickerIdx]?.title || `Dự án nổi bật ${tickerIdx + 1}`}
            </Link>
          </div>
        </div>

        {/* Nút prev/next ticker */}
        <div className="flex shrink-0 border-l border-white/10">
          <button onClick={() => setTickerIdx(p => (p - 1 + slides.length) % slides.length)}
            className="w-12 h-full flex items-center justify-center text-white/40
              hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer
              border-r border-white/10">
            <span style={{ fontSize: 10 }}>▲</span>
          </button>
          <button onClick={() => setTickerIdx(p => (p + 1) % slides.length)}
            className="w-12 h-full flex items-center justify-center text-white/40
              hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer">
            <span style={{ fontSize: 10 }}>▼</span>
          </button>
        </div>

        {/* Link xem tất cả */}
        <Link href="/news"
          className="flex items-center gap-2 shrink-0 px-6 text-white/40 text-xs font-bold
            uppercase tracking-wider border-l border-white/10
            hover:text-[#00B0B9] hover:bg-white/3 transition-all duration-200">
          <IconArrow size={12} />
        </Link>
      </div>

      {/* ── Keyframes animation inline ── */}
      <style>{`
        @keyframes heroTextIn {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes tickerSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// SECTION 2 — VỀ CHÚNG TÔI (giống Coteccons)
// Coteccons: text trái + ảnh CEO phải, số liệu stats dạng grid lớn
// ─────────────────────────────────────────────────────────────────
function AboutSection({ companyInfo }: { companyInfo: CompanyInfo }) {
  const { t } = useLanguage();
  const stats = [
    { value: companyInfo.stats?.totalProjects ?? "100+", label: t('home', 'projectsLabel') },
    { value: companyInfo.stats?.totalEngineers ?? "1400+", label: t('home', 'engineersLabel') },
    { value: companyInfo.stats?.totalEmployees ?? "200+", label: t('home', 'managementLabel') },
    { value: "2014", label: t('home', 'establishedLabel') },
  ];

  return (
    <section className="bg-white overflow-hidden">
      {/* Grid 2 cột: text/stats trái + ảnh phải */}
      <div className="grid grid-cols-1 xl:grid-cols-2 min-h-[600px]">

        {/* Cột trái: tiêu đề + mô tả + link + stats */}
        <div className="flex flex-col justify-center px-8 md:px-14 xl:px-20 py-20 xl:py-24">
          <FadeIn direction="left">
            {/* Label nhỏ */}
            <p className="text-xs text-[#00B0B9] font-black uppercase tracking-[0.35em] mb-6">
              {t('home', 'aboutUs')}
            </p>

            {/* Tiêu đề h2 — Coteccons dùng serif/condensed bold rất lớn */}
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-[#1a2540]
              leading-tight mb-6 uppercase">
              {companyInfo.name}
            </h2>

            {/* Đường kẻ */}
            <div className="w-14 h-[3px] bg-[#00B0B9] mb-8" />

            {/* Mô tả — Coteccons dùng 2 đoạn ngắn, chữ lớn */}
            <div className="text-gray-600 text-base md:text-lg leading-[1.85] space-y-4 mb-8 max-w-lg"
              dangerouslySetInnerHTML={{ __html: companyInfo.description || "" }} />

            {/* Link "Xem thêm" kiểu Coteccons */}
            <Link href="/introduction"
              className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-[0.2em]
                text-[#1a2540] hover:text-[#00B0B9] transition-colors duration-200 group">
              Xem thêm
              <span className="inline-flex items-center justify-center w-9 h-9
                border border-[#1a2540] group-hover:border-[#00B0B9]
                group-hover:bg-[#00B0B9] group-hover:text-white
                transition-all duration-200">
                <IconArrow />
              </span>
            </Link>
          </FadeIn>
        </div>

        {/* Cột phải: ảnh công ty */}
        <FadeIn direction="right">
          <div className="relative w-full h-[400px] xl:h-full min-h-[500px]">
            <Image
              src={companyInfo.thumbnail?.url || "/images/page/section-2-tamnhin.jpg"}
              alt={companyInfo.thumbnail?.alt || companyInfo.name}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 50vw"
              quality={80}
            />
            {/* Overlay nhẹ */}
            <div className="absolute inset-0 bg-[#1a2540]/10" />

            {/* Badge số liệu nằm đè lên ảnh — đúng style Coteccons */}
            <div className="absolute bottom-0 left-0 right-0 grid grid-cols-2 bg-[#1a2540]/90 backdrop-blur-sm">
              {stats.map((stat, i) => (
                <div key={i}
                  className={`px-8 py-6 ${i < 2 ? "border-b border-white/10" : ""} ${i % 2 === 0 ? "border-r border-white/10" : ""}`}>
                  <p className="text-2xl md:text-3xl font-black text-white tabular-nums">{stat.value}</p>
                  <p className="text-white/50 text-xs uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// SECTION 3 — ĐỊNH HƯỚNG PHÁT TRIỂN / DỊCH VỤ (giống Coteccons)
// Coteccons: list tabs /01 /02 /03 /04 trái, ảnh lớn phải
// ─────────────────────────────────────────────────────────────────
function ServicesSection({ interiorStyles, architectureTypes }: {
  interiorStyles: InteriorStyle[];
  architectureTypes: ArchitectureType[];
}) {
  const [activeTab, setActiveTab] = useState(0);
  const { t } = useLanguage();

  // Gộp dịch vụ: nội thất + kiến trúc
  const services = [
    ...interiorStyles.slice(0, 3).map((s, i) => ({
      index: i + 1,
      title: s.name,
      slug: `/furniture/${s.slug}`,
      description: s.description || "Dịch vụ thiết kế nội thất chuyên nghiệp, tối giản và sáng tạo.",
      image: s.image || "/images/page/overlay-noithat.jpg",
      category: "Nội thất",
    })),
    ...architectureTypes.slice(0, 2).map((t, i) => ({
      index: interiorStyles.slice(0, 3).length + i + 1,
      title: t.name,
      slug: `/construction/${t.slug}`,
      description: t.description || "Giải pháp thiết kế kiến trúc hiện đại, bền vững và sáng tạo.",
      image: t.image || "/images/page/overlay-kientruc.jpg",
      category: "Kiến trúc",
    })),
  ];

  // Fallback nếu chưa có data
  const fallback = [
    { index: 1, title: "Nội thất hiện đại", slug: "/furniture", description: "Thiết kế nội thất hiện đại, tối giản và chú trọng công năng sử dụng.", image: "/images/page/overlay-noithat.jpg", category: "Nội thất" },
    { index: 2, title: "Phong cách Indochine", slug: "/furniture", description: "Không gian nội thất mang hơi thở Đông Dương, sang trọng và đậm chất văn hoá.", image: "/images/page/section-2-tamnhin.jpg", category: "Nội thất" },
    { index: 3, title: "Kiến trúc nhà phố", slug: "/construction", description: "Giải pháp kiến trúc tối ưu cho nhà phố, tận dụng tối đa không gian sử dụng.", image: "/images/page/overlay-kientruc.jpg", category: "Kiến trúc" },
    { index: 4, title: "Biệt thự & Villa", slug: "/construction", description: "Thiết kế biệt thự đẳng cấp, thể hiện phong cách và giá trị của gia chủ.", image: "/images/page/duan-overlay.jpg", category: "Kiến trúc" },
  ];

  const items = services.length > 0 ? services : fallback;
  const active = items[activeTab];

  return (
    <section className="bg-[#1a2540] relative overflow-hidden">
      {/* Ảnh nền overlay */}
      <div className="absolute inset-0">
        <Image src="/images/page/section-4-5-overlay-image.jpg" alt="" fill
          className="object-cover opacity-10" quality={50} sizes="100vw" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-14 py-20 md:py-28">
        {/* Header section */}
        <div className="mb-14 flex items-start justify-between flex-wrap gap-6">
          <div>
            <p className="text-xs text-[#00B0B9] font-black uppercase tracking-[0.35em] mb-4">{t('home', 'services')}</p>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-white uppercase leading-tight">
              {t('home', 'developmentDirection').split(' ').slice(0, -1).join(' ')}<br />{t('home', 'developmentDirection').split(' ').slice(-1).join(' ')}
            </h2>
          </div>
          <Link href="/furniture"
            className="self-end inline-flex items-center gap-3 text-sm font-black uppercase
              tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-200 group">
            Xem thêm
            <span className="inline-flex items-center justify-center w-9 h-9
              border border-white/30 group-hover:border-white
              group-hover:bg-white group-hover:text-[#1a2540]
              transition-all duration-200">
              <IconArrow />
            </span>
          </Link>
        </div>

        {/* Layout: tabs trái + ảnh phải — đúng cấu trúc Coteccons */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 xl:gap-16">

          {/* Cột trái: danh sách tab /01 /02 /03 */}
          <div className="space-y-0">
            {items.map((item, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`w-full flex items-start gap-6 py-6 border-b text-left cursor-pointer
                  transition-all duration-300 group
                  ${i === activeTab
                    ? "border-[#00B0B9]/50"
                    : "border-white/10 hover:border-white/30"}`}
              >
                {/* Số thứ tự */}
                <span className={`text-xs font-black tracking-[0.2em] shrink-0 pt-1 tabular-nums
                  ${i === activeTab ? "text-[#00B0B9]" : "text-white/30 group-hover:text-white/50"}`}>
                  /{String(item.index).padStart(2, "0")}
                </span>

                <div className="flex-1">
                  {/* Badge category */}
                  <span className={`text-[10px] font-bold uppercase tracking-widest mb-2 block
                    ${i === activeTab ? "text-[#00B0B9]" : "text-white/30"}`}>
                    {item.category}
                  </span>

                  {/* Tiêu đề */}
                  <h3 className={`text-lg md:text-xl font-black uppercase transition-colors duration-200
                    ${i === activeTab ? "text-white" : "text-white/50 group-hover:text-white/80"}`}>
                    {item.title}
                  </h3>

                  {/* Mô tả ngắn — chỉ hiện khi active */}
                  <div className={`overflow-hidden transition-all duration-500
                    ${i === activeTab ? "max-h-24 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                    <p className="text-white/50 text-sm leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                    <Link href={item.slug}
                      className="inline-flex items-center gap-2 mt-3 text-[#00B0B9] text-xs
                        font-black uppercase tracking-wider hover:text-white transition-colors duration-200">
                      {t('home', 'viewDetail')} <IconArrow size={10} />
                    </Link>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Cột phải: ảnh lớn */}
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[480px] overflow-hidden">
            {items.map((item, i) => (
              <div key={i}
                className={`absolute inset-0 transition-opacity duration-700
                  ${i === activeTab ? "opacity-100" : "opacity-0"}`}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  quality={75}
                  loading={i === 0 ? "eager" : "lazy"}
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2540]/60 to-transparent" />
                {/* Label trên ảnh */}
                <div className="absolute bottom-6 left-6">
                  <p className="text-[#00B0B9] text-xs font-black uppercase tracking-widest mb-1">
                    {item.category}
                  </p>
                  <h3 className="text-white text-xl md:text-2xl font-black uppercase">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// SECTION 4 — DỰ ÁN NỔI BẬT (giống Coteccons project grid)
// Coteccons: header + grid ảnh dự án, numbered list bên cạnh
// ─────────────────────────────────────────────────────────────────
function ProjectsSection() {
  const { t } = useLanguage();
  return (
    <section className="bg-[#f5f5f0] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-8 md:px-14">
        {/* Header */}
        <FadeIn>
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-xs text-[#00B0B9] font-black uppercase tracking-[0.35em] mb-4">{t('home', 'portfolio')}</p>
              <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-[#1a2540] uppercase leading-tight">
                {t('home', 'featuredProjects').split(' ').slice(0, -1).join(' ')}<br />{t('home', 'featuredProjects').split(' ').slice(-1).join(' ')}
              </h2>
            </div>
            <Link href="/projects"
              className="inline-flex items-center gap-3 text-sm font-black uppercase
                tracking-[0.2em] text-[#1a2540] hover:text-[#00B0B9]
                transition-colors duration-200 group self-end">
              {t('home', 'viewAll')}
              <span className="inline-flex items-center justify-center w-9 h-9
                border border-[#1a2540] group-hover:border-[#00B0B9]
                group-hover:bg-[#00B0B9] group-hover:text-white
                transition-all duration-200">
                <IconArrow />
              </span>
            </Link>
          </div>
        </FadeIn>
        <ConstructionFurnitureSection />
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// SECTION 5 — TIN TỨC (giống Coteccons news list)
// Coteccons: "Tin mới nhất" + danh sách numbered, 2 cột lớn/nhỏ
// ─────────────────────────────────────────────────────────────────
function NewsListSection() {
  const { t } = useLanguage();
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getNews(10).then(d => { setNews(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const formatDate = (d: string | Date) => {
    const dt = new Date(d);
    return `${dt.getDate().toString().padStart(2, "0")}/${(dt.getMonth() + 1).toString().padStart(2, "0")}/${dt.getFullYear()}`;
  };

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-8 md:px-14">

        {/* Header — giống Coteccons "Tin mới nhất" + xem thêm */}
        <FadeIn>
          <div className="flex items-end justify-between mb-12 border-b border-gray-100 pb-8 flex-wrap gap-4">
            <div>
              <p className="text-xs text-[#00B0B9] font-black uppercase tracking-[0.35em] mb-4">{t('home', 'latestNews')}</p>
              <h2 className="text-3xl md:text-4xl xl:text-5xl font-black text-[#1a2540] uppercase leading-tight">
                {t('home', 'latestNews')}
              </h2>
            </div>
            <Link href="/news"
              className="inline-flex items-center gap-3 text-sm font-black uppercase
                tracking-[0.2em] text-[#1a2540] hover:text-[#00B0B9]
                transition-colors duration-200 group self-end">
              Xem thêm
              <span className="inline-flex items-center justify-center w-9 h-9
                border border-[#1a2540] group-hover:border-[#00B0B9]
                group-hover:bg-[#00B0B9] group-hover:text-white
                transition-all duration-200">
                <IconArrow />
              </span>
            </Link>
          </div>
        </FadeIn>

        {/* Grid tin tức — Coteccons: 1 bài lớn trái + list nhỏ phải */}
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-8">
            <div className="aspect-video bg-gray-100 animate-pulse" />
            <div className="space-y-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex gap-4 pb-6 border-b border-gray-100">
                  <div className="w-8 h-4 bg-gray-100 animate-pulse shrink-0 mt-1" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-100 animate-pulse w-full" />
                    <div className="h-3 bg-gray-100 animate-pulse w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : news.length === 0 ? (
          <div className="py-16 text-center">
            <div className="w-8 h-px bg-gray-200 mx-auto mb-4" />
            <p className="text-gray-300 text-sm">{t('home', 'noNews')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-0 lg:gap-12">

            {/* Bài lớn bên trái — ảnh full + title */}
            <FadeIn direction="left">
              {news[0] && (
                <Link href={`/news/${news[0].slug}`}
                  className="group flex flex-col cursor-pointer">
                  {/* Ảnh */}
                  <div className="relative aspect-video overflow-hidden mb-5">
                    <Image
                      src={news[0].thumbnailUrl || "/images/page/image-not-found.jpg"}
                      alt={news[0].title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      quality={80}
                    />
                    {/* Badge category */}
                    {news[0].category?.name && (
                      <div className="absolute top-4 left-4 bg-[#00B0B9] text-white text-[10px] font-black px-3 py-1.5 uppercase tracking-wider">
                        {news[0].category.name}
                      </div>
                    )}
                  </div>
                  {/* Ngày + tiêu đề */}
                  <p className="text-xs text-[#00B0B9] font-bold uppercase tracking-widest mb-3">
                    {formatDate(news[0].publishedAt)}
                  </p>
                  <h3 className="text-xl md:text-2xl font-black text-[#1a2540] leading-snug
                    group-hover:text-[#00B0B9] transition-colors duration-200 mb-3 uppercase">
                    {news[0].title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                    {news[0].excerpt}
                  </p>
                  <div className="flex items-center gap-2 mt-5 text-[#1a2540] text-xs font-black uppercase tracking-wider
                    group-hover:text-[#00B0B9] transition-colors duration-200">
                    {t('home', 'readMore')} <IconArrow size={11} />
                  </div>
                </Link>
              )}
            </FadeIn>

            {/* List nhỏ bên phải — numbered như Coteccons */}
            <FadeIn direction="right" delay={100}>
              <div className="space-y-0">
                {news.slice(1, 7).map((article, i) => (
                  <Link key={article.id} href={`/news/${article.slug}`}
                    className="group flex gap-5 py-5 border-b border-gray-100 last:border-b-0 cursor-pointer">

                    {/* Số thứ tự — style Coteccons */}
                    <span className="text-xs font-black text-[#00B0B9]/40 group-hover:text-[#00B0B9]
                      transition-colors duration-200 shrink-0 pt-0.5 tabular-nums tracking-widest">
                      {String(i + 2).padStart(2, "0")}
                    </span>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1.5">
                        {formatDate(article.publishedAt)}
                        {article.category?.name && ` · ${article.category.name}`}
                      </p>
                      <h4 className="text-sm font-bold text-[#1a2540] leading-snug line-clamp-2
                        group-hover:text-[#00B0B9] transition-colors duration-200 uppercase">
                        {article.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        )}
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// SECTION 6 — LIÊN HỆ (ContactSection giữ nguyên, thêm wrapper đẹp)
// ─────────────────────────────────────────────────────────────────
function ContactWrapper({ companyInfo }: { companyInfo: CompanyInfo }) {
  return (
    <section className="bg-[#1a2540] relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src="/images/page/section-3-connect.png" alt="" fill
          className="object-cover opacity-5" quality={40} sizes="100vw" />
      </div>
      <div className="relative z-10">
        <ContactSection companyInfo={companyInfo} />
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────
export default function HomeClient({ heroSlides, interiorStyles, architectureTypes, companyInfo }: HomeProps) {
  const { t } = useLanguage();

  if (!heroSlides || heroSlides.length === 0) {
    return (
      <div className="w-full h-screen bg-[#0f1829] flex items-center justify-center">
        <p className="text-white/20 text-sm">{t('home', 'noSlides')}</p>
      </div>
    );
  }

  return (
    // Không có pt-[72px] — header là fixed, không chiếm không gian
    <div>
      {/* 1. HERO fullscreen */}
      <HeroSection slides={heroSlides} />

      {/* 2. VỀ CHÚNG TÔI */}
      <FadeIn>
        <AboutSection companyInfo={companyInfo} />
      </FadeIn>

      {/* 3. DỊCH VỤ / ĐỊNH HƯỚNG */}
      <ServicesSection interiorStyles={interiorStyles} architectureTypes={architectureTypes} />

      {/* 4. DỰ ÁN NỔI BẬT */}
      <ProjectsSection />

      {/* 5. TIN TỨC */}
      <NewsListSection />

      {/* 6. LIÊN HỆ */}
      <ContactWrapper companyInfo={companyInfo} />
    </div>
  );
}