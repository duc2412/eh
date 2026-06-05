import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import { getHeroSlides, getCompanyInfo } from '@/lib/data-service';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Nguyen Minh Khang - Giới Thiệu Công Ty Thiết Kế Xây Dựng Uy Tín TP.HCM",
    description: "Nguyen Minh Khang - Công ty thiết kế xây dựng uy tín với đội ngũ kiến trúc sư giàu kinh nghiệm. Chuyên thiết kế và thi công xây dựng trọn gói tại TP.HCM.",
    keywords: ["Nguyen Minh Khang", "công ty Nguyen Minh Khang", "thiết kế xây dựng Nguyen Minh Khang", "xây dựng Nguyen Minh Khang", "công ty thiết kế xây dựng", "công ty thiết kế xây dựng TP.HCM"],
    openGraph: {
        title: "Nguyen Minh Khang - Giới Thiệu Công Ty Thiết Kế Xây Dựng",
        description: "Công ty thiết kế xây dựng uy tín với đội ngũ chuyên nghiệp tại TP.HCM",
    },
};

export const revalidate = 1800; // Revalidate every 30 minutes

export default async function IntroductionPage() {
    const [heroSlides, companyInfo] = await Promise.all([
        getHeroSlides('introduction'),
        getCompanyInfo()
    ]);
    const coreValues = [
        { number: "01", title: "TẬN TÂM", subtitle: "Làm việc không sợ bất tận và trách nhiệm", description: "Chúng tôi đặt lợi ích của khách hàng lên hàng đầu, luôn làm việc với sự tận tâm, thành thực và minh bạch. Mỗi công trình là một lời cam kết về chất lượng và trình thực sự chân thành tuyệt đối.", image: "/images/page/section-2-giatri.jpg" },
        { number: "02", title: "TẦM NHÌN", subtitle: "Tư duy chiến lược & tầm nhìn dài hạn", description: "Mọi thiết kế và giải pháp thi công đều được định hướng theo tầm nhìn dài hạn, bền vững và có giá trị sử dụng thực tế. Kiến trúc không chỉ đẹp ở hiện tại mà còn phải có giá trị trong tương lai.", image: "/images/page/section-2-tamnhin.jpg" },
        { number: "03", title: "UY TÍN", subtitle: "Giá chủ tín trong từng cam kết", description: "Chúng tôi coi uy tín, tiến độ và chất lượng là nguyên tắc. Chữ tín là nền tảng tạo dựng lòng tin và mối quan hệ lâu dài với khách hàng, đối tác và cộng đồng.", image: "/images/page/section-2-quytrinh-4.jpg" },
        { number: "04", title: "SÁNG TẠO", subtitle: "Sáng tạo, đổi mới và không ngừng học hỏi", description: "Luôn cập nhật xu hướng kiến trúc mới, ứng dụng công nghệ và kỹ thuật tiên tiến. Sự sáng tạo giúp chúng tôi tạo ra những công trình độc đáo, tối ưu công năng và mang giá trị thẩm mỹ cao.", image: "/images/page/duan-overlay.jpg" },
        { number: "05", title: "CHẤT LƯỢNG", subtitle: "Hoàn thiện vượt kỳ vọng", description: "Mỗi sản phẩm – từ bản vẽ thiết kế đến thi công thực tế – đều được kiểm soát chất chẽ. Chúng tôi theo dõi từ khâu hồ sơ và mục tiêu chủ năng là mang lại trải nghiệm tốt nhất cho khách hàng.", image: "/images/page/overlay-kientruc.jpg" },
        { number: "06", title: "ĐOÀN KẾT", subtitle: "Làm việc trên tinh thần đồng hành", description: "Xây dựng môi trường hỗ trợ lẫn nhau, hợp tác chặt chẽ. Với đội ngũ mạnh mẽ, chúng tôi tin rằng sự đồng hành và tôn trọng lẫn nhau sẽ tạo nên những công trình vững bền theo thời gian.", image: "/images/page/overlay-news.jpg" }
    ];

    const processes = [
        {
            number: "0",
            title: "XÁC ĐỊNH CHIẾN LƯỢC",
            subtitle: "(Strategy Definition)",
            color: "text-[#1a2540]",
            items: [
                {
                    content_title: "Mục tiêu chính",
                    content: "Làm rõ nhu cầu dự án, xác lập các lựa chọn chiến lược ban đầu",
                },
                {
                    content_title: "Nhiệm vụ cốt lõi",
                    content: "Nghiên cứu khả thi, đánh giá địa điểm, chiến lược dự án, ngân sách sơ bộ",
                },
                {
                    content_title: "Hồ sơ thông tin cuối giai đoạn",
                    content: "Yêu cầu khách hàng, phân tích doanh nghiệp",
                },
            ]
        },
        {
            number: "1",
            title: "CHUẨN BỊ VÀ NHIỆM VỤ",
            subtitle: "(Preparation & Briefing)",
            color: "text-[#1a2540]",
            items: [
                {
                    content_title: "Mục tiêu chính",
                    content: "Thiết lập nhiệm vụ thiết kế dựa trên yêu cầu khách hàng",
                },
                {
                    content_title: "Nhiệm vụ cốt lõi",
                    content: "Nhiệm vụ dự án, nghiên cứu khả thi, ngân sách sơ bộ, chiến lược vận hành và bảo trì",
                },
                {
                    content_title: "Hồ sơ thông tin cuối giai đoạn",
                    content: "Hồ sơ nhiệm vụ thiết kế, thông tin dự án, kế hoạch thực hiện",
                },
            ]
        },
        {
            number: "2",
            title: "THIẾT KẾ Ý TƯỞNG",
            subtitle: "(Conceptual Design)",
            color: "text-[#1a2540]",
            items: [
                {
                    content_title: "Mục tiêu chính",
                    content: "Tạo phương án thiết kế sơ bộ để kiểm tra khả năng thực hiện",
                },
                {
                    content_title: "Nhiệm vụ cốt lõi",
                    content: "Thiết kế ý tưởng, chiến lược dự án, dự toán chi phí ban đầu",
                },
                {
                    content_title: "Hồ sơ thông tin cuối giai đoạn",
                    content: "Hồ sơ thiết kế ý tưởng, dự toán chi phí sơ bộ ",
                },
            ]
        },
        {
            number: "3",
            title: "PHỐI HỢP KỸ THUẬT",
            subtitle: "(Spatial Coordination)",
            color: "text-[#1a2540]",
            items: [
                {
                    content_title: "Mục tiêu chính",
                    content: "Thiết kế kỹ thuật được phối hợp toàn diện giữa các bộ môn",
                },
                {
                    content_title: "Nhiệm vụ cốt lõi",
                    content: "Thiết kế kiến trúc - kỹ thuật chi tiết, chuẩn bị hồ sơ xin phép xây dựng",
                },
                {
                    content_title: "Hồ sơ thông tin cuối giai đoạn",
                    content: "Hồ sơ xin phép xây dựng, cập nhật thiết kế, dự toán",
                },
            ]
        },
        {
            number: "4",
            title: "THIẾT KẾ KỸ THUẬT",
            subtitle: "(Technical Design)",
            color: "text-[#1a2540]",
            items: [
                {
                    content_title: "Mục tiêu chính",
                    content: "Hoàn tất thiết kế kỹ thuật chi tiết và hồ sơ đấu thầu",
                },
                {
                    content_title: "Nhiệm vụ cốt lõi",
                    content: "Hồ sơ kỹ thuật, bản vẽ thi công, tài liệu nhà thầu, nộp hồ sơ quy chuẩn xây dựng",
                },
                {
                    content_title: "Hồ sơ thông tin cuối giai đoạn",
                    content: "Hồ sơ kỹ thuật thi công, thông tin nhà thầu",
                },
            ]
        },
        {
            number: "5",
            title: "THI CÔNG",
            subtitle: "(Manufacturing and Construction)",
            color: "text-[#1a2540]",
            items: [
                {
                    content_title: "Mục tiêu chính",
                    content: "Thi công, giám sát và kiểm tra chất lượng",
                },
                {
                    content_title: "Nhiệm vụ cốt lõi",
                    content: "Quản lý tiến độ, kiểm tra chất lượng, vận hành thử nghiệm, bàn giao",
                },
                {
                    content_title: "Hồ sơ thông tin cuối giai đoạn",
                    content: "Hướng dẫn vận hành, hồ sơ nghiệm thu",
                },
            ]
        },
        {
            number: "6",
            title: "BÀN GIAO",
            subtitle: "(Handover)",
            color: "text-[#1a2540]",
            items: [
                {
                    content_title: "Mục tiêu chính",
                    content: "Bàn giao công trình, cập nhật thông tin sau thi công",
                },
                {
                    content_title: "Nhiệm vụ cốt lõi",
                    content: "Phản hồi sử dụng, bàn giao đầy đủ tài liệu, đánh giá vận hành",
                },
                {
                    content_title: "Hồ sơ thông tin cuối giai đoạn",
                    content: "Phản hồi dự án, đánh giá sử dụng, cập nhật thông tin vận hành",
                },
            ]
        },
        {
            number: "7",
            title: "SỬ DỤNG",
            subtitle: "(Usage)",
            color: "text-[#1a2540]",
            items: [
                {
                    content_title: "Mục tiêu chính",
                    content: "Quản lý vận hành, đánh giá và nâng cấp công trình khi cần thiết",
                },
                {
                    content_title: "Nhiệm vụ cốt lõi",
                    content: "Quản lý cơ sở vật chất, đánh giá sau sử dụng, lập kế hoạch cải tiến",
                },
                {
                    content_title: "Hồ sơ thông tin cuối giai đoạn",
                    content: "Dữ liệu đánh giá, hồ sơ sức khỏe - an toàn nếu cần thiết",
                },
            ]
        },
    ];

    const heroSlide = heroSlides[0] ?? null;
    const heroImage = heroSlide?.image || '/images/page/quy-trinh-background.jpg';
    const heroTitle = heroSlide?.title || 'Giới thiệu công ty thiết kế xây dựng';
    const heroSubtitle = heroSlide?.subtitle || 'Giải pháp kiến trúc và thi công trọn gói'.toUpperCase();
    const heroDescription = heroSlide?.description || 'Nguyễn Minh Khang mang đến giải pháp xây dựng thông minh, hiệu quả và bền vững cho nhà phố, biệt thự và dự án quy mô lớn.';

    return (
        <main className="min-h-screen bg-white text-[#1a2540]">
            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
                    <div className="max-w-4xl">
                        <p className="text-sm uppercase tracking-[0.5em] text-[#00B0B9]">Giới thiệu</p>
                        <h1 className="mt-6 text-[2.4rem] leading-[0.95] font-extrabold uppercase tracking-[-0.04em] text-[#0e2150] sm:text-[3.6rem] lg:text-[4.5rem]">
                            <span className="block text-transparent stroke-text">BUILDING</span>
                            <span className="block text-[#00B0B9]">FUTURES</span>
                        </h1>
                    </div>
                </div>
            </section>

            <section className="relative">
                <div className="h-[420px] sm:h-[520px] lg:h-[640px] w-full overflow-hidden">
                    <Image
                        src={heroImage}
                        alt="Giới thiệu Nguyễn Minh Khang"
                        fill
                        className="object-cover"
                        quality={80}
                        sizes="100vw"
                    />
                </div>
            </section>

            <section className="bg-[#f8fbff] py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                        <div className="space-y-6">
                            <p className="text-sm uppercase tracking-[0.45em] text-[#00B0B9]">Giới thiệu</p>
                            <h2 className="text-4xl font-bold uppercase text-[#1a2540] sm:text-5xl">
                                Kiến tạo giá trị bền vững cho không gian sống và làm việc
                            </h2>
                            <p className="max-w-xl text-base leading-8 text-[#4b5563] sm:text-lg">
                                {heroDescription}
                            </p>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <span className="rounded-full border border-[#0e2150] bg-white px-5 py-3 text-sm uppercase tracking-[0.2em] text-[#0e2150]">Uy tín</span>
                                <span className="rounded-full border border-[#0e2150] bg-white px-5 py-3 text-sm uppercase tracking-[0.2em] text-[#0e2150]">Chất lượng</span>
                                <span className="rounded-full border border-[#0e2150] bg-white px-5 py-3 text-sm uppercase tracking-[0.2em] text-[#0e2150]">Tiến độ</span>
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            {coreValues.slice(0, 4).map((value) => (
                                <div key={value.number} className="rounded-[2rem] border border-[#d7dde8] bg-white p-8 shadow-sm transition hover:shadow-md">
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf7f9] text-xl font-bold text-[#0e2150]">
                                            {value.number}
                                        </div>
                                        <div>
                                            <p className="text-sm uppercase tracking-[0.25em] text-[#00B0B9]">{value.title}</p>
                                            <p className="mt-2 text-sm font-semibold text-[#1a2540]">{value.subtitle}</p>
                                        </div>
                                    </div>
                                    <p className="mt-5 text-sm leading-7 text-[#4b5563]">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16 lg:px-8">
                <div className="text-center">
                    <p className="text-sm uppercase tracking-[0.35em] text-[#00B0B9]">Quy trình</p>
                    <h2 className="mt-4 text-4xl font-bold uppercase text-[#1a2540] sm:text-5xl">
                        Quy trình thiết kế và thi công chuyên nghiệp
                    </h2>
                </div>
                <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {processes.slice(0, 3).map((process) => (
                        <div key={process.number} className="rounded-[2rem] border border-[#d7dde8] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#0e2150] text-xl font-bold text-[#0e2150]">
                                {process.number}
                            </div>
                            <h3 className="mt-6 text-xl font-semibold uppercase text-[#1a2540]">{process.title}</h3>
                            <p className="mt-2 text-sm italic text-[#55617b]">{process.subtitle}</p>
                            <div className="mt-6 space-y-4">
                                {process.items.map((item, index) => (
                                    <div key={index}>
                                        <p className="text-sm font-semibold text-[#0e2150]">{item.content_title}</p>
                                        <p className="mt-1 text-sm leading-7 text-[#4b5563]">{item.content}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bg-[#f8fbff] py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <ContactSection companyInfo={companyInfo} />
                </div>
            </section>

            <section className="w-full bg-white py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <NewsSection />
                </div>
            </section>
        </main>
    );
}
