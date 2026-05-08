import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  try {
    // Đọc file JSON
    const jsonPath = path.join(process.cwd(), 'SEO-articles.json');
    const jsonData = fs.readFileSync(jsonPath, 'utf-8');
    const articles = JSON.parse(jsonData);

    console.log(`Bắt đầu import ${articles.length} bài viết...`);

    let successCount = 0;
    let errorCount = 0;

    for (const article of articles) {
      try {
        // Kiểm tra xem bài viết đã tồn tại chưa
        const existing = await prisma.news.findUnique({
          where: { slug: article.slug }
        });

        if (existing) {
          // Cập nhật nếu đã tồn tại
          await prisma.news.update({
            where: { slug: article.slug },
            data: {
              title: article.title,
              categoryId: article.categoryId,
              excerpt: article.excerpt,
              content: article.content,
              thumbnailUrl: article.thumbnailUrl,
              author: article.author,
              status: article.status as any,
              isFeatured: article.isFeatured,
              seoTitle: article.seoTitle,
              seoDescription: article.seoDescription,
              thumbnailAlt: article.thumbnailAlt,
              readingTime: article.readingTime,
              publishedAt: article.status === 'PUBLISHED' ? new Date() : null,
            }
          });
          console.log(`✅ Đã cập nhật: ${article.title}`);
        } else {
          // Tạo mới nếu chưa tồn tại
          await prisma.news.create({
            data: {
              title: article.title,
              slug: article.slug,
              categoryId: article.categoryId,
              excerpt: article.excerpt,
              content: article.content,
              thumbnailUrl: article.thumbnailUrl,
              author: article.author,
              status: article.status as any,
              isFeatured: article.isFeatured,
              seoTitle: article.seoTitle,
              seoDescription: article.seoDescription,
              thumbnailAlt: article.thumbnailAlt,
              readingTime: article.readingTime,
              publishedAt: article.status === 'PUBLISHED' ? new Date() : null,
            }
          });
          console.log(`✅ Đã tạo mới: ${article.title}`);
        }
        
        successCount++;
      } catch (error: any) {
        console.error(`❌ Lỗi khi xử lý "${article.title}":`, error.message);
        errorCount++;
      }
    }

    console.log('\n=== KẾT QUẢ IMPORT ===');
    console.log(`✅ Thành công: ${successCount}/${articles.length}`);
    console.log(`❌ Lỗi: ${errorCount}/${articles.length}`);
    
  } catch (error) {
    console.error('Lỗi:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
