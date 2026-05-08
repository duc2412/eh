import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { 
  calculateReadingTime,
  generateSeoTitle,
  generateSeoDescription,
  generateThumbnailAlt,
  generateArticleSchema,
  normalizeText,
} from '@/lib/seo-utils';

export const revalidate = 1800; // Revalidate every 30 minutes

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit');
    const forAdmin = searchParams.get('admin') === 'true';
    
    const news = await prisma.news.findMany({
      where: forAdmin ? {} : { status: 'PUBLISHED' },
      orderBy: [{ publishedAt: 'desc' }],
      include: {
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        project: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
      },
      take: limit ? parseInt(limit) : undefined,
    });
    
    const response = NextResponse.json(news);
    response.headers.set('Cache-Control', forAdmin ? 'no-cache' : 'public, s-maxage=3600, stale-while-revalidate=7200');
    return response;
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      title,
      slug,
      excerpt,
      content,
      thumbnailUrl,
      author,
      publishedAt,
      categoryId,
      projectId,
      status,
      isFeatured,
      seoTitle,
      seoDescription,
      thumbnailAlt,
      structuredData,
      readingTime,
    } = body;

    // Normalize title and content to handle special Unicode characters
    const normalizedTitle = normalizeText(title);
    const normalizedContent = content ? normalizeText(content) : '';
    const normalizedExcerpt = excerpt ? normalizeText(excerpt) : '';

    // Validate required fields
    if (!normalizedTitle) {
      return NextResponse.json({ error: 'Tiêu đề không được để trống' }, { status: 400 });
    }
    if (!slug?.trim()) {
      return NextResponse.json({ error: 'Slug không được để trống' }, { status: 400 });
    }
    if (!normalizedContent) {
      return NextResponse.json({ error: 'Nội dung không được để trống' }, { status: 400 });
    }
    if (!thumbnailUrl?.trim()) {
      return NextResponse.json({ error: 'Ảnh đại diện không được để trống' }, { status: 400 });
    }

    // Check if we have reached the limit (50 news)
    const newsCount = await prisma.news.count();
    if (newsCount >= 50) {
      // Delete the oldest news article
      const oldestNews = await prisma.news.findFirst({
        orderBy: { createdAt: 'asc' },
        select: { id: true },
      });
      if (oldestNews) {
        await prisma.news.delete({ where: { id: oldestNews.id } });
      }
    }

    // Auto-generate SEO fields
    const autoReadingTime = readingTime || calculateReadingTime(normalizedContent);
    const autoSeoTitle = seoTitle || generateSeoTitle(normalizedTitle, 'NMK Design');
    const autoSeoDescription = seoDescription || generateSeoDescription(normalizedExcerpt || normalizedContent);
    const autoThumbnailAlt = thumbnailAlt || generateThumbnailAlt(normalizedTitle);
    const autoStructuredData = structuredData || generateArticleSchema({
      title: normalizedTitle,
      excerpt: normalizedExcerpt,
      content: normalizedContent,
      author: author || 'Admin',
      publishedAt: publishedAt ? new Date(publishedAt) : undefined,
      thumbnailUrl,
    });

    const article = await prisma.news.create({
      data: {
        title: normalizedTitle,
        slug,
        excerpt: normalizedExcerpt,
        content: normalizedContent,
        thumbnailUrl,
        author: author || 'Admin',
        status: status || 'DRAFT',
        isFeatured: isFeatured || false,
        publishedAt: publishedAt ? new Date(publishedAt) : undefined,
        categoryId: categoryId ? parseInt(categoryId) : null,
        projectId: projectId && projectId !== 0 ? parseInt(projectId) : null,
        viewCount: 0,
        seoTitle: autoSeoTitle,
        seoDescription: autoSeoDescription,
        thumbnailAlt: autoThumbnailAlt,
        structuredData: autoStructuredData,
        readingTime: autoReadingTime,
      },
    });

    revalidatePath('/news');
    revalidatePath('/admin/news');
    revalidatePath('/');

    return NextResponse.json(article, { status: 201 });
  } catch (error: any) {
    console.error('Error creating news:', error);
    // Check for Prisma unique constraint error
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Slug đã tồn tại, vui lòng chọn slug khác' }, { status: 400 });
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ 
      error: 'Lỗi tạo tin tức',
      details: errorMessage 
    }, { status: 500 });
  }
}
