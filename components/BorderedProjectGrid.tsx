'use client';

import Image from 'next/image';

export default function BorderedProjectGrid() {
  return (
    <section className="py-16 px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* TIÊU ĐỀ SECTION */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold uppercase text-[#0e2150]">
            DỰ ÁN NỔI BẬT
          </h2>
        </div>

        {/* BẮT ĐẦU HỆ THỐNG KHUNG LƯỚI */}
        <div className="grid grid-cols-4 gap-0 border-t-2 border-black">
          {/* ==========================================
              HÀNG 1: Tỷ lệ 2 : 1 : 1
              ========================================== */}

          {/* Ô 1 (To - chiếm 2 cột): Có viền phải và viền dưới */}
          <div className="col-span-2 border-r-2 border-b-2 border-black p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-[#00B0B9]">KHU DÂN CƯ</p>
            <h3 className="mt-4 text-xl font-bold uppercase text-[#0e2150]">
              THE EMERALD 68
            </h3>
          </div>

          {/* Ô 2 (Nhỏ - 1 cột): Có viền phải và viền dưới */}
          <div className="col-span-1 border-r-2 border-b-2 border-black p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-[#00B0B9]">KHU CAO TẦNG</p>
            <h3 className="mt-4 text-xl font-bold uppercase text-[#0e2150]">
              KHU CAO TẦNG SYCAMORE
            </h3>
          </div>

          {/* Ô 3 (Nhỏ - 1 cột): Chỉ có viền dưới (Không có viền phải ngoài cùng) */}
          <div className="col-span-1 border-b-2 border-black p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-[#00B0B9]">NHÀ MÁY</p>
            <h3 className="mt-4 text-xl font-bold uppercase text-[#0e2150]">
              Nhà máy Bwid Yên Phong Bắc Ninh CN14.1
            </h3>
          </div>

          {/* ==========================================
              HÀNG 2: Tỷ lệ 1 : 1 : 2 (Đảo ngược lại)
              ========================================== */}

          {/* Ô 4 (Nhỏ - 1 cột): Có viền phải và viền dưới */}
          <div className="col-span-1 border-r-2 border-b-2 border-black p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-[#00B0B9]">NHÀ XƯỞNG</p>
            <h3 className="mt-4 text-xl font-bold uppercase text-[#0e2150]">
              Dự án Nhà xưởng Công nghiệp cao cấp
            </h3>
          </div>

          {/* Ô 5 (Nhỏ - 1 cột): Có viền phải và viền dưới */}
          <div className="col-span-1 border-r-2 border-b-2 border-black p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-[#00B0B9]">NGHỈ DƯỠNG</p>
            <h3 className="mt-4 text-xl font-bold uppercase text-[#0e2150]">
              Khu biệt thự nghỉ dưỡng sinh thái
            </h3>
          </div>

          {/* Ô 6 (To - chiếm 2 cột): Chỉ có viền dưới, không viền phải */}
          <div className="col-span-2 border-b-2 border-black p-6">
            <p className="text-xs uppercase tracking-[0.35em] text-[#00B0B9]">THƯƠNG MẠI</p>
            <h3 className="mt-4 text-xl font-bold uppercase text-[#0e2150]">
              Tổ hợp Trung tâm Thương mại & Căn hộ dịch vụ cao cấp
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
