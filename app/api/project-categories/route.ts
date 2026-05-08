import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { generateSeoTitle, generateSeoDescription } from '@/lib/seo-utils';

export const revalidate = 1800; // Revalidate every 30 minutes

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const forAdmin = searchParams.get('admin') === 'true';
    
    const categories = await prisma.projectCategory.findMany({
      where: forAdmin ? {} : { isActive: true },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        icon: true,
        order: true,
        isActive: true,
      },
      orderBy: { order: 'asc' },
    });
    
    const response = NextResponse.json(categories);
    response.headers.set('Cache-Control', forAdmin ? 'no-cache' : 'public, s-maxage=3600, stale-while-revalidate=7200');
    return response;
  } catch (error) {
    console.error('Error fetching project categories:', error);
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
    const { name, slug, description, seoTitle, seoDescription, order, isActive } = body;

    // Validate required fields
    if (!name?.trim()) {
      return NextResponse.json({ error: 'Tên danh mục không được để trống' }, { status: 400 });
    }
    if (!slug?.trim()) {
      return NextResponse.json({ error: 'Slug không được để trống' }, { status: 400 });
    }

    // Check if we have reached the limit (20 categories)
    const categoryCount = await prisma.projectCategory.count();
    if (categoryCount >= 20) {
      // Delete the oldest category (but check if it has projects first)
      const oldestCategory = await prisma.projectCategory.findFirst({
        orderBy: { createdAt: 'asc' },
        select: { id: true },
      });
      if (oldestCategory) {
        // Set categoryId to null for all projects in this category before deleting
        await prisma.project.updateMany({
          where: { categoryId: oldestCategory.id },
          data: { categoryId: null },
        });
        await prisma.projectCategory.delete({ where: { id: oldestCategory.id } });
      }
    }

    // Auto-generate SEO fields
    const autoSeoTitle = seoTitle || generateSeoTitle(name, 'Danh mục dự án');
    const autoSeoDescription = seoDescription || generateSeoDescription(description || `Danh mục dự án ${name}`);

    const category = await prisma.projectCategory.create({
      data: {
        name,
        slug,
        description: description || null,
        seoTitle: autoSeoTitle,
        seoDescription: autoSeoDescription,
        order: order || 0,
        isActive: isActive !== undefined ? isActive : true,
      },
    });

    revalidatePath('/admin/project-categories');
    revalidatePath('/projects');

    return NextResponse.json(category, { status: 201 });
  } catch (error: any) {
    console.error('Error creating project category:', error);
    // Check for Prisma unique constraint error
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Slug đã tồn tại, vui lòng chọn slug khác' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Lỗi tạo danh mục dự án' }, { status: 500 });
  }
}
