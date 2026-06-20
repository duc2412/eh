"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Paginate from "./Paginate";
import FadeIn from "./FadeIn";
import Image from "next/image";
import { getProjects } from "@/lib/client-data-service";
import type { Project } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ProjectSection() {
    const { t } = useLanguage();
    const [projects, setProjects] = useState<Project[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 2;

    useEffect(() => {
        const fetchProjects = async () => {
            const data = await getProjects();
            setProjects(data);
        };
        fetchProjects();
    }, []);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentProjects = projects.slice(startIndex, endIndex);
    const totalPages = Math.ceil(projects.length / itemsPerPage);

    const formatDate = (date: Date | string) => {
        const d = new Date(date);
        return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}/${d.getFullYear()}`;
    };

    return (
        <section className="max-w-7xl 2xl:max-w-[90vw] mx-auto py-16">
            <FadeIn direction="left" delay={80} className="mb-4 px-6 xl:px-0">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl md:text-2xl font-bold text-[#1a2540] uppercase">{t('projects', 'viewMoreProjects')}</h2>
                    <Link href="/projects" className="text-gray-400 italic text-base 2xl:text-lg inline-flex items-center gap-1 hover:text-[#1a2540] hover:gap-2 transition-all duration-300">{t('projects', 'viewMoreProjects')} <span>→</span></Link>
                </div>
            </FadeIn>

            <div>
                {currentProjects.map((project, index) => (
                    <FadeIn key={project.id} direction="left" delay={140 + index * 140} className="block">
                        <div className="border-t border-[#00B0B9] py-6">
                            <Link href={`/projects/${project.slug}`} className="px-4 xl:px-0 grid grid-cols-1 xl:grid-cols-[1fr_1.5fr] gap-3 md:gap-10 items-center">
                                <div className="relative aspect-video overflow-hidden">
                                    <Image 
                                      src={project.thumbnail || '/images/page/image-not-found.jpg'} 
                                      alt={project.thumbnailAlt || project.title} 
                                      fill 
                                      className="object-cover transition-all duration-700 ease-out cursor-pointer hover:scale-105" 
                                      loading="lazy" 
                                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" 
                                      quality={75} 
                                    />
                                </div>

                                <div className="flex flex-col gap-3 md:gap-4">
                                    <h3 className="text-xl md:text-xl 2xl:text-2xl font-bold text-[#1a2540] transition-all duration-500 ease-out">{project.title}</h3>
                                    <p className="text-base 2xl:text-lg text-gray-500">{t('projects', 'completedOn')} {formatDate(project.completedDate)}</p>
                                    <div className="text-base 2xl:text-lg text-gray-600 space-y-1">
                                        {project.investor && <p>{t('projects', 'investor')}: {project.investor}</p>}
                                        <p>{t('projects', 'address')}: {project.location}</p>
                                        {project.area && <p>{t('projects', 'area')}: {project.area} m²</p>}
                                    </div>

                                    <div className="mt-4">
                                        <div className="text-[#1a2540] italic text-base 2xl:text-lg hidden md:inline-flex items-center gap-1 hover:gap-2 transition-all duration-300">
                                            {t('projects', 'projectDetails')} <span>→</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </FadeIn>
                ))}
            </div>

            <FadeIn direction="left" delay={260}>
                <div className="px-6 xl:px-0">
                    <Paginate currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                </div>
            </FadeIn>
        </section>
    );
}
