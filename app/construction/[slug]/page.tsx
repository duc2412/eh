import { notFound } from "next/navigation";
import ConstructionDetailContent from "@/components/ConstructionDetailContent";
import {
  getArchitectureTypes,
  getArchitectureTypeBySlug,
  getCompanyInfo,
} from "@/lib/data-service";

interface PageProps {
  params: {
    slug: string;
  };
}

export const revalidate = 1800;
export const dynamic = "force-dynamic";
export const dynamicParams = true;

// Metadata động theo slug
export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const type = await getArchitectureTypeBySlug(slug);

  if (!type) {
    return {
      title: "Không tìm thấy",
    };
  }

  return {
    title: `Nguyen Minh Khang - Thiết Kế Kiến Trúc ${type.name} Chuyên Nghiệp TP.HCM`,
    description: `Nguyen Minh Khang - Thiết kế kiến trúc ${type.name.toLowerCase()} chuyên nghiệp, hiện đại và bền vững. Dịch vụ thiết kế và thi công xây dựng trọn gói tại TP.HCM.`,
    keywords: [
      "Nguyen Minh Khang",
      "thiết kế kiến trúc Nguyen Minh Khang",
      "xây dựng Nguyen Minh Khang",
      `thiết kế kiến trúc ${type.name.toLowerCase()}`,
      "thiết kế nhà phố",
      "thi công xây dựng trọn gói",
    ],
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
    getCompanyInfo(),
  ]);

  if (!currentType) {
    notFound();
  }

  const otherTypes = allTypes.filter((item) => item.slug !== slug);

  return (
    <ConstructionDetailContent
      currentType={currentType}
      otherTypes={otherTypes}
      companyInfo={companyInfo}
    />
  );
}
