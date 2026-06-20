"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Paginate from "./Paginate";
import { getNews } from "@/lib/client-data-service";
import type { News } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NewsSection() {
    const { t } = useLanguage();
    const [maxLength, setMaxLength] = useState(800);
    const [newsArticles, setNewsArticles] = useState<News[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoaded, setIsLoaded] = useState(false);
    const itemsPerPage = 2;

    useEffect(() => {
        let isMounted = true;

        const fetchNews = async () => {
            const data = await getNews();
            if (!isMounted) return;
            setNewsArticles(data);
            setTotalPages(Math.ceil(data.length / itemsPerPage));
            setIsLoaded(true);
        };

        fetchNews();
        return () => {
            isMounted = false;
        };
    }, [itemsPerPage]);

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

    const formatDate = (date: Date | string) => {
        const d = new Date(date);
        return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
    };

    // Pagination logic
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentNews = newsArticles.slice(startIndex, endIndex);

    return (
        <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto overflow-hidden">
            <div className="flex items-center justify-between mb-6 pb-4 border-b px-6 xl:px-0 border-[#1a2540]">
                <h2 className="text-xl md:text-2xl font-bold text-[#1a2540] uppercase">{t('news', 'title')}</h2>
                <Link href="/news" className="text-gray-400 italic text-base 2xl:text-lg inline-flex items-center gap-1 hover:text-[#1a2540] hover:gap-2 transition-all duration-300">{t('news', 'moreNews')} <span>→</span></Link>
            </div>

            {!isLoaded ? (
                <div className="space-y-6 pb-3 px-4 xl:px-0">
                    {[0, 1].map((item) => (
                        <div key={item} className="grid grid-cols-1 xl:grid-cols-[1fr_1.5fr] items-center gap-4 xl:gap-10 border-b border-[#1a2540] pb-6">
                            <div className="h-48 w-full rounded-xs bg-gray-200 animate-pulse" />
                            <div className="space-y-3">
                                <div className="h-6 w-3/4 rounded bg-gray-200 animate-pulse" />
                                <div className="h-4 w-full rounded bg-gray-200 animate-pulse" />
                                <div className="h-4 w-2/3 rounded bg-gray-200 animate-pulse" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <>
                    <div className="space-y-6 pb-3">
                        {currentNews.map((article) => (
                            <Link href={`/news/${article.slug}`} key={article.id} className="cursor-pointer grid grid-cols-1 xl:grid-cols-[1fr_1.5fr] items-center gap-4 xl:gap-10 border-b border-[#1a2540] last:border-b-0 pb-6 px-4 xl:px-0">
                                <div className="relative aspect-video flex items-center justify-center overflow-hidden rounded-xs">
                                    <Image 
                                      src={article.thumbnailUrl || '/images/page/image-not-found.jpg'} 
                                      alt={article.thumbnailAlt || article.title} 
                                      fill 
                                      className="object-cover hover:scale-105 transition-all duration-500 cursor-pointer" 
                                      loading="lazy" 
                                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" 
                                      quality={75} 
                                    />
                                </div>

                                <div className="flex-1 flex flex-col justify-between py-2 lg:py-6 px-2 lg:px-0">
                                    <div>
                                        <h3 className="text-xl 2xl:text-2xl font-bold text-[#1a2540] mb-2">{article.title}</h3>
                                        <p className="text-gray-700 text-base 2xl:text-lg leading-relaxed mb-4 text-justify">
                                            {article.excerpt && article.excerpt.length > maxLength ? article.excerpt.slice(0, maxLength) + "..." : article.excerpt}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="text-[#1a2540] italic text-base 2xl:text-lg inline-flex items-center gap-1 hover:gap-2 transition-all duration-300">{t('news', 'viewDetail')} <span>→</span></div>
                                        <span className="text-gray-400 text-sm 2xl:text-lg italic">{formatDate(article.publishedAt)}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <Paginate currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                </>
            )}
        </div>
    );
}
