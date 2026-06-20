"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import type { HeroSlide, InteriorStyle } from "@/types";

interface FurnitureHeroSliderProps {
  interiorStyles: InteriorStyle[];
  hero?: HeroSlide | null;
}

export default function FurnitureHeroSlider({ interiorStyles, hero }: FurnitureHeroSliderProps) {
  const slides: InteriorStyle[] = interiorStyles.length
    ? interiorStyles
    : hero
    ? [
        {
          id: -1,
          name: hero.title || "Nội Thất",
          slug: "#",
          description: hero.description || "Khám phá phong cách nội thất hiện đại.",
          image: hero.image || "/images/page/overlay-noithat.jpg",
          imageAlt: hero.imageAlt || hero.title || "Furniture Hero",
          order: 0,
        } as InteriorStyle,
      ]
    : [];

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!slides.length) {
    return null;
  }

  return (
    <section className="relative overflow-hidden bg-[#07111f]">
      <div className="relative h-[calc(100vh-90px)] w-full">
        {mounted ? (
          <Swiper
            modules={[Autoplay, Navigation]}
            slidesPerView={1}
            centeredSlides
            loop={slides.length > 1}
            spaceBetween={0}
            autoplay={{ delay: 3200, disableOnInteraction: false }}
            navigation
            speed={1100}
            className="full-screen-center-swiper h-full"
          >
            {slides.map((item) => (
              <SwiperSlide key={item.id} className="relative h-full w-full">
                <Link
                  href={item.slug !== "#" ? `/furniture/${item.slug}` : "/furniture"}
                  className="group block h-full"
                >
                  <div className="absolute inset-0">
                    <SafeImage
                      src={item.image || "/images/page/overlay-noithat.jpg"}
                      fallbackSrc="/images/page/image-not-found.jpg"
                      alt={item.imageAlt || item.name}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-105"
                      sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-black/25 transition duration-500 group-hover:bg-black/30" />
                  </div>

                  <div className="absolute bottom-4 right-4 z-10 w-full max-w-[90%] sm:bottom-6 sm:right-6 sm:max-w-[420px] lg:max-w-[480px]">
                    <div className="rounded-[1.25rem] border border-white/20 bg-[#00B0B9] p-5 text-white shadow-[0_16px_36px_rgba(0,0,0,0.22)] transition duration-500 hover:-translate-y-1 sm:p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/80 sm:text-[11px]">
                        {hero?.subtitle || "NỘI THẤT"}
                      </p>
                      <h2 className="mt-3 text-2xl font-semibold uppercase tracking-[0.03em] sm:text-3xl lg:text-[2.4rem]">
                        {item.name}
                      </h2>
                      <p className="mt-4 text-sm leading-6 text-white/90 sm:text-[0.95rem] line-clamp-3">
                        {item.description || "Xem chi tiết phong cách nội thất cao cấp."}
                      </p>
                      <div className="mt-6 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-white">
                        <span>XEM CHI TIẾT</span>
                        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <Link
            href={slides[0].slug !== "#" ? `/furniture/${slides[0].slug}` : "/furniture"}
            className="group block h-full"
          >
            <div className="relative h-full min-h-[560px] overflow-hidden bg-black">
              <SafeImage
                src={slides[0].image}
                fallbackSrc="/images/page/image-not-found.jpg"
                alt={slides[0].imageAlt || slides[0].name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}
