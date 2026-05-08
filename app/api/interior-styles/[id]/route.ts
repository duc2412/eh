import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const style = await prisma.interiorStyle.findUnique({
      where: { id: parseInt(id) },
    });

    if (!style) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(style);
  } catch (error) {
    console.error('Error fetching interior style:', error);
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
    const body = await request.json();
    const { name, slug, description, imageUrl, imageAlt, seoTitle, seoDescription, order, isActive } = body;

    const currentStyle = await prisma.interiorStyle.findUnique({
      where: { id: parseInt(id) },
    });

    if (!currentStyle) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const newOrder = order || 0;
    const oldOrder = currentStyle.order;

    // Nếu thay đổi thứ tự, hoán đổi với mục có thứ tự đích
    if (newOrder !== oldOrder) {
      // Tìm mục đang có thứ tự mới (nếu có)
      const existingStyle = await prisma.interiorStyle.findFirst({
        where: {
          id: { not: parseInt(id) },
          order: newOrder,
        },
      });

      // Nếu có mục khác đang ở vị trí đó, hoán đổi với nó
      if (existingStyle) {
        await prisma.interiorStyle.update({
          where: { id: existingStyle.id },
          data: { order: oldOrder },
        });
      }
    }

    console.log(`[UPDATE INTERIOR STYLE ${id}] Starting update...`);

    const style = await prisma.interiorStyle.update({
      where: { id: parseInt(id) },
      data: {
        name,
        slug,
        description: description || null,
        imageUrl,
        imageAlt: imageAlt || null,
        seoTitle: seoTitle || null,
        seoDescription: seoDescription || null,
        order: newOrder,
        isActive: isActive !== undefined ? isActive : true,
      },
    });

    console.log(`[UPDATE INTERIOR STYLE ${id}] Updated successfully`);

    revalidatePath('/admin/interior-styles');
    revalidatePath('/construction');
    revalidatePath('/furniture');

    return NextResponse.json(style);
  } catch (error: any) {
    console.error('[UPDATE INTERIOR STYLE ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
      stack: error?.stack,
    });
    
    let errorMessage = 'Failed to update interior style';
    if (error?.code === 'P2002') {
      errorMessage = 'Duplicate slug - Please use a different slug';
    } else if (error?.code === 'P2025') {
      errorMessage = 'Interior style not found';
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
    const styleId = parseInt(id);

    // Check if the record exists first
    const existingStyle = await prisma.interiorStyle.findUnique({
      where: { id: styleId },
    });

    if (!existingStyle) {
      return NextResponse.json({ error: 'Interior style not found' }, { status: 404 });
    }

    await prisma.interiorStyle.delete({
      where: { id: styleId },
    });

    revalidatePath('/admin/interior-styles');
    revalidatePath('/construction');
    revalidatePath('/furniture');

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[DELETE INTERIOR STYLE ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
    });
    
    let errorMessage = 'Failed to delete interior style';
    if (error?.code === 'P2003') {
      errorMessage = 'Cannot delete - Interior style is being used by projects';
    } else if (error?.code === 'P2025') {
      errorMessage = 'Interior style not found';
    } else if (error?.message) {
      errorMessage = error.message;
    }
    
    return NextResponse.json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error?.message : undefined 
    }, { status: 500 });
  }
}
