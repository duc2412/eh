"use client"

import { GiClick } from "react-icons/gi";
import Image from "next/image";

interface CardItem {
  id?: number;
  name: string;
  slug?: string;
  image: string;
  imageAlt?: string;
  href?: string;
  order?: number;
}

interface DropdownCardProps {
  title?: string;
  subtitle?: string;
  description?: string;
  items: CardItem[];
  variant: "furniture" | "construction";
  linkText?: string;
  linkHref?: string;
}

export default function DropdownCard({ title, subtitle, description, items, variant, linkText = "Xem chi tiết", linkHref = "/" }: DropdownCardProps) {
  const isFurniture = variant === "furniture";
  const headerLayout = isFurniture ? "grid-cols-1 md:grid-cols-[40%_60%]" : "grid-cols-1 md:grid-cols-[60%_40%]";
  const borderPosition = isFurniture ? "border-l" : "border-r";
  const textAlign = isFurniture ? "text-right" : "text-left";
  const titleAlign = isFurniture ? "items-start" : "items-end";

  const renderCard = (item: CardItem, idx: number) => {
    if (variant === "furniture") {
      return (
        <a key={item.id || idx} href={item.href || `/furniture/${item.slug || item.name.toLowerCase().replace(/\s+/g, '-')}`} className="group border-r border-white h-full p-3 flex flex-col items-end justify-end gap-2 cursor-pointer">
          {item.order && (
            <div className="flex items-center justify-start">
              <span className="px-2 bg-[#1a2540] font-bold text-base 2xl:text-xl italic text-white rounded-full"> {item.order} </span>
            </div>
          )}
          <h3 className="text-gray-200 text-xl 2xl:text-2xl italic font-semibold">{item.name}</h3>
          <div className="w-full overflow-hidden flex items-center justify-center h-[55vh] lg:h-[60vh] relative">
            <Image src={item.image || '/images/page/image-not-found.jpg'} alt={item.imageAlt || item.name} fill className="object-cover group-hover:scale-105 transition-all duration-300" sizes="(max-width: 768px) 50vw, 16vw" loading="lazy" quality={70} />
            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
              <span className="text-white rounded-full p-3 bg-[#1a2540] text-xl" style={{ animation: 'scaleUpDown 1.1s ease-in-out infinite' }}><GiClick /></span>
            </div>
          </div>
        </a>
      );
    }

    return (
      <a key={item.id || idx} href={item.href || `/construction/${item.slug || item.name.toLowerCase().replace(/\s+/g, '-')}`} className="group border-r border-white h-full p-3 flex flex-col items-start justify-start gap-2 cursor-pointer">
        <div className="w-full overflow-hidden flex items-center justify-center h-[55vh] lg:h-[60vh] relative">
          <Image src={item.image || '/images/page/image-not-found.jpg'} alt={item.imageAlt || item.name} fill className="object-cover group-hover:scale-105 transition-all duration-300" sizes="(max-width: 768px) 50vw, 16vw" loading="lazy" quality={70} />
          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
            <span className="text-white rounded-full p-3 bg-[#1a2540] text-xl" style={{ animation: 'scaleUpDown 1.1s ease-in-out infinite' }}><GiClick /></span>
          </div>
        </div>
        <h3 className="text-gray-200 w-full text-center text-xl 2xl:text-2xl italic font-semibold">{item.name}</h3>
      </a>
    );
  };

  const headerContent = (
    <div className={`section-furniture-head relative h-auto grid ${headerLayout} border ${isFurniture ? "border-b-white" : "border-y-white"} items-unset`}>
      {isFurniture ? (
        <>
          <div className={`section-furniture-head-title flex flex-col ${titleAlign} justify-center gap-2 md:gap-1 p-10 md:p-12`}>
            <h2 className="text-white font-bold text-2xl 2xl:text-3xl uppercase">{title}</h2>
            <h3 className="text-gray-200 hidden lg:flex italic text-lg md:text-base 2xl:text-xl">{subtitle}</h3>
          </div>
          <div className={`section-furniture-head-description hidden md:flex flex-col items-start justify-center gap-1 ${borderPosition} border-white p-10 md:p-12`}>
            <p className="text-gray-200 mb-2 text-base 2xl:text-lg text-justify">{description}</p>
            <a href={linkHref} className={`text-[#00B0B9] italic text-sm 2xl:text-lg ${textAlign} w-full hover:text-[#1a2540] transition-all duration-300`}>
              {linkText} <span>→</span>
            </a>
          </div>

          <div className="w-full h-full -z-10 absolute bottom-0 flex items-end">
            <Image src="/images/page/overlay-city.png" alt="overlay-city" fill className="object-cover h-auto! opacity-15 top-auto!" loading="lazy" quality={60} />
          </div>
        </>
      ) : (
        <>
          <div className={`section-furniture-head-description hidden md:flex flex-col items-start justify-center gap-1 ${borderPosition} border-white p-10 md:p-12`}>
            <p className="text-gray-200 mb-2 text-base 2xl:text-lg text-justify">{description}</p>
            <a href={linkHref} className={`text-[#00B0B9] italic text-sm 2xl:text-lg ${textAlign} w-full hover:text-[#1a2540] transition-all duration-300`}>
              {linkText} <span>→</span>
            </a>
          </div>
          <div className={`section-furniture-head-title flex flex-col ${titleAlign} justify-center gap-2 md:gap-1 p-10 md:p-12`}>
            <h2 className="text-white font-bold text-2xl 2xl:text-3xl uppercase">{title}</h2>
            <h3 className="text-gray-200 hidden lg:flex italic text-lg md:text-base 2xl:text-xl">{subtitle}</h3>
          </div>
        </>
      )}
    </div>
  );

  const cardsGrid = (
    <div className="section-furniture-content h-auto">
      <div className="w-full h-full grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
        {items.map((item, idx) => renderCard(item, idx))}
      </div>
    </div>
  );

  return (
    <div className={`w-full ${isFurniture ? "border-b border-white" : ""} h-auto`}>
      {isFurniture ? (<> {headerContent} {cardsGrid} </>) : (<> {cardsGrid} {headerContent} </>)}
    </div>
  );
}
