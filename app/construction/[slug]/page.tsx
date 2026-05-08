import { notFound } from 'next/navigation';
import Image from 'next/image';
import ContactSection from '@/components/ContactSection';
import NewsSection from '@/components/NewsSection';
import ConstructionFurnitureSection from '@/components/ConstructionFurnitureSection';
import FadeIn from '@/components/FadeIn';
import { getArchitectureTypes, getArchitectureTypeBySlug, getCompanyInfo } from '@/lib/data-service';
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
  const type = await getArchitectureTypeBySlug(slug);

  if (!type) {
    return {
      title: 'Không tìm thấy',
    };
  }

  return {
    title: `Nguyen Minh Khang - Thiết Kế Kiến Trúc ${type.name} Chuyên Nghiệp TP.HCM`,
    description: `Nguyen Minh Khang - Thiết kế kiến trúc ${type.name.toLowerCase()} chuyên nghiệp, hiện đại và bền vững. Dịch vụ thiết kế và thi công xây dựng trọn gói tại TP.HCM.`,
    keywords: ["Nguyen Minh Khang", "thiết kế kiến trúc Nguyen Minh Khang", "xây dựng Nguyen Minh Khang", `thiết kế kiến trúc ${type.name.toLowerCase()}`, "thiết kế nhà phố", "thi công xây dựng trọn gói"],
    openGraph: {
      title: `Nguyen Minh Khang - Thiết Kế Kiến Trúc ${type.name}`,
      description: `Thiết kế kiến trúc ${type.name.toLowerCase()} chuyên nghiệp bởi Nguyen Minh Khang`,
      images: type.image ? [{ url: type.image }] : [],
    },
  };
}

export default async function ConstructionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [currentType, allTypes, companyInfo] = await Promise.all([
    getArchitectureTypeBySlug(slug),
    getArchitectureTypes(),
    getCompanyInfo()
  ]);

  if (!currentType) {
    notFound();
  }

  const otherTypes = allTypes.filter((t) => t.slug !== slug);

  return (
    <main className="min-h-screen mt-12 md:mt-20">
      <FadeIn>
        <section className="w-full bg-transparent py-6 mb-16 relative">
          <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto">
            <div className="text-center mb-8 pt-16">
              <div className="relative flex flex-col items-center justify-center gap-4 mb-2">
                <div className="relative z-10 flex items-center">
                  <h2 className="px-4 text-xl md:text-2xl font-bold text-[#1a2540] uppercase bg-white/80 backdrop-blur-sm">Kiến trúc {currentType.name}</h2>
                </div>
                <div className="w-80 h-[1.5px] rounded-full bg-[#1a2540] mx-auto"></div>
              </div>
            </div>

            <ConstructionFurnitureSection architectureTypeId={currentType.id} />
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={100}>
        <section className="mb-16 md:mb-20 px-4 xl:px-0">
          <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto relative mb-2">
            <div className="relative z-10 flex items-center justify-center md:justify-start">
              <h2 className="text-2xl font-bold text-[#1a2540] uppercase border-0 md:border-b border-[#1a2540] pb-4 mb-0 md:mb-4">Các kiến trúc khác</h2>
            </div>
          </div>
          <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto h-full grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {otherTypes.map((item) => (
              <a key={item.id} href={`/construction/${item.slug}`} className="group border border-[#1a2540] h-full p-3 flex flex-col items-start justify-start gap-2 cursor-pointer">
                <div className="w-full overflow-hidden flex items-center justify-center h-[30vh] md:h-[60vh] relative">
                  <Image src={item.image || '/images/page/image-not-found.jpg'} alt={item.name} fill className="object-cover group-hover:scale-105 transition-all duration-300" />
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white rounded-full p-3 bg-[#1a2540] text-xl" style={{ animation: 'scaleUpDown 1.1s ease-in-out infinite' }}>
                      <GiClick />
                    </span>
                  </div>
                </div>
                <h3 className="text-[#1a2540] w-full text-center py-2 md:py-0 text-lg md:text-xl xl:text-lg 2xl:text-2xl italic font-semibold">{item.name}</h3>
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
