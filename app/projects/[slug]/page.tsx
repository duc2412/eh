import { notFound } from 'next/navigation';
import Image from 'next/image';
import ProjectSection from '@/components/ProjectSection';
import ContactSection from '@/components/ContactSection';
import NewsSection from '@/components/NewsSection';
import FadeIn from '@/components/FadeIn';
import SchemaMarkup from '@/components/SchemaMarkup';
import { getProjects, getProjectBySlug, getCompanyInfo } from '@/lib/data-service';

interface PageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 600;
export const dynamic = 'force-dynamic'; // Force dynamic rendering
export const dynamicParams = true;

// Removed generateStaticParams to prevent build-time database connection exhaustion
// Pages will be generated on-demand with ISR

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Không tìm thấy',
    };
  }

  return {
    title: project.seoTitle || `Nguyen Minh Khang - ${project.title} | Dự Án Thiết Kế Xây Dựng Trọn Gói`,
    description: project.seoDescription || project.description || `Nguyen Minh Khang - Dự án thiết kế và thi công xây dựng trọn gói ${project.title} tại TP.HCM. Chất lượng uy tín, bàn giao đúng tiến độ.`,
    openGraph: {
      title: project.seoTitle || `Nguyen Minh Khang - ${project.title}`,
      description: project.seoDescription || project.description || `Dự án thiết kế và thi công xây dựng trọn gói bởi Nguyen Minh Khang`,
      images: project.thumbnailUrl ? [{
        url: project.thumbnailUrl,
        alt: project.thumbnailAlt || project.title
      }] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, companyInfo] = await Promise.all([
    getProjectBySlug(slug),
    getCompanyInfo()
  ]);

  if (!project) {
    console.error(`Project not found for slug: ${slug}`);
    notFound();
  }

  return (
    <main className="min-h-screen">
      {project.structuredData && <SchemaMarkup data={project.structuredData} />}

      <FadeIn>
        <section className="flex items-end justify-center h-auto py-12 md:py-20 relative overflow-hidden border-dashed border-gray-900 border-b mt-26 min-h-[30vh]">
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-900 px-6 lg:px-0">
            <h2 className="text-xl 2xl:text-2xl font-bold text-gray-900 border-b border-gray-900 pb-4 uppercase">Thông tin dự án</h2>
            <div className="max-w-3xl mt-4 text-gray-700 text-base md:text-lg 2xl:text-xl leading-relaxed text-center">
              <p className="text-center">
                Tên dự án: {project.title} <br />
                {project.investor && (
                  <>
                    Chủ đầu tư: {project.investor} <br />
                  </>
                )}
                Địa điểm: {project.location} <br />
                {project.area && (
                  <>
                    Diện tích: {project.area} m² <br />
                  </>
                )}
                {project.budget && (
                  <>
                    Ngân sách: {project.budget} <br />
                  </>
                )}
                {project.interiorStyle && (
                  <>
                    Phong cách nội thất: {project.interiorStyle.name} <br />
                  </>
                )}
                {project.architectureType && (
                  <>
                    Kiểu kiến trúc: {project.architectureType.name} <br />
                  </>
                )}
                Hoàn thành: {project.completionDate ? new Date(project.completionDate).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '2025'}
              </p>
            </div>
          </div>

          <div className="w-full h-full z-0 bottom-0 absolute">
            <Image src="/images/page/overlay-city.png" alt="overlay-city" fill className="object-cover opacity-15 h-auto! top-auto!" />
          </div>
        </section>

        <section className="min-h-[25vh]">
          <div className="max-w-full mx-auto">
            <div className="text-gray-700 text-lg leading-relaxed">
              {project.sections && project.sections.length > 0 ? (
                project.sections.sort((a, b) => a.order - b.order).map((section, index) => (
                  <div key={section.id || index} className="border-dashed min-h-[25vh] border-gray-900 border-b">
                    <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-0 xl:gap-14 items-center">
                      <div className="flex items-center justify-center overflow-hidden">
                        <Image
                          src={section.imageUrl || '/images/page/image-not-found.jpg'}
                          alt={section.imageAlt || section.title}
                          width={800}
                          height={600}
                          priority={index === 0}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px"
                          className="w-full h-full object-cover cursor-pointer"
                        />
                      </div>

                      <div className="flex flex-col gap-2 p-10 md:p-12 xl:p-6 xl:pr-16!">
                        <h3 className="text-lg md:text-xl 2xl:text-2xl font-bold italic uppercase">{section.title}</h3>
                        <div className="space-y-1 text-base 2xl:text-xl text-gray-700 white-space-pre-wrap">
                          <p className='text-justify leading-relaxed'>{section.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="border-dashed min-h-[25vh] border-gray-900 border-b">
                  <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-0 xl:gap-14 items-center">
                    <div className="flex items-center justify-center overflow-hidden">
                      <Image
                        src={project.thumbnailUrl || '/images/page/image-not-found.jpg'}
                        alt={project.thumbnailAlt || project.title}
                        width={800}
                        height={600}
                        priority
                        fetchPriority="high"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px"
                        className="w-full h-full object-cover cursor-pointer"
                      />
                      <h3 className="text-lg md:text-xl 2xl:text-2xl font-bold italic uppercase">{project.title}</h3>
                      <div className="ml-2 space-y-1 text-gray-700">
                        <p>{project.description}</p>
                        {project.content && <p className="mt-4">{project.content}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </FadeIn>

      <FadeIn delay={100}>
        <ProjectSection />
      </FadeIn>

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

      <section className="w-full bg-white py-6 md:py-12 relative z-10">
        <NewsSection />
      </section>
    </main>
  );
}
