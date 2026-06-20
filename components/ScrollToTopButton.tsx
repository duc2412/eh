"use client";

import { useEffect, useState } from "react";
import { FaChevronUp } from "react-icons/fa";

export default function ScrollToTopButton() {
    const [show, setShow] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setShow(window.scrollY > 100);
        };

        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setMounted(true);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth", });
    };

    if (!mounted) return null;

    return (
        <div
            className={`fixed z-50 bottom-20 md:bottom-24 lg:bottom-10 right-4 lg:right-10 transition-all duration-500 ease-out ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6 pointer-events-none"}`}>
            <button aria-label="Scroll to top" onClick={scrollToTop} className="relative bg-[#1a2540] rounded-full flex items-center justify-center shadow-lg hover:bg-[#00B0B9] transition-all duration-300 cursor-pointer text-white p-4 lg:p-4 text-lg lg:text-xl animate-wiggle">
                <FaChevronUp />
            </button>
        </div>
    );
}
