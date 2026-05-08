import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DIRECT_URL || process.env.DATABASE_URL,
    },
  },
});

/**
 * Normalize text to handle special Unicode characters
 */
function normalizeText(text: string): string {
  if (!text) return '';
  
  return text
    .normalize('NFC')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/[\uD835][\uDC00-\uDFFF]/g, (match) => {
      const code = match.codePointAt(0);
      if (!code) return match;
      
      if (code >= 0x1D400 && code <= 0x1D419) return String.fromCharCode(code - 0x1D400 + 0x41);
      if (code >= 0x1D41A && code <= 0x1D433) return String.fromCharCode(code - 0x1D41A + 0x61);
      
      return match;
    })
    .trim()
    .replace(/\s+/g, ' ');
}

async function fixAllNews() {
  try {
    console.log('🔍 Fetching all news articles...\n');
    
    const allNews = await prisma.news.findMany({
      select: {
        id: true,
        title: true,
        slug: true,
        excerpt: true,
        content: true,
      },
    });

    console.log(`Found ${allNews.length} news articles\n`);

    let fixed = 0;
    let errors = 0;

    for (const news of allNews) {
      try {
        const normalizedTitle = normalizeText(news.title);
        const normalizedExcerpt = news.excerpt ? normalizeText(news.excerpt) : '';
        const normalizedContent = normalizeText(news.content);

        const hasChanges = 
          normalizedTitle !== news.title ||
          normalizedExcerpt !== news.excerpt ||
          normalizedContent !== news.content;

        if (hasChanges) {
          console.log(`📝 Fixing news #${news.id}: ${news.title.substring(0, 50)}...`);
          
          await prisma.news.update({
            where: { id: news.id },
            data: {
              title: normalizedTitle,
              excerpt: normalizedExcerpt || undefined,
              content: normalizedContent,
            },
          });

          fixed++;
          console.log(`   ✅ Fixed\n`);
        } else {
          console.log(`✓ News #${news.id} is already normalized\n`);
        }
      } catch (error: any) {
        errors++;
        console.error(`❌ Error fixing news #${news.id}:`, error.message, '\n');
      }
    }

    console.log('\n' + '='.repeat(50));
    console.log(`📊 Summary:`);
    console.log(`   Total: ${allNews.length}`);
    console.log(`   Fixed: ${fixed}`);
    console.log(`   Errors: ${errors}`);
    console.log('='.repeat(50));

  } catch (error: any) {
    console.error('❌ Fatal error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

fixAllNews();
