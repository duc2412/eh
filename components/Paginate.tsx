import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface PaginateProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Paginate({ currentPage, totalPages, onPageChange }: PaginateProps) {
    const getPageNumbers = () => {
        const pages = [];

        if (totalPages <= 3) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 2) {
                for (let i = 1; i <= 3; i++) pages.push(i);
            } else if (currentPage >= totalPages - 1) {
                for (let i = totalPages - 2; i <= totalPages; i++) pages.push(i);
            } else {
                for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
            }
        }

        return pages;
    };

    return (
        <div className="flex items-center justify-center gap-2">
            <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className="hidden md:flex w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-10 xl:h-10 2xl:w-13 2xl:h-13 rounded-xs cursor-pointer items-center justify-center bg-[#1a2540] text-white hover:bg-[#00B0B9] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                <FaChevronLeft size={14} />
            </button>

            {getPageNumbers().map((page, index) => (
                <button key={page} onClick={() => onPageChange(page)} className={`w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-10 xl:h-10 2xl:w-13 2xl:h-13 rounded-xs cursor-pointer flex items-center justify-center font-semibold transition-colors duration-300 ${currentPage === page ? 'bg-[#1a2540] text-white' : 'bg-white border border-[#1a2540] text-[#1a2540] hover:bg-[#e0f7f8]'}`}>
                    {page}
                </button>
            ))}

            <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className="hidden md:flex w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-10 xl:h-10 2xl:w-13 2xl:h-13 rounded-xs cursor-pointer items-center justify-center bg-[#1a2540] text-white hover:bg-[#00B0B9] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                <FaChevronRight size={14} />
            </button>
        </div>
    );
}