/**
 * SEED SCRIPT — Import dữ liệu từ backup_database.json
 * Chạy: npm run db:seed
 * Đặt backup_database.json vào thư mục backup/ trước khi chạy
 */
import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Bắt đầu import dữ liệu...');
  const backupPath = path.join(process.cwd(), 'backup', 'backup_database.json');
  if (!fs.existsSync(backupPath)) {
    console.log('⚠️  Đặt backup_database.json vào thư mục backup/ rồi chạy lại');
    return;
  }
  const { tables } = JSON.parse(fs.readFileSync(backupPath, 'utf-8'));

  await prisma.projectImage.deleteMany();
  await prisma.projectSection.deleteMany();
  await prisma.news.deleteMany();
  await prisma.project.deleteMany();
  await prisma.newsCategory.deleteMany();
  await prisma.projectCategory.deleteMany();
  await prisma.architectureType.deleteMany();
  await prisma.interiorStyle.deleteMany();
  await prisma.heroSlide.deleteMany();
  await prisma.companyInfo.deleteMany();

  if (tables.companyInfo?.[0]) {
    const c = tables.companyInfo[0];
    await prisma.companyInfo.create({ data: { companyName: c.companyName || c.company_name || 'NMK', companySlogan: c.companySlogan || c.company_slogan || '', companyDescription: c.companyDescription || c.company_description || '', hotlines: c.hotlines || [], emails: c.emails || [], mainAddress: c.mainAddress || c.main_address || '', socialLinks: c.socialLinks || c.social_links || {}, totalEmployees: c.totalEmployees || 0, totalEngineers: c.totalEngineers || 0, totalArchitects: c.totalArchitects || 0, totalProjects: c.totalProjects || 0 } });
  }

  for (const s of (tables.heroSlides || [])) await prisma.heroSlide.create({ data: { title: s.title, subtitle: s.subtitle, description: s.description, imageUrl: s.imageUrl || s.image_url || '', videoUrl: s.videoUrl || s.video_url, page: s.page || 'home', order: s.order || 0, isActive: s.isActive ?? true } });
  for (const s of (tables.interiorStyles || [])) await prisma.interiorStyle.create({ data: { id: s.id, name: s.name, slug: s.slug, imageUrl: s.imageUrl || s.image_url || '', order: s.order || 0, isActive: s.isActive ?? true } });
  for (const t of (tables.architectureTypes || [])) await prisma.architectureType.create({ data: { id: t.id, name: t.name, slug: t.slug, imageUrl: t.imageUrl || t.image_url || '', order: t.order || 0, isActive: t.isActive ?? true } });
  for (const c of (tables.projectCategories || [])) await prisma.projectCategory.create({ data: { id: c.id, name: c.name, slug: c.slug, order: c.order || 0, isActive: c.isActive ?? true } });
  for (const c of (tables.newsCategories || [])) await prisma.newsCategory.create({ data: { id: c.id, name: c.name, slug: c.slug, order: c.order || 0, isActive: c.isActive ?? true } });

  for (const p of (tables.projects || [])) {
    try { await prisma.project.create({ data: { id: p.id, title: p.title, slug: p.slug, categoryId: p.categoryId || p.category_id, interiorStyleId: p.interiorStyleId || p.interior_style_id, architectureTypeId: p.architectureTypeId || p.architecture_type_id, description: p.description || '', content: p.content, investor: p.investor || '', location: p.location || '', area: p.area, completedDate: new Date(p.completedDate || p.completed_date || new Date()), thumbnailUrl: p.thumbnailUrl || p.thumbnail_url || '', status: (p.status || 'PUBLISHED') as any, isFeatured: p.isFeatured ?? false, viewCount: p.viewCount || 0 } }); } catch {}
  }
  for (const s of (tables.projectSections || [])) {
    try { await prisma.projectSection.create({ data: { id: s.id, projectId: s.projectId || s.project_id, title: s.title || '', description: s.description || '', imageUrl: s.imageUrl || s.image_url || '', order: s.order || 0 } }); } catch {}
  }
  for (const n of (tables.news || [])) {
    try { await prisma.news.create({ data: { id: n.id, title: n.title, slug: n.slug, categoryId: n.categoryId || n.category_id, excerpt: n.excerpt || '', content: n.content || '', thumbnailUrl: n.thumbnailUrl || n.thumbnail_url || '', author: n.author || 'Admin', status: (n.status || 'PUBLISHED') as any, isFeatured: n.isFeatured ?? false } }); } catch {}
  }

  console.log('✅ Import xong! Dự án:', await prisma.project.count(), '| Tin tức:', await prisma.news.count());
}

main().catch(console.error).finally(() => prisma.$disconnect());
