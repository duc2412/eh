import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

// Sections mẫu cho project
const projectSections = [
  {
    title: "Kiến Trúc Mặt Tiền",
    description: "Mặt tiền hiện đại với kính Low-E cách nhiệt, nhôm Xingfa cao cấp, lam gỗ nhựa composite. Thiết kế tối giản nhưng sang trọng, tạo ấn tượng mạnh cho khu phố.",
    imageUrl: "/images/page/image-not-found.jpg",
    imageAlt: "Mặt tiền nhà phố hiện đại",
    order: 1
  },
  {
    title: "Không Gian Phòng Khách",
    description: "Phòng khách rộng 25m² với bộ sofa da Nhật Bản, TV Samsung 65 inch QLED, điều hòa âm trần Daikin inverter. Ánh sáng tự nhiên từ giếng trời tạo không gian thoáng đãng.",
    imageUrl: "/images/page/image-not-found.jpg",
    imageAlt: "Phòng khách hiện đại sang trọng",
    order: 2
  },
  {
    title: "Bếp & Phòng Ăn",
    description: "Tủ bếp Acrylic cao cấp với bếp từ Bosch, máy hút mùi 90cm, máy rửa bát 14 bộ. Bàn ăn 6 chỗ tích hợp ánh sáng LED ấm cúng cho bữa cơm gia đình.",
    imageUrl: "/images/page/image-not-found.jpg",
    imageAlt: "Phòng bếp hiện đại tiện nghi",
    order: 3
  },
  {
    title: "Phòng Ngủ Master",
    description: "Phòng ngủ master 20m² với giường king size 1.8mx2m, tủ quần áo 3m, bàn trang điểm LED, WC trong phòng. Hệ thống ánh sáng đa cấp độ tạo không gian thư giãn.",
    imageUrl: "/images/page/image-not-found.jpg",
    imageAlt: "Phòng ngủ master đẳng cấp",
    order: 4
  }
];

async function main() {
  try {
    // Đọc file JSON
    const jsonPath = path.join(process.cwd(), 'SEO-projects.json');
    const jsonData = fs.readFileSync(jsonPath, 'utf-8');
    const projects = JSON.parse(jsonData);

    console.log(`Bắt đầu import ${projects.length} dự án...`);

    let successCount = 0;
    let errorCount = 0;

    for (const project of projects) {
      try {
        // Kiểm tra xem project đã tồn tại chưa
        const existing = await prisma.project.findUnique({
          where: { slug: project.slug }
        });

        let projectId: number;

        if (existing) {
          // Cập nhật project nếu đã tồn tại
          const updated = await prisma.project.update({
            where: { slug: project.slug },
            data: {
              title: project.title,
              categoryId: project.categoryId,
              architectureTypeId: project.architectureTypeId,
              interiorStyleId: project.interiorStyleId,
              description: project.description,
              content: project.content,
              investor: project.investor,
              location: project.location,
              area: project.area,
              completedDate: new Date(project.completedDate),
              thumbnailUrl: project.thumbnailUrl,
              status: project.status as any,
              isFeatured: project.isFeatured,
              order: project.order,
              seoTitle: project.seoTitle,
              seoDescription: project.seoDescription,
              thumbnailAlt: project.thumbnailAlt,
              publishedAt: project.status === 'PUBLISHED' ? new Date() : null,
            }
          });
          projectId = updated.id;
          console.log(`✅ Đã cập nhật project: ${project.title}`);
        } else {
          // Tạo mới project
          const created = await prisma.project.create({
            data: {
              title: project.title,
              slug: project.slug,
              categoryId: project.categoryId,
              architectureTypeId: project.architectureTypeId,
              interiorStyleId: project.interiorStyleId,
              description: project.description,
              content: project.content,
              investor: project.investor,
              location: project.location,
              area: project.area,
              completedDate: new Date(project.completedDate),
              thumbnailUrl: project.thumbnailUrl,
              status: project.status as any,
              isFeatured: project.isFeatured,
              order: project.order,
              seoTitle: project.seoTitle,
              seoDescription: project.seoDescription,
              thumbnailAlt: project.thumbnailAlt,
              publishedAt: project.status === 'PUBLISHED' ? new Date() : null,
            }
          });
          projectId = created.id;
          console.log(`✅ Đã tạo mới project: ${project.title}`);
        }

        // Xóa sections cũ (nếu có)
        await prisma.projectSection.deleteMany({
          where: { projectId }
        });

        // Tạo sections mới
        for (const section of projectSections) {
          await prisma.projectSection.create({
            data: {
              projectId,
              title: section.title,
              description: section.description,
              imageUrl: section.imageUrl,
              imageAlt: section.imageAlt,
              order: section.order
            }
          });
        }
        console.log(`   📝 Đã tạo ${projectSections.length} sections cho project`);
        
        successCount++;
      } catch (error: any) {
        console.error(`❌ Lỗi khi xử lý "${project.title}":`, error.message);
        errorCount++;
      }
    }

    console.log('\n=== KẾT QUẢ IMPORT ===');
    console.log(`✅ Thành công: ${successCount}/${projects.length}`);
    console.log(`❌ Lỗi: ${errorCount}/${projects.length}`);
    
  } catch (error) {
    console.error('Lỗi:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
