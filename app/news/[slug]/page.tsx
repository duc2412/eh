import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import SchemaMarkup from '@/components/SchemaMarkup';
import ContactSection from '@/components/ContactSection';
import { getNews, getNewsBySlug, getCompanyInfo } from '@/lib/data-service';
import type { News } from '@/types';
// ShareButtons tách ra file riêng vì dùng onClick + window (Client Component)
import ShareButtons from '@/components/ShareButtons';

// ─── Cấu hình ISR ─────────────────────────────────────────────────
export const revalidate = 600;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

interface PageProps {
  params: { slug: string };
}

// ─── Metadata ─────────────────────────────────────────────────────
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: 'Không tìm thấy' };
  return {
    title: article.seoTitle || `${article.title} — NMK Architects`,
    description: article.seoDescription || article.excerpt,
    openGraph: {
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
      images: article.thumbnailUrl ? [{ url: article.thumbnailUrl, alt: article.thumbnailAlt || article.title }] : [],
    },
  };
}

// ─── Helpers ──────────────────────────────────────────────────────
function formatDate(d: string | Date) {
  const dt = new Date(d);
  return `${dt.getDate().toString().padStart(2, '0')}/${(dt.getMonth() + 1).toString().padStart(2, '0')}/${dt.getFullYear()}`;
}

// ─── Icon SVG inline ──────────────────────────────────────────────
const IconArrow = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);
const IconClock = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
  </svg>
);
const IconCalendar = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);
const IconUser = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);
const IconEye = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
  </svg>
);
// IconFB, IconLinkedIn, IconLink đã chuyển vào components/ShareButtons.tsx

// ShareButtons đã chuyển sang components/ShareButtons.tsx (Client Component)

// ─── Card tin liên quan ───────────────────────────────────────────
function RelatedCard({ article }: { article: News }) {
  return (
    <Link href={`/news/${article.slug}`}
      className="group flex flex-col border border-gray-100 hover:border-[#00B0B9]/30
        hover:shadow-md transition-all duration-300 cursor-pointer">
      {/* Ảnh */}
      <div className="relative aspect-video overflow-hidden shrink-0">
        <Image
          src={article.thumbnailUrl || '/images/page/image-not-found.jpg'}
          alt={article.thumbnailAlt || article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-600 ease-out"
          sizes="(max-width: 768px) 100vw, 33vw"
          quality={70}
        />
        {/* Badge category */}
        {article.category?.name && (
          <div className="absolute top-0 left-0 bg-[#00B0B9] text-white text-[10px] font-black px-3 py-1.5 uppercase tracking-wider">
            {article.category.name}
          </div>
        )}
      </div>
      {/* Text */}
      <div className="flex flex-col flex-1 p-5">
        <p className="text-[10px] text-[#00B0B9] font-bold uppercase tracking-widest mb-2">
          {formatDate(article.publishedAt)}
        </p>
        <h4 className="text-sm font-bold text-[#1a2540] leading-snug line-clamp-2
          group-hover:text-[#00B0B9] transition-colors duration-200 uppercase flex-1 mb-3">
          {article.title}
        </h4>
        <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-4">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-1.5 text-[#00B0B9] text-[10px] font-black uppercase
          tracking-widest group-hover:gap-2.5 transition-all duration-200">
          Đọc tiếp <IconArrow />
        </div>
      </div>
    </Link>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────
export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const [article, allNews, companyInfo] = await Promise.all([
    getNewsBySlug(slug),
    getNews(10),
    getCompanyInfo(),
  ]);

  if (!article) notFound();

  // Tin liên quan: cùng category, loại bài hiện tại, lấy tối đa 3
  const related = allNews
    .filter(n => n.slug !== slug && (article.category ? n.categoryId === article.categoryId : true))
    .slice(0, 3);

  // Nếu không đủ 3 tin cùng category, lấy thêm từ tất cả
  const relatedFinal = related.length >= 3
    ? related
    : [...related, ...allNews.filter(n => n.slug !== slug && !related.find(r => r.id === n.id))].slice(0, 3);

  return (
    <main className="min-h-screen bg-white">
      {article.structuredData && <SchemaMarkup data={article.structuredData} />}

      {/* ════════════════════════════════════════════════════════
          HERO — ảnh thumbnail full width + tiêu đề đè lên
          Giống Coteccons: ảnh lớn, gradient dưới, text dưới ảnh
          ════════════════════════════════════════════════════════ */}
      <div className="relative w-full overflow-hidden" style={{ height: 'clamp(380px, 55vh, 580px)' }}>
        {/* Ảnh nền */}
        {article.thumbnailUrl ? (
          <Image
            src={article.thumbnailUrl}
            alt={article.thumbnailAlt || article.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
            quality={85}
          />
        ) : (
          <div className="absolute inset-0 bg-[#1a2540]" />
        )}

        {/* Gradient overlay — đậm dần xuống dưới để text đọc được */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1829] via-[#0f1829]/50 to-transparent" />
        {/* Gradient từ trên — giúp header đọc được */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />

        {/* Nội dung đè lên ảnh — góc dưới trái, đúng style Coteccons */}
        <div className="absolute bottom-0 inset-x-0 z-10 max-w-7xl mx-auto px-6 md:px-14 pb-10">

          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-white/40 text-[10px] uppercase tracking-[0.2em] mb-5 flex-wrap">
            <Link href="/" className="hover:text-[#00B0B9] transition-colors duration-200">Trang chủ</Link>
            <span className="text-white/20">›</span>
            <Link href="/news" className="hover:text-[#00B0B9] transition-colors duration-200">Tin tức</Link>
            {article.category && (
              <>
                <span className="text-white/20">›</span>
                <span className="text-[#00B0B9]">{article.category.name}</span>
              </>
            )}
          </nav>

          {/* Badge category */}
          {article.category?.name && (
            <div className="inline-block bg-[#00B0B9] text-white text-[10px] font-black
              px-3 py-1.5 uppercase tracking-[0.2em] mb-4">
              {article.category.name}
            </div>
          )}

          {/* Tiêu đề — Coteccons dùng chữ to, uppercase, bold */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-black text-white
            leading-tight uppercase max-w-4xl drop-shadow-lg mb-5">
            {article.title}
          </h1>

          {/* Meta info: ngày + tác giả + đọc + views — hàng ngang */}
          <div className="flex flex-wrap items-center gap-4 text-white/50 text-xs">
            <div className="flex items-center gap-1.5">
              <IconCalendar />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
            {article.author && (
              <div className="flex items-center gap-1.5">
                <IconUser />
                <span>{article.author}</span>
              </div>
            )}
            {article.readingTime && (
              <div className="flex items-center gap-1.5">
                <IconClock />
                <span>{article.readingTime} phút đọc</span>
              </div>
            )}
            {article.views > 0 && (
              <div className="flex items-center gap-1.5">
                <IconEye />
                <span>{article.views.toLocaleString('vi-VN')} lượt xem</span>
              </div>
            )}
          </div>
        </div>
      </div>


      {/* ════════════════════════════════════════════════════════
          CONTENT — 2 cột: bài viết + sidebar
          Coteccons: content rộng bên trái, sidebar tối bên phải
          ════════════════════════════════════════════════════════ */}
      <FadeIn>
        <div className="max-w-7xl mx-auto px-6 md:px-14 py-14">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-12 xl:gap-14">

            {/* ── Cột trái: nội dung bài viết ── */}
            <article>

              {/* Link dự án liên quan nếu có */}
              {article.project && (
                <div className="flex items-center gap-3 mb-8 p-4 border-l-4 border-[#00B0B9] bg-gray-50">
                  <div>
                    <p className="text-[10px] text-[#00B0B9] font-black uppercase tracking-widest mb-1">
                      Dự án liên quan
                    </p>
                    <Link href={`/projects/${article.project.slug}`}
                      className="text-base font-bold text-[#1a2540] hover:text-[#00B0B9]
                        transition-colors duration-200 flex items-center gap-2 group">
                      {article.project.title}
                      <span className="group-hover:translate-x-1 transition-transform duration-200">
                        <IconArrow />
                      </span>
                    </Link>
                  </div>
                </div>
              )}

              {/* Excerpt — highlight đầu bài kiểu Coteccons */}
              {article.excerpt && (
                <div className="mb-8 pb-8 border-b border-gray-100">
                  <p className="text-lg md:text-xl text-gray-600 leading-[1.8] font-medium italic">
                    {article.excerpt}
                  </p>
                </div>
              )}

              {/* Nội dung HTML */}
              <div
                className="news-detail prose max-w-none
                  text-base md:text-lg text-gray-700 leading-[1.9]
                  prose-headings:text-[#1a2540] prose-headings:font-black prose-headings:uppercase
                  prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                  prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                  prose-p:mb-5
                  prose-img:w-full prose-img:h-auto prose-img:object-cover prose-img:my-8
                  prose-a:text-[#00B0B9] prose-a:no-underline hover:prose-a:underline
                  prose-blockquote:border-l-4 prose-blockquote:border-[#00B0B9]
                  prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-gray-500
                  prose-strong:text-[#1a2540] prose-strong:font-bold"
                dangerouslySetInnerHTML={{ __html: article.content || '' }}
              />

              {/* Dòng kết — Coteccons dùng dấu "—" hoặc gạch dài */}
              <div className="mt-12 pt-8 border-t border-gray-100 flex items-center gap-4">
                <div className="w-12 h-[2px] bg-[#00B0B9]" />
                <span className="text-xs text-gray-300 uppercase tracking-widest">Hết bài</span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>

              {/* Tags nếu có */}
              {article.category && (
                <div className="mt-6 flex items-center gap-3 flex-wrap">
                  <span className="text-xs text-gray-400 uppercase tracking-wider">Chủ đề:</span>
                  <Link href="/news"
                    className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider
                      border border-[#1a2540]/20 text-[#1a2540]/60
                      hover:border-[#00B0B9] hover:text-[#00B0B9]
                      transition-all duration-200">
                    {article.category.name}
                  </Link>
                </div>
              )}
            </article>


            {/* ── Cột phải: Sidebar tối — giống Coteccons ── */}
            <aside className="xl:pt-0">
              <div className="xl:sticky xl:top-[90px] space-y-8">

                {/* Widget 1: Share buttons — nền tối */}
                <div className="bg-[#1a2540] p-6">
                  <ShareButtons title={article.title} />
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-100" />

                {/* Widget 2: Tin mới nhất */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-6 h-[2px] bg-[#00B0B9] shrink-0" />
                    <h3 className="text-xs font-black text-[#1a2540] uppercase tracking-[0.2em]">
                      Tin mới nhất
                    </h3>
                  </div>
                  <div className="space-y-5">
                    {allNews.filter(n => n.slug !== slug).slice(0, 5).map((item) => (
                      <Link key={item.id} href={`/news/${item.slug}`}
                        className="group flex gap-3 cursor-pointer">
                        {/* Thumbnail nhỏ */}
                        <div className="relative w-[72px] h-[54px] shrink-0 overflow-hidden">
                          <Image
                            src={item.thumbnailUrl || '/images/page/image-not-found.jpg'}
                            alt={item.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-400"
                            sizes="72px"
                            quality={60}
                          />
                        </div>
                        {/* Text */}
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] text-[#00B0B9] font-bold tracking-wider mb-1">
                            {formatDate(item.publishedAt)}
                          </p>
                          <h4 className="text-xs text-[#1a2540] font-semibold leading-snug line-clamp-2
                            group-hover:text-[#00B0B9] transition-colors duration-200 uppercase">
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Link xem tất cả */}
                  <Link href="/news"
                    className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase
                      tracking-widest text-[#1a2540] hover:text-[#00B0B9]
                      transition-colors duration-200 group">
                    Xem tất cả tin tức
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      <IconArrow />
                    </span>
                  </Link>
                </div>

                {/* Divider */}
                <div className="h-px bg-gray-100" />

                {/* Widget 3: Banner liên hệ — CTA box */}
                <div className="bg-[#00B0B9] p-6 text-white">
                  <p className="text-[10px] uppercase tracking-[0.3em] font-bold mb-3 text-white/70">
                    Tư vấn miễn phí
                  </p>
                  <h4 className="text-lg font-black uppercase leading-tight mb-4">
                    Bạn cần tư vấn thiết kế?
                  </h4>
                  <p className="text-white/80 text-xs leading-relaxed mb-5">
                    Đội ngũ kiến trúc sư của chúng tôi sẵn sàng tư vấn miễn phí cho bạn.
                  </p>
                  {companyInfo?.hotlines?.[0] && (
                    <a href={`tel:${companyInfo.hotlines[0].replace(/\D/g, '')}`}
                      className="block text-center py-3 bg-white text-[#00B0B9] text-sm font-black
                        uppercase tracking-wider hover:bg-[#1a2540] hover:text-white
                        transition-colors duration-200 mb-3">
                      {companyInfo.hotlines[0]}
                    </a>
                  )}
                  <Link href="/contact"
                    className="flex items-center justify-center gap-2 py-3 border border-white/40
                      text-white text-xs font-black uppercase tracking-wider
                      hover:bg-white/10 transition-colors duration-200">
                    Gửi yêu cầu <IconArrow />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </FadeIn>


      {/* ════════════════════════════════════════════════════════
          TIN LIÊN QUAN — grid 3 cột, giống Coteccons
          ════════════════════════════════════════════════════════ */}
      {relatedFinal.length > 0 && (
        <section className="bg-[#f7f8f9] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-14">
            {/* Header section */}
            <FadeIn>
              <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-[2px] bg-[#00B0B9]" />
                    <p className="text-[10px] text-[#00B0B9] font-black uppercase tracking-[0.3em]">
                      Khám phá thêm
                    </p>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-black text-[#1a2540] uppercase">
                    Tin liên quan
                  </h2>
                </div>
                <Link href="/news"
                  className="inline-flex items-center gap-2 text-xs font-black uppercase
                    tracking-widest text-[#1a2540] hover:text-[#00B0B9]
                    transition-colors duration-200 group border-b border-[#1a2540]/30
                    hover:border-[#00B0B9] pb-0.5">
                  Xem tất cả
                  <span className="group-hover:translate-x-1 transition-transform duration-200">
                    <IconArrow />
                  </span>
                </Link>
              </div>
            </FadeIn>

            {/* Grid 3 thẻ tin */}
            <FadeIn delay={100}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedFinal.map(a => <RelatedCard key={a.id} article={a} />)}
              </div>
            </FadeIn>
          </div>
        </section>
      )}


      {/* ════════════════════════════════════════════════════════
          CONTACT — phần cuối giống các trang khác
          ════════════════════════════════════════════════════════ */}
      <section className="bg-[#1a2540] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/images/page/quy-trinh-background.jpg"
            alt=""
            fill
            className="object-cover opacity-10"
            quality={40}
            sizes="100vw"
          />
        </div>
        <div className="relative z-10">
          <ContactSection companyInfo={companyInfo} />
        </div>
      </section>
    </main>
  );
}