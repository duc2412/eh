import { notFound } from 'next/navigation';
import Image from 'next/image';
import ContactSection from '@/components/ContactSection';
import NewsSection from '@/components/NewsSection';
import ConstructionFurnitureSection from '@/components/ConstructionFurnitureSection';
import FadeIn from '@/components/FadeIn';
import { getInteriorStyles, getInteriorStyleBySlug, getCompanyInfo } from '@/lib/data-service';
import { GiClick } from 'react-icons/gi';

interface PageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 1800;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

// Removed generateStaticParams to prevent build-time database connection exhaustion
// Pages will be generated on-demand with ISR

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const style = await getInteriorStyleBySlug(slug);

  if (!style) {
    return {
      title: 'Không tìm thấy',
    };
  }

  return {
    title: `Nguyen Minh Khang - Thiết Kế Nội Thất ${style.name} Chuyên Nghiệp TP.HCM`,
    description: `Nguyen Minh Khang - Thiết kế nội thất ${style.name.toLowerCase()} chuyên nghiệp, sang trọng và hiện đại. Dịch vụ thiết kế và thi công nội thất trọn gói tại TP.HCM.`,
    keywords: ["Nguyen Minh Khang", "thiết kế nội thất Nguyen Minh Khang", `thiết kế nội thất ${style.name.toLowerCase()}`, "thiết kế nội thất hiện đại", "thi công nội thất"],
    openGraph: {
      title: `Nguyen Minh Khang - Thiết Kế Nội Thất ${style.name}`,
      description: `Thiết kế nội thất ${style.name.toLowerCase()} chuyên nghiệp bởi Nguyen Minh Khang`,
      images: style.image ? [{ url: style.image }] : [],
    },
  };
}

export default async function FurnitureDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [currentStyle, allStyles, companyInfo] = await Promise.all([
    getInteriorStyleBySlug(slug),
    getInteriorStyles(),
    getCompanyInfo()
  ]);

  if (!currentStyle) {
    notFound();
  }

  const otherStyles = allStyles.filter((s) => s.slug !== slug);

  return (
    <main className="min-h-screen mt-12 md:mt-20">
      <FadeIn>
        <section className="w-full bg-transparent py-6 mb-16 relative">
          <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto">
            <div className="text-center mb-8 pt-16">
              <div className="relative flex flex-col items-center justify-center gap-4 mb-2">
                <div className="relative z-10 flex items-center">
                  <h2 className="px-4 text-2xl font-bold text-[#1a2540] uppercase bg-white/80 backdrop-blur-sm">Nội thất {currentStyle.name}</h2>
                </div>
                <div className="w-48 h-[1.5px] rounded-full bg-[#1a2540] mx-auto"></div>
              </div>
            </div>

            <ConstructionFurnitureSection interiorStyleId={currentStyle.id} />
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={100}>
        <section className="mb-16 md:mb-20 px-4 xl:px-0">
          <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto relative mb-2">
            <div className="relative z-10 flex items-center justify-center md:justify-start">
              <h2 className="text-xl md:text-2xl font-bold text-[#1a2540] uppercase border-0 md:border-b border-[#1a2540] pb-4 b-0 md:mb-4">Các nội thất khác</h2>
            </div>
          </div>
          <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto h-full grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {otherStyles.map((item) => (
              <a key={item.id} href={`/furniture/${item.slug}`} className="group border border-[#1a2540] h-full p-3 flex flex-col items-end justify-end gap-2 cursor-pointer">
                <h3 className="text-[#1a2540] text-center w-full py-2 md:py-0 text-lg md:text-xl xl:text-lg 2xl:text-xl italic font-semibold">{item.name}</h3>
                <div className="w-full overflow-hidden flex items-center justify-center h-[30vh] md:h-[60vh] relative">
                  <Image src={item.image || '/images/page/image-not-found.jpg'} alt={item.name} fill className="object-cover group-hover:scale-105 transition-all duration-300" />
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white rounded-full p-3 bg-[#1a2540] text-xl" style={{ animation: 'scaleUpDown 1.1s ease-in-out infinite' }}>
                      <GiClick />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </FadeIn>

      <section className="relative h-auto mb-12 w-full">
        <div className="absolute inset-0">
          <div className="sticky top-0 h-screen w-full">
            <Image src="/images/page/quy-trinh-background.jpg" alt="overlay-image" fill className="object-cover" />
            <div className="absolute inset-0 bg-[#1f2020]/75"></div>
          </div>
        </div>

        <div className="relative z-10">
          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>

      <section className="w-full bg-white pb-6 md:py-12 relative z-10">
        <NewsSection />
      </section>
    </main>
  );
}
