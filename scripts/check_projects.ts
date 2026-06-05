import prisma from '../lib/prisma';

async function main() {
  const slugs = [
    'nha-kinh-doanh-7-2x23-5m-dia-diem-nha-trang-khanh-hoa-muc-dau-tu-2-5-ty',
    'nong-trai-huu-co-tam-duc',
  ];

  for (const slug of slugs) {
    const p = await prisma.project.findUnique({
      where: { slug },
      include: { category: true, images: true, sections: true },
    });
    console.log('SLUG', slug);
    console.log(JSON.stringify(p, null, 2));
  }

  await prisma.$disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
