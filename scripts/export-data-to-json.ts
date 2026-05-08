import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DIRECT_URL || process.env.DATABASE_URL
    }
  }
});

async function exportAllData() {
  try {
    console.log('🚀 Bắt đầu xuất dữ liệu từ database...\n');

    const data = {
      exportDate: new Date().toISOString(),
      database: 'postgres',
      tables: {
        // Settings & Configuration
        settings: await prisma.setting.findMany(),
        companyInfo: await prisma.companyInfo.findMany(),
        
        // Hero Slides
        heroSlides: await prisma.heroSlide.findMany({
          orderBy: { order: 'asc' }
        }),
        
        // Interior Styles
        interiorStyles: await prisma.interiorStyle.findMany({
          orderBy: { order: 'asc' }
        }),
        
        // Architecture Types
        architectureTypes: await prisma.architectureType.findMany({
          orderBy: { order: 'asc' }
        }),
        
        // Project Categories
        projectCategories: await prisma.projectCategory.findMany({
          orderBy: { order: 'asc' }
        }),
        
        // Projects
        projects: await prisma.project.findMany({
          include: {
            category: true,
            interiorStyle: true,
            architectureType: true,
          },
          orderBy: { createdAt: 'desc' }
        }),
        
        // News Categories
        newsCategories: await prisma.newsCategory.findMany({
          orderBy: { order: 'asc' }
        }),
        
        // News
        news: await prisma.news.findMany({
          include: {
            category: true,
          },
          orderBy: { publishedAt: 'desc' }
        }),
        
        // Users
        users: await prisma.user.findMany({
          select: {
            id: true,
            username: true,
            email: true,
            role: true,
            createdAt: true,
            updatedAt: true,
            // Không xuất password
          }
        }),
      }
    };

    // Đếm số lượng records
    const counts = {
      settings: data.tables.settings.length,
      companyInfo: data.tables.companyInfo.length,
      heroSlides: data.tables.heroSlides.length,
      interiorStyles: data.tables.interiorStyles.length,
      architectureTypes: data.tables.architectureTypes.length,
      projectCategories: data.tables.projectCategories.length,
      projects: data.tables.projects.length,
      newsCategories: data.tables.newsCategories.length,
      news: data.tables.news.length,
      users: data.tables.users.length,
    };

    console.log('📊 Số lượng records xuất được:');
    Object.entries(counts).forEach(([table, count]) => {
      console.log(`   ${table}: ${count} records`);
    });
    console.log(`\n📈 Tổng cộng: ${Object.values(counts).reduce((a, b) => a + b, 0)} records\n`);

    // Tạo tên file với timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    const filename = `database_export_${timestamp}.json`;
    const filepath = path.join(process.cwd(), filename);

    // Lưu file
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2), 'utf-8');

    console.log('✅ Xuất dữ liệu thành công!');
    console.log(`📁 File được lưu tại: ${filename}\n`);

    // Hiển thị kích thước file
    const stats = fs.statSync(filepath);
    const fileSizeInMB = (stats.size / (1024 * 1024)).toFixed(2);
    console.log(`📦 Kích thước file: ${fileSizeInMB} MB`);

  } catch (error) {
    console.error('❌ Lỗi khi xuất dữ liệu:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

exportAllData();
