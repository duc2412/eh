'use client';

import { usePathname, useRouter } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import { Image as ImageIcon, Palette, Building2, FolderKanban, Briefcase, Newspaper, FolderOpen, Info, LogOut, Menu, X, LayoutDashboard } from 'lucide-react';
import { useState, useEffect } from 'react';

const menuItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/hero-slides', label: 'Hero Slides', icon: ImageIcon },
  { href: '/admin/interior-styles', label: 'Nội thất', icon: Palette },
  { href: '/admin/architecture-types', label: 'Kiến trúc', icon: Building2 },
  { href: '/admin/project-categories', label: 'Danh mục Dự án', icon: FolderKanban },
  { href: '/admin/projects', label: 'Dự án', icon: Briefcase },
  { href: '/admin/news-categories', label: 'Danh mục Tin tức', icon: FolderOpen },
  { href: '/admin/news', label: 'Tin tức', icon: Newspaper },
  { href: '/admin/company-info', label: 'Thông tin Công ty', icon: Info },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  // Show loading state while checking authentication
  if (status === 'loading') {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang xác thực...</p>
        </div>
      </div>
    );
  }

  // Don't render admin panel if not authenticated
  if (status === 'unauthenticated') {
    return null;
  }

  const handleLogout = async () => {
    await signOut({ callbackUrl: '/login' });
  };

  return (
    <div className="h-screen bg-white overflow-hidden">
      <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg border border-green-700">
        {sidebarOpen ? <X className="w-6 h-6 text-black" /> : <Menu className="w-6 h-6 text-black" />}
      </button>

      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-screen transition-transform bg-linear-to-b from-gray-900 to-black border-r border-green-700 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="h-full flex flex-col">
          <div className="p-3 border-b border-green-700">
            <div className="flex items-center space-x-3">
              <div className="h-16 w-full relative" style={{ filter: 'drop-shadow(0 0 8px rgba(34, 197, 94, 0.6))' }}>
                <Image src="/images/icon.png" alt="NMK Architects" fill className="object-contain" sizes="80px" />
              </div>
            </div>
          </div>

          <nav className="flex-1 p-4 overflow-y-auto">
            <ul className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link href={item.href} onClick={() => setSidebarOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-green-700 text-white' : 'text-gray-300 hover:bg-green-700/20 hover:text-white'}`}>
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t border-green-700">
            <button onClick={handleLogout} className="flex cursor-pointer items-center space-x-3 w-full px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Đăng xuất</span>
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="lg:ml-64 h-screen overflow-y-auto bg-white">
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
