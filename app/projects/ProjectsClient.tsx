"use client";

import { useEffect, useMemo, useState } from "react";
import Paginate from "@/components/Paginate";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import type { Project, ProjectCategory } from "@/types";

interface ProjectsClientProps {
  initialProjects: Project[];
  categories: ProjectCategory[];
}

export default function ProjectsClient({ initialProjects, categories }: ProjectsClientProps) {
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(initialProjects);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedYear, setSelectedYear] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedProgress, setSelectedProgress] = useState<string>('');
  const itemsPerPage = 6;

  const years = useMemo(() => {
    const yearSet = new Set<string>();
    initialProjects.forEach((project) => {
      const date = project.completedDate || project.completionDate;
      if (date) {
        const year = new Date(date).getFullYear().toString();
        yearSet.add(year);
      }
    });
    return Array.from(yearSet).sort((a, b) => Number(b) - Number(a));
  }, [initialProjects]);

  const locations = useMemo(() => {
    const locationSet = new Set<string>();
    initialProjects.forEach((project) => {
      if (project.location) {
        locationSet.add(project.location);
      }
    });
    return Array.from(locationSet).sort();
  }, [initialProjects]);

  useEffect(() => {
    let result = [...initialProjects];

    if (selectedCategory) {
      result = result.filter((project) => project.category?.slug === selectedCategory);
    }

    if (selectedYear) {
      result = result.filter((project) => {
        const date = project.completedDate || project.completionDate;
        return date ? new Date(date).getFullYear().toString() === selectedYear : false;
      });
    }

    if (selectedLocation) {
      result = result.filter((project) => project.location === selectedLocation);
    }

    if (selectedProgress) {
      if (selectedProgress === 'Hoàn thành') {
        result = result.filter((project) => !!project.completedDate || !!project.completionDate);
      }
      if (selectedProgress === 'Thi công') {
        result = result.filter((project) => !project.completedDate && !project.completionDate);
      }
    }

    setFilteredProjects(result);
    setCurrentPage(1);
  }, [initialProjects, selectedCategory, selectedYear, selectedLocation, selectedProgress]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProjects = filteredProjects.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
  };

  return (
    <FadeIn>
      <section className="max-w-7xl mx-auto px-6 py-10 lg:px-8">
        <div className="mb-8 border-b-2 border-[#0e2150] pb-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[#00B0B9] text-lg uppercase tracking-[0.35em] font-semibold mb-2">Tất cả</p>
              <h1 className="text-[3.5rem] leading-none font-bold uppercase text-[#0e2150] sm:text-6xl">Dự án</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="h-12 w-12 rounded-full border border-gray-300 text-[#0e2150] transition hover:border-[#0e2150] hover:bg-[#f8fbff]">≡</button>
              <button className="h-12 w-12 rounded-full border border-gray-300 text-[#0e2150] transition hover:border-[#0e2150] hover:bg-[#f8fbff]">☐</button>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-md border-2 border-[#0e2150] bg-white px-5 py-4">
              <label className="mb-2 block text-xs uppercase tracking-[0.35em] text-[#0e2150]">Biểu tượng ({categories.length})</label>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full bg-transparent text-base text-[#0e2150] outline-none">
                <option value="">Tất cả</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.slug}>{category.name}</option>
                ))}
              </select>
            </div>

            <div className="rounded-md border-2 border-[#0e2150] bg-white px-5 py-4">
              <label className="mb-2 block text-xs uppercase tracking-[0.35em] text-[#0e2150]">Năm</label>
              <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="w-full bg-transparent text-base text-[#0e2150] outline-none">
                <option value="">Tất cả</option>
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <div className="rounded-md border-2 border-[#0e2150] bg-white px-5 py-4">
              <label className="mb-2 block text-xs uppercase tracking-[0.35em] text-[#0e2150]">Vị trí</label>
              <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="w-full bg-transparent text-base text-[#0e2150] outline-none">
                <option value="">Tất cả</option>
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div className="rounded-md border-2 border-[#0e2150] bg-white px-5 py-4">
              <label className="mb-2 block text-xs uppercase tracking-[0.35em] text-[#0e2150]">Tiến độ</label>
              <select value={selectedProgress} onChange={(e) => setSelectedProgress(e.target.value)} className="w-full bg-transparent text-base text-[#0e2150] outline-none">
                <option value="">Tất cả</option>
                <option value="Hoàn thành">Hoàn thành</option>
                <option value="Thi công">Thi công</option>
                <option value="Bàn giao">Bàn giao</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {currentProjects.map((project) => (
            <a key={project.id} href={`/projects/${project.slug}`} className="group overflow-hidden rounded-md border-2 border-[#0e2150] bg-white transition hover:-translate-y-1">
              <div className="relative overflow-hidden pb-[65%]">
                <Image
                  src={project.thumbnail || '/images/page/image-not-found.jpg'}
                  alt={project.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  quality={80}
                />
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between text-sm uppercase tracking-[0.25em] text-[#0e2150]">
                  <span>{project.category?.name || 'Dự án'}</span>
                  <span>{project.completedDate ? new Date(project.completedDate).getFullYear() : ''}</span>
                </div>
                <h3 className="text-xl font-bold text-[#0e2150]">{project.title}</h3>
                <p className="text-sm leading-relaxed text-[#55617b] line-clamp-3">{project.description || 'Dự án thiết kế và thi công chuyên nghiệp.'}</p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-[#0e2150]">
                  <span>{project.location}</span>
                  {project.area && <span>{project.area} m²</span>}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10">
          <Paginate currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      </section>
    </FadeIn>
  );
}
