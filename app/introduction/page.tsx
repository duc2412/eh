'use client';

import ContactSection from "@/components/ContactSection";
import NewsSection from "@/components/NewsSection";
import FadeIn from "@/components/FadeIn";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import type { CompanyInfo } from '@/types';

type HeroSlideData = {
    image?: string | null;
    description?: string | null;
};

function RevealLine({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
    const [visible, setVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    const timer = window.setTimeout(() => setVisible(true), 120 + delay * 180);
                    observer.disconnect();
                    return () => window.clearTimeout(timer);
                }
            },
            {
                threshold: 0.2,
                rootMargin: '0px 0px 120px 0px',
            }
        );

        observer.observe(node);

        return () => observer.disconnect();
    }, [delay]);

    return (
        <div className="overflow-visible">
            <div
                ref={ref}
                className={`transition-all duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${visible ? 'translate-y-0 opacity-100' : 'translate-y-[22px] opacity-0'} ${className}`}
                style={{ transitionDelay: `${delay + 0.2}s` }}
            >
                {children}
            </div>
        </div>
    );
}

function RevealSentences({ text, baseDelay = 0, className = '' }: { text: string; baseDelay?: number; className?: string }) {
    const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);

    return (
        <div className={className}>
            {sentences.map((sentence, index) => (
                <RevealLine key={`${sentence}-${index}`} delay={baseDelay + index * 0.25} className="mt-3 first:mt-0">
                    <p className="text-sm leading-7 text-[#4b5563]">{sentence}</p>
                </RevealLine>
            ))}
        </div>
    );
}

export default function IntroductionPage() {
    const { language, t } = useLanguage();
    const [heroSlides, setHeroSlides] = useState<HeroSlideData[]>([]);
    const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);

    useEffect(() => {
        let isMounted = true;

        const loadData = async () => {
            try {
                const [slidesResponse, companyResponse] = await Promise.all([
                    fetch('/api/hero-slides?page=introduction'),
                    fetch('/api/company-info'),
                ]);

                if (!isMounted) return;

                const slidesData = await slidesResponse.json();
                const companyData = await companyResponse.json();

                setHeroSlides(Array.isArray(slidesData) ? slidesData : []);
                setCompanyInfo(companyResponse.ok && companyData && !('error' in companyData) ? companyData : null);
            } catch (error) {
                console.error('Failed to load introduction page data', error);
            }
        };

        loadData();

        return () => {
            isMounted = false;
        };
    }, []);


    const coreValues = useMemo(() => {
        if (language === 'en') {
            return [
                { number: '01', title: 'DEDICATION', subtitle: 'Committed to every detail and every responsibility', description: 'We put our clients first and work with genuine care, honesty, and transparency. Each project is a promise of quality and sincere commitment.', image: '/images/page/section-2-giatri.jpg' },
                { number: '02', title: 'VISION', subtitle: 'Strategic thinking and long-term perspective', description: 'Every design and construction solution is shaped with long-term value, sustainability, and practical use in mind. Architecture should be beautiful today and meaningful tomorrow.', image: '/images/page/section-2-tamnhin.jpg' },
                { number: '03', title: 'TRUST', subtitle: 'Reliability in every commitment', description: 'We hold trust, timeline, and quality as our core principles. Reputation is the foundation of lasting relationships with clients, partners, and the community.', image: '/images/page/section-2-quytrinh-4.jpg' },
                { number: '04', title: 'CREATIVITY', subtitle: 'Innovation, curiosity, and continuous growth', description: 'We stay current with new architectural trends and advanced technology. Creativity helps us deliver distinctive spaces that are functional and visually striking.', image: '/images/page/duan-overlay.jpg' },
                { number: '05', title: 'QUALITY', subtitle: 'Exceeding expectations', description: 'Every deliverable, from design drawings to on-site construction, is carefully controlled. We monitor each stage so clients receive the best possible experience.', image: '/images/page/overlay-kientruc.jpg' },
                { number: '06', title: 'TEAMWORK', subtitle: 'Working together with shared purpose', description: 'We build an environment of mutual support and close collaboration. With a strong team, we believe shared respect creates lasting, resilient projects.', image: '/images/page/overlay-news.jpg' },
            ];
        }

        return [
            { number: '01', title: 'TẬN TÂM', subtitle: 'Làm việc không sợ bất tận và trách nhiệm', description: 'Chúng tôi đặt lợi ích của khách hàng lên hàng đầu, luôn làm việc với sự tận tâm, thành thực và minh bạch. Mỗi công trình là một lời cam kết về chất lượng và trình thực sự chân thành tuyệt đối.', image: '/images/page/section-2-giatri.jpg' },
            { number: '02', title: 'TẦM NHÌN', subtitle: 'Tư duy chiến lược & tầm nhìn dài hạn', description: 'Mọi thiết kế và giải pháp thi công đều được định hướng theo tầm nhìn dài hạn, bền vững và có giá trị sử dụng thực tế. Kiến trúc không chỉ đẹp ở hiện tại mà còn phải có giá trị trong tương lai.', image: '/images/page/section-2-tamnhin.jpg' },
            { number: '03', title: 'UY TÍN', subtitle: 'Giá chủ tín trong từng cam kết', description: 'Chúng tôi coi uy tín, tiến độ và chất lượng là nguyên tắc. Chữ tín là nền tảng tạo dựng lòng tin và mối quan hệ lâu dài với khách hàng, đối tác và cộng đồng.', image: '/images/page/section-2-quytrinh-4.jpg' },
            { number: '04', title: 'SÁNG TẠO', subtitle: 'Sáng tạo, đổi mới và không ngừng học hỏi', description: 'Luôn cập nhật xu hướng kiến trúc mới, ứng dụng công nghệ và kỹ thuật tiên tiến. Sự sáng tạo giúp chúng tôi tạo ra những công trình độc đáo, tối ưu công năng và mang giá trị thẩm mỹ cao.', image: '/images/page/duan-overlay.jpg' },
            { number: '05', title: 'CHẤT LƯỢNG', subtitle: 'Hoàn thiện vượt kỳ vọng', description: 'Mỗi sản phẩm – từ bản vẽ thiết kế đến thi công thực tế – đều được kiểm soát chất chẽ. Chúng tôi theo dõi từ khâu hồ sơ và mục tiêu chủ năng là mang lại trải nghiệm tốt nhất cho khách hàng.', image: '/images/page/overlay-kientruc.jpg' },
            { number: '06', title: 'ĐOÀN KẾT', subtitle: 'Làm việc trên tinh thần đồng hành', description: 'Xây dựng môi trường hỗ trợ lẫn nhau, hợp tác chặt chẽ. Với đội ngũ mạnh mẽ, chúng tôi tin rằng sự đồng hành và tôn trọng lẫn nhau sẽ tạo nên những công trình vững bền theo thời gian.', image: '/images/page/overlay-news.jpg' },
        ];
    }, [language]);

    const processes = useMemo(() => {
        if (language === 'en') {
            return [
                {
                    number: '0',
                    title: 'STRATEGY DEFINITION',
                    subtitle: '(Strategy Definition)',
                    items: [
                        { content_title: 'Primary goal', content: 'Clarify project needs and establish the initial strategic direction.' },
                        { content_title: 'Core tasks', content: 'Feasibility studies, site evaluation, project strategy, and preliminary budgeting.' },
                        { content_title: 'Closing deliverables', content: 'Client requirements and business analysis.' },
                    ],
                },
                {
                    number: '1',
                    title: 'PREPARATION & BRIEFING',
                    subtitle: '(Preparation & Briefing)',
                    items: [
                        { content_title: 'Primary goal', content: 'Establish the design brief based on client requirements.' },
                        { content_title: 'Core tasks', content: 'Project brief, feasibility studies, preliminary budget, and operation & maintenance strategy.' },
                        { content_title: 'Closing deliverables', content: 'Design brief, project information, and implementation plan.' },
                    ],
                },
                {
                    number: '2',
                    title: 'CONCEPTUAL DESIGN',
                    subtitle: '(Conceptual Design)',
                    items: [
                        { content_title: 'Primary goal', content: 'Create preliminary design options to validate feasibility.' },
                        { content_title: 'Core tasks', content: 'Concept design, project strategy, and initial cost estimation.' },
                        { content_title: 'Closing deliverables', content: 'Concept design package and preliminary budget.' },
                    ],
                },
                {
                    number: '3',
                    title: 'TECHNICAL COORDINATION',
                    subtitle: '(Spatial Coordination)',
                    items: [
                        { content_title: 'Primary goal', content: 'Coordinate multidisciplinary technical design in a unified approach.' },
                        { content_title: 'Core tasks', content: 'Detailed architectural and engineering design, preparation of construction permits.' },
                        { content_title: 'Closing deliverables', content: 'Permit documentation, updated design, and budget.' },
                    ],
                },
                {
                    number: '4',
                    title: 'TECHNICAL DESIGN',
                    subtitle: '(Technical Design)',
                    items: [
                        { content_title: 'Primary goal', content: 'Complete detailed technical design and tender documentation.' },
                        { content_title: 'Core tasks', content: 'Technical documents, construction drawings, contractor documentation, and compliance submissions.' },
                        { content_title: 'Closing deliverables', content: 'Construction technical package and contractor information.' },
                    ],
                },
                {
                    number: '5',
                    title: 'CONSTRUCTION',
                    subtitle: '(Manufacturing and Construction)',
                    items: [
                        { content_title: 'Primary goal', content: 'Construct, supervise, and verify project quality.' },
                        { content_title: 'Core tasks', content: 'Schedule management, quality inspection, commissioning, and handover.' },
                        { content_title: 'Closing deliverables', content: 'Operation guidance and acceptance records.' },
                    ],
                },
                {
                    number: '6',
                    title: 'HANDOVER',
                    subtitle: '(Handover)',
                    items: [
                        { content_title: 'Primary goal', content: 'Deliver the completed project and update post-construction information.' },
                        { content_title: 'Core tasks', content: 'Usage feedback, full documentation handover, and operational evaluation.' },
                        { content_title: 'Closing deliverables', content: 'Project feedback and operational records.' },
                    ],
                },
                {
                    number: '7',
                    title: 'USAGE',
                    subtitle: '(Usage)',
                    items: [
                        { content_title: 'Primary goal', content: 'Manage operation, evaluate performance, and improve the building when needed.' },
                        { content_title: 'Core tasks', content: 'Facility management, post-occupancy assessment, and improvement planning.' },
                        { content_title: 'Closing deliverables', content: 'Evaluation data and health & safety documentation when required.' },
                    ],
                },
            ];
        }

        return [
            {
                number: '0',
                title: 'XÁC ĐỊNH CHIẾN LƯỢC',
                subtitle: '(Strategy Definition)',
                items: [
                    { content_title: 'Mục tiêu chính', content: 'Làm rõ nhu cầu dự án, xác lập các lựa chọn chiến lược ban đầu' },
                    { content_title: 'Nhiệm vụ cốt lõi', content: 'Nghiên cứu khả thi, đánh giá địa điểm, chiến lược dự án, ngân sách sơ bộ' },
                    { content_title: 'Hồ sơ thông tin cuối giai đoạn', content: 'Yêu cầu khách hàng, phân tích doanh nghiệp' },
                ],
            },
            {
                number: '1',
                title: 'CHUẨN BỊ VÀ NHIỆM VỤ',
                subtitle: '(Preparation & Briefing)',
                items: [
                    { content_title: 'Mục tiêu chính', content: 'Thiết lập nhiệm vụ thiết kế dựa trên yêu cầu khách hàng' },
                    { content_title: 'Nhiệm vụ cốt lõi', content: 'Nhiệm vụ dự án, nghiên cứu khả thi, ngân sách sơ bộ, chiến lược vận hành và bảo trì' },
                    { content_title: 'Hồ sơ thông tin cuối giai đoạn', content: 'Hồ sơ nhiệm vụ thiết kế, thông tin dự án, kế hoạch thực hiện' },
                ],
            },
            {
                number: '2',
                title: 'THIẾT KẾ Ý TƯỞNG',
                subtitle: '(Conceptual Design)',
                items: [
                    { content_title: 'Mục tiêu chính', content: 'Tạo phương án thiết kế sơ bộ để kiểm tra khả năng thực hiện' },
                    { content_title: 'Nhiệm vụ cốt lõi', content: 'Thiết kế ý tưởng, chiến lược dự án, dự toán chi phí ban đầu' },
                    { content_title: 'Hồ sơ thông tin cuối giai đoạn', content: 'Hồ sơ thiết kế ý tưởng, dự toán chi phí sơ bộ ' },
                ],
            },
            {
                number: '3',
                title: 'PHỐI HỢP KỸ THUẬT',
                subtitle: '(Spatial Coordination)',
                items: [
                    { content_title: 'Mục tiêu chính', content: 'Thiết kế kỹ thuật được phối hợp toàn diện giữa các bộ môn' },
                    { content_title: 'Nhiệm vụ cốt lõi', content: 'Thiết kế kiến trúc - kỹ thuật chi tiết, chuẩn bị hồ sơ xin phép xây dựng' },
                    { content_title: 'Hồ sơ thông tin cuối giai đoạn', content: 'Hồ sơ xin phép xây dựng, cập nhật thiết kế, dự toán' },
                ],
            },
            {
                number: '4',
                title: 'THIẾT KẾ KỸ THUẬT',
                subtitle: '(Technical Design)',
                items: [
                    { content_title: 'Mục tiêu chính', content: 'Hoàn tất thiết kế kỹ thuật chi tiết và hồ sơ đấu thầu' },
                    { content_title: 'Nhiệm vụ cốt lõi', content: 'Hồ sơ kỹ thuật, bản vẽ thi công, tài liệu nhà thầu, nộp hồ sơ quy chuẩn xây dựng' },
                    { content_title: 'Hồ sơ thông tin cuối giai đoạn', content: 'Hồ sơ kỹ thuật thi công, thông tin nhà thầu' },
                ],
            },
            {
                number: '5',
                title: 'THI CÔNG',
                subtitle: '(Manufacturing and Construction)',
                items: [
                    { content_title: 'Mục tiêu chính', content: 'Thi công, giám sát và kiểm tra chất lượng' },
                    { content_title: 'Nhiệm vụ cốt lõi', content: 'Quản lý tiến độ, kiểm tra chất lượng, vận hành thử nghiệm, bàn giao' },
                    { content_title: 'Hồ sơ thông tin cuối giai đoạn', content: 'Hướng dẫn vận hành, hồ sơ nghiệm thu' },
                ],
            },
            {
                number: '6',
                title: 'BÀN GIAO',
                subtitle: '(Handover)',
                items: [
                    { content_title: 'Mục tiêu chính', content: 'Bàn giao công trình, cập nhật thông tin sau thi công' },
                    { content_title: 'Nhiệm vụ cốt lõi', content: 'Phản hồi sử dụng, bàn giao đầy đủ tài liệu, đánh giá vận hành' },
                    { content_title: 'Hồ sơ thông tin cuối giai đoạn', content: 'Phản hồi dự án, đánh giá sử dụng, cập nhật thông tin vận hành' },
                ],
            },
            {
                number: '7',
                title: 'SỬ DỤNG',
                subtitle: '(Usage)',
                items: [
                    { content_title: 'Mục tiêu chính', content: 'Quản lý vận hành, đánh giá và nâng cấp công trình khi cần thiết' },
                    { content_title: 'Nhiệm vụ cốt lõi', content: 'Quản lý cơ sở vật chất, đánh giá sau sử dụng, lập kế hoạch cải tiến' },
                    { content_title: 'Hồ sơ thông tin cuối giai đoạn', content: 'Dữ liệu đánh giá, hồ sơ sức khỏe - an toàn nếu cần thiết' },
                ],
            },
        ];
    }, [language]);

    const heroSlide = heroSlides[0] ?? null;
    const heroImage = heroSlide?.image || '/images/page/quy-trinh-background.jpg';
    const heroDescription = heroSlide?.description || (language === 'en'
        ? 'Nguyen Minh Khang delivers smart, efficient, and sustainable construction solutions for townhouses, villas, and large-scale developments.'
        : 'Nguyễn Minh Khang mang đến giải pháp xây dựng thông minh, hiệu quả và bền vững cho nhà phố, biệt thự và dự án quy mô lớn.');

    const heroBadge = t('introduction', 'intro');
    const heroHeadingFirstLine = language === 'en' ? 'Building' : 'Xây dựng';
    const heroHeadingSecondLine = language === 'en' ? 'futures' : 'tương lai';
    const introHeadingFirstLine = language === 'en'
        ? 'Creating lasting value'
        : 'Kiến tạo giá trị bền vững';
    const introHeadingSecondLine = language === 'en'
        ? 'in living and working spaces'
        : 'cho không gian sống và làm việc';
    const valuesLabel = t('introduction', 'values');
    const processLabel = t('introduction', 'process');
    const processHeading = language === 'en'
        ? 'A professional design and construction workflow'
        : 'Quy trình thiết kế và thi công chuyên nghiệp';
    const heroAltText = language === 'en'
        ? 'Nguyen Minh Khang introduction'
        : 'Giới thiệu Nguyễn Minh Khang';
    const tags = language === 'en'
        ? ['Trusted', 'Quality', 'Timely delivery']
        : ['Uy tín', 'Chất lượng', 'Tiến độ'];

    return (
        <main className="min-h-screen bg-white text-[#1a2540]">
            <style>{`
                .line-reveal-mask {
                    overflow: hidden;
                }
                .line-reveal {
                    transform: translateY(120%);
                    opacity: 0;
                    transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.9s ease;
                }
                .line-reveal.active {
                    transform: translateY(0);
                    opacity: 1;
                }
            `}</style>
            <section className="bg-white">
                <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
                    <FadeIn direction="up">
                        <div className="max-w-4xl">
                            <RevealLine delay={0.05}>
                                <p className="text-sm uppercase tracking-[0.5em] text-[#00B0B9]">{heroBadge}</p>
                            </RevealLine>
                            <div className="mt-6">
                                <RevealLine delay={0.15}>
                                    <span className="block text-[2.4rem] leading-[0.95] font-extrabold uppercase tracking-[-0.04em] text-transparent stroke-text sm:text-[3.6rem] lg:text-[4.5rem]">
                                        {heroHeadingFirstLine}
                                    </span>
                                </RevealLine>
                                <RevealLine delay={0.35} className="mt-2">
                                    <span className="block text-[2.4rem] leading-[0.95] font-extrabold uppercase tracking-[-0.04em] text-[#00B0B9] sm:text-[3.6rem] lg:text-[4.5rem]">
                                        {heroHeadingSecondLine}
                                    </span>
                                </RevealLine>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            <section className="relative">
                <FadeIn direction="up" delay={100}>
                    <div className="h-[420px] sm:h-[520px] lg:h-[640px] w-full overflow-hidden">
                        <Image
                            src={heroImage}
                            alt={heroAltText}
                            fill
                            className="object-cover transition duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105"
                            quality={80}
                            sizes="100vw"
                        />
                    </div>
                </FadeIn>
            </section>

            <section className="bg-[#f8fbff] py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                        <div className="space-y-6">
                            <RevealLine delay={0.08}>
                                <p className="text-sm uppercase tracking-[0.45em] text-[#00B0B9]">{heroBadge}</p>
                            </RevealLine>
                            <RevealLine delay={0.16}>
                                <h2 className="text-4xl font-bold uppercase text-[#1a2540] sm:text-5xl">
                                    <span className="block">{introHeadingFirstLine}</span>
                                    <span className="mt-2 block">{introHeadingSecondLine}</span>
                                </h2>
                            </RevealLine>
                            <RevealLine delay={0.24}>
                                <p className="max-w-xl text-base leading-8 text-[#4b5563] sm:text-lg">
                                    {heroDescription}
                                </p>
                            </RevealLine>
                            <div className="mt-8 flex flex-wrap gap-4">
                                {tags.map((tag, index) => (
                                    <RevealLine key={tag} delay={0.32 + index * 0.08}>
                                        <span className="rounded-full border border-[#0e2150] bg-white px-5 py-3 text-sm uppercase tracking-[0.2em] text-[#0e2150]">
                                            {tag}
                                        </span>
                                    </RevealLine>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            {coreValues.slice(0, 4).map((value, index) => (
                                <RevealLine key={value.number} delay={0.24 + index * 0.12}>
                                    <div className="rounded-[2rem] border border-[#d7dde8] bg-white p-8 shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(15,23,42,0.08)]">
                                        <div className="flex items-start gap-4">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf7f9] text-xl font-bold text-[#0e2150]">
                                                {value.number}
                                            </div>
                                            <div className="flex-1">
                                                <RevealLine delay={0.6}>
                                                    <p className="text-sm uppercase tracking-[0.25em] text-[#00B0B9]">{value.title}</p>
                                                </RevealLine>
                                                <RevealLine delay={0.8} className="mt-2">
                                                    <p className="text-sm font-semibold text-[#1a2540]">{value.subtitle}</p>
                                                </RevealLine>
                                            </div>
                                        </div>
                                        <RevealSentences text={value.description} baseDelay={1.0} className="mt-5" />
                                    </div>
                                </RevealLine>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-7xl mx-auto px-6 py-16 lg:px-8">
                <div className="text-center">
                    <RevealLine delay={0.6}>
                        <p className="text-sm uppercase tracking-[0.35em] text-[#00B0B9]">{processLabel}</p>
                    </RevealLine>
                    <div className="mt-4">
                        <RevealLine delay={0.85}>
                            <span className="block text-4xl font-bold uppercase text-[#1a2540] sm:text-5xl">
                                {processHeading.split(' ').slice(0, 3).join(' ')}
                            </span>
                        </RevealLine>
                        <RevealLine delay={1.1} className="mt-2">
                            <span className="block text-4xl font-bold uppercase text-[#1a2540] sm:text-5xl">
                                {processHeading.split(' ').slice(3).join(' ')}
                            </span>
                        </RevealLine>
                    </div>
                </div>
                <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {processes.slice(0, 3).map((process, index) => (
                        <RevealLine key={process.number} delay={1.0 + index * 0.18}>
                            <div className="rounded-[2rem] border border-[#d7dde8] bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                <RevealLine delay={0.15}>
                                    <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#0e2150] text-xl font-bold text-[#0e2150]">
                                        {process.number}
                                    </div>
                                </RevealLine>
                                <RevealLine delay={0.45} className="mt-6">
                                    <h3 className="text-xl font-semibold uppercase text-[#1a2540]">{process.title}</h3>
                                </RevealLine>
                                <RevealLine delay={0.75} className="mt-2">
                                    <p className="text-sm italic text-[#55617b]">{process.subtitle}</p>
                                </RevealLine>
                                <div className="mt-6 space-y-4">
                                    {process.items.map((item, itemIndex) => (
                                        <RevealLine key={`${process.number}-${itemIndex}`} delay={1.0 + itemIndex * 0.2}>
                                            <div>
                                                <p className="text-sm font-semibold text-[#0e2150]">{item.content_title}</p>
                                                <p className="mt-1 text-sm leading-7 text-[#4b5563]">{item.content}</p>
                                            </div>
                                        </RevealLine>
                                    ))}
                                </div>
                            </div>
                        </RevealLine>
                    ))}
                </div>
            </section>

            <section className="bg-[#f8fbff] py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <ContactSection companyInfo={companyInfo as CompanyInfo} />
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
