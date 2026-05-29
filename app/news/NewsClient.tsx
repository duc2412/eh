"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import Paginate from "@/components/Paginate";
import FadeIn from "@/components/FadeIn";

import type { News } from "@/types";

interface NewsClientProps {
  initialNews: News[];
}

export default function NewsClient({
  initialNews,
}: NewsClientProps) {
  const [filteredNews, setFilteredNews] =
    useState<News[]>(initialNews);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [sortBy, setSortBy] = useState<
    "newest" | "popular" | "all"
  >("newest");

  const [searchQuery, setSearchQuery] =
    useState("");

  const itemsPerPage = 6;

  useEffect(() => {
    let result = [...initialNews];

    if (searchQuery.trim()) {
      const keyword =
        searchQuery.toLowerCase();

      result = result.filter(
        (item) =>
          item.title
            .toLowerCase()
            .includes(keyword) ||
          (item.excerpt || "")
            .toLowerCase()
            .includes(keyword)
      );
    }

    if (sortBy === "newest") {
      result.sort(
        (a, b) =>
          new Date(
            b.publishedAt
          ).getTime() -
          new Date(
            a.publishedAt
          ).getTime()
      );
    } else if (sortBy === "popular") {
      result.sort(
        (a, b) =>
          (b.views || 0) -
          (a.views || 0)
      );
    }

    setFilteredNews(result);
    setCurrentPage(1);
  }, [
    initialNews,
    searchQuery,
    sortBy,
  ]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [currentPage]);

  const formatDate = (
    date: Date | string
  ) => {
    const d = new Date(date);

    return `${d
      .getDate()
      .toString()
      .padStart(2, "0")}/${(
      d.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}/${d.getFullYear()}`;
  };

  const stripHtml = (
    html: string
  ) => {
    if (
      typeof window === "undefined"
    )
      return html;

    const temp =
      document.createElement("div");

    temp.innerHTML = html;

    return (
      temp.textContent ||
      temp.innerText ||
      ""
    );
  };

  const truncateText = (
    html: string,
    length: number
  ) => {
    const text = stripHtml(
      html || ""
    );

    return text.length > length
      ? text
          .substring(0, length)
          .trim() + "..."
      : text;
  };

  const startIndex =
    (currentPage - 1) *
    itemsPerPage;

  const currentNews =
    filteredNews.slice(
      startIndex,
      startIndex + itemsPerPage
    );

  const totalPages = Math.ceil(
    filteredNews.length /
      itemsPerPage
  );

  return (
    <FadeIn>
      <section className="bg-[#f5f5f3] min-h-screen">
        {/* HERO */}
        <div className="border-b border-[#cfcfcf]">
          <div className="max-w-[1800px] mx-auto px-5 md:px-10 lg:px-14 pt-32 pb-20">
            <p className="uppercase tracking-[5px] text-[#6b7280] text-sm mb-8">
              Nguyen Minh Khang
            </p>

            <h1 className="text-[52px] md:text-[90px] xl:text-[120px] leading-[0.95] font-light uppercase tracking-[-4px] text-[#0f2d5c]">
              Tin tức
              <br />
              Construction
            </h1>
          </div>
        </div>

        {/* FILTER */}
        <div className="border-b border-[#cfcfcf]">
          <div className="max-w-[1800px] mx-auto px-5 md:px-10 lg:px-14 py-5">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Tìm kiếm bài viết..."
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(
                    e.target.value
                  )
                }
                className="h-14 bg-transparent border border-[#cfcfcf] px-5 text-sm uppercase tracking-[2px] text-[#0f2d5c] focus:outline-none"
              />

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target
                      .value as
                      | "newest"
                      | "popular"
                      | "all"
                  )
                }
                className="h-14 bg-transparent border border-[#cfcfcf] px-5 text-sm uppercase tracking-[2px] text-[#0f2d5c] focus:outline-none"
              >
                <option value="newest">
                  Mới nhất
                </option>

                <option value="popular">
                  Phổ biến
                </option>

                <option value="all">
                  Tất cả
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* NEWS GRID */}
        <div className="max-w-[1800px] mx-auto px-5 md:px-10 lg:px-14 py-8">
          {currentNews.length > 0 ? (
            <div className="grid lg:grid-cols-3 border-t border-l border-[#cfcfcf]">
              {currentNews.map(
                (
                  article,
                  index
                ) => (
                  <Link
                    key={article.id}
                    href={`/news/${article.slug}`}
                    className={`group border-r border-b border-[#cfcfcf] bg-[#f5f5f3] transition-all duration-300 hover:bg-white ${
                      index === 0
                        ? "lg:col-span-2"
                        : ""
                    }`}
                  >
                    <div className="p-4 md:p-6">
                      {/* IMAGE */}
                      <div className="relative overflow-hidden mb-6">
                        <div
                          className={`relative ${
                            index === 0
                              ? "aspect-[16/9]"
                              : "aspect-[4/5]"
                          }`}
                        >
                          <Image
                            src={
                              article.thumbnailUrl ||
                              "/images/page/image-not-found.jpg"
                            }
                            alt={
                              article.thumbnailAlt ||
                              article.title
                            }
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="100vw"
                            quality={90}
                          />
                        </div>
                      </div>

                      {/* CONTENT */}
                      <div>
                        <p className="text-[11px] uppercase tracking-[2px] text-gray-500 mb-5">
                          {formatDate(
                            article.publishedAt
                          )}
                        </p>

                        <h2
                          className={`uppercase leading-tight text-[#0f2d5c] mb-5 transition-all duration-300 group-hover:text-black ${
                            index === 0
                              ? "text-2xl md:text-4xl font-light"
                              : "text-xl md:text-2xl font-light"
                          }`}
                        >
                          {article.title}
                        </h2>

                        <p className="text-gray-600 text-base leading-8 mb-6">
                          {article.excerpt
                            ? truncateText(
                                article.excerpt,
                                index === 0
                                  ? 240
                                  : 140
                              )
                            : "Đang cập nhật nội dung bài viết..."}
                        </p>

                        <div className="inline-flex items-center gap-3 uppercase tracking-[2px] text-sm text-[#0f2d5c]">
                          <span>
                            Xem thêm
                          </span>

                          <span className="transition-transform duration-300 group-hover:translate-x-2">
                            →
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              )}
            </div>
          ) : (
            <div className="border border-[#cfcfcf] py-32 text-center">
              <h3 className="text-4xl font-light text-[#0f2d5c] mb-5">
                Không tìm thấy bài viết
              </h3>

              <p className="text-gray-500">
                Vui lòng thử từ khóa khác.
              </p>
            </div>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="mt-20">
              <Paginate
                currentPage={
                  currentPage
                }
                totalPages={
                  totalPages
                }
                onPageChange={
                  setCurrentPage
                }
              />
            </div>
          )}
        </div>
      </section>
    </FadeIn>
  );
}