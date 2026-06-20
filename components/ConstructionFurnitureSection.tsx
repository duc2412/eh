"use client";

import Image from "next/image";
import Paginate from "./Paginate";
import { useState, useEffect, useRef } from "react";
import { getProjects } from "@/lib/client-data-service";
import type { Project } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface ConstructionFurnitureSectionProps {
    interiorStyleId?: number;
    architectureTypeId?: number;
}

export default function ConstructionFurnitureSection({ interiorStyleId, architectureTypeId }: ConstructionFurnitureSectionProps = {}) {
    const { t } = useLanguage();
    const [projects, setProjects] = useState<Project[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const itemsPerPage = 24;

    useEffect(() => {
        const fetchProjects = async () => {
            setLoading(true);
            const data = await getProjects();

            let filtered = data;
            if (interiorStyleId) {
                filtered = data.filter(p => p.interiorStyleId === interiorStyleId);
            } else if (architectureTypeId) {
                filtered = data.filter(p => p.architectureTypeId === architectureTypeId);
            }

            setProjects(filtered);
            setLoading(false);
        };
        fetchProjects();
    }, [interiorStyleId, architectureTypeId]);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentProjects = projects.slice(startIndex, endIndex);
    const totalPages = Math.ceil(projects.length / itemsPerPage);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a2540] mx-auto"></div>
                    <p className="mt-4 text-gray-600">{t('home', 'loadingData')}</p>
                </div>
            </div>
        );
    }

    if (projects.length === 0) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="text-center">
                    <p className="text-xl text-gray-600">{t('home', 'noData')}</p>
                    <p className="mt-2 text-gray-500">{t('home', 'noProjects')}</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="px-3 xl:px-0 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2 mb-8">
                {currentProjects.map((project) => (
                    <a href={`/projects/${project.slug}`} key={project.id} className="group relative overflow-hidden cursor-pointer">
                        <div className="relative aspect-6/10">
                            <Image 
                              src={project.thumbnail || '/images/page/image-not-found.jpg'} 
                              alt={project.title} 
                              fill 
                              className="object-cover transition-transform duration-500" 
                              sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 16vw" 
                              loading="lazy" 
                              quality={75} 
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/75 transition-all duration-500 z-10" />
                            <div className="absolute inset-x-0 bottom-0 h-1/2 z-20 bg-linear-to-t from-[#1a2540]/70 via-[#1a2540]/30 to-transparent flex items-end p-3 py-4 transition-opacity duration-500 group-hover:opacity-0">
                                <h3 className="text-white text-xs md:text-base lg:text-xl xl:text-sm 2xl:text-base font-semibold text-center leading-relaxed w-full uppercase">{project.title}</h3>
                            </div>

                            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white text-center px-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                <h3 className="text-sm 2xl:text-base leading-relaxed font-semibold uppercase">{project.title}</h3>
                                <span className="block w-24 h-px bg-white my-2" />
                                <p className="text-sm 2xl:text-base text-[#00B0B9] italic duration-300 transition-all hover:text-[#1a2540]">{t('home', 'viewDetail')}</p>
                            </div>
                        </div>
                    </a>
                ))}
            </div>

            {totalPages > 1 && (
                <div className="mt-8">
                    <Paginate currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                </div>
            )}
        </>
    );
}