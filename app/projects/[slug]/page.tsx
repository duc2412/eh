import { notFound } from 'next/navigation';
import Image from 'next/image';
import ProjectSection from '@/components/ProjectSection';
import ContactSection from '@/components/ContactSection';
import FadeIn from '@/components/FadeIn';
import SchemaMarkup from '@/components/SchemaMarkup';
import { getProjectBySlug, getCompanyInfo } from '@/lib/data-service';
import type { Metadata } from 'next';

interface PageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 600;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps) {
  const { slug } = params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: 'Không tìm thấy' };
  }

  return {
    title: project.seoTitle || `Nguyen Minh Khang - ${project.title} | Dự Án Thiết Kế Xây Dựng Trọn Gói`,
    description: project.seoDescription || project.description || `Nguyen Minh Khang - Dự án thiết kế và thi công xây dựng ${project.title} tại TP.HCM.`,
    openGraph: {
      title: project.seoTitle || `Nguyen Minh Khang - ${project.title}`,
      description: project.seoDescription || project.description || `Dự án thiết kế và thi công xây dựng trọn gói bởi Nguyen Minh Khang`,
      images: project.thumbnailUrl ? [{ url: project.thumbnailUrl, alt: project.thumbnailAlt || project.title }] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = params;
  const [project, companyInfo] = await Promise.all([
    getProjectBySlug(slug),
    getCompanyInfo(),
  ]);

  if (!project) {
    notFound();
  }

  const heroImage = project.images?.[0] || project.thumbnailUrl || '/images/page/image-not-found.jpg';
  const completedDate = project.completionDate;
  const formatDate = (date: string | undefined) => {
    if (!date) return 'Đang cập nhật';
    const d = new Date(date);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  return (
    <main className="min-h-screen bg-white text-[#1a2540]">
      {project.structuredData && <SchemaMarkup data={project.structuredData} />}

      <FadeIn>
        <section className="relative h-[80vh] min-h-[560px] overflow-hidden">
          <Image src={heroImage} alt={project.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/70" />

          <div className="absolute inset-x-0 top-0 z-20 px-6 py-4 sm:px-8 lg:px-12">
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full border border-white/30 bg-white/10 flex items-center justify-center text-xs font-semibold tracking-[0.2em] uppercase">NMK</div>
                <div className="hidden md:block text-sm uppercase tracking-[0.35em]">MENU</div>
              </div>
              <div className="flex items-center gap-6 text-sm uppercase tracking-[0.25em]">
                <button className="hover:text-[#00B0B9]">EN</button>
                <span className="text-white/70">|</span>
                <button className="hover:text-[#00B0B9]">VN</button>
              </div>
            </div>
          </div>

          <div className="absolute right-6 bottom-8 z-20 w-full max-w-[420px] rounded-[40px] border border-white/15 bg-[#1d3bb8]/95 p-5 shadow-2xl backdrop-blur-sm text-white sm:right-10 sm:p-6 md:bottom-14 lg:max-w-[460px]">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#c8d8ff]">{project.category?.name || 'DỰ ÁN'}</span>
            <h1 className="mt-4 text-xl font-bold uppercase leading-snug sm:text-2xl md:text-3xl xl:text-4xl break-words">{project.title}</h1>
            <div className="mt-3 space-y-2 text-sm leading-relaxed text-[#dce8ff] sm:text-sm">
              {project.location && <p>Địa điểm: {project.location}</p>}
              {project.area && <p>Diện tích: {project.area} m²</p>}
              {project.budget && <p>Mức đầu tư: {project.budget}</p>}
            </div>
          </div>
        </section>
      </FadeIn>

      <section className="mx-auto max-w-7xl px-6 py-10 md:py-16 lg:px-8">
        <div className="grid gap-10 xl:grid-cols-[1.55fr_0.95fr]">
          <div className="space-y-10">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[30px] border border-gray-200 bg-white p-8 shadow-sm">
                <h2 className="text-xl font-semibold mb-5">Thông tin dự án</h2>
                <div className="space-y-4 text-sm leading-relaxed text-gray-600">
                  {project.investor && (
                    <p><span className="font-semibold text-[#1a2540]">Chủ đầu tư:</span> {project.investor}</p>
                  )}
                  <p><span className="font-semibold text-[#1a2540]">Địa điểm:</span> {project.location}</p>
                  {project.area && <p><span className="font-semibold text-[#1a2540]">Diện tích:</span> {project.area} m²</p>}
                  <p><span className="font-semibold text-[#1a2540]">Hoàn thành:</span> {formatDate(completedDate)}</p>
                  {project.architectureType && <p><span className="font-semibold text-[#1a2540]">Kiểu kiến trúc:</span> {project.architectureType.name}</p>}
                  {project.interiorStyle && <p><span className="font-semibold text-[#1a2540]">Phong cách nội thất:</span> {project.interiorStyle.name}</p>}
                  {project.budget && <p><span className="font-semibold text-[#1a2540]">Ngân sách:</span> {project.budget}</p>}
                </div>
              </div>

              <div className="rounded-[30px] border border-gray-200 bg-[#F7FAFC] p-8">
                <h2 className="text-xl font-semibold mb-5">Tổng quan</h2>
                <div className="text-sm leading-relaxed text-gray-600" dangerouslySetInnerHTML={{ __html: project.content || project.description || '' }} />
              </div>
            </div>

            {project.images && project.images.length > 0 && (
              <div className="grid gap-4 sm:grid-cols-2">
                {project.images.slice(0, 4).map((image, index) => (
                  <div key={index} className="relative overflow-hidden rounded-[30px] min-h-[260px] border border-gray-200">
                    <Image src={image || '/images/page/image-not-found.jpg'} alt={`${project.title} ${index + 1}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" quality={80} />
                  </div>
                ))}
              </div>
            )}

            {project.sections && project.sections.length > 0 && (
              <div className="space-y-10">
                {project.sections.sort((a, b) => a.order - b.order).map((section, idx) => (
                  <div key={section.id || idx} className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] items-center">
                    <div className="rounded-[30px] overflow-hidden border border-gray-200 bg-white shadow-sm">
                      <Image
                        src={section.imageUrl || '/images/page/image-not-found.jpg'}
                        alt={section.imageAlt || section.title}
                        width={1200}
                        height={900}
                        className="h-full w-full object-cover"
                        quality={80}
                      />
                    </div>
                    <div className="space-y-4">
                      <span className="inline-flex rounded-full bg-[#00B0B9]/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#1a2540]">{section.title}</span>
                      <p className="text-base leading-relaxed text-gray-600">{section.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div className="rounded-[30px] border border-gray-200 bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold mb-5">Chi tiết bổ sung</h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                {project.category && <p><span className="font-semibold text-[#1a2540]">Danh mục:</span> {project.category.name}</p>}
                {project.viewCount !== undefined && <p><span className="font-semibold text-[#1a2540]">Lượt xem:</span> {project.viewCount}</p>}
                {project.isFeatured && <p><span className="font-semibold text-[#1a2540]">Dự án nổi bật</span></p>}
                <p><span className="font-semibold text-[#1a2540]">Bài viết liên quan:</span> Xem thêm tin tức, dự án trong cùng lĩnh vực.</p>
              </div>
            </div>

            <div className="rounded-[30px] border border-gray-200 p-8 bg-[#F7FAFC]">
              <h2 className="text-xl font-semibold mb-5">Đăng ký tư vấn</h2>
              <p className="text-sm leading-relaxed text-gray-600">Liên hệ ngay để nhận tư vấn thiết kế hoặc báo giá thi công chi tiết cho dự án của bạn.</p>
              <div className="mt-6 space-y-3 text-sm text-gray-700">
                {companyInfo.hotlines?.map((phone) => (
                  <p key={phone}><span className="font-semibold">Hotline:</span> {phone}</p>
                ))}
                {companyInfo.emails?.map((email) => (
                  <p key={email}><span className="font-semibold">Email:</span> {email}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7FAFC] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <ProjectSection />
          </FadeIn>
        </div>
      </section>

      <section className="relative h-auto mb-12 w-full">
        <div className="absolute inset-0">
          <div className="sticky top-0 h-screen w-full">
            <Image src="/images/page/quy-trinh-background.jpg" alt="overlay-image" fill loading="lazy" className="object-cover" />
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
