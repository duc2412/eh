import ContactSection from "@/components/ContactSection";
import FadeIn from "@/components/FadeIn";

import {
  getHeroSlides,
  getCompanyInfo,
} from "@/lib/data-service";

import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title:
    "Nguyen Minh Khang - Liên Hệ Tư Vấn Thiết Kế Xây Dựng",
  description:
    "Liên hệ Nguyen Minh Khang để được tư vấn miễn phí về thiết kế và thi công xây dựng.",
};

export const revalidate = 1800;

export default async function ContactPage() {
  const [heroSlides, companyInfo] = await Promise.all([
    getHeroSlides("contact"),
    getCompanyInfo(),
  ]);

  const hero = heroSlides?.[0];

  return (
    <main className="bg-white overflow-hidden">
      <FadeIn>
        {/* HERO SECTION */}
        <section className="relative min-h-screen w-full overflow-hidden">
          {/* BACKGROUND */}
          <div className="absolute inset-0">
            {hero?.video ? (
              <video
                className="w-full h-full object-cover"
                src={hero.video}
                autoPlay
                loop
                muted
                playsInline
              />
            ) : hero?.image ? (
              <Image
                src={hero.image}
                alt={hero.title || "Contact"}
                fill
                priority
                className="object-cover"
              />
            ) : (
              <video
                className="w-full h-full object-cover"
                src="/videos/contact-video.mp4"
                autoPlay
                loop
                muted
                playsInline
              />
            )}

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          {/* CONTENT */}
          <div className="relative z-10 min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
              <div className="grid lg:grid-cols-2 gap-20 items-center">
                {/* LEFT CONTENT */}
                <div className="text-white">
                  <p className="uppercase tracking-[6px] text-gray-300 text-sm mb-6">
                    Contact Us
                  </p>

                  <h1 className="text-5xl md:text-7xl font-light leading-tight mb-8">
                    Đồng hành cùng bạn kiến tạo công trình đẳng cấp
                  </h1>

                  <div className="w-32 h-[2px] bg-white mb-8"></div>

                  <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-2xl">
                    Chúng tôi luôn sẵn sàng tư vấn, thiết kế và thi công
                    các công trình kiến trúc hiện đại với chất lượng
                    cao cấp và giải pháp tối ưu.
                  </p>

                  <div className="mt-16 flex items-center gap-4">
                    <div className="w-16 h-[1px] bg-white"></div>

                    <span className="uppercase tracking-[4px] text-sm text-gray-300">
                      Nguyen Minh Khang Construction
                    </span>
                  </div>
                </div>

                {/* RIGHT FORM */}
                <div className="backdrop-blur-md bg-white/10 border border-white/10 p-6 md:p-10 rounded-none">
                  <ContactSection companyInfo={companyInfo} />
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM FADE */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/70 to-transparent"></div>
        </section>

        {/* COMPANY SECTION */}
        <section className="bg-[#f5f5f3] py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <p className="uppercase tracking-[5px] text-gray-500 text-sm mb-5">
                  Why Choose Us
                </p>

                <h2 className="text-4xl lg:text-6xl font-light text-[#111] leading-tight mb-8">
                  Giải pháp thiết kế và thi công chuyên nghiệp
                </h2>

                <p className="text-gray-600 text-lg leading-8">
                  Chúng tôi mang đến các giải pháp xây dựng hiện đại,
                  đảm bảo tính thẩm mỹ, công năng và chất lượng bền vững
                  cho mọi công trình.
                </p>
              </div>

              <div className="relative h-[600px] overflow-hidden">
                <Image
                  src="/images/page/quy-trinh-background.jpg"
                  alt="Construction"
                  fill
                  className="object-cover hover:scale-105 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </section>
      </FadeIn>
    </main>
  );
}