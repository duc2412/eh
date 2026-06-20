// keep pagination markup stable across SSR and CSR by using plain text arrows

interface PaginateProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Paginate({ currentPage, totalPages, onPageChange }: PaginateProps) {
    if (totalPages < 2) {
        return null;
    }

    const canGoPrev = currentPage > 1;
    const canGoNext = currentPage < totalPages;
    const getPageNumbers = () => {
        if (totalPages <= 0) {
            return [];
        }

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

    const pageNumbers = getPageNumbers();

    return (
        <div className="flex items-center justify-center gap-2">
            <button
                type="button"
                onClick={() => canGoPrev && onPageChange(currentPage - 1)}
                disabled={!canGoPrev}
                className="hidden md:flex w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-10 xl:h-10 2xl:w-13 2xl:h-13 rounded-xs cursor-pointer items-center justify-center bg-[#1a2540] text-white hover:bg-[#00B0B9] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <span aria-hidden="true">←</span>
            </button>

            {pageNumbers.map((page) => (
                <button type="button" key={page} onClick={() => onPageChange(page)} className={`w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-10 xl:h-10 2xl:w-13 2xl:h-13 rounded-xs cursor-pointer flex items-center justify-center font-semibold transition-colors duration-300 ${currentPage === page ? 'bg-[#1a2540] text-white' : 'bg-white border border-[#1a2540] text-[#1a2540] hover:bg-[#e0f7f8]'}`}>
                    {page}
                </button>
            ))}

            <button
                type="button"
                onClick={() => canGoNext && onPageChange(currentPage + 1)}
                disabled={!canGoNext}
                className="hidden md:flex w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-10 xl:h-10 2xl:w-13 2xl:h-13 rounded-xs cursor-pointer items-center justify-center bg-[#1a2540] text-white hover:bg-[#00B0B9] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <span aria-hidden="true">→</span>
            </button>
        </div>
    );
}