"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Paginate from "@/components/Paginate";
import FadeIn from "@/components/FadeIn";
import type { News } from "@/types";

interface NewsClientProps {
  initialNews: News[];
}

export default function NewsClient({ initialNews }: NewsClientProps) {
  const [maxLength, setMaxLength] = useState(800);
  const [filteredNews, setFilteredNews] = useState<News[]>(initialNews);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'newest' | 'popular' | 'all'>('newest');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const itemsPerPage = 4;

  useEffect(() => {
    let result = [...initialNews];

    if (searchQuery) {
      result = result.filter(n =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
    } else if (sortBy === 'popular') {
      result.sort((a, b) => (b.views || 0) - (a.views || 0));
    }

    setFilteredNews(result);
    setCurrentPage(1);
  }, [initialNews, sortBy, searchQuery]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setMaxLength(200);
      } else {
        setMaxLength(500);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentNews = filteredNews.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  const stripHtml = (html: string) => {
    if (typeof window === 'undefined') return html;
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const truncateText = (html: string, maxLen: number) => {
    const text = stripHtml(html);
    return text.length > maxLen ? text.slice(0, maxLen) + "..." : text;
  };

  return (
    <FadeIn>
      <section className="max-w-7xl 2xl:max-w-[90vw] mx-auto pt-6 pb-16 md:py-16">
        <div className="mb-4 px-6 xl:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <input type="text" placeholder="Tìm kiếm tin tức..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a2540]" />
            </div>

            <div>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'newest' | 'popular' | 'all')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a2540]">
                <option value="newest">Mới nhất</option>
                <option value="popular">Phổ biến nhất</option>
                <option value="all">Tất cả</option>
              </select>
            </div>
          </div>

          <div className="text-gray-600 mt-4 px-4">
            Hiển thị {filteredNews.length} tin tức
          </div>
        </div>

        <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto">
          <div className="space-y-6 pb-3">
            {currentNews.map((article) => (
              <a href={`/news/${article.slug}`} key={article.id} className="cursor-pointer px-6 xl:px-0 grid grid-cols-1 xl:grid-cols-[1fr_1.5fr] items-center gap-4 md:gap-2 xl:gap-10 border-t border-[#1a2540] pt-6">
                <div className="relative aspect-video flex items-center justify-center overflow-hidden rounded-xs">
                  <Image src={article.thumbnailUrl || '/images/page/image-not-found.jpg'} alt={article.title} fill className="object-cover hover:scale-105 transition-all duration-500 cursor-pointer" loading="lazy" sizes="(max-width: 1280px) 100vw, 33vw" quality={75} />
                </div>

                <div className="flex-1 flex flex-col justify-between py-2 md:py-6 px-2 md:px-0">
                  <div>
                    <h3 className="text-xl md:text-xl 2xl:text-2xl font-bold text-[#1a2540] mb-2">{article.title}</h3>
                    <p className="text-gray-700 text-base 2xl:text-lg leading-relaxed mb-4 text-justify">
                      {article.excerpt ? truncateText(article.excerpt, maxLength) : ''}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-[#1a2540] italic text-base 2xl:text-lg inline-flex items-center gap-1 hover:gap-2 transition-all duration-300">Xem chi tiết <span>→</span></div>
                    <span className="text-gray-400 text-sm 2xl:text-lg italic">{formatDate(article.publishedAt)}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <Paginate currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      </section>
    </FadeIn>
  );
}
