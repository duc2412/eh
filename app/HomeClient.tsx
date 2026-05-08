'use client';

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import DropdownCard from "@/components/DropdownCard";
import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import ConstructionFurnitureSection from "@/components/ConstructionFurnitureSection";
import FadeIn from "@/components/FadeIn";
import type { HeroSlide, InteriorStyle, ArchitectureType, CompanyInfo } from "@/types";
import { FaChevronLeft, FaChevronRight, FaArrowRight } from "react-icons/fa";

interface HomeProps {
  heroSlides: HeroSlide[];
  interiorStyles: InteriorStyle[];
  architectureTypes: ArchitectureType[];
  companyInfo: CompanyInfo;
}

// Ticker news chạy ngang
function NewsTicker({ news }: { news: { title: string; href: string }[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (news.length === 0) return;
    const t = setInterval(() => setCurrent(p => (p + 1) % news.length), 4500);
    return () => clearInterval(t);
  }, [news.length]);

  if (news.length === 0) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 z-30 flex items-stretch" style={{ height: "56px" }}>
      {/* Label TIN MỚI NHẤT */}
      <div className="flex items-center gap-0 shrink-0">
        <div
          className="flex items-center px-5 h-full text-white text-xs font-black tracking-[0.18em] uppercase"
          style={{ background: "#00B0B9", minWidth: "160px" }}
        >
          Tin mới nhất
        </div>
        {/* prev/next arrows teal */}
        <div className="flex flex-col h-full" style={{ background: "#009aa3" }}>
          <button
            onClick={() => setCurrent(p => (p - 1 + news.length) % news.length)}
            className="flex-1 flex items-center justify-center px-3 text-white hover:bg-white/10 transition-colors cursor-pointer border-b border-white/20"
            aria-label="Tin trước"
          >
            <FaChevronLeft size={10} />
          </button>
          <button
            onClick={() => setCurrent(p => (p + 1) % news.length)}
            className="flex-1 flex items-center justify-center px-3 text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Tin tiếp"
          >
            <FaChevronRight size={10} />
          </button>
        </div>
      </div>

      {/* Nội dung tin */}
      <div
        className="flex-1 flex items-center px-6 overflow-hidden"
        style={{ background: "#1a2540" }}
      >
        <Link
          href={news[current].href}
          className="text-white text-sm font-medium tracking-wide truncate hover:text-[#00B0B9] transition-colors duration-300 uppercase"
        >
          {news[current].title}
        </Link>
      </div>

      {/* Mũi tên phải */}
      <Link
        href="/news"
        className="flex items-center px-5 text-white hover:text-[#00B0B9] transition-colors shrink-0"
        style={{ background: "#1a2540", borderLeft: "1px solid rgba(255,255,255,0.1)" }}
        aria-label="Xem tất cả tin"
      >
        <FaArrowRight size={14} />
      </Link>
    </div>
  );
}

export default function HomeClient({ heroSlides, interiorStyles, architectureTypes, companyInfo }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const slides = heroSlides;

  // Tạo danh sách tin cho ticker từ companyInfo hoặc placeholder
  const tickerNews = slides.map((s, i) => ({
    title: s.title || `Dự án nổi bật ${i + 1}`,
    href: "/news",
  }));

  const changeSlide = (next: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide(next);
    setTimeout(() => setIsTransitioning(false), 700);
  };

  const prev = () => changeSlide((currentSlide - 1 + slides.length) % slides.length);
  const next = () => changeSlide((currentSlide + 1) % slides.length);

  useEffect(() => {
    if (slides.length === 0) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide(p => (p + 1) % slides.length);
    }, 6000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [slides.length]);

  if (!slides || slides.length === 0) {
    return (
      <main className="pt-[72px]">
        <section className="w-full h-screen bg-gray-100 flex items-center justify-center">
          <p className="text-gray-400 text-lg italic">Chưa có slide nào. Hãy thêm qua Admin.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-[72px]">
      {/* ══════════════════════════════════════════════
          HERO — full screen, không text overlay, mũi tên 2 bên
          ══════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden" style={{ height: "calc(100vh - 72px)" }}>
        {/* Slides */}
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {slide.video ? (
              <video
                src={slide.video}
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay loop muted playsInline
              />
            ) : (
              <Image
                src={slide.image || "/images/page/image-not-found.jpg"}
                alt={slide.title || "Hero"}
                fill
                className="object-cover"
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : "auto"}
                sizes="100vw"
                quality={i === 0 ? 90 : 75}
              />
            )}
            {/* overlay nhẹ phía dưới để thanh news dễ đọc */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/30 to-transparent" />
          </div>
        ))}

        {/* Mũi tên trái */}
        <button
          onClick={prev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full border border-white/50 bg-black/20 text-white hover:bg-black/40 hover:border-white transition-all duration-200 cursor-pointer backdrop-blur-sm"
          aria-label="Slide trước"
        >
          <FaChevronLeft size={16} />
        </button>

        {/* Mũi tên phải */}
        <button
          onClick={next}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full border border-white/50 bg-black/20 text-white hover:bg-black/40 hover:border-white transition-all duration-200 cursor-pointer backdrop-blur-sm"
          aria-label="Slide tiếp"
        >
          <FaChevronRight size={16} />
        </button>

        {/* Dots chỉ vị trí slide */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => changeSlide(i)}
              className={`rounded-full cursor-pointer transition-all duration-300 ${
                i === currentSlide
                  ? "w-6 h-2 bg-[#00B0B9]"
                  : "w-2 h-2 bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Thanh tin tức navy phía dưới */}
        <NewsTicker news={tickerNews} />
      </section>

      {/* ══════════════════════════════════════════════
          GIỚI THIỆU CÔNG TY
          ══════════════════════════════════════════════ */}
      <FadeIn>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 xl:px-8">
            <div className="text-center mb-12">
              <p className="text-xs uppercase tracking-[0.3em] text-[#00B0B9] font-bold mb-3">Về chúng tôi</p>
              <h2 className="text-2xl md:text-4xl font-black text-[#1a2540] leading-tight mb-4">
                {companyInfo.name}
              </h2>
              <p className="text-gray-500 italic text-lg max-w-2xl mx-auto">"{companyInfo.slogan}"</p>
              <div className="w-16 h-1 bg-[#00B0B9] mx-auto mt-6" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
              <div className="space-y-5 text-gray-600 leading-relaxed text-base">
                <p dangerouslySetInnerHTML={{ __html: companyInfo.description }} />

                <ul className="space-y-3">
                  {[
                    { label: "Quy trình", text: "Xin phép → Thiết kế → Xây dựng → Nội thất → Hoàn công" },
                    { label: "Giá trị cốt lõi", text: "Tận tâm – Tầm nhìn – Uy tín – Sáng tạo – Chất lượng" },
                    { label: "Đội ngũ", text: `${companyInfo.stats?.totalEmployees ?? 0} nhân viên — ${companyInfo.stats?.totalEngineers ?? 0} kỹ sư — ${companyInfo.stats?.totalArchitects ?? 0} kiến trúc sư` },
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00B0B9] mt-2 shrink-0" />
                      <span>
                        <strong className="text-[#1a2540]">{item.label}:</strong>{" "}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Link
                    href="/introduction"
                    className="inline-flex items-center gap-2 px-7 py-3 bg-[#1a2540] text-white text-sm font-bold uppercase tracking-wider hover:bg-[#00B0B9] transition-colors duration-200"
                  >
                    Hồ sơ năng lực <FaArrowRight size={12} />
                  </Link>
                  {companyInfo.hotlines?.[0] && (
                    <a
                      href={`tel:${companyInfo.hotlines[0].replace(/\D/g, "")}`}
                      className="inline-flex items-center gap-2 px-7 py-3 border-2 border-[#1a2540] text-[#1a2540] text-sm font-bold uppercase tracking-wider hover:border-[#00B0B9] hover:text-[#00B0B9] transition-colors duration-200"
                    >
                      {companyInfo.hotlines[0]}
                    </a>
                  )}
                </div>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={companyInfo.thumbnail?.url || "/images/page/image-not-found.jpg"}
                  alt={companyInfo.name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1280px) 100vw, 50vw"
                  quality={80}
                />
                {/* viền teal góc dưới phải */}
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#00B0B9]" />
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* ══════════════════════════════════════════════
          DỰ ÁN NỔI BẬT
          ══════════════════════════════════════════════ */}
      <FadeIn delay={100}>
        <section className="w-full bg-[#f7f8f9] py-20 relative">
          <div className="max-w-7xl mx-auto px-6 xl:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#00B0B9] font-bold mb-2">Portfolio</p>
                <h2 className="text-2xl md:text-4xl font-black text-[#1a2540]">Dự án nổi bật</h2>
              </div>
              <Link
                href="/projects"
                className="hidden md:flex items-center gap-2 text-sm font-bold text-[#1a2540] hover:text-[#00B0B9] transition-colors uppercase tracking-wider"
              >
                Xem tất cả <FaArrowRight size={12} />
              </Link>
            </div>
            <ConstructionFurnitureSection />
          </div>
        </section>
      </FadeIn>

      {/* ══════════════════════════════════════════════
          DỊCH VỤ — nền tối
          ══════════════════════════════════════════════ */}
      <section className="w-full bg-[#1a2540] relative">
        <div className="absolute inset-0">
          <div className="sticky top-0 h-screen w-full">
            <Image
              src="/images/page/section-4-5-overlay-image.jpg"
              alt="overlay"
              fill
              className="object-cover opacity-20"
              quality={60}
              sizes="100vw"
            />
          </div>
        </div>
        <div className="relative z-10">
          <DropdownCard
            title="Nội thất"
            subtitle="Thiết kế nội thất hiện đại và tinh tế"
            description="Nguyễn Minh Khang mang đến dịch vụ thiết kế nội thất hiện đại, tối giản và chú trọng công năng. Chúng tôi tạo không gian sang trọng, tinh tế và phù hợp phong cách sống của từng khách hàng."
            items={interiorStyles}
            variant="furniture"
            linkText="Xem chi tiết nội thất"
            linkHref="/furniture"
          />
          <DropdownCard
            title="Kiến trúc"
            subtitle="Thiết kế kiến trúc nhà phố và biệt thự"
            description="Nguyễn Minh Khang mang đến giải pháp thiết kế kiến trúc hiện đại, tối ưu và giàu tính thẩm mỹ. Công trình bền vững, hài hòa và phù hợp nhu cầu của từng khách hàng."
            items={architectureTypes}
            variant="construction"
            linkText="Xem chi tiết kiến trúc"
            linkHref="/construction"
          />
          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>

      {/* ══════════════════════════════════════════════
          TIN TỨC
          ══════════════════════════════════════════════ */}
      <section className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto px-6 xl:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#00B0B9] font-bold mb-2">Cập nhật</p>
              <h2 className="text-2xl md:text-4xl font-black text-[#1a2540]">Tin tức mới nhất</h2>
            </div>
            <Link
              href="/news"
              className="hidden md:flex items-center gap-2 text-sm font-bold text-[#1a2540] hover:text-[#00B0B9] transition-colors uppercase tracking-wider"
            >
              Xem tất cả <FaArrowRight size={12} />
            </Link>
          </div>
          <NewsSection />
        </div>
      </section>
    </main>
  );
}
