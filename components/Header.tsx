"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FaSearch } from "react-icons/fa";
import { IoIosClose } from "react-icons/io";
import { useData } from "@/contexts/DataContext";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { interiorStyles, architectureTypes, companyInfo } = useData();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || searchOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen, searchOpen]);

  // Đóng menu khi đổi trang
  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [pathname]);

  const navLinks = [
    { href: "/", label: mounted ? t('header', 'home') : 'Trang chủ' },
    { href: "/introduction", label: mounted ? t('header', 'introduction') : 'Giới thiệu' },
    { href: "/projects", label: mounted ? t('header', 'projects') : 'Dự án nổi bật' },
    {
      label: mounted ? t('header', 'furniture') : 'Nội thất', href: "/furniture",
      children: interiorStyles.map(s => ({ label: s.name, href: `/furniture/${s.slug}` }))
    },
    {
      label: mounted ? t('header', 'construction') : 'Kiến trúc', href: "/construction",
      children: architectureTypes.map(t => ({ label: t.name, href: `/construction/${t.slug}` }))
    },
    { href: "/news", label: mounted ? t('header', 'news') : 'Tin tức' },
    { href: "/contact", label: mounted ? t('header', 'contact') : 'Liên hệ' },
  ];

  return (
    <>
      {/* ── HEADER BAR ── */}
      <header
        suppressHydrationWarning
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-white"
        }`}
        style={{ height: "72px" }}
      >
        <div className="h-full max-w-[1400px] mx-auto px-6 flex items-center justify-between">

          {/* Trái — hamburger MENU */}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex items-center gap-2.5 group cursor-pointer"
            aria-label="Mở menu"
          >
            {/* icon bar-chart kiểu coteccons */}
            <span className="flex items-end gap-[3px] h-5">
              <span className="w-[3px] h-2 bg-[#1a2540] group-hover:bg-[#00B0B9] transition-colors duration-200 rounded-sm" />
              <span className="w-[3px] h-4 bg-[#1a2540] group-hover:bg-[#00B0B9] transition-colors duration-200 rounded-sm" />
              <span className="w-[3px] h-3 bg-[#1a2540] group-hover:bg-[#00B0B9] transition-colors duration-200 rounded-sm" />
              <span className="w-[3px] h-5 bg-[#1a2540] group-hover:bg-[#00B0B9] transition-colors duration-200 rounded-sm" />
            </span>
            <span className="text-xs font-bold tracking-[0.2em] text-[#1a2540] group-hover:text-[#00B0B9] transition-colors duration-200 uppercase">
              {mounted ? t('header', 'menu') : 'Menu'}
            </span>
          </button>

          {/* Giữa — Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <Image
              src="/images/icon.png"
              alt="Logo"
              width={160}
              height={48}
              priority
              className="h-12 w-auto object-contain hover:opacity-90 transition-opacity duration-200"
            />
          </Link>

          {/* Phải — Search + ngôn ngữ */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-[#1a2540] hover:text-[#00B0B9] transition-colors duration-200 cursor-pointer"
              aria-label={mounted ? t('header', 'searchButton') : 'Tìm kiếm'}
            >
              <FaSearch size={18} />
            </button>
            <div className="flex items-center gap-1.5 rounded-full border border-[#d7dde8] bg-white/90 px-1.5 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#1a2540] shadow-[0_4px_16px_rgba(15,23,42,0.06)]">
              <button
                type="button"
                onClick={() => setLanguage('vi')}
                className={`rounded-full px-3 py-1.5 transition-all duration-200 ${language === 'vi' ? 'bg-[#0e2150] text-white shadow-[0_6px_14px_rgba(14,33,80,0.18)]' : 'text-[#1a2540] hover:bg-[#f4f7fb] hover:text-[#00B0B9]'}`}
                aria-label="Switch to Vietnamese"
                aria-pressed={language === 'vi'}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded-full px-3 py-1.5 transition-all duration-200 ${language === 'en' ? 'bg-[#0e2150] text-white shadow-[0_6px_14px_rgba(14,33,80,0.18)]' : 'text-[#1a2540] hover:bg-[#f4f7fb] hover:text-[#00B0B9]'}`}
                aria-label="Switch to English"
                aria-pressed={language === 'en'}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── SIDEBAR MENU OVERLAY ── */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-500 ${
          menuOpen ? "visible" : "invisible"
        }`}
      >
        {/* backdrop */}
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />

        {/* drawer */}
        <div
          className={`absolute top-0 left-0 h-full w-full max-w-sm bg-[#1a2540] flex flex-col transition-transform duration-500 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* header drawer */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-white/10">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              <Image
                src="/images/icon.png"
                alt="Logo"
                width={130}
                height={40}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              <IoIosClose size={32} />
            </button>
          </div>

          {/* nav links */}
          <nav className="flex-1 overflow-y-auto px-8 py-8">
            <ul className="space-y-1">
              {navLinks.map((link, i) => (
                <li key={i}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-3.5 text-base font-semibold tracking-wide uppercase border-b border-white/10 transition-colors duration-200 ${
                      pathname === link.href
                        ? "text-[#00B0B9]"
                        : "text-white/80 hover:text-[#00B0B9]"
                    }`}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <ul className="pl-4 pb-2">
                      {link.children.map((child, j) => (
                        <li key={j}>
                          <Link
                            href={child.href}
                            onClick={() => setMenuOpen(false)}
                            className="block py-2 text-sm text-white/50 hover:text-[#00B0B9] transition-colors duration-200"
                          >
                            — {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="px-8 py-6 border-t border-white/10">
            <div className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
              <span>Language</span>
              <div className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-1.5 py-1 text-[11px] shadow-[0_4px_14px_rgba(0,0,0,0.12)]">
                <button
                  type="button"
                  onClick={() => setLanguage('vi')}
                  className={`rounded-full px-3 py-1.5 transition-all duration-200 ${language === 'vi' ? 'bg-[#00B0B9] text-white shadow-[0_6px_12px_rgba(0,176,185,0.24)]' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                  aria-pressed={language === 'vi'}
                >
                  VI
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-full px-3 py-1.5 transition-all duration-200 ${language === 'en' ? 'bg-[#00B0B9] text-white shadow-[0_6px_12px_rgba(0,176,185,0.24)]' : 'text-white/70 hover:text-white hover:bg-white/10'}`}
                  aria-pressed={language === 'en'}
                >
                  EN
                </button>
              </div>
            </div>
            {companyInfo?.hotlines?.[0] && (
              <>
                <p className="text-xs text-white/40 uppercase tracking-widest mb-1">Hotline</p>
                <a
                  href={`tel:${companyInfo.hotlines[0].replace(/\D/g, "")}`}
                  className="text-[#00B0B9] font-bold text-lg hover:underline"
                >
                  {companyInfo.hotlines[0]}
                </a>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── SEARCH OVERLAY ── */}
      <div
        className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center transition-all duration-300 ${
          searchOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <button
          onClick={() => setSearchOpen(false)}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-800 cursor-pointer transition-colors"
        >
          <IoIosClose size={36} />
        </button>
        <div className="w-full max-w-2xl px-6">
          <p className="text-xs uppercase tracking-[0.3em] text-gray-400 mb-4 text-center">{t('header', 'search')}</p>
          <div className="flex items-center border-b-2 border-[#1a2540] pb-3 gap-4">
            <FaSearch className="text-gray-400 shrink-0" size={20} />
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  window.location.href = `/projects?q=${encodeURIComponent(searchQuery)}`;
                }
              }}
              placeholder={t('header', 'searchPlaceholder')}
              className="flex-1 text-xl text-gray-800 outline-none placeholder:text-gray-300 bg-transparent"
            />
          </div>
          <p className="text-xs text-gray-300 mt-3 text-center">{t('header', 'searchHint')}</p>
        </div>
      </div>
    </>
  );
}
