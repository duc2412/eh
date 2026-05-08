import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import HeroSection from "@/components/HeroSection";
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

    return (
        <main className="min-h-screen">
            <FadeIn>
                <HeroSection slides={heroSlides} />
            </FadeIn>

            <FadeIn>
                <section className="w-full pt-12 pb-6 md:py-16 relative">
                    <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto px-6 lg:px-4">
                        <div className="text-center mb-6">
                            <h2 className="w-full text-center md:text-left text-2xl font-bold uppercase text-[#1a2540]">Quy trình thiết kế xây dựng trọn gói</h2>
                        </div>

                        <div className="relative w-full pb-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {processes.map((process, index) => (
                                    <div key={index} className="relative flex flex-col items-center text-center border border-[#1a2540] p-10">
                                        <span className={`text-5xl md:text-6xl font-extrabold ${process.color}`}
                                            style={{ WebkitTextStroke: "2px currentColor", textShadow: "4px 4px 0 rgba(0,0,0,0.15)" }}>{process.number}</span>
                                        <h3 className={`mt-6 text-base md:text-lg font-extrabold uppercase leading-snug ${process.color}`}>{process.title}</h3>
                                        <p className="text-base xl:text-lg italic text-gray-700 mt-1">{process.subtitle}</p>
                                        <div className="h-0.5 w-40 bg-[#1a2540] rounded-full my-6"></div>
                                        <div className="flex flex-col gap-4 text-center">
                                            {process.items.map((item, idx) => (
                                                <div key={idx} className="">
                                                    <h4 className="font-bold text-lg xl:text-xl text-[#1a2540] mb-2 leading-relaxed italic">{item.content_title}</h4>
                                                    <p className="space-y-2 pl-2 text-base xl:text-lg leading-relaxed">{item.content}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </FadeIn>

            <FadeIn delay={100}>
                <section className="relative w-full pt-16 md:pt-16 bg-linear-to-b from-gray-800 to-gray-900">
                    <div className="absolute inset-0">
                        <div className="sticky top-0 h-screen w-full">
                            <Image src="/images/page/quy-trinh-background.jpg" alt="Quy trình thiết kế và thi công xây dựng trọn gói" fill className="object-cover" sizes="100vw" />
                            <div className="absolute inset-0 bg-[#1f2020]/75"></div>
                        </div>
                    </div>

                    <div className="relative z-10">
                        <div className="max-w-7xl 2xl:max-w-[90vw] mx-auto px-6 lg:px-4 pb-10">
                            <div className="text-left border-b border-white">
                                <h2 className="text-xl md:text-2xl font-bold text-white mb-4 ">GIÁ TRỊ CỐT LÕI</h2>
                            </div>
                            <div>
                                {coreValues.map((value, index) => {
                                    const maxShift = 3;
                                    const step = 4;
                                    const shift = index <= maxShift ? index * step : (maxShift - (index - maxShift)) * step;
                                    const mlMap: Record<number, string> = { 0: "md:ml-0", 4: "md:ml-16", 8: "md:ml-32", 12: "md:ml-48" };
                                    const mlClass = mlMap[shift] ?? "md:ml-0";

                                    return (
                                        <div key={index} className={`border-b border-white flex gap-8 items-center transition-all duration-300 ${mlClass}`}>
                                            <div className="w-1/3 hidden md:flex relative h-72">
                                                <Image src={value.image} alt={value.title} fill className="object-cover" sizes="(max-width: 768px) 0vw, 33vw" />
                                            </div>

                                            <div className="flex-1 px-2 py-6 md:p-8">
                                                <span className="text-xl font-bold text-white">{value.number}. {value.title}</span>
                                                <p className="text-white italic text-lg my-2">"{value.subtitle}"</p>
                                                <p className="text-white max-w-lg text-base leading-relaxed text-justify">{value.description}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                        </div>

                        <ContactSection companyInfo={companyInfo} />
                    </div>
                </section>
            </FadeIn>

            <section className="w-full bg-white pb-6 pt-12 md:py-12">
                <NewsSection />
            </section>
        </main>
    );
}
