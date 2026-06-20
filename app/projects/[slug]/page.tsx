import { notFound } from 'next/navigation';
import { getProjectBySlug, getCompanyInfo } from '@/lib/data-service';
import ProjectDetailContent from '@/components/ProjectDetailContent';

interface PageProps {
  params: Promise<{ slug: string }> | { slug: string };
}

export const revalidate = 600;
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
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
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const [project, companyInfo] = await Promise.all([
    getProjectBySlug(slug),
    getCompanyInfo(),
  ]);

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent project={project} companyInfo={companyInfo} />;
}