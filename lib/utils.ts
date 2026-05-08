/**
 * Normalize and sanitize text to handle special Unicode characters properly
 * Allows Vietnamese characters but converts problematic Unicode variants to standard form
 */
export function normalizeText(text: string): string {
  if (!text) return '';
  
  return text
    // Normalize to NFC (Canonical Composition) - standard Unicode form
    .normalize('NFC')
    // Remove zero-width characters and other invisible characters
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    // Convert mathematical bold/italic Unicode to normal characters
    .replace(/[\uD835][\uDC00-\uDFFF]/g, (match) => {
      const code = match.codePointAt(0);
      if (!code) return match;
      
      // Mathematical Bold (0x1D400-0x1D433)
      if (code >= 0x1D400 && code <= 0x1D419) return String.fromCharCode(code - 0x1D400 + 0x41); // A-Z
      if (code >= 0x1D41A && code <= 0x1D433) return String.fromCharCode(code - 0x1D41A + 0x61); // a-z
      
      return match;
    })
    // Trim and normalize whitespace
    .trim()
    .replace(/\s+/g, ' ');
}

export function generateSlug(text: string): string {
  // First normalize the text
  const normalized = normalizeText(text);
  
  return normalized
    .toLowerCase()
    // Decompose to separate base characters from diacritics
    .normalize('NFD')
    // Remove diacritics/accents but keep Vietnamese characters
    .replace(/[\u0300-\u036f]/g, '') 
    // Keep Vietnamese đ/Đ
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    // Remove any remaining non-alphanumeric except spaces and hyphens
    .replace(/[^\w\s-]/g, '') 
    // Replace spaces with hyphens
    .replace(/\s+/g, '-') 
    // Remove multiple consecutive hyphens
    .replace(/--+/g, '-') 
    // Remove leading/trailing hyphens
    .replace(/^-+|-+$/g, '')
    .trim();
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

export function formatDate(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('vi-VN');
}

export function getImageProps(src: string, alt: string = '') {
  return {
    src,
    alt,
    quality: 85,
    loading: 'lazy' as const,
  };
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
