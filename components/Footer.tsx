"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe, FaClock } from "react-icons/fa";
import { getProjects } from "@/lib/client-data-service";
import { useData } from "@/contexts/DataContext";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const [galleryImages, setGalleryImages] = useState<{ id: number, image: string, title: string }[]>([]);
  const [galleryLoading, setGalleryLoading] = useState(true);
  const { companyInfo, interiorStyles, architectureTypes, projectCategories, loading, error } = useData();
  const { t } = useLanguage();

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setGalleryLoading(true);
        const projects = await getProjects(8);
        setGalleryImages(projects.map(p => ({
          id: p.id,
          image: p.thumbnail || '/images/page/image-not-found.jpg',
          title: p.title
        })));
      } catch (err) {
        console.error('Error loading gallery:', err);
      } finally {
        setGalleryLoading(false);
      }
    };
    fetchGallery();
  }, []);

  if (loading) {
    return (
      <footer className="bg-white pt-12 pb-12 md:pb-0 min-h-[400px]">
        <div className="max-w-7xl mx-auto px-6 xl:px-0 flex items-center justify-center py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a2540] mx-auto"></div>
            <p className="mt-4 text-gray-600">{t('footer', 'loading')}</p>
          </div>
        </div>
      </footer>
    );
  }

  if (!companyInfo) {
    return null;
  }

  return (
    <footer className="bg-white pt-12 pb-12 md:pb-0 relative z-10 min-h-[300px]">
      <div className="max-w-full mx-auto">
        <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto px-6 xl:px-0">
          <Image src="/images/icon.png" alt="Công ty thiết kế xây dựng Nguyen Minh Khang" className="object-cover h-20" width="160" height="80" />
        </div>

        <div className="max-w-7xl 2xl:max-w-[90vw] px-6 xl:px-0 mx-auto grid grid-cols-[1fr] md:grid-cols-[1fr_1fr] xl:grid-cols-[1.7fr_1fr_1fr_1.4fr] gap-4 md:gap-8 mb-8 pt-6 pb-6">
          <div className="space-y-3">
            <h3 className="text-lg 2xl:text-xl font-bold text-[#1a2540]">{companyInfo.name}</h3>

            <div className="space-y-2 text-base 2xl:text-lg">
              <div className="flex gap-2 items-center">
                <FaMapMarkerAlt className="text-red-600 mt-0.5 shrink-0" size={16} />
                <div><p className="text-gray-800">{t('footer', 'mainOffice')}: {companyInfo.addresses.main}</p></div>
              </div>

              {companyInfo.addresses.secondary && (
                <div className="flex gap-2 items-center">
                  <FaMapMarkerAlt className="text-red-600 mt-0.5 shrink-0" size={16} />
                  <div><p className="text-gray-800">{t('footer', 'branch')}: {companyInfo.addresses.secondary}</p></div>
                </div>
              )}

              {companyInfo.hotlines.map((phone, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <FaPhoneAlt className="text-red-600 mt-0.5 shrink-0" size={16} />
                  <div><p className="text-gray-700">{t('footer', 'hotline')}: {phone}</p></div>
                </div>
              ))}

              {companyInfo.emails.map((email, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <FaEnvelope className="text-red-600 mt-0.5 shrink-0" size={16} />
                  <div><p className="text-gray-700">{t('footer', 'email')}: {email}</p></div>
                </div>
              ))}

              {companyInfo.website && (
                <div className="flex gap-2 items-center">
                  <FaGlobe className="text-red-600 mt-0.5 shrink-0" size={16} />
                  <div><p className="text-gray-700">{t('footer', 'website')}: {companyInfo.website}</p></div>
                </div>
              )}

              {companyInfo.workingHours && (
                <div className="flex gap-2 items-center">
                  <FaClock className="text-red-600 mt-0.5 shrink-0" size={16} />
                  <div><p className="text-gray-700">{t('footer', 'workingHours')}: {companyInfo.workingHours}</p></div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 md:gap-5 pt-4 justify-center md:justify-start">
              {companyInfo.social.tiktok && (
                <a href={companyInfo.social.tiktok} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-black hover:opacity-80 transition">
                  <span className="absolute inset-0 rounded-full bg-gray-400 animate-ping"></span>
                  <Image src="/images/components/footer-tiktok.png" alt="TikTok" fill className="relative z-10 object-contain" />
                </a>
              )}

              {companyInfo.social.zalo && (
                <a href={companyInfo.social.zalo} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-blue-500">
                  <span className="absolute inset-0 rounded-full bg-blue-300 animate-ping"></span>
                  <Image src="/images/components/footer-zalo.png" alt="Zalo" fill className="relative z-10" />
                </a>
              )}

              {companyInfo.social.youtube && (
                <a href={companyInfo.social.youtube} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-red-500">
                  <span className="absolute inset-0 rounded-full bg-red-300 animate-ping"></span>
                  <Image src="/images/components/footer-youtube.png" alt="YouTube" fill className="relative z-10" />
                </a>
              )}

              {companyInfo.social.facebook && (
                <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-[#0966FD]">
                  <span className="absolute inset-0 rounded-full bg-[#0966FD] animate-ping"></span>
                  <Image src="/images/components/footer-facebook.png" alt="Facebook" fill className="relative z-10" />
                </a>
              )}

              {companyInfo.social.linkedin && (
                <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-[#027FBC] animate-ping"></span>
                  <Image src="/images/components/footer-linkedin.png" alt="LinkedIn" fill className="relative z-10" />
                </a>
              )}

              {companyInfo.social.instagram && (
                <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-gray-200 animate-ping"></span>
                  <Image src="/images/components/footer-instagram.png" alt="Instagram" fill className="relative z-10" />
                </a>
              )}

              {companyInfo.social.telegram && (
                <a href={companyInfo.social.telegram} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-[#22A9E9]">
                  <span className="absolute inset-0 rounded-full bg-[#22A9E9] animate-ping"></span>
                  <Image src="/images/components/footer-telegram.png" alt="Telegram" fill className="relative z-10" />
                </a>
              )}

              {companyInfo.social.x && (
                <a href={companyInfo.social.x} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full bg-gray-300 animate-ping"></span>
                  <Image src="/images/components/footer-x.png" alt="X" fill className="relative z-10" />
                </a>
              )}
            </div>
          </div>

          <div className="mt-3 md:mt-0">
            <h3 className="text-xl md:text-lg 2xl:text-xl font-bold text-[#1a2540] mb-2">{t('footer', 'interiorDesign')}</h3>
            <ul className="space-y-1.5 text-base 2xl:text-lg text-gray-700">
              {interiorStyles.map((style) => (
                <li key={style.id}>
                  <a href={`/furniture/${style.slug}`} className="hover:text-[#1a2540] cursor-pointer transition-colors">
                    • {style.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl md:text-lg 2xl:text-xl font-bold text-[#1a2540] mb-2">{t('footer', 'architectureDesign')}</h3>
            <ul className="space-y-1.5 text-base 2xl:text-lg text-gray-700">
              {architectureTypes.map((type) => (
                <li key={type.id}>
                  <a href={`/construction/${type.slug}`} className="hover:text-[#1a2540] cursor-pointer transition-colors">
                    • {type.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl md:text-lg 2xl:text-xl font-bold text-[#1a2540] mb-3 border-b-2 pb-2 border-[#1a2540]">{t('footer', 'map')}</h3>
            <div className="mb-4 overflow-hidden rounded-xs border-2 border-gray-300">
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.9671204214796!2d106.59580757541003!3d10.813828089337237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752b9661d5ac7f%3A0xd51fbc70eca6a61!2zNjcvNTYvNS8xMywgxJAuIE5ndXnhu4VuIFRo4buLIFTDuiwgQsOsbmggSMawbmcgSG_DoCBCLCBCw6xuaCBUw6JuLCBUaMOgbmggcGjhu5EgSOG7kyBDaMOtIE1pbmgsIFZp4buHdCBOYW0!5e0!3m2!1svi!2s!4v1768213154287!5m2!1svi!2s" width="100%" height="240" loading="lazy"></iframe>
            </div>

            <h3 className="text-xl md:text-lg 2xl:text-xl font-bold text-[#1a2540] mb-3 border-b-2 pb-2 border-[#1a2540]">{t('footer', 'gallery')}</h3>
            <div className="grid grid-cols-4 gap-2 min-h-[200px]">
              {galleryLoading ? (
                [1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
                  <div key={idx} className="aspect-square relative overflow-hidden cursor-pointer rounded-xs bg-gray-200 animate-pulse"></div>
                ))
              ) : galleryImages.length > 0 ? (
                galleryImages.map((item) => (
                  <div key={item.id} className="aspect-square relative overflow-hidden cursor-pointer rounded-xs">
                    <Image src={item.image} alt={item.title} fill className="object-cover hover:scale-105 transition-all duration-500" sizes="(max-width: 768px) 25vw, 10vw" loading="lazy" quality={70} />
                  </div>
                ))
              ) : (
                [1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
                  <div key={idx} className="aspect-square relative overflow-hidden cursor-pointer rounded-xs">
                    <Image src={`/images/page/image-not-found.jpg`} alt={`Gallery ${idx}`} fill className="object-cover" sizes="(max-width: 768px) 25vw, 10vw" loading="lazy" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="bg-[#1a2540] text-white text-center py-3 block">
          <h3 className="text-xl 2xl:text-lg leading-7 md:text-sm px-4 md:px-0">
            Copyright © 2026 - CTY TNHH NGUYEN MINH KHANG Architects. All rights reserved.{" "}
            <a href="#" className="underline hover:opacity-80 transition-opacity duration-300"> {t('footer', 'designBy')} Le Van Quy(DavidLee) </a>
          </h3>
        </div>
      </div>
    </footer>
  );
}
