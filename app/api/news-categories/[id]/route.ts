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
    const category = await prisma.newsCategory.findUnique({
      where: { id: parseInt(id) },
    });

    if (!category) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(category);
  } catch (error) {
    console.error('Error fetching news category:', error);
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
    const { name, slug, description, seoTitle, seoDescription, order, isActive } = body;

    const currentCategory = await prisma.newsCategory.findUnique({
      where: { id: parseInt(id) },
    });

    if (!currentCategory) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const newOrder = order || 0;
    const oldOrder = currentCategory.order;

    // Nếu thay đổi thứ tự, hoán đổi với mục có thứ tự đích
    if (newOrder !== oldOrder) {
      // Tìm mục đang có thứ tự mới (nếu có)
      const existingCategory = await prisma.newsCategory.findFirst({
        where: {
          id: { not: parseInt(id) },
          order: newOrder,
        },
      });

      // Nếu có mục khác đang ở vị trí đó, hoán đổi với nó
      if (existingCategory) {
        await prisma.newsCategory.update({
          where: { id: existingCategory.id },
          data: { order: oldOrder },
        });
      }
    }

    const category = await prisma.newsCategory.update({
      where: { id: parseInt(id) },
      data: {
        name,
        slug,
        description: description || null,
        seoTitle: seoTitle || null,
        seoDescription: seoDescription || null,
        order: newOrder,
        isActive: isActive !== undefined ? isActive : true,
      },
    });

    revalidatePath('/admin/news-categories');
    revalidatePath('/news');

    return NextResponse.json(category);
  } catch (error) {
    console.error('Error updating news category:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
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
    const categoryId = parseInt(id);

    // Check if the record exists first
    const existingCategory = await prisma.newsCategory.findUnique({
      where: { id: categoryId },
    });

    if (!existingCategory) {
      return NextResponse.json({ error: 'News category not found' }, { status: 404 });
    }

    await prisma.newsCategory.delete({
      where: { id: categoryId },
    });

    revalidatePath('/admin/news-categories');
    revalidatePath('/news');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting news category:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
