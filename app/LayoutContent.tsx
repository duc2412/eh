'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { SessionProvider } from 'next-auth/react';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import SchemaMarkup from "@/components/SchemaMarkup";
import { DataProvider } from "@/contexts/DataContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

export default function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminOrLogin = pathname?.startsWith('/admin') || pathname?.startsWith('/login');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (isAdminOrLogin) {
    return (
      <SessionProvider>
        {children}
      </SessionProvider>
    );
  }

  return (
    <LanguageProvider>
      <DataProvider>
        <SchemaMarkup />
        <Header />
        <main>
          {children}
          <ScrollToTopButton />
        </main>
        <Footer />
      </DataProvider>
    </LanguageProvider>
  );
}
