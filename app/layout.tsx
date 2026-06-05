import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import LayoutContent from "./LayoutContent";
import "./globals.css";

const barlow = Barlow({
  subsets: ["vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nmkarch.com"),
  title: "Nguyễn Minh Khang – Công Ty Xây Dựng & Thiết Kế Kiến Trúc",
  description: "Công ty TNHH Xây Dựng Thương Mại Nguyễn Minh Khang – Chuyên thi công xây dựng, thiết kế kiến trúc và nội thất chuyên nghiệp tại TP.HCM.",
  keywords: ["Nguyễn Minh Khang", "công ty xây dựng", "thiết kế kiến trúc", "thiết kế nội thất", "thi công xây dựng", "xây dựng TP.HCM"],
  authors: [{ name: "Nguyễn Minh Khang" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Nguyễn Minh Khang – Công Ty Xây Dựng & Thiết Kế Kiến Trúc",
    description: "Công ty TNHH Xây Dựng Thương Mại Nguyễn Minh Khang – Chuyên thi công, thiết kế kiến trúc tại TP.HCM.",
    url: "https://nmkarch.com",
    siteName: "Nguyễn Minh Khang",
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${barlow.className} antialiased`} suppressHydrationWarning>
        <LayoutContent>{children}</LayoutContent>
      </body>
    </html>
  );
}
