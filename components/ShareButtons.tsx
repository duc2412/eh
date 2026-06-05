"use client";

// Tách riêng ra vì dùng onClick + window (chỉ chạy được ở Client Component)
// File: components/ShareButtons.tsx

const IconFB = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const IconLinkedIn = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
const IconLink = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

interface ShareButtonsProps {
  title: string;
}

export default function ShareButtons({ title }: ShareButtonsProps) {
  // Lấy URL hiện tại — chỉ chạy được ở client
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleCopy = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-[10px] text-white/30 uppercase tracking-[0.25em] font-bold">Chia sẻ</p>
      <div className="flex flex-col gap-2">

        {/* Facebook */}
        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-2.5
            bg-white/5 hover:bg-[#1877F2]/20
            border border-white/10 hover:border-[#1877F2]/40
            text-white/50 hover:text-white
            text-xs font-bold uppercase tracking-wider
            transition-all duration-200"
        >
          <IconFB /> Facebook
        </a>

        {/* LinkedIn */}
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-4 py-2.5
            bg-white/5 hover:bg-[#0A66C2]/20
            border border-white/10 hover:border-[#0A66C2]/40
            text-white/50 hover:text-white
            text-xs font-bold uppercase tracking-wider
            transition-all duration-200"
        >
          <IconLinkedIn /> LinkedIn
        </a>

        {/* Copy link */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-3 px-4 py-2.5
            bg-white/5 hover:bg-[#00B0B9]/20
            border border-white/10 hover:border-[#00B0B9]/40
            text-white/50 hover:text-white
            text-xs font-bold uppercase tracking-wider
            transition-all duration-200 cursor-pointer w-full text-left"
        >
          <IconLink /> Sao chép link
        </button>
      </div>
    </div>
  );
}