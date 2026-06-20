import { notFound } from "next/navigation";
import FurnitureDetailContent from "@/components/FurnitureDetailContent";
import {
  getInteriorStyles,
  getInteriorStyleBySlug,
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

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;

  const style = await getInteriorStyleBySlug(slug);

  if (!style) {
    return {
      title: "Không tìm thấy",
    };
  }

  return {
    title: `Nguyen Minh Khang - Thiết Kế Nội Thất ${style.name} Chuyên Nghiệp`,
    description: `Thiết kế nội thất ${style.name.toLowerCase()} hiện đại và cao cấp tại TP.HCM.`,
  };
}

export default async function FurnitureDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const [currentStyle, allStyles, companyInfo] = await Promise.all([
    getInteriorStyleBySlug(slug),
    getInteriorStyles(),
    getCompanyInfo(),
  ]);

  if (!currentStyle) {
    notFound();
  }

  const otherStyles = allStyles.filter((style) => style.slug !== slug);

  return (
    <FurnitureDetailContent
      currentStyle={currentStyle}
      otherStyles={otherStyles}
      companyInfo={companyInfo}
    />
  );
}
