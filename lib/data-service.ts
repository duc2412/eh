import prisma from './prisma';
import type {
  HeroSlide,
  InteriorStyle,
  ArchitectureType,
  ProjectCategory,
  Project,
  News,
  CompanyInfo,
  CoreValue,
  ProcessStep,
  DetailProject
} from '@/types';

export async function getHeroSlides(page: string = 'home'): Promise<HeroSlide[]> {
  try {
    const slides = await prisma.heroSlide.findMany({
      where: { 
        isActive: true,
        page: page
      },
      orderBy: { order: 'asc' },
    });

    return slides.map((slide: any) => ({
      id: slide.id,
      title: slide.title,
      subtitle: slide.subtitle,
      description: slide.description,
      image: slide.imageUrl,
      video: slide.videoUrl || undefined,
      page: slide.page,
      order: slide.order,
    }));
  } catch (error) {
    console.error('Error fetching hero slides:', error);
    return [];
  }
}


export async function getInteriorStyles(): Promise<InteriorStyle[]> {
  const styles = await prisma.interiorStyle.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  });

  return styles.map((style: any) => ({
    id: style.id,
    name: style.name,
    slug: style.slug,
    image: style.imageUrl,
    order: style.order,
  }));
}

export async function getInteriorStyleBySlug(slug: string): Promise<InteriorStyle | null> {
  const style = await prisma.interiorStyle.findUnique({
    where: { slug },
  });

  if (!style || !style.isActive) return null;

  return {
    id: style.id,
    name: style.name,
    slug: style.slug,
    image: style.imageUrl,
    order: style.order,
  };
}


export async function getArchitectureTypes(): Promise<ArchitectureType[]> {
  const types = await prisma.architectureType.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  });

  return types.map((type: any) => ({
    id: type.id,
    name: type.name,
    slug: type.slug,
    image: type.imageUrl,
    order: type.order,
  }));
}

export async function getArchitectureTypeBySlug(slug: string): Promise<ArchitectureType | null> {
  const type = await prisma.architectureType.findUnique({
    where: { slug },
  });

  if (!type || !type.isActive) return null;

  return {
    id: type.id,
    name: type.name,
    slug: type.slug,
    image: type.imageUrl,
    order: type.order,
  };
}


export async function getProjectCategories(): Promise<ProjectCategory[]> {
  const categories = await prisma.projectCategory.findMany({
    where: { isActive: true },
    orderBy: { order: 'asc' },
  });

  return categories.map((category: any) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description || undefined,
    icon: category.icon || undefined,
    order: category.order,
  }));
}


export async function getProjects(limit?: number): Promise<Project[]> {
  const projects = await prisma.project.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { order: 'asc' },
    take: limit,
    include: {
      category: true,
      interiorStyle: true,
      architectureType: true,
      images: true,
    },
  });

  return projects.map((project: any) => ({
    id: project.id,
    title: project.title,
    slug: project.slug,
    categoryId: project.categoryId || undefined,
    category: project.category ? {
      id: project.category.id,
      name: project.category.name,
      slug: project.category.slug,
      description: project.category.description || undefined,
      icon: project.category.icon || undefined,
      order: project.category.order,
    } : undefined,
    interiorStyleId: project.interiorStyleId || undefined,
    interiorStyle: project.interiorStyle ? {
      id: project.interiorStyle.id,
      name: project.interiorStyle.name,
      slug: project.interiorStyle.slug,
      image: project.interiorStyle.imageUrl,
      order: project.interiorStyle.order,
    } : undefined,
    architectureTypeId: project.architectureTypeId || undefined,
    architectureType: project.architectureType ? {
      id: project.architectureType.id,
      name: project.architectureType.name,
      slug: project.architectureType.slug,
      image: project.architectureType.imageUrl,
      order: project.architectureType.order,
    } : undefined,
    description: project.description,
    content: project.content || undefined,
    investor: project.investor,
    location: project.location,
    area: project.area || undefined,
    completedDate: project.completedDate ? project.completedDate.toISOString() : new Date().toISOString(),
    thumbnail: project.thumbnailUrl,
    images: project.images?.map((img: any) => img.imageUrl) || [],
    isFeatured: project.isFeatured,
    order: project.order,
  }));
}

export async function getProjectBySlug(slug: string): Promise<DetailProject | null> {
  try {
    const project = await Promise.race([
      prisma.project.findFirst({
        where: { 
          slug,
          status: 'PUBLISHED'
        },
        include: {
          category: true,
          interiorStyle: true,
          architectureType: true,
          images: true,
          sections: {
            orderBy: { order: 'asc' }
          },
        },
      }),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Query timeout')), 10000)
      )
    ]) as any;

    if (!project) return null;

    // Update view count asynchronously without waiting
    prisma.project.update({
      where: { id: project.id },
      data: { viewCount: { increment: 1 } },
    }).catch(() => {});

  return {
    id: project.id,
    title: project.title,
    slug: project.slug,
    categoryId: project.categoryId || undefined,
    category: project.category ? {
      id: project.category.id,
      name: project.category.name,
      slug: project.category.slug,
      description: project.category.description || undefined,
      icon: project.category.icon || undefined,
      order: project.category.order,
    } : undefined,
    interiorStyleId: project.interiorStyleId || undefined,
    interiorStyle: project.interiorStyle ? {
      id: project.interiorStyle.id,
      name: project.interiorStyle.name,
      slug: project.interiorStyle.slug,
      image: project.interiorStyle.imageUrl,
      order: project.interiorStyle.order,
    } : undefined,
    architectureTypeId: project.architectureTypeId || undefined,
    architectureType: project.architectureType ? {
      id: project.architectureType.id,
      name: project.architectureType.name,
      slug: project.architectureType.slug,
      image: project.architectureType.imageUrl,
      order: project.architectureType.order,
    } : undefined,
    description: project.description,
    content: project.content || undefined,
    investor: project.investor,
    location: project.location,
    area: project.area?.toString() || undefined,
    duration: undefined,
    completionDate: project.completedDate ? project.completedDate.toISOString() : undefined,
    images: project.images?.map((img: any) => img.imageUrl) || [],
    thumbnailUrl: project.thumbnailUrl,
    sections: project.sections?.map((s: any) => ({
      id: s.id,
      projectId: s.projectId,
      title: s.title,
      description: s.description,
      imageUrl: s.imageUrl,
      order: s.order,
    })) || [],
    order: project.order,
    fullContent: project.content || '',
    beforeImages: [],
    afterImages: [],
    challenges: [],
    budget: project.budget || undefined,
    solutions: [],
    results: [],
  };
  } catch (error) {
    console.error(`Error fetching project by slug ${slug}:`, error);
    return null;
  }
}


export async function getNews(limit?: number): Promise<News[]> {
  const news = await prisma.news.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { publishedAt: 'desc' },
    take: limit,
    include: {
      category: true,
    },
  });

  return news.map((item: any) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    categoryId: item.categoryId || undefined,
    category: item.category ? {
      id: item.category.id,
      name: item.category.name,
      slug: item.category.slug,
      description: item.category.description || undefined,
      order: item.category.order,
    } : undefined,
    excerpt: item.excerpt,
    content: item.content || undefined,
    thumbnailUrl: item.thumbnailUrl,
    author: item.author,
    publishedAt: item.publishedAt ? item.publishedAt.toISOString() : new Date().toISOString(),
    views: item.viewCount || 0,
    isFeatured: item.isFeatured || false,
    order: item.order || 0,
  }));
}

export async function getNewsBySlug(slug: string): Promise<News | null> {
  try {
    const news = await Promise.race([
      prisma.news.findFirst({
        where: { 
          slug,
          status: 'PUBLISHED'
        },
        include: {
          category: true,
          project: {
            select: {
              id: true,
              title: true,
              slug: true,
            }
          },
        } as any,
      }),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Query timeout')), 10000)
      )
    ]) as any;

    if (!news) return null;

    // Update view count asynchronously without waiting
    prisma.news.update({
      where: { id: news.id },
      data: { viewCount: { increment: 1 } },
    }).catch(() => {});

    return {
      id: news.id,
      title: news.title,
      slug: news.slug,
      categoryId: news.categoryId || undefined,
      category: news.category ? {
        id: news.category.id,
        name: news.category.name,
        slug: news.category.slug,
        description: news.category.description || undefined,
        order: news.category.order,
      } : undefined,
      project: news.project ? {
        id: news.project.id,
        title: news.project.title,
        slug: news.project.slug,
      } : undefined,
      excerpt: news.excerpt,
      content: news.content || undefined,
      thumbnailUrl: news.thumbnailUrl,
      author: news.author,
      publishedAt: news.publishedAt ? news.publishedAt.toISOString() : new Date().toISOString(),
      views: (news.viewCount || 0) + 1,
      isFeatured: news.isFeatured || false,
      order: 0,
    };
  } catch (error) {
    console.error(`Error fetching news by slug ${slug}:`, error);
    return null;
  }
}


export async function getCompanyInfo(): Promise<CompanyInfo> {
  const settings = await prisma.companyInfo.findFirst();

  if (!settings) {
    throw new Error('Company settings not found in database');
  }

  return {
    name: settings.companyName,
    slogan: settings.companySlogan || '',
    description: settings.companyDescription || '',
    hotlines: settings.hotlines as string[],
    emails: settings.emails as string[],
    addresses: {
      main: settings.mainAddress,
      secondary: settings.secondaryAddress || '',
    },
    workingHours: settings.workingHours || '',
    website: settings.website || '',
    social: settings.socialLinks as {
      facebook?: string;
      youtube?: string;
      zalo?: string;
      tiktok?: string;
    },
    stats: {
      totalEmployees: settings.totalEmployees?.toString() || '0',
      totalEngineers: settings.totalEngineers?.toString() || '0',
      totalArchitects: settings.totalArchitects?.toString() || '0',
      totalProjects: settings.totalProjects?.toString() || '0',
    },
    thumbnail: settings.thumbnailUrl ? {
      url: settings.thumbnailUrl,
      alt: settings.thumbnailAlt || settings.companyName,
      title: settings.thumbnailTitle || settings.companyName,
    } : undefined,
  };
}


export async function getCoreValues(): Promise<CoreValue[]> {
  return [
    {
      number: '01',
      title: 'Chất lượng',
      subtitle: 'Cam kết chất lượng cao nhất trong mọi dự án',
      description: 'Cam kết chất lượng cao nhất trong mọi dự án',
      image: '/images/page/section-2-giatri.jpg',
    },
    {
      number: '02',
      title: 'Sáng tạo',
      subtitle: 'Đưa ra những giải pháp thiết kế độc đáo',
      description: 'Đưa ra những giải pháp thiết kế độc đáo',
      image: '/images/page/section-2-tamnhin.jpg',
    },
    {
      number: '03',
      title: 'Tận tâm',
      subtitle: 'Đồng hành cùng khách hàng từ A đến Z',
      description: 'Đồng hành cùng khách hàng từ A đến Z',
      image: '/images/page/section-3-noidung-1.jpg',
    },
  ];
}


export async function getProcessSteps(): Promise<ProcessStep[]> {
  return [
    {
      number: '01',
      title: 'Khảo sát & Tư vấn',
      color: 'text-red-500',
      items: [{
        subtitle: 'Khảo sát thực tế, tư vấn phong cách phù hợp',
        points: ['Khảo sát thực địa'],
      }],
    },
    {
      number: '02',
      title: 'Thiết kế',
      color: 'text-orange-500',
      items: [{
        subtitle: 'Thiết kế bản vẽ 3D, phối cảnh chi tiết',
        points: ['Thiết kế 3D'],
      }],
    },
    {
      number: '03',
      title: 'Thi công',
      color: 'text-green-500',
      items: [{
        subtitle: 'Thi công chuyên nghiệp, đúng tiến độ',
        points: ['Thi công'],
      }],
    },
    {
      number: '04',
      title: 'Bàn giao',
      color: 'text-blue-500',
      items: [{
        subtitle: 'Kiểm tra và bàn giao công trình hoàn thiện',
        points: ['Bàn giao'],
      }],
    },
  ];
}


export async function getAllHeroSlides() {
  const slides = await prisma.heroSlide.findMany({
    orderBy: { order: 'asc' },
  });
  return slides;
}

export async function getAllInteriorStyles() {
  const styles = await prisma.interiorStyle.findMany({
    orderBy: { order: 'asc' },
  });
  return styles;
}

export async function getAllArchitectureTypes() {
  const types = await prisma.architectureType.findMany({
    orderBy: { order: 'asc' },
  });
  return types;
}

export async function getAllProjects() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      category: {
        select: {
          id: true,
          name: true,
          slug: true,
        },
      },
    },
  });
  return projects;
}

export async function getAllNews() {
  const news = await prisma.news.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      category: true,
    },
  });
  return news;
}

// Do not export revalidate from here - set it in each page component instead 
