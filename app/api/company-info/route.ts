import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { generateSeoTitle, generateSeoDescription, generateOrganizationSchema } from '@/lib/seo-utils';

export const revalidate = 1800; // Revalidate every 30 minutes

export async function GET() {
  try {
    const settings = await prisma.companyInfo.findFirst();
    
    if (!settings) {
      return NextResponse.json({ error: 'Company info not found' }, { status: 404 });
    }

    // Transform to match CompanyInfo type
    const companyInfo = {
      name: settings.companyName,
      slogan: settings.companySlogan || '',
      description: settings.companyDescription || '',
      hotlines: settings.hotlines as string[],
      emails: settings.emails as string[],
      addresses: {
        main: settings.mainAddress,
        secondary: settings.secondaryAddress || '',
      },
      workingHours: settings.workingHours || '',
      website: settings.website || '',
      social: settings.socialLinks as {
        facebook?: string;
        youtube?: string;
        zalo?: string;
        tiktok?: string;
      },
      stats: {
        totalEmployees: settings.totalEmployees?.toString() || '0',
        totalEngineers: settings.totalEngineers?.toString() || '0',
        totalArchitects: settings.totalArchitects?.toString() || '0',
        totalProjects: settings.totalProjects?.toString() || '0',
      },
      thumbnail: settings.thumbnailUrl ? {
        url: settings.thumbnailUrl,
        alt: settings.thumbnailAlt || settings.companyName,
        title: settings.thumbnailTitle,
      } : undefined,
    };
    
    const response = NextResponse.json(companyInfo);
    response.headers.set('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=7200');
    return response;
  } catch (error) {
    console.error('Error fetching company info:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      companyName,
      companySlogan,
      companyDescription,
      hotlines,
      emails,
      mainAddress,
      secondaryAddress,
      workingHours,
      website,
      socialLinks,
      totalEmployees,
      totalEngineers,
      totalArchitects,
      totalProjects,
      thumbnailUrl,
      thumbnailAlt,
      thumbnailTitle,
      seoTitle,
      seoDescription,
      structuredData,
    } = body;

    // Auto-generate SEO fields
    const autoSeoTitle = seoTitle || generateSeoTitle(companyName);
    const autoSeoDescription = seoDescription || generateSeoDescription(companyDescription || companyName);
    const autoStructuredData = structuredData || generateOrganizationSchema({
      companyName,
      companyDescription,
      website,
      mainAddress,
      hotlines,
      emails,
      socialLinks,
    });

    // Check if company info already exists
    const existing = await prisma.companyInfo.findFirst();

    let info;
    if (existing) {
      // Update existing
      info = await prisma.companyInfo.update({
        where: { id: existing.id },
        data: {
          companyName,
          companySlogan: companySlogan || null,
          companyDescription: companyDescription || null,
          hotlines: hotlines || [],
          emails: emails || [],
          mainAddress: mainAddress || null,
          secondaryAddress: secondaryAddress || null,
          workingHours: workingHours || null,
          website: website || null,
          socialLinks: socialLinks || {},
          totalEmployees: totalEmployees || 0,
          totalEngineers: totalEngineers || 0,
          totalArchitects: totalArchitects || 0,
          totalProjects: totalProjects || 0,
          thumbnailUrl: thumbnailUrl || null,
          thumbnailAlt: thumbnailAlt || companyName,
          thumbnailTitle: thumbnailTitle || null,
          seoTitle: autoSeoTitle,
          seoDescription: autoSeoDescription,
          structuredData: autoStructuredData,
        },
      });
    } else {
      // Create new
      info = await prisma.companyInfo.create({
        data: {
          companyName,
          companySlogan: companySlogan || null,
          companyDescription: companyDescription || null,
          hotlines: hotlines || [],
          emails: emails || [],
          mainAddress: mainAddress || null,
          secondaryAddress: secondaryAddress || null,
          workingHours: workingHours || null,
          website: website || null,
          socialLinks: socialLinks || {},
          totalEmployees: totalEmployees || 0,
          totalEngineers: totalEngineers || 0,
          totalArchitects: totalArchitects || 0,
          totalProjects: totalProjects || 0,
          thumbnailUrl: thumbnailUrl || null,
          thumbnailAlt: thumbnailAlt || companyName,
          thumbnailTitle: thumbnailTitle || null,
          seoTitle: autoSeoTitle,
          seoDescription: autoSeoDescription,
          structuredData: autoStructuredData,
        },
      });
    }

    revalidatePath('/introduction');
    revalidatePath('/admin/company-info');
    revalidatePath('/contact');
    revalidatePath('/');

    return NextResponse.json(info);
  } catch (error) {
    console.error('Error updating company info:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}
