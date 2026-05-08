import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { generateSeoTitle, generateSeoDescription, generateThumbnailAlt, generateImageAlt } from '@/lib/seo-utils';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const project = await prisma.project.findUnique({
      where: { id: parseInt(id) },
      include: {
        category: true,
        sections: {
          orderBy: { order: 'asc' },
        },
      },
    });

    if (!project) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return NextResponse.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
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
    const projectId = parseInt(id);
    const body = await request.json();
    const {
      name,
      slug,
      description,
      investor,
      location,
      area,
      completedDate,
      thumbnailUrl,
      sections = [],
      categoryId,
      status,
      seoTitle,
      seoDescription,
      thumbnailAlt,
      structuredData,
    } = body;

    const existingProject = await prisma.project.findUnique({
      where: { id: projectId },
      include: { sections: true },
    });

    if (!existingProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    // Validate sections
    if (sections && Array.isArray(sections)) {
      if (sections.length > 15) {
        return NextResponse.json({ error: 'Maximum 15 sections allowed' }, { status: 400 });
      }

      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (!section.title || !section.title.trim()) {
          return NextResponse.json({ error: `Section ${i + 1}: Title is required` }, { status: 400 });
        }
        if (!section.description || !section.description.trim()) {
          return NextResponse.json({ error: `Section ${i + 1}: Description is required` }, { status: 400 });
        }
        if (!section.imageUrl || !section.imageUrl.trim()) {
          return NextResponse.json({ error: `Section ${i + 1}: Image is required` }, { status: 400 });
        }
      }
    }

    const updateData: any = {};
    
    if (name !== undefined) updateData.title = name;
    if (slug !== undefined) updateData.slug = slug;
    if (description !== undefined) updateData.description = description || null;
    if (investor !== undefined) updateData.investor = investor || null;
    if (location !== undefined) updateData.location = location || null;
    if (area !== undefined) updateData.area = parseFloat(area);
    if (completedDate !== undefined) updateData.completedDate = new Date(completedDate);
    if (thumbnailUrl !== undefined) updateData.thumbnailUrl = thumbnailUrl;
    if (categoryId !== undefined) updateData.categoryId = parseInt(categoryId);
    if (status !== undefined) updateData.status = status;
    
    // Auto-generate SEO if not provided
    if (seoTitle === undefined && name !== undefined) {
      updateData.seoTitle = generateSeoTitle(name, 'NMK Design');
    } else if (seoTitle !== undefined) {
      updateData.seoTitle = seoTitle || null;
    }
    
    if (seoDescription === undefined && description !== undefined) {
      updateData.seoDescription = generateSeoDescription(description);
    } else if (seoDescription !== undefined) {
      updateData.seoDescription = seoDescription || null;
    }
    
    if (thumbnailAlt === undefined && name !== undefined) {
      updateData.thumbnailAlt = generateThumbnailAlt(name, location);
    } else if (thumbnailAlt !== undefined) {
      updateData.thumbnailAlt = thumbnailAlt || null;
    }
    
    if (structuredData !== undefined) updateData.structuredData = structuredData || null;

    // Delete old sections only if new sections are provided
    console.log(`[UPDATE PROJECT ${projectId}] Deleting ${existingProject.sections.length} existing sections...`);
    await prisma.projectSection.deleteMany({
      where: { projectId },
    });
    console.log(`[UPDATE PROJECT ${projectId}] Deleted sections successfully`);

    // Create new sections
    console.log(`[UPDATE PROJECT ${projectId}] Creating ${sections.length} new sections...`);
    const project = await prisma.project.update({
      where: { id: projectId },
      data: {
        ...updateData,
        sections: {
          create: sections.map((s: any, i: number) => ({
            title: s.title,
            description: s.description,
            imageUrl: s.imageUrl,
            imageAlt: s.imageAlt || generateImageAlt(s.title || name || 'Project', `Phần ${i + 1}`),
            order: i,
          })),
        },
      },
      include: {
        sections: {
          orderBy: { order: 'asc' },
        },
      },
    });

    console.log(`[UPDATE PROJECT ${projectId}] Updated successfully with ${project.sections.length} sections`);

    revalidatePath('/projects');
    revalidatePath('/admin/projects');
    revalidatePath(`/projects/${project.slug}`);
    revalidatePath('/construction');
    revalidatePath('/furniture');
    revalidatePath('/');

    return NextResponse.json(project);
  } catch (error: any) {
    console.error('[UPDATE PROJECT ERROR] Full error details:', {
      message: error?.message,
      code: error?.code,
      meta: error?.meta,
      stack: error?.stack,
    });
    
    // Return specific error message
    let errorMessage = 'Failed to update project';
    if (error?.code === 'P2002') {
      errorMessage = 'Duplicate slug - Please use a different slug';
    } else if (error?.code === 'P2025') {
      errorMessage = 'Project not found';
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
    const projectId = parseInt(id);

    const existingProject = await prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!existingProject) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    await prisma.project.delete({
      where: { id: projectId },
    });

    revalidatePath('/projects');
    revalidatePath('/admin/projects');
    revalidatePath(`/projects/${existingProject.slug}`);
    revalidatePath('/construction');
    revalidatePath('/furniture');
    revalidatePath('/');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
