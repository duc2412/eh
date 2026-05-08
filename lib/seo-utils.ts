
export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200; 
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

export function generateSeoTitle(title: string, suffix?: string): string {
  const maxLength = 60;
  let seoTitle = title.trim();
  
  if (suffix) {
    seoTitle = `${title} | ${suffix}`;
  }
  
  if (seoTitle.length > maxLength) {
    seoTitle = seoTitle.substring(0, maxLength - 3) + '...';
  }
  
  return seoTitle;
}

export function generateSeoDescription(text: string): string {
  const maxLength = 160;
  const cleanText = text
    .replace(/<[^>]*>/g, '') 
    .replace(/\s+/g, ' ')     
    .trim();
  
  if (cleanText.length <= maxLength) {
    return cleanText;
  }
  
  const truncated = cleanText.substring(0, maxLength);
  const lastPeriod = truncated.lastIndexOf('.');
  const lastSpace = truncated.lastIndexOf(' ');
  
  if (lastPeriod > maxLength - 20) {
    return truncated.substring(0, lastPeriod + 1);
  }
  
  if (lastSpace > 0) {
    return truncated.substring(0, lastSpace) + '...';
  }
  
  return truncated + '...';
}

export function generateThumbnailAlt(title: string, location?: string): string {
  if (location) {
    return `${title} tại ${location}`;
  }
  return title;
}

export function generateImageAlt(name: string, context?: string): string {
  if (context) {
    return `${name} - ${context}`;
  }
  return name;
}

export function generateOrganizationSchema(companyInfo: {
  companyName: string;
  companyDescription?: string;
  website?: string;
  mainAddress?: string;
  hotlines?: string[];
  emails?: string[];
  socialLinks?: any;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: companyInfo.companyName,
    description: companyInfo.companyDescription || companyInfo.companyName,
    url: companyInfo.website || '',
    address: companyInfo.mainAddress ? {
      '@type': 'PostalAddress',
      streetAddress: companyInfo.mainAddress,
      addressCountry: 'VN'
    } : undefined,
    telephone: companyInfo.hotlines?.[0] || '',
    email: companyInfo.emails?.[0] || '',
    sameAs: Object.values(companyInfo.socialLinks || {}).filter(Boolean),
  };
}

export function generateArticleSchema(article: {
  title: string;
  excerpt?: string;
  content: string;
  author?: string;
  publishedAt?: Date;
  thumbnailUrl?: string;
  companyName?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt || generateSeoDescription(article.content),
    image: article.thumbnailUrl || '',
    author: {
      '@type': 'Person',
      name: article.author || 'Admin'
    },
    publisher: {
      '@type': 'Organization',
      name: article.companyName || 'NMK Design',
    },
    datePublished: article.publishedAt?.toISOString() || new Date().toISOString(),
    dateModified: new Date().toISOString(),
  };
}

export function generateProjectSchema(project: {
  title: string;
  description: string;
  location?: string;
  area?: number;
  thumbnailUrl?: string;
  completedDate?: Date;
  category?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: project.title,
    description: project.description,
    image: project.thumbnailUrl || '',
    category: project.category || 'Construction Project',
    additionalProperty: [
      project.location ? {
        '@type': 'PropertyValue',
        name: 'Địa điểm',
        value: project.location
      } : null,
      project.area ? {
        '@type': 'PropertyValue',
        name: 'Diện tích',
        value: `${project.area} m²`
      } : null,
      project.completedDate ? {
        '@type': 'PropertyValue',
        name: 'Hoàn thành',
        value: project.completedDate.toISOString().split('T')[0]
      } : null,
    ].filter(Boolean),
  };
}

/**
 * Normalize and sanitize text to handle special Unicode characters properly
 */
export function normalizeText(text: string): string {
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

export function generateSlug(title: string): string {
  const normalized = normalizeText(title);
  
  return normalized
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') 
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '') 
    .replace(/\s+/g, '-') 
    .replace(/-+/g, '-') 
    .replace(/^-|-$/g, ''); 
}
