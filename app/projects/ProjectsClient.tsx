"use client";

import { useEffect, useState, useRef } from "react";
import Paginate from "@/components/Paginate";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import type { Project, ProjectCategory } from "@/types";

interface ProjectsClientProps {
  initialProjects: Project[];
  categories: ProjectCategory[];
}

export default function ProjectsClient({ initialProjects, categories }: ProjectsClientProps) {
  const [maxLength, setMaxLength] = useState(800);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(initialProjects);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'newest' | 'popular'>('newest');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const itemsPerPage = 4;

  useEffect(() => {
    let result = [...initialProjects];

    if (selectedCategory) {
      result = result.filter(p => p.category?.slug === selectedCategory);
    }

    if (searchQuery) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.completedDate).getTime() - new Date(a.completedDate).getTime());
    } else if (sortBy === 'popular') {
      result.sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0));
    }

    setFilteredProjects(result);
    setCurrentPage(1);
  }, [initialProjects, sortBy, selectedCategory, searchQuery]);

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
  const currentProjects = filteredProjects.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  return (
    <FadeIn>
      <section className="max-w-7xl 2xl:max-w-[90vw] mx-auto pt-6 pb-16 md:py-16">
        <div className="mb-4 px-6 xl:px-0">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <input type="text" placeholder="Tìm kiếm dự án..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a2540]" />
            </div>

            <div>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'newest' | 'popular')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a2540]">
                <option value="newest">Mới nhất</option>
                <option value="popular">Phổ biến nhất</option>
              </select>
            </div>

            <div>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a2540]">
                <option value="">Tất cả danh mục</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.slug}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-gray-600 mt-4 px-4">
            Hiển thị {filteredProjects.length} dự án
          </div>
        </div>

        <div>
          {currentProjects.map((project) => (
            <div key={project.id} className="border-t border-[#00B0B9] py-6 md:py-8">
              <a href={`/projects/${project.slug}`} className="grid grid-cols-1 xl:grid-cols-[1fr_1.5fr] gap-4 xl:gap-10 items-center px-6 xl:px-0">
                <div className="relative aspect-video overflow-hidden">
                  <Image 
                    src={project.thumbnail || '/images/page/image-not-found.jpg'} 
                    alt={project.title} 
                    fill 
                    className="object-cover hover:scale-105 transition-all duration-500 cursor-pointer" 
                    loading="lazy" 
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 40vw" 
                    quality={75} 
                  />
                </div>

                <div className="flex flex-col gap-3 md:gap-4">
                  <h3 className="text-xl md:text-xl 2xl:text-2xl font-bold text-[#1a2540]">{project.title}</h3>
                  <p className="text-base 2xl:text-lg text-gray-500">Hoàn thành vào {formatDate(project.completedDate)}</p>
                  <div className="text-base 2xl:text-lg text-gray-600 space-y-1">
                    {project.investor && <p>Chủ đầu tư: {project.investor}</p>}
                    <p>Địa điểm: {project.location}</p>
                    {project.area && <p>Diện tích: {project.area} m²</p>}
                  </div>
                  <div className="mt-4">
                    <div className="text-[#1a2540] italic text-base 2xl:text-lg hidden md:inline-flex items-center gap-1 hover:gap-2 transition-all duration-300">
                      Xem chi tiết <span>→</span>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        <Paginate currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
      </section>
    </FadeIn>
  );
}
