export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt?: string;
  video?: string;
  videoTitle?: string;
  page: string;
  order: number;
}

export interface InteriorStyle {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image: string;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  order: number;
}

export interface ArchitectureType {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image: string;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  order: number;
}

export interface ProjectCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
  icon?: string;
  order: number;
}

export interface ProjectSection {
  id?: number;
  projectId?: number;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt?: string;
  order: number;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  categoryId?: number;
  category?: ProjectCategory;
  interiorStyleId?: number;
  interiorStyle?: InteriorStyle;
  architectureTypeId?: number;
  architectureType?: ArchitectureType;
  description: string;
  content?: string;
  investor: string;
  location: string;
  area?: number;
  budget?: string;
  completedDate: string;
  completionDate?: string;
  thumbnail: string;
  thumbnailUrl?: string;
  thumbnailAlt?: string;
  images: string[];
  sections?: ProjectSection[];
  thumbnails?: string[];
  extraCount?: number;
  isFeatured: boolean;
  viewCount?: number;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
  structuredData?: any;
}

export interface NewsCategory {
  id: number;
  name: string;
  slug: string;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
  order: number;
}

export interface News {
  id: number;
  title: string;
  slug: string;
  categoryId?: number;
  category?: NewsCategory;
  projectId?: number;
  project?: {
    id: number;
    title: string;
    slug: string;
  };
  excerpt: string;
  content?: string;
  thumbnailUrl: string;
  thumbnailAlt?: string;
  author: string;
  publishedAt: string;
  views: number;
  isFeatured?: boolean;
  order?: number;
  seoTitle?: string;
  seoDescription?: string;
  structuredData?: any;
  readingTime?: number;
}

export interface CompanyInfo {
  name: string;
  slogan: string;
  description: string;
  hotlines: string[];
  emails: string[];
  addresses: {
    main: string;
    secondary?: string;
  };
  workingHours: string;
  website: string;
  social: {
    facebook?: string;
    youtube?: string;
    zalo?: string;
    tiktok?: string;
    linkedin?: string;
    instagram?: string;
    x?: string;
    telegram?: string;
  };
  stats: {
    totalEmployees: string;
    totalEngineers: string;
    totalArchitects: string;
    totalProjects: string;
  };
  thumbnail?: {
    url: string;
    alt: string;
    title?: string;
  };
}

export interface CoreValue {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  color: string;
  items: {
    subtitle: string;
    points: string[];
  }[];
}

export interface ContactSubmission {
  name: string;
  phone: string;
  address: string;
  message: string;
}


export interface DropdownItem {
  id?: number;
  name: string;
  image: string;
  href?: string;
  slug?: string;
}

export interface DropdownMenu {
  label: string;
  title: string;
  subtitle: string;
  description: string;
  items: DropdownItem[];
  variant: "furniture" | "construction";
}

export interface DetailProject {
  id: number;
  title: string;
  slug: string;
  categoryId?: number;
  category?: ProjectCategory;
  interiorStyleId?: number;
  interiorStyle?: InteriorStyle;
  architectureTypeId?: number;
  architectureType?: ArchitectureType;
  description: string;
  content?: string;
  investor: string;
  location: string;
  area?: string;
  budget?: string;
  duration?: string;
  completionDate?: string;
  images: string[];
  thumbnailUrl: string;
  thumbnailAlt?: string;
  sections?: ProjectSection[];
  order: number;
  fullContent: string;
  beforeImages: string[];
  afterImages: string[];
  challenges: string[];
  solutions: string[];
  results: string[];
  viewCount?: number;
  isFeatured?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  structuredData?: any;
}
