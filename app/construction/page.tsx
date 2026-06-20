import ConstructionPageContent from "@/components/ConstructionPageContent";
import { getArchitectureTypes, getHeroSlides, getCompanyInfo } from "@/lib/data-service";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Nguyen Minh Khang - Thiết Kế Kiến Trúc Nhà Phố | Biệt Thự Hiện Đại TP.HCM",
  description:
    "Nguyen Minh Khang - Thiết kế kiến trúc nhà phố, biệt thự, nhà hiện đại. Công ty thiết kế và thi công xây dựng trọn gói chuyên nghiệp tại TP.HCM.",
  keywords: [
    "Nguyen Minh Khang",
    "thiết kế kiến trúc Nguyen Minh Khang",
    "xây dựng Nguyen Minh Khang",
    "thiết kế nhà phố",
    "thiết kế biệt thự",
    "thi công xây dựng trọn gói",
  ],
  openGraph: {
    title: "Nguyen Minh Khang - Thiết Kế Kiến Trúc Nhà Phố",
    description:
      "Thiết kế và thi công xây dựng bởi Nguyen Minh Khang tại TP.HCM",
  },
};

export const revalidate = 1800; // Revalidate every 30 minutes

export default async function ConstructionPage() {
  const [architectureTypes, heroSlides, companyInfo] = await Promise.all([
    getArchitectureTypes(),
    getHeroSlides("construction"),
    getCompanyInfo(),
  ]);

  const hero = heroSlides?.[0] ?? null;

  return (
    <ConstructionPageContent
      architectureTypes={architectureTypes}
      hero={hero}
      companyInfo={companyInfo}
    />
  );
}
 