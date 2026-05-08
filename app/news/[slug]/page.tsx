import { notFound } from 'next/navigation';
import Image from 'next/image';
import NewsSection from '@/components/NewsSection';
import ContactSection from '@/components/ContactSection';
import FadeIn from '@/components/FadeIn';
import SchemaMarkup from '@/components/SchemaMarkup';
import { getNews, getNewsBySlug, getCompanyInfo } from '@/lib/data-service';

interface PageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 600; // Revalidate every 10 minutes
export const dynamic = 'force-dynamic'; // Force dynamic rendering
export const dynamicParams = true; // Allow dynamic routes

// Removed generateStaticParams to prevent build-time database connection exhaustion
// Pages will be generated on-demand with ISR

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);

  if (!article) {
    return {
      title: 'Không tìm thấy',
    };
  }

  return {
    title: article.seoTitle || `Nguyen Minh Khang - ${article.title}`,
    description: article.seoDescription || article.excerpt || `Nguyen Minh Khang - Tin tức về kiến trúc, xây dựng và thiết kế nhà hiện đại từ công ty thiết kế xây dựng uy tín tại TP.HCM.`,
    openGraph: {
      title: article.seoTitle || `Nguyen Minh Khang - ${article.title}`,
      description: article.seoDescription || article.excerpt || `Tin tức về kiến trúc và xây dựng từ Nguyen Minh Khang`,
      images: article.thumbnailUrl ? [{
        url: article.thumbnailUrl,
        alt: article.thumbnailAlt || article.title
      }] : [],
    },
  };
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [article, companyInfo] = await Promise.all([
    getNewsBySlug(slug),
    getCompanyInfo()
  ]);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      {article.structuredData && <SchemaMarkup data={article.structuredData} />}

      <FadeIn>
        <section className="w-full flex items-start justify-center relative h-auto overflow-hidden px-4 xl:px-0 text-justify mt-36 md:mt-44 mb-4">
          <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto leading-relaxed overflow-hidden">
            <h2 className="text-xl md:text-2xl font-bold uppercase text-[#1a2540] pb-6 text-center w-full">{article.title}</h2>
            <div className="w-48 h-[1.5px] rounded-full bg-[#1a2540] mx-auto mb-6"></div>

            <div className="flex items-center justify-between mb-3 text-gray-500 text-sm">
              <span>Tác giả: {article.author}</span>
              <div className="flex items-center gap-4">
                {article.readingTime && (
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {article.readingTime} phút đọc
                  </span>
                )}
                <span>{new Date(article.publishedAt).toLocaleDateString('vi-VN')}</span>
              </div>
            </div>

            {article.project && (
              <div>
                <a href={`/projects/${article.project.slug}`} className="text-lg mb-3 font-semibold text-[#1a2540] hover:text-[#00B0B9] hover:underline transition-colors flex items-center gap-2">
                  {article.project.title}
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
              </div>
            )}

            <div className="mt-2">
              <div
                className="news-detail text-base md:text-lg 2xl:text-xl pb-6 prose max-w-none prose-img:w-full prose-img:h-auto prose-img:max-w-full prose-img:object-contain"
                dangerouslySetInnerHTML={{ __html: article.content || '' }}
              />
            </div>

            <div className="w-full items-center justify-center text-[#1a2540] font-bold italic">
              <h3 className="w-full text-center text-xl md:text-2xl mt-0 md:mt-8">Đã hết</h3>
            </div>
          </div>
        </section>
      </FadeIn>

      <section className="w-full bg-white py-12">
        <NewsSection />
      </section>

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
    </main>
  );
}
