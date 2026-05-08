'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { HeroSlide } from '@/types';

interface HeroSectionProps {
  slides: HeroSlide[];
  showDots?: boolean;
  autoPlay?: boolean;
  interval?: number;
}

export default function HeroSection({ slides, showDots = true, autoPlay = true, interval = 5000 }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;

    setIsTransitioning(true);
    const fadeTimer = setTimeout(() => setIsTransitioning(false), 500);
    const timer = setInterval(() => { setCurrentSlide((prev) => (prev + 1) % slides.length); }, interval);

    return () => {
      clearInterval(timer);
      clearTimeout(fadeTimer);
    };
  }, [slides.length, currentSlide, autoPlay, interval]);

  const handleSlideChange = (index: number) => {
    if (!isTransitioning && index !== currentSlide) {
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 500);
    }
  };

  if (slides.length === 0) {
    return (
      <section className="relative w-full overflow-hidden mt-26" style={{ height: '30vh' }}>
        <div className="absolute inset-0 bg-linear-to-b from-gray-100 to-gray-200" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <p className="text-gray-500 text-lg md:text-xl italic">Chưa có slide</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full h-auto py-12 md:py-20 overflow-hidden mt-26">
      {slides.map((slide, index) => (
        <div key={slide.id} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10'}`}>
          {slide.video ? (
            <video src={slide.video} className="w-full h-full object-cover" autoPlay loop muted playsInline />
          ) : (
            <Image 
              src={slide.image || '/images/page/image-not-found.jpg'} 
              alt={slide.title || 'Hero slide image'} 
              fill 
              className="object-cover" 
              priority={index === 0} 
              fetchPriority={index === 0 ? "high" : "auto"}
              sizes="100vw" 
              quality={index === 0 ? 85 : 75} 
            />
          )}
          <div className="absolute inset-0 bg-black/70" />
        </div>
      ))}

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 md:px-4 text-center">
        <div
          className={`transition-all duration-1000 ease-out flex flex-col items-center ${isTransitioning ? 'opacity-0 transform translate-y-0 scale-100' : 'opacity-100 transform translate-y-0 scale-100'}`}>
          {slides[currentSlide].title && (
            <h2 className="text-xl md:text-2xl font-bold text-white mb-4 leading-10">{slides[currentSlide].title}</h2>
          )}
          {slides[currentSlide].subtitle && (
            <h3 className="text-lg text-white italic max-w-3xl pb-4">{slides[currentSlide].subtitle}</h3>
          )}
          {(slides[currentSlide].title || slides[currentSlide].subtitle || slides[currentSlide].description) && (
            <div className='w-[300px] h-px rounded-full bg-white'></div>
          )}
          {slides[currentSlide].description && (
            <div className="max-w-3xl 2xl:max-w-4xl mt-4 text-gray-100 text-lg leading-relaxed">
              <p>{slides[currentSlide].description}</p>
            </div>
          )}
        </div>

        {showDots && slides.length > 1 && (
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex items-center gap-3">
            {slides.map((_, index) => (
              <button key={index} onClick={() => handleSlideChange(index)} className={`transition-all duration-300 rounded-full cursor-pointer hover:opacity-80 ${index === currentSlide ? 'bg-[#1a2540] w-3 h-3 border-2 border-[#1a2540]' : 'bg-white border-2 border-[#1a2540] w-3 h-3'}`} aria-label={`Go to slide ${index + 1}`} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
