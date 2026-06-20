'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import Notification from "./Notification";
import { useNotification } from "@/hooks/useNotification";
import { useSubmitCooldown } from "@/hooks/useSubmitCooldown";
import type { CompanyInfo } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface ContactSectionProps {
  companyInfo: CompanyInfo | null;
}

export default function ContactSection({ companyInfo }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    message: ''
  });
  const [mounted, setMounted] = useState(false);
  const { notifications, showNotification, removeNotification } = useNotification();
  const { isDisabled, setSubmitting, startCooldown, getButtonText } = useSubmitCooldown(3);
  const { t } = useLanguage();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      showNotification('error', t('contact', 'missingName'));
      return;
    }
    if (!formData.phone.trim()) {
      showNotification('error', t('contact', 'missingPhone'));
      return;
    }
    if (!formData.message.trim()) {
      showNotification('error', t('contact', 'missingMessage'));
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        showNotification('success', t('contact', 'success'));
        setFormData({ name: '', phone: '', address: '', message: '' });
        startCooldown();
      } else {
        showNotification('error', data.error || t('contact', 'error'));
      }
    } catch (error) {
      showNotification('error', t('contact', 'error'));
    } finally { setSubmitting(false); }
  };

  const handleReset = () => {
    setFormData({ name: '', phone: '', address: '', message: '' });
  };

  if (!mounted) {
    return (
      <div className="max-w-3xl py-24 h-auto mx-auto px-6">
        <div className="text-center mb-8">
          <div className="h-6 w-48 rounded-full bg-white/20 mx-auto mb-6" />
          <div className="h-4 w-64 rounded-full bg-white/20 mx-auto" />
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="h-12 rounded-xs bg-white/20" />
            <div className="h-12 rounded-xs bg-white/20" />
          </div>
          <div className="h-12 rounded-xs bg-white/20" />
          <div className="h-32 rounded-xs bg-white/20" />
          <div className="flex gap-4 justify-center pt-2">
            <div className="h-12 w-32 rounded-xs bg-white/20" />
            <div className="h-12 w-32 rounded-xs bg-white/20" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {notifications.map((notification) => (
        <Notification key={notification.id} type={notification.type} message={notification.message} onClose={() => removeNotification(notification.id)} />
      ))}

      <div className="max-w-3xl py-24 h-auto mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-xl md:text-2xl 2xl:text-3xl font-bold text-gray-200 mb-6">{t('contact', 'consultNow')}</h2>
          <div className="w-48 h-[1.5px] rounded-full bg-gray-200 mx-auto mb-6"></div>
          <h3 className="text-gray-200 text-lg md:text-base 2xl:text-xl italic">"{t('contact', 'supportText')}"</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder={t('contact', 'namePlaceholder')} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} disabled={isDisabled} className="rounded-xs w-full px-4 py-3 bg-white placeholder:text-base placeholder:2xl:text-lg text-gray-800 placeholder-gray-500 placeholder:italic focus:outline-none focus:ring-2 focus:ring-[#1a2540] disabled:opacity-50" />
            <input type="tel" placeholder={t('contact', 'phonePlaceholder')} value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} disabled={isDisabled} className="rounded-xs w-full px-4 py-3 bg-white placeholder:text-base placeholder:2xl:text-lg text-gray-800 placeholder-gray-500 placeholder:italic focus:outline-none focus:ring-2 focus:ring-[#1a2540] disabled:opacity-50" />
          </div>

          <input type="text" placeholder={t('contact', 'addressPlaceholder')} value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} disabled={isDisabled} className="rounded-xs w-full px-4 py-3 bg-white placeholder:text-base placeholder:2xl:text-lg text-gray-800 placeholder-gray-500 placeholder:italic focus:outline-none focus:ring-2 focus:ring-[#1a2540] disabled:opacity-50" />
          <textarea rows={6} placeholder={t('contact', 'messagePlaceholder')} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} disabled={isDisabled} className="rounded-xs w-full px-4 py-3 bg-white placeholder:text-base placeholder:2xl:text-lg text-gray-800 placeholder-gray-500 placeholder:italic resize-none focus:outline-none focus:ring-2 focus:ring-[#1a2540] disabled:opacity-50"></textarea>
          <div className="flex gap-4 justify-center pt-2">
            <button type="submit" disabled={isDisabled} className="rounded-xs cursor-pointer px-8 py-3 bg-[#1a2540] text-white text-base 2xl:text-lg font-bold hover:bg-[#00B0B9] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed">{getButtonText(t('contact', 'submit'), t('contact', 'sending'))}</button>
            <button type="button" onClick={handleReset} disabled={isDisabled} className="rounded-xs cursor-pointer px-8 py-3 bg-gray-700 text-white text-base 2xl:text-lg font-bold hover:bg-gray-800 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed">{t('contact', 'reset')}</button>
          </div>
        </form>

        <p className="text-lg md:text-base 2xl:text-lg text-white italic w-full text-center mt-8 md:mt-6 mb-4 md:mb-2">{t('contact', 'orContact')}</p>

        <div className="flex flex-wrap gap-5 pt-5 justify-center">
          {companyInfo?.social?.tiktok && (
            <a href={companyInfo.social.tiktok} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-black hover:opacity-80 transition">
              <span className="absolute inset-0 rounded-full bg-gray-400 animate-ping"></span>
              <Image src="/images/components/footer-tiktok.png" alt="TikTok" fill className="relative z-10 object-contain" />
            </a>
          )}

          {companyInfo?.social?.zalo && (
            <a href={companyInfo.social.zalo} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-blue-500">
              <span className="absolute inset-0 rounded-full bg-blue-300 animate-ping"></span>
              <Image src="/images/components/footer-zalo.png" alt="Zalo" fill className="relative z-10" />
            </a>
          )}

          {companyInfo?.social?.youtube && (
            <a href={companyInfo.social.youtube} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-red-500">
              <span className="absolute inset-0 rounded-full bg-red-300 animate-ping"></span>
              <Image src="/images/components/footer-youtube.png" alt="YouTube" fill className="relative z-10" />
            </a>
          )}

          {companyInfo?.social?.facebook && (
            <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-[#0966FD]">
              <span className="absolute inset-0 rounded-full bg-[#0966FD] animate-ping"></span>
              <Image src="/images/components/footer-facebook.png" alt="Facebook" fill className="relative z-10" />
            </a>
          )}

          {companyInfo?.social?.linkedin && (
            <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-[#027FBC] animate-ping"></span>
              <Image src="/images/components/footer-linkedin.png" alt="LinkedIn" fill className="relative z-10" />
            </a>
          )}

          {companyInfo?.social?.instagram && (
            <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-gray-200 animate-ping"></span>
              <Image src="/images/components/footer-instagram.png" alt="Instagram" fill className="relative z-10" />
            </a>
          )}

          {companyInfo?.social?.telegram && (
            <a href={companyInfo.social.telegram} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center rounded-full border-2 border-[#22A9E9]">
              <span className="absolute inset-0 rounded-full bg-[#22A9E9] animate-ping"></span>
              <Image src="/images/components/footer-telegram.png" alt="Telegram" fill className="relative z-10" />
            </a>
          )}

          {companyInfo?.social?.x && (
            <a href={companyInfo.social.x} target="_blank" rel="noopener noreferrer" className="relative w-12 h-12 lg:w-16 lg:h-16 xl:w-11 xl:h-11 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-gray-300 animate-ping"></span>
              <Image src="/images/components/footer-x.png" alt="X" fill className="relative z-10" />
            </a>
          )}
        </div>
      </div>
    </>
  );
}
