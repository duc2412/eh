import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { 
  generateSeoTitle, 
  generateSeoDescription, 
  generateThumbnailAlt, 
  generateProjectSchema,
  generateImageAlt 
} from '@/lib/seo-utils';

export const revalidate = 1800; 

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit');
    const forAdmin = searchParams.get('admin') === 'true';
    
    const projects = await prisma.project.findMany({
      where: forAdmin ? {} : { status: 'PUBLISHED' },
      orderBy: [
        { isFeatured: 'desc' },
        { createdAt: 'desc' },
      ],
      select: {
        id: true,
        title: true,
        slug: true,
        categoryId: true,
        interiorStyleId: true,
        architectureTypeId: true,
        description: true,
        investor: true,
        location: true,
        area: true,
        completedDate: true,
        thumbnailUrl: true,
        isFeatured: true,
        viewCount: true,
        publishedAt: true,
        status: forAdmin,
        category: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        interiorStyle: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        architectureType: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
        images: {
          select: {
            id: true,
            imageUrl: true,
            caption: true,
            order: true,
          },
          orderBy: { order: 'asc' },
          take: 5,
        },
        sections: forAdmin ? {
          select: {
            id: true,
            title: true,
            description: true,
            imageUrl: true,
            order: true,
          },
          orderBy: { order: 'asc' },
        } : false,
      },
      take: limit ? parseInt(limit) : undefined,
    }) as any[];
    
    if (forAdmin) {
      const transformedForAdmin = projects.map(project => ({
        ...project,
        name: project.title,
        imageUrls: project.images.map((img: any) => img.imageUrl),
      }));
      const response = NextResponse.json(transformedForAdmin);
      response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
      return response;
    }
    
    const transformedProjects = projects.map(project => ({
      ...project,
      thumbnail: project.thumbnailUrl,
      completedDate: project.completedDate.toISOString(),
      images: project.images.map((img: any) => img.imageUrl),
    }));
    
    const response = NextResponse.json(transformedProjects);
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=7200');
    return response;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/projects - Start');
    
    const session = await getServerSession(authOptions);
    console.log('Session check:', { hasSession: !!session });
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    console.log('Request body keys:', Object.keys(body));
    
    const {
      title,
      slug,
      description,
      content,
      investor,
      location,
      area,
      completedDate,
      thumbnailUrl,
      categoryId,
      interiorStyleId,
      architectureTypeId,
      status,
      isFeatured,
      sections = [],
      seoTitle,
      seoDescription,
      thumbnailAlt,
      structuredData,
    } = body;

    if (!title?.trim()) {
      return NextResponse.json({ error: 'Tiêu đề không được để trống' }, { status: 400 });
    }
    if (!slug?.trim()) {
      return NextResponse.json({ error: 'Slug không được để trống' }, { status: 400 });
    }
    if (!thumbnailUrl?.trim()) {
      console.error('Missing thumbnailUrl in request');
      return NextResponse.json({ error: 'Ảnh đại diện không được để trống' }, { status: 400 });
    }
    if (!location?.trim()) {
      return NextResponse.json({ error: 'Địa điểm không được để trống' }, { status: 400 });
    }

    const projectCount = await prisma.project.count();
    if (projectCount >= 50) {
      const oldestProject = await prisma.project.findFirst({
        orderBy: { createdAt: 'asc' },
        select: { id: true },
      });
      if (oldestProject) {
        await prisma.projectImage.deleteMany({ where: { projectId: oldestProject.id } });
        await prisma.project.delete({ where: { id: oldestProject.id } });
      }
    }

    // Auto-generate SEO fields
    const autoSeoTitle = seoTitle || generateSeoTitle(title, 'NMK Design');
    const autoSeoDescription = seoDescription || generateSeoDescription(description || '');
    const autoThumbnailAlt = thumbnailAlt || generateThumbnailAlt(title, location);
    const autoStructuredData = structuredData || generateProjectSchema({
      title,
      description: description || '',
      location,
      area: area ? parseFloat(area) : undefined,
      thumbnailUrl,
      completedDate: completedDate ? new Date(completedDate) : new Date(),
    });

    const project = await prisma.project.create({
      data: {
        title,
        slug,
        description: description || '',
        content: content || null,
        investor: investor || '',
        location,
        area: area ? parseFloat(area) : null,
        completedDate: completedDate ? new Date(completedDate) : new Date(),
        thumbnailUrl,
        categoryId: categoryId ? parseInt(categoryId) : null,
        interiorStyleId: interiorStyleId ? parseInt(interiorStyleId) : null,
        architectureTypeId: architectureTypeId ? parseInt(architectureTypeId) : null,
        status: status || 'DRAFT',
        isFeatured: isFeatured || false,
        viewCount: 0,
        seoTitle: autoSeoTitle,
        seoDescription: autoSeoDescription,
        thumbnailAlt: autoThumbnailAlt,
        structuredData: autoStructuredData,
        sections: {
          create: sections.map((s: any, i: number) => ({
            title: s.title,
            description: s.description,
            imageUrl: s.imageUrl,
            imageAlt: s.imageAlt || generateImageAlt(s.title || title, `Phần ${i + 1}`),
            order: i,
          })),
        },
      },
    });

    console.log('Project created successfully:', project.id);
    
    revalidatePath('/projects');
    revalidatePath('/admin/projects');
    revalidatePath('/construction');
    revalidatePath('/furniture');
    revalidatePath('/');
    
    return NextResponse.json(project, { status: 201 });
  } catch (error: any) {
    console.error('Error creating project:', error);
    if (error.code === 'P2002') {
      return NextResponse.json({ error: 'Slug đã tồn tại, vui lòng chọn slug khác' }, { status: 400 });
    }
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const errorStack = error instanceof Error ? error.stack : '';
    console.error('Error details:', { message: errorMessage, stack: errorStack });
    return NextResponse.json({ 
      error: 'Lỗi tạo dự án', 
      details: errorMessage,
      stack: process.env.NODE_ENV === 'development' ? errorStack : undefined 
    }, { status: 500 });
  }
}
