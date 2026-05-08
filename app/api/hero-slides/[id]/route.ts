import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

// GET - Get single hero slide
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const slide = await prisma.heroSlide.findUnique({
      where: { id: parseInt(id) },
    });

    if (!slide) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(slide);
  } catch (error) {
    console.error('Error fetching hero slide:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

// PUT - Update hero slide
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
    const body = await request.json();
    const { title, subtitle, description, imageUrl, videoUrl, page, order, isActive, imageAlt, videoTitle } = body;

    const slideId = parseInt(id);
    const targetPage = page || 'home';
    
    // Get current slide to check page change
    const currentSlide = await prisma.heroSlide.findUnique({
      where: { id: slideId },
    });

    if (!currentSlide) {
      return NextResponse.json({ error: 'Slide không tồn tại' }, { status: 404 });
    }

    // If changing to non-home page, check if that page already has a slide
    if (targetPage !== 'home' && targetPage !== currentSlide.page) {
      const existingSlideCount = await prisma.heroSlide.count({
        where: { 
          page: targetPage,
          id: { not: slideId } // Exclude current slide
        }
      });
      
      if (existingSlideCount >= 1) {
        return NextResponse.json(
          { error: `Trang "${targetPage}" chỉ được phép có 1 ảnh/video duy nhất.` }, 
          { status: 400 }
        );
      }
    }

    console.log(`[UPDATE HERO SLIDE ${slideId}] Starting update...`);

    const slide = await prisma.heroSlide.update({
      where: { id: slideId },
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
        imageAlt: imageAlt?.trim() || null,
        videoTitle: videoTitle?.trim() || null,
      },
    });

    console.log(`[UPDATE HERO SLIDE ${slideId}] Updated successfully`);

    revalidatePath('/');
    revalidatePath('/admin/hero-slides');
    revalidatePath(`/${targetPage}`);
    if (currentSlide.page !== targetPage) {
      revalidatePath(`/${currentSlide.page}`);
    }

    return NextResponse.json(slide);
  } catch (error: any) {
    console.error('[UPDATE HERO SLIDE ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
      stack: error?.stack,
    });
    
    let errorMessage = 'Failed to update hero slide';
    if (error?.code === 'P2025') {
      errorMessage = 'Hero slide not found';
    } else if (error?.message) {
      errorMessage = error.message;
    }
    
    return NextResponse.json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error?.message : undefined 
    }, { status: 500 });
  }
}

// DELETE - Delete hero slide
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
    const slideId = parseInt(id);

    // Check if the record exists first
    const existingSlide = await prisma.heroSlide.findUnique({
      where: { id: slideId },
    });

    if (!existingSlide) {
      return NextResponse.json({ error: 'Hero slide not found' }, { status: 404 });
    }

    await prisma.heroSlide.delete({
      where: { id: slideId },
    });

    revalidatePath('/');
    revalidatePath('/admin/hero-slides');
    revalidatePath(`/${existingSlide.page}`);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[DELETE HERO SLIDE ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
    });
    
    let errorMessage = 'Failed to delete hero slide';
    if (error?.code === 'P2025') {
      errorMessage = 'Hero slide not found';
    } else if (error?.message) {
      errorMessage = error.message;
    }
    
    return NextResponse.json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error?.message : undefined 
    }, { status: 500 });
  }
}
