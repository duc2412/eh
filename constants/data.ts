import type {
  HeroSlide,
  InteriorStyle,
  ArchitectureType,
  ProjectCategory,
  Project,
  NewsCategory,
  News,
  CompanyInfo,
  CoreValue,
  ProcessStep,
  DetailProject
} from '@/types';


export const companyInfo: CompanyInfo = {
  name: 'CTY TNHH NGUYEN MINH KHANG Architects',
  slogan: 'Thiết kế – Thi công – Trách nhiệm',
  description: 'Tại NGUYEN MINH KHANG Architects, chúng tôi tin rằng mọi công trình tốt đẹp không chỉ bền vững theo thời gian mà còn chứa đựng chiều sâu tư duy thiết kế và giá trị con người. Không chỉ là gạch đá và bê tông, mỗi công trình là sự kết tinh của ý tưởng, kỹ thuật và trách nhiệm với khách hàng.',
  hotlines: ['0918.195.615', '0937.298.615', '0908.865.156'],
  emails: ['Office@tvlconstruction.vn', 'Office@tvlconstruction.vn'],
  addresses: {
    main: '22/21 Song Hành Xa Lộ Hà Nội, Phương Phước Long A',
    secondary: '22/21 Song Hành Xa Lộ Hà Nội, Phương Phước Long A',
  },
  workingHours: 'Thứ 2 - Thứ 7: 8:00 - 17:30',
  website: 'nmkarchitects.com',
  social: {
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
    zalo: 'https://zalo.me',
    tiktok: 'https://tiktok.com',
  },
  stats: {
    totalEmployees: '100',
    totalEngineers: '10',
    totalArchitects: '30',
    totalProjects: '1000+',
  },
};


export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: 'Biệt thự nhà phố',
    subtitle: 'The Garden House',
    description: '"Không gian sống hiện đại hòa quyện thiên nhiên giữa lòng đô thị"',
    image: '/images/page/section-1-nen.jpg',
    video: '/videos/hero-slide-1.mp4',
    page: 'home',
    order: 1,
  },
  {
    id: 2,
    title: 'Thiết kế kiến trúc',
    subtitle: 'The Garden House',
    description: '"Không gian sống hiện đại hòa quyện thiên nhiên giữa lòng đô thị"',
    image: '/images/page/section-4-noithat-1.jpg',
    page: 'home',
    order: 2,
  },
  {
    id: 3,
    title: 'Nội thất cao cấp',
    subtitle: 'The Garden House',
    description: '"Không gian sống hiện đại hòa quyện thiên nhiên giữa lòng đô thị"',
    image: '/images/page/section-4-noithat-4.jpg',
    video: '/videos/hero-slide-3.mp4',
    page: 'home',
    order: 3,
  },
  {
    id: 4,
    title: 'Công trình hoàn thiện',
    subtitle: 'The Garden House',
    description: '"Không gian sống hiện đại hòa quyện thiên nhiên giữa lòng đô thị"',
    image: '/images/page/section-5-kientruc-4.jpg',
    page: 'home',
    order: 4,
  },
];


export const interiorStyles: InteriorStyle[] = [
  { id: 1, name: 'Hiện đại', slug: 'hien-dai', image: '/images/page/image-not-found.jpg', order: 1 },
  { id: 2, name: 'Sang trọng', slug: 'sang-trong', image: '/images/page/image-not-found.jpg', order: 2 },
  { id: 3, name: 'Tân cổ điển', slug: 'tan-co-dien', image: '/images/page/image-not-found.jpg', order: 3 },
  { id: 4, name: 'Tối giản', slug: 'toi-gian', image: '/images/page/image-not-found.jpg', order: 4 },
  { id: 5, name: 'Indochine', slug: 'indochine', image: '/images/page/image-not-found.jpg', order: 5 },
  { id: 6, name: 'Japandi', slug: 'japandi', image: '/images/page/image-not-found.jpg', order: 6 },
];


export const architectureTypes: ArchitectureType[] = [
  { id: 1, name: 'Nhà phố hiện đại', slug: 'nha-pho-hien-dai', image: '/images/page/image-not-found.jpg', order: 1 },
  { id: 2, name: 'Nhà phố tân cổ điển', slug: 'nha-pho-tan-co-dien', image: '/images/page/image-not-found.jpg', order: 2 },
  { id: 3, name: 'Biệt thự hiện đại', slug: 'biet-thu-hien-dai', image: '/images/page/image-not-found.jpg', order: 3 },
  { id: 4, name: 'Biệt thự tân cổ điển', slug: 'biet-thu-tan-co-dien', image: '/images/page/image-not-found.jpg', order: 4 },
  { id: 5, name: 'Biệt thự mái thái', slug: 'biet-thu-mai-thai', image: '/images/page/image-not-found.jpg', order: 5 },
  { id: 6, name: 'Nhà về vườn phong cách', slug: 'nha-ve-vuon-phong-cach', image: '/images/page/image-not-found.jpg', order: 6 },
];


export const projectCategories: ProjectCategory[] = [
  { id: 1, name: 'Biệt thự & nhà phố', slug: 'biet-thu-nha-pho', order: 1 },
  { id: 2, name: 'Căn hộ - Penthouse', slug: 'can-ho-penthouse', order: 2 },
  { id: 3, name: 'Văn phòng làm việc', slug: 'van-phong', order: 3 },
  { id: 4, name: 'Nhà hàng - Café', slug: 'nha-hang-cafe', order: 4 },
  { id: 5, name: 'Công trình thương mại', slug: 'thuong-mai', order: 5 },
  { id: 6, name: 'Dự án quy hoạch', slug: 'quy-hoach', order: 6 },
  { id: 7, name: 'Khách sạn & Resort', slug: 'khach-san-resort', order: 7 },
  { id: 8, name: 'Showroom - Studio', slug: 'showroom-studio', order: 8 },
  { id: 9, name: 'Trung tâm đào tạo', slug: 'trung-tam-dao-tao', order: 9 },
  { id: 10, name: 'Nhà xưởng - Kho vận', slug: 'nha-xuong-kho-van', order: 10 },
  { id: 11, name: 'Trung tâm thể thao & giải trí', slug: 'the-thao-giai-tri', order: 11 },
];


export const projects: Project[] = [
  {
    id: 1,
    title: 'Nhà phố Tân Cổ Điển 4 tầng - Gò Vấp, TP.HCM',
    slug: 'nha-pho-tan-co-dien-4-tang-go-vap',
    categoryId: 1,
    description: 'Nhà phố Tân Cổ Điển 4 tầng tại Gò Vấp được thiết kế theo phong cách sang trọng, tinh tế với các đường nét mềm mại và tỷ lệ mặt đứng chuẩn mực. Công trình nổi bật nhờ sự kết hợp hài hòa giữa kiến trúc hiện đại và chi tiết cổ điển.',
    investor: 'Nguyễn Văn A',
    location: 'Gò Vấp, TP.HCM',
    completedDate: '20/12/2025',
    thumbnail: '/images/page/section-2-quytrinh-4.jpg',
    images: ['/images/page/section-2-quytrinh-4.jpg'],
    thumbnails: [
      '/images/page/section-2-quytrinh-4.jpg',
      '/images/page/section-2-quytrinh-4.jpg',
      '/images/page/section-2-quytrinh-4.jpg',
    ],
    extraCount: 10,
    isFeatured: true,
    order: 1,
  },
  {
    id: 2,
    title: 'Biệt thự hiện đại 3 tầng - Quận 2, TP.HCM',
    slug: 'biet-thu-hien-dai-3-tang-quan-2',
    categoryId: 1,
    description: 'Biệt thự hiện đại 3 tầng với thiết kế tối giản, tập trung vào không gian mở và ánh sáng tự nhiên. Kiến trúc sạch sẽ, tinh tế với vật liệu cao cấp.',
    investor: 'Trần Thị B',
    location: 'Quận 2, TP.HCM',
    completedDate: '15/11/2025',
    thumbnail: '/images/page/section-3-noidung-1.jpg',
    images: ['/images/page/section-3-noidung-1.jpg'],
    isFeatured: true,
    order: 2,
  },
];

export const featuredProjects = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  title: 'NHÀ PHỐ TÂN CỔ ĐIỂN 4 TẦNG - GÒ VẤP, TP.HCM',
  slug: `nha-pho-tan-co-dien-${i + 1}`,
  categoryId: 1,
  description: 'Dự án nhà phố tân cổ điển được thiết kế với phong cách sang trọng và hiện đại.',
  investor: 'Khách hàng',
  location: 'TP.HCM',
  completedDate: '2025',
  thumbnail: `/images/page/section-3-noidung-${(i % 6) + 1}.jpg`,
  images: [`/images/page/section-3-noidung-${(i % 6) + 1}.jpg`],
  isFeatured: true,
  order: i + 1,
}));


export const newsCategories: NewsCategory[] = [
  { id: 1, name: 'Xu hướng thiết kế', slug: 'xu-huong-thiet-ke', order: 1 },
  { id: 2, name: 'Tin công ty', slug: 'tin-cong-ty', order: 2 },
  { id: 3, name: 'Dự án hoàn thành', slug: 'du-an-hoan-thanh', order: 3 },
];


export const newsArticles: News[] = [
  {
    id: 1,
    title: 'Tựa đề tin tức 1',
    slug: 'tua-de-tin-tuc-1',
    categoryId: 1,
    excerpt: 'Nguyễn Minh Khang Architects mang đến giải pháp kiến trúc hiện đại...',
    content: 'Nguyễn Minh Khang Architects mang đến giải pháp kiến trúc hiện đại, tối ưu và giàu tính thẩm mỹ. Chúng tôi tạo nên công trình bền vững, hài hòa và phù hợp nhu cầu riêng của từng khách hàng, với quy trình chuyên nghiệp và chất lượng thi công đáng tin cậy.',
    thumbnailUrl: '/images/page/section-7-tintuc-1.jpg',
    author: 'NMK Architects',
    publishedAt: '2025-11-20',
    views: 0,
    isFeatured: true,
    order: 1,
  },
  {
    id: 2,
    title: 'Tựa đề tin tức 2',
    slug: 'tua-de-tin-tuc-2',
    categoryId: 2,
    excerpt: 'Xu hướng thiết kế nội thất hiện đại năm 2025...',
    content: 'Nguyễn Minh Khang Architects mang đến giải pháp kiến trúc hiện đại, tối ưu và giàu tính thẩm mỹ.',
    thumbnailUrl: '/images/page/section-7-tintuc-2.jpg',
    author: 'NMK Architects',
    publishedAt: '2025-11-20',
    views: 0,
    isFeatured: false,
    order: 2,
  },
];


export const coreValues: CoreValue[] = [
  {
    number: '01',
    title: 'TẬN TÂM',
    subtitle: 'Làm việc không sợ bất tận và trách nhiệm',
    description: 'Chúng tôi đặt lợi ích của khách hàng lên hàng đầu, luôn làm việc với sự tận tâm, thành thực và minh bạch. Mỗi công trình là một lời cam kết về chất lượng và trình thực sự chân thành tuyệt đối.',
    image: '/images/page/section-2-giatri.jpg',
  },
  {
    number: '02',
    title: 'TẦM NHÌN',
    subtitle: 'Tư duy chiến lược & tầm nhìn dài hạn',
    description: 'Mọi thiết kế và giải pháp thi công đều được định hướng theo tầm nhìn dài hạn, bền vững và có giá trị sử dụng thực tế. Kiến trúc không chỉ đẹp ở hiện tại mà còn phải có giá trị trong tương lai.',
    image: '/images/page/section-2-tamnhin.jpg',
  },
  {
    number: '03',
    title: 'UY TÍN',
    subtitle: 'Giá chủ tín trong từng cam kết',
    description: 'Chúng tôi coi uy tín, tiến độ và chất lượng là nguyên tắc. Chữ tín là nền tảng tạo dựng lòng tin và mối quan hệ lâu dài với khách hàng, đối tác và cộng đồng.',
    image: '/images/page/section-3-noidung-1.jpg',
  },
  {
    number: '04',
    title: 'SÁNG TẠO',
    subtitle: 'Sáng tạo, đổi mới và không ngừng học hỏi',
    description: 'Luôn cập nhật xu hướng kiến trúc mới, ứng dụng công nghệ và kỹ thuật tiên tiến. Sự sáng tạo giúp chúng tôi tạo ra những công trình độc đáo, tối ưu công năng và mang giá trị thẩm mỹ cao.',
    image: '/images/page/section-4-noithat-2.jpg',
  },
  {
    number: '05',
    title: 'CHẤT LƯỢNG',
    subtitle: 'Hoàn thiện vượt kỳ vọng',
    description: 'Mỗi sản phẩm – từ bản vẽ thiết kế đến thi công thực tế – đều được kiểm soát chặt chẽ. Chúng tôi theo dõi từ khâu hồ sơ và mục tiêu chủ năng là mang lại trải nghiệm tốt nhất cho khách hàng.',
    image: '/images/page/section-5-kientruc-3.jpg',
  },
  {
    number: '06',
    title: 'ĐOÀN KẾT',
    subtitle: 'Làm việc trên tinh thần đồng hành',
    description: 'Xây dựng môi trường hỗ trợ lẫn nhau, hợp tác chặt chẽ. Với đội ngũ mạnh mẽ, chúng tôi tin rằng sự đồng hành và tôn trọng lẫn nhau sẽ tạo nên những công trình vững bền theo thời gian.',
    image: '/images/page/section-7-tintuc-1.jpg',
  },
];


export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'XIN PHÉP XÂY DỰNG',
    color: 'text-red-500',
    items: [
      {
        subtitle: '1.1/ Tiếp nhận thông tin & Khảo sát hiện trạng:',
        points: [
          'Thu thập thông tin cơ bản về lô đất: diện tích, vị trí, mục đích sử dụng, mục cầu xây dựng.',
          'Khảo sát thực địa để nắm rõ địa hình, địa chất, hạ tầng và các yếu tố ảnh hưởng đến quy hoạch.',
        ],
      },
      {
        subtitle: '1.2/ Kiểm tra quy hoạch & chỉ tiêu xây dựng:',
        points: [
          'Tra cứu thông tin quy hoạch tại cơ quan chức năng.',
          'Xác định mật độ xây dựng, chiều cao tối đa, số tầng.',
        ],
      },
    ],
  },
  {
    number: '02',
    title: 'THIẾT KẾ KIẾN TRÚC – NỘI THẤT',
    color: 'text-orange-500',
    items: [
      {
        subtitle: '2.1/ Tiếp nhận yêu cầu & tư vấn sơ bộ:',
        points: [
          'Lắng nghe nhu cầu, mục tiêu sử dụng, phong cách yêu thích.',
          'Khảo sát nhiệm biến trang, phân tích điểu kiện khu đất.',
        ],
      },
    ],
  },
  {
    number: '03',
    title: 'XÂY DỰNG TRỌN GÓI',
    color: 'text-green-500',
    items: [
      {
        subtitle: '3.1/ Thi công phần thô:',
        points: [
          'Thi công móng, cột, dầm, sàn theo bản vẽ kỹ thuật.',
          'Sử dụng vật liệu đạt chuẩn, đúng cam kết.',
        ],
      },
    ],
  },
];


export const detailProjects: DetailProject[] = [
  {
    id: 1,
    title: 'Nhà phố Tân Cổ Điển 4 tầng - Gò Vấp, TP.HCM',
    slug: 'nha-pho-tan-co-dien-4-tang-go-vap',
    description: 'Diện tích lô đất: 5.0 m x 20.0 m = 100.0 m². Diện tích xây dựng: 72.0 m². Tổng diện tích sàn: ~276.0 m². Mật độ xây dựng: ~72%. Tầng cao: 4 tầng. Chiều cao thông thủy mỗi tầng: 3.3 m. Số người sử dụng: 4–6 người.',
    investor: 'Khách hàng',
    location: 'Gò Vấp, TP.HCM',
    images: ['/images/page/section-2-quytrinh-4.jpg'],
    thumbnailUrl: '/images/page/section-2-quytrinh-4.jpg',
    order: 1,
    fullContent: '',
    beforeImages: [],
    afterImages: [],
    challenges: [],
    solutions: [],
    results: [],
  },
];
