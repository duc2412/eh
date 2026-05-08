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
    const type = await prisma.architectureType.findUnique({
      where: { id: parseInt(id) },
    });

    if (!type) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(type);
  } catch (error) {
    console.error('Error fetching architecture type:', error);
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

    const currentType = await prisma.architectureType.findUnique({
      where: { id: parseInt(id) },
    });

    if (!currentType) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const newOrder = order || 0;
    const oldOrder = currentType.order;

    // Nếu thay đổi thứ tự, hoán đổi với mục có thứ tự đích
    if (newOrder !== oldOrder) {
      // Tìm mục đang có thứ tự mới (nếu có)
      const existingType = await prisma.architectureType.findFirst({
        where: {
          id: { not: parseInt(id) },
          order: newOrder,
        },
      });

      // Nếu có mục khác đang ở vị trí đó, hoán đổi với nó
      if (existingType) {
        await prisma.architectureType.update({
          where: { id: existingType.id },
          data: { order: oldOrder },
        });
      }
    }

    console.log(`[UPDATE ARCHITECTURE TYPE ${id}] Starting update...`);

    const type = await prisma.architectureType.update({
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

    console.log(`[UPDATE ARCHITECTURE TYPE ${id}] Updated successfully`);

    revalidatePath('/admin/architecture-types');
    revalidatePath('/construction');
    revalidatePath('/furniture');

    return NextResponse.json(type);
  } catch (error: any) {
    console.error('[UPDATE ARCHITECTURE TYPE ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
      stack: error?.stack,
    });
    
    let errorMessage = 'Failed to update architecture type';
    if (error?.code === 'P2002') {
      errorMessage = 'Duplicate slug - Please use a different slug';
    } else if (error?.code === 'P2025') {
      errorMessage = 'Architecture type not found';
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
    const typeId = parseInt(id);

    // Check if the record exists first
    const existingType = await prisma.architectureType.findUnique({
      where: { id: typeId },
    });

    if (!existingType) {
      return NextResponse.json({ error: 'Architecture type not found' }, { status: 404 });
    }

    await prisma.architectureType.delete({
      where: { id: typeId },
    });

    revalidatePath('/admin/architecture-types');
    revalidatePath('/construction');
    revalidatePath('/furniture');

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('[DELETE ARCHITECTURE TYPE ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
    });
    
    let errorMessage = 'Failed to delete architecture type';
    if (error?.code === 'P2003') {
      errorMessage = 'Cannot delete - Architecture type is being used by projects';
    } else if (error?.code === 'P2025') {
      errorMessage = 'Architecture type not found';
    } else if (error?.message) {
      errorMessage = error.message;
    }
    
    return NextResponse.json({ 
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error?.message : undefined 
    }, { status: 500 });
  }
}
