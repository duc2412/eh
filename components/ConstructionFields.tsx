'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const fieldsData = [
  { id: 1, icon: '/images/icon-thuong-mai.png', title: 'Thương mại' },
  { id: 2, icon: '/images/icon-khu-dan-cu.png', title: 'Khu dân cư' },
  { id: 3, icon: '/images/icon-ha-tang.png', title: 'Hạ tầng' },
  { id: 4, icon: '/images/icon-khach-san.png', title: 'Khách sạn\n& Nghỉ dưỡng' },
  { id: 5, icon: '/images/icon-khu-cong-nghiep.png', title: 'Khu công nghiệp' },
  { id: 6, icon: '/images/icon-truong-hoc.png', title: 'Trường học\n& Bệnh viện' },
];

export default function ConstructionFields() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 px-6 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          {/* Tiêu đề */}
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0e2150] uppercase">
            LĨNH VỰC XÂY DỰNG
          </h2>

          <div className={`mt-8 transition-all duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {/* Khung viền chính */}
            <div className="border-y-2 border-black py-8">
              {/* Lưới Icon */}
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {fieldsData.map((field) => (
                <div key={field.id} className="flex flex-col items-start gap-4">
                  {/* Icon */}
                  <div className="h-20 w-20 rounded-md bg-white p-2 shadow-sm flex items-center justify-center overflow-hidden">
                    <Image src={field.icon} alt={field.title} width={64} height={64} className="object-contain" />
                  </div>

                  {/* Text */}
                  <div className="whitespace-pre-line text-sm font-semibold text-[#0e2150]">
                    {field.title}
                  </div>
                </div>
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
