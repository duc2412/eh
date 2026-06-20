'use client';

import Image from 'next/image';

const projectsData = [
  {
    id: 1,
    category: 'KHU DÂN CƯ',
    title: 'THE EMERALD 68',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 2,
    category: 'KHU CAO TẦNG',
    title: 'KHU CAO TẦNG SYCAMORE',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop',
  },
  {
    id: 3,
    category: 'NHÀ MÁY',
    title: 'Nhà máy Bwid Yên Phong Bắc Ninh CN14.1',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1000&auto=format&fit=crop',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-16 px-6 lg:px-12 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          {/* Tiêu đề */}
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0e2150] uppercase">
            DỰ ÁN
          </h2>
        </div>

        {/* Khung Grid chứa dự án */}
        <div className="border-y-2 border-black grid grid-cols-4 gap-0">
          {/* Cột 1: Chiếm 2 phần (Dự án lớn) */}
          <div className="col-span-2 border-r-2 border-black p-5">
            <div className="relative h-80 overflow-hidden rounded-lg">
              <Image
                src={projectsData[0].image}
                alt={projectsData[0].title}
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-xs uppercase font-semibold text-[#00B0B9]">
              {projectsData[0].category}
            </p>

            <h3 className="mt-2 text-lg font-bold text-[#0e2150] uppercase">
              {projectsData[0].title}
            </h3>
          </div>

          {/* Cột 2: Chiếm 1 phần */}
          <div className="col-span-1 border-r-2 border-black p-5">
            <div className="relative h-80 overflow-hidden rounded-lg">
              <Image
                src={projectsData[1].image}
                alt={projectsData[1].title}
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-xs uppercase font-semibold text-[#00B0B9]">
              {projectsData[1].category}
            </p>

            <h3 className="mt-2 text-lg font-bold text-[#0e2150] uppercase">
              {projectsData[1].title}
            </h3>
          </div>

          {/* Cột 3: Chiếm 1 phần (Không có border-r ở cuối) */}
          <div className="col-span-1 p-5">
            <div className="relative h-80 overflow-hidden rounded-lg">
              <Image
                src={projectsData[2].image}
                alt={projectsData[2].title}
                fill
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-xs uppercase font-semibold text-[#00B0B9]">
              {projectsData[2].category}
            </p>

            <h3 className="mt-2 text-lg font-bold text-[#0e2150] uppercase">
              {projectsData[2].title}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
