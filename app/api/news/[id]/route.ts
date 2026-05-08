import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { calculateReadingTime, generateSeoTitle, generateSeoDescription, generateThumbnailAlt, normalizeText } from '@/lib/seo-utils';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const article = await prisma.news.findUnique({
      where: { id: parseInt(id) },
      include: {
        category: true,
        project: {
          select: {
            id: true,
            title: true,
            slug: true,
          },
        },
      },
    });

    if (!article) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(article);
  } catch (error) {
    console.error('Error fetching news:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const newsId = parseInt(id);
    const body = await request.json();
    const {
      title,
      slug,
      excerpt,
      content,
      thumbnailUrl,
      publishedAt,
      categoryId,
      projectId,
      status,
      seoTitle,
      seoDescription,
      thumbnailAlt,
      structuredData,
      readingTime,
    } = body;

    // Validate news exists
    const existingNews = await prisma.news.findUnique({
      where: { id: newsId },
    });

    if (!existingNews) {
      return NextResponse.json({ error: 'News not found' }, { status: 404 });
    }

    console.log(`[UPDATE NEWS ${newsId}] Starting update...`);

    const updateData: any = {};
    
    // Normalize text fields to handle special Unicode characters
    if (title !== undefined) updateData.title = normalizeText(title);
    if (slug !== undefined) updateData.slug = slug;
    if (excerpt !== undefined) updateData.excerpt = excerpt ? normalizeText(excerpt) : null;
    if (content !== undefined) {
      updateData.content = normalizeText(content);
      // Auto-calculate reading time if content changes and readingTime not provided
      if (readingTime === undefined) {
        updateData.readingTime = calculateReadingTime(updateData.content);
      }
    }
    if (thumbnailUrl !== undefined) updateData.thumbnailUrl = thumbnailUrl;
    if (publishedAt !== undefined) updateData.publishedAt = new Date(publishedAt);
    if (categoryId !== undefined) updateData.categoryId = parseInt(categoryId);
    if (projectId !== undefined) updateData.projectId = projectId && projectId !== 0 ? parseInt(projectId) : null;
    if (status !== undefined) updateData.status = status;
    
    // Auto-generate SEO if not provided
    if (seoTitle === undefined && title !== undefined) {
      updateData.seoTitle = generateSeoTitle(updateData.title, 'NMK Design');
    } else if (seoTitle !== undefined) {
      updateData.seoTitle = seoTitle || null;
    }
    
    if (seoDescription === undefined && (excerpt !== undefined || content !== undefined)) {
      const descSource = updateData.excerpt || updateData.content || excerpt || content || '';
      updateData.seoDescription = generateSeoDescription(descSource);
    } else if (seoDescription !== undefined) {
      updateData.seoDescription = seoDescription || null;
    }
    
    if (thumbnailAlt === undefined && title !== undefined) {
      updateData.thumbnailAlt = generateThumbnailAlt(updateData.title);
    } else if (thumbnailAlt !== undefined) {
      updateData.thumbnailAlt = thumbnailAlt || null;
    }
    
    if (structuredData !== undefined) updateData.structuredData = structuredData || null;
    if (readingTime !== undefined) updateData.readingTime = readingTime;

    const article = await prisma.news.update({
      where: { id: newsId },
      data: updateData,
    });

    console.log(`[UPDATE NEWS ${newsId}] Updated successfully`);

    revalidatePath('/news');
    revalidatePath('/admin/news');
    revalidatePath(`/news/${article.slug}`);
    revalidatePath('/');

    return NextResponse.json(article);
  } catch (error: any) {
    console.error('[UPDATE NEWS ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
      stack: error?.stack,
    });
    
    let errorMessage = 'Failed to update news';
    if (error?.code === 'P2002') {
      errorMessage = 'Duplicate slug - Please use a different slug';
    } else if (error?.code === 'P2025') {
      errorMessage = 'News not found';
    } else if (error?.message) {
      errorMessage = error.message;
    }
    
    return NextResponse.json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error?.message : undefined 
    }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const newsId = parseInt(id);

    // Check if the record exists first
    const existingNews = await prisma.news.findUnique({
      where: { id: newsId },
    });

    if (!existingNews) {
      return NextResponse.json({ error: 'News not found' }, { status: 404 });
    }

    await prisma.news.delete({
      where: { id: newsId },
    });

    revalidatePath('/news');
    revalidatePath('/admin/news');
    revalidatePath(`/news/${existingNews.slug}`);
    revalidatePath('/');

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[DELETE NEWS ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
    });
    
    let errorMessage = 'Failed to delete news';
    if (error?.code === 'P2025') {
      errorMessage = 'News not found';
    } else if (error?.message) {
      errorMessage = error.message;
    }
    
    return NextResponse.json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error?.message : undefined 
    }, { status: 500 });
  }
}
