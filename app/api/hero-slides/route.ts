import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { generateImageAlt } from '@/lib/seo-utils';

// GET - Get all hero slides
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const forAdmin = searchParams.get('admin') === 'true';
    const page = searchParams.get('page') || undefined;
    
    const slides = await prisma.heroSlide.findMany({
      where: {
        ...(forAdmin ? {} : { isActive: true }),
        ...(page ? { page } : {}),
      },
      orderBy: { order: 'asc' },
    });
    
    const response = NextResponse.json(slides);
    response.headers.set('Cache-Control', forAdmin ? 'no-cache' : 'public, s-maxage=3600, stale-while-revalidate=7200');
    return response;
  } catch (error) {
    console.error('Error fetching hero slides:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

// POST - Create new hero slide
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, subtitle, description, imageUrl, videoUrl, page, order, isActive, imageAlt, videoTitle } = body;

    // Validate required fields - only image or video is required
    if (!imageUrl?.trim() && !videoUrl?.trim()) {
      return NextResponse.json({ error: 'Phải có ít nhất ảnh hoặc video' }, { status: 400 });
    }

    const targetPage = page || 'home';

    // For non-home pages, only allow 1 slide
    if (targetPage !== 'home') {
      const existingSlideCount = await prisma.heroSlide.count({
        where: { page: targetPage }
      });
      
      if (existingSlideCount >= 1) {
        return NextResponse.json(
          { error: `Trang "${targetPage}" chỉ được phép có 1 ảnh/video duy nhất. Vui lòng xóa slide hiện tại trước khi thêm mới.` }, 
          { status: 400 }
        );
      }
    } else {
      // For home page, limit to 5 slides
      const homeSlideCount = await prisma.heroSlide.count({
        where: { page: 'home' }
      });
      
      if (homeSlideCount >= 5) {
        return NextResponse.json(
          { error: 'Trang chủ chỉ được phép có tối đa 5 slides. Vui lòng xóa slide cũ trước khi thêm mới.' }, 
          { status: 400 }
        );
      }
    }

    // Auto-generate SEO fields
    const autoImageAlt = imageAlt || generateImageAlt(title || 'Hero image', page);
    const autoVideoTitle = videoTitle || title || `Video ${page}`;

    const slide = await prisma.heroSlide.create({
      data: {
        title: title?.trim() || null,
        subtitle: subtitle?.trim() || null,
        description: description?.trim() || null,
        imageUrl: imageUrl?.trim() || '',
        videoUrl: videoUrl?.trim() || null,
        page: targetPage,
        // Only use order for home page, others always 0
        order: targetPage === 'home' ? (order || 0) : 0,
        isActive: isActive !== undefined ? isActive : true,
        imageAlt: autoImageAlt,
        videoTitle: autoVideoTitle,
      },
    });

    revalidatePath('/');
    revalidatePath('/admin/hero-slides');
    revalidatePath(`/${targetPage}`);

    return NextResponse.json(slide, { status: 201 });
  } catch (error: any) {
    console.error('Error creating hero slide:', error);
    // Check for Prisma unique constraint error
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Slide đã tồn tại' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Lỗi tạo hero slide' }, { status: 500 });
  }
}
