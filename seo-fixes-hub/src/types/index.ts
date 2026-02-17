export interface HeroImage {
  src: string;
  alt: string;
  creditName?: string;
  creditUrl?: string;
  license?: string;
}

export interface YouTubeData {
  videoId: string;
  title?: string;
  description?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  category: string;
  tags: string[];
  author: string;
  heroImage: HeroImage;
  images?: string[];
  youtube?: YouTubeData;
  faq?: FAQItem[];
  content: string;
  excerpt?: string;
  readingTime?: number;
}

export interface Page {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  heroImage?: HeroImage;
  content: string;
}

export interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
  category: string;
  relatedTerms?: string[];
  content?: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  postCount: number;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    twitter?: string;
    github?: string;
    youtube?: string;
  };
  author: {
    name: string;
    email: string;
  };
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export interface AdPlacement {
  id: string;
  slot: string;
  format: 'auto' | 'horizontal' | 'vertical' | 'rectangle';
}
