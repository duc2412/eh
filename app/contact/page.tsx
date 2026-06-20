"use client";

import { useMemo, useState } from "react";
import FadeIn from "@/components/FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const { language, t } = useLanguage();
  const companyInfo = useMemo(() => ({
    addresses: {
      main: "236/6 Điện Biên Phủ, Phường Gia Định, TP.HCM",
      secondary: "Số 29 Liễu Giai, Phường Ngọc Hà, Hà Nội",
    },
    hotlines: ["028 3514 2255", "024 7301 6216"],
    emails: ["contact@nmkarch.com", "contacthn@nmkarch.com"],
    social: {
      facebook: "https://facebook.com",
      youtube: "https://youtube.com",
      linkedin: "https://linkedin.com",
      zalo: "https://zalo.me",
    },
  }), []);

  const contactCategories = [
    { title: t('contact', 'categoryGeneral'), icon: "▣", text: t('contact', 'categoryGeneralText') },
    { title: t('contact', 'categoryMedia'), icon: "◫", text: t('contact', 'categoryMediaText') },
    { title: t('contact', 'categoryRecruitment'), icon: "◧", text: t('contact', 'categoryRecruitmentText') },
    { title: t('contact', 'categoryTechnical'), icon: "⬢", text: t('contact', 'categoryTechnicalText') },
    { title: t('contact', 'categoryMaterials'), icon: "▤", text: t('contact', 'categoryMaterialsText') },
    { title: t('contact', 'categoryPersonnel'), icon: "⬡", text: t('contact', 'categoryPersonnelText') },
    { title: t('contact', 'categoryEquipment'), icon: "⬥", text: t('contact', 'categoryEquipmentText') },
  ];

  const selectedItem = contactCategories.find((item) => item.title === selectedCategory);

  const handleSelectCategory = (title: string) => {
    setSelectedCategory(title);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setSelectedCategory(null);
  };

  const officeCards = [
    {
      title: "Thành phố Hồ Chí Minh",
      label: "Trụ sở chính",
      address: companyInfo?.addresses?.main || "236/6 Điện Biên Phủ, Phường Gia Định, TP.HCM",
      phone: companyInfo?.hotlines?.[0] || "84.28-35142255/66",
      email: companyInfo?.emails?.[0] || "contact@nmkarch.com",
      icon: "◍",
    },
    {
      title: "Hà Nội",
      label: "Văn phòng đại diện",
      address: companyInfo?.addresses?.secondary || "Số 29 Liễu Giai, Phường Ngọc Hà, Hà Nội",
      phone: companyInfo?.hotlines?.[1] || "84.24-73016216",
      email: companyInfo?.emails?.[1] || "contacthn@nmkarch.com",
      icon: "◎",
    },
    {
      title: "Kênh tiếp nhận thông tin",
      label: "Tuân thủ",
      address: "Chúng tôi luôn sẵn sàng tiếp nhận phản hồi và yêu cầu của quý khách.",
      phone: "84.28-35142277",
      email: "baocaotuanthu@nmkarch.com",
      icon: "◌",
    },
  ];

  return (
    <main className="bg-white text-[#222]">
      <FadeIn>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-16 lg:px-8 lg:py-20">
            <div className="max-w-4xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[#00B0B9]">{t('contact', 'contactTitle')}</p>
              <h1 className="mt-7 text-4xl font-light uppercase leading-[0.95] tracking-[0.04em] text-[#0e2150] sm:text-5xl lg:text-7xl">
                <span className="block text-transparent" style={{ WebkitTextStroke: "1px #8b96a8" }}>
                  MINH KHANG
                </span>
                <span className="mt-2 block text-[#00B0B9]">ARCHITECTS</span>
              </h1>
            </div>

            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-semibold uppercase tracking-[0.02em] text-[#0e2150] sm:text-3xl">
                  {t('contact', 'contactSubtitle')}
                </h2>
                <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-[0.95rem]">
                  {t('contact', 'contactDescription')}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`tel:${companyInfo?.hotlines?.[0]?.replace(/\D/g, "") || "02835142255"}`} className="rounded-full border border-slate-200 bg-[#f7fbfc] px-4 py-2 text-sm font-semibold text-[#0e2150] transition hover:border-[#00B0B9] hover:text-[#00B0B9]">
                  {companyInfo?.hotlines?.[0] || "028 3514 2255"}
                </a>
                <a href={`mailto:${companyInfo?.emails?.[0] || "contact@nmkarch.com"}`} className="rounded-full border border-slate-200 bg-[#f7fbfc] px-4 py-2 text-sm font-semibold text-[#0e2150] transition hover:border-[#00B0B9] hover:text-[#00B0B9]">
                  {companyInfo?.emails?.[0] || "contact@nmkarch.com"}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
          {!showForm ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 transition-all duration-500 ease-out">
              {contactCategories.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => handleSelectCategory(item.title)}
                  className="rounded-[1.25rem] border border-slate-200 bg-white p-6 text-left shadow-[0_10px_30px_rgba(15,23,42,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#00B0B9]/40 hover:shadow-[0_18px_42px_rgba(0,176,185,0.12)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3fcfd] text-2xl text-[#00B0B9]">
                    {item.icon}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#0e2150]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.text}</p>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition-all duration-500 ease-out animate-[fadeIn_0.35s_ease-out] lg:p-10">
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#00B0B9]">{t('contact', 'contactFormTitle')}</p>
                  <h3 className="mt-3 text-2xl font-semibold uppercase tracking-[0.02em] text-[#0e2150] sm:text-3xl">
                    {selectedItem?.title?.toUpperCase()}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="rounded-full border border-slate-200 bg-[#f7fbfc] px-4 py-2 text-sm font-semibold text-[#0e2150] transition hover:border-[#00B0B9] hover:text-[#00B0B9]"
                >
                  {t('contact', 'backButton')}
                </button>
              </div>

              <div className="mt-8 rounded-[1.4rem] border border-[#00B0B9]/20 bg-[#f8fbff] p-6 transition-all duration-400 ease-out lg:p-8">
                <p className="text-sm leading-7 text-slate-600">
                  {t('contact', 'contactFormDescription')}
                </p>

                <form className="mt-6 grid gap-4 lg:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#0e2150]">{t('contact', 'fullName')}</label>
                    <input className="w-full rounded-[0.9rem] border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#00B0B9]" placeholder={t('contact', 'fullNamePlaceholder')} />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#0e2150]">{t('contact', 'company')}</label>
                    <input className="w-full rounded-[0.9rem] border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#00B0B9]" placeholder={t('contact', 'companyPlaceholder')} />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#0e2150]">{t('contact', 'email')}</label>
                    <input type="email" className="w-full rounded-[0.9rem] border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#00B0B9]" placeholder={t('contact', 'emailPlaceholder')} />
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-[#0e2150]">{t('contact', 'address')}</label>
                    <input className="w-full rounded-[0.9rem] border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#00B0B9]" placeholder={t('contact', 'addressPlaceholderField')} />
                  </div>
                  <div className="lg:col-span-2">
                    <label className="mb-2 block text-sm font-semibold text-[#0e2150]">{t('contact', 'message')}</label>
                    <textarea rows={6} className="w-full rounded-[0.9rem] border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#00B0B9]" placeholder={t('contact', 'messagePlaceholderField')} />
                  </div>
                  <div className="lg:col-span-2 flex justify-end">
                    <button type="button" className="rounded-full bg-[#0e2150] px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#00B0B9]">
                      {t('contact', 'submitButton')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </section>

        <section className="border-t border-slate-200 bg-[#f8fbff] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#00B0B9]">{t('footer', 'map')}</p>
                <h2 className="mt-3 text-3xl font-semibold uppercase tracking-[0.02em] text-[#0e2150] sm:text-4xl">
                  {t('contact', 'officeTitle')}
                </h2>
              </div>
              <div className="text-sm text-slate-600">
                <p className="mb-2 font-semibold uppercase tracking-[0.2em] text-[#0e2150]">{t('contact', 'socialTitle')}</p>
                <div className="flex flex-wrap gap-3">
                  {companyInfo?.social?.facebook ? <a href={companyInfo.social.facebook} target="_blank" rel="noreferrer" className="text-[#0e2150] transition hover:text-[#00B0B9]">Facebook</a> : null}
                  {companyInfo?.social?.youtube ? <a href={companyInfo.social.youtube} target="_blank" rel="noreferrer" className="text-[#0e2150] transition hover:text-[#00B0B9]">YouTube</a> : null}
                  {companyInfo?.social?.linkedin ? <a href={companyInfo.social.linkedin} target="_blank" rel="noreferrer" className="text-[#0e2150] transition hover:text-[#00B0B9]">LinkedIn</a> : null}
                  {companyInfo?.social?.zalo ? <a href={companyInfo.social.zalo} target="_blank" rel="noreferrer" className="text-[#0e2150] transition hover:text-[#00B0B9]">Zalo</a> : null}
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {officeCards.map((office) => (
                <div key={office.title} className="rounded-[1.4rem] border border-slate-200 bg-white p-7 shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eefbfc] text-2xl text-[#00B0B9]">{office.icon}</div>
                  <h3 className="mt-5 text-xl font-semibold text-[#0e2150]">{office.title}</h3>
                  <p className="mt-2 text-sm font-medium uppercase tracking-[0.28em] text-[#00B0B9]">{office.label}</p>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{office.address}</p>
                  <div className="mt-5 space-y-2 text-sm text-slate-700">
                    <p><span className="font-semibold text-[#0e2150]">Tel:</span> {office.phone}</p>
                    <p><span className="font-semibold text-[#0e2150]">Email:</span> {office.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </FadeIn>
    </main>
  );
}