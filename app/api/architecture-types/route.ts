import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { generateSeoTitle, generateSeoDescription, generateImageAlt } from '@/lib/seo-utils';

export const revalidate = 1800; // Revalidate every 30 minutes 

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const forAdmin = searchParams.get('admin') === 'true';
    
    const types = await prisma.architectureType.findMany({
      where: forAdmin ? {} : { isActive: true },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        imageUrl: true,
        imageAlt: true,
        seoTitle: true,
        seoDescription: true,
        order: true,
        isActive: true,
      },
      orderBy: { order: 'asc' },
    });
    
    // Admin gets raw data, public gets transformed
    if (forAdmin) {
      const response = NextResponse.json(types);
      response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
      return response;
    }
    
    const transformedTypes = types.map(type => ({
      id: type.id,
      name: type.name,
      slug: type.slug,
      image: type.imageUrl,
      order: type.order,
    }));
    
    const response = NextResponse.json(transformedTypes);
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=7200');
    return response;
  } catch (error) {
    console.error('Error fetching architecture types:', error);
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
    const { name, slug, description, imageUrl, imageAlt, seoTitle, seoDescription, order, isActive } = body;

    // Validate required fields
    if (!name?.trim()) {
      return NextResponse.json({ error: 'Tên kiểu kiến trúc không được để trống' }, { status: 400 });
    }
    if (!slug?.trim()) {
      return NextResponse.json({ error: 'Slug không được để trống' }, { status: 400 });
    }
    if (!imageUrl?.trim()) {
      return NextResponse.json({ error: 'Ảnh không được để trống' }, { status: 400 });
    }

    // Auto-generate SEO fields
    const autoSeoTitle = seoTitle || generateSeoTitle(name, 'Kiến trúc');
    const autoSeoDescription = seoDescription || generateSeoDescription(description || `Kiểu kiến trúc ${name}`);
    const autoImageAlt = imageAlt || generateImageAlt(name, 'Kiến trúc');

    const type = await prisma.architectureType.create({
      data: {
        name,
        slug,
        description: description || null,
        imageUrl,
        imageAlt: autoImageAlt,
        seoTitle: autoSeoTitle,
        seoDescription: autoSeoDescription,
        order: order || 0,
        isActive: isActive !== undefined ? isActive : true,
      },
    });

    revalidatePath('/admin/architecture-types');
    revalidatePath('/construction');
    revalidatePath('/furniture');

    return NextResponse.json(type, { status: 201 });
  } catch (error: any) {
    console.error('Error creating architecture type:', error);
    // Check for Prisma unique constraint error
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Slug đã tồn tại, vui lòng chọn slug khác' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Lỗi tạo kiểu kiến trúc' }, { status: 500 });
  }
}
