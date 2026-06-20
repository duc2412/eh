import FurniturePageContent from "@/components/FurniturePageContent";
import {
  getInteriorStyles,
  getHeroSlides,
  getCompanyInfo,
} from "@/lib/data-service";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Nguyen Minh Khang - Thiết Kế Nội Thất Hiện Đại | Đa Dạng Phong Cách TP.HCM",
  description:
    "Nguyen Minh Khang - Thiết kế nội thất hiện đại, tối giản, cổ điển, Scandinavian.",
};

export const revalidate = 1800;

export default async function FurniturePage() {
  const [interiorStyles, heroSlides, companyInfo] = await Promise.all([
    getInteriorStyles(),
    getHeroSlides("furniture"),
    getCompanyInfo(),
  ]);

  const hero = heroSlides?.[0] ?? null;

  return (
    <FurniturePageContent
      interiorStyles={interiorStyles}
      hero={hero}
      companyInfo={companyInfo}
    />
  );
}
