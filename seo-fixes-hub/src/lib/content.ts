import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Post, Page, GlossaryTerm, Category } from '@/types';

const contentDirectory = path.join(process.cwd(), 'content');

export function getAllPosts(): Post[] {
  const postsDirectory = path.join(contentDirectory, 'posts');
  
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  
  const files = fs.readdirSync(postsDirectory).filter(file => file.endsWith('.mdx'));
  
  const posts = files.map((filename) => {
    const slug = filename.replace('.mdx', '');
    const filePath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      updated: data.updated,
      category: data.category || 'Uncategorized',
      tags: data.tags || [],
      author: data.author || 'SEO Fixes Hub',
      heroImage: data.heroImage || { src: '/images/default-hero.jpg', alt: '' },
      images: data.images || [],
      youtube: data.youtube,
      faq: data.faq || [],
      content,
      excerpt: data.description || content.slice(0, 160).replace(/\n/g, ' '),
      readingTime: Math.ceil(content.split(' ').length / 200),
    } as Post;
  });
  
  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const filePath = path.join(contentDirectory, 'posts', `${slug}.mdx`);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      updated: data.updated,
      category: data.category || 'Uncategorized',
      tags: data.tags || [],
      author: data.author || 'SEO Fixes Hub',
      heroImage: data.heroImage || { src: '/images/default-hero.jpg', alt: '' },
      images: data.images || [],
      youtube: data.youtube,
      faq: data.faq || [],
      content,
      excerpt: data.description || content.slice(0, 160).replace(/\n/g, ' '),
      readingTime: Math.ceil(content.split(' ').length / 200),
    } as Post;
  } catch {
    return null;
  }
}

export function getPostsByCategory(category: string): Post[] {
  const posts = getAllPosts();
  return posts.filter(post => post.category.toLowerCase() === category.toLowerCase());
}

export function getPostsByTag(tag: string): Post[] {
  const posts = getAllPosts();
  return posts.filter(post => post.tags.some(t => t.toLowerCase() === tag.toLowerCase()));
}

export function getRelatedPosts(currentSlug: string, category: string, limit: number = 3): Post[] {
  const posts = getAllPosts();
  return posts
    .filter(post => post.slug !== currentSlug && post.category === category)
    .slice(0, limit);
}

export function getAllCategories(): Category[] {
  const posts = getAllPosts();
  const categoryMap = new Map<string, { name: string; description: string; count: number }>();
  
  posts.forEach(post => {
    const slug = post.category.toLowerCase().replace(/\s+/g, '-');
    if (categoryMap.has(slug)) {
      categoryMap.get(slug)!.count++;
    } else {
      categoryMap.set(slug, {
        name: post.category,
        description: `Articles about ${post.category}`,
        count: 1,
      });
    }
  });
  
  return Array.from(categoryMap.entries()).map(([slug, data]) => ({
    slug,
    name: data.name,
    description: data.description,
    postCount: data.count,
  }));
}

export function getAllPages(): Page[] {
  const pagesDirectory = path.join(contentDirectory, 'pages');
  
  if (!fs.existsSync(pagesDirectory)) {
    return [];
  }
  
  const files = fs.readdirSync(pagesDirectory).filter(file => file.endsWith('.mdx'));
  
  return files.map((filename) => {
    const slug = filename.replace('.mdx', '');
    const filePath = path.join(pagesDirectory, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      updated: data.updated,
      heroImage: data.heroImage,
      content,
    } as Page;
  });
}

export function getPageBySlug(slug: string): Page | null {
  try {
    const filePath = path.join(contentDirectory, 'pages', `${slug}.mdx`);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      updated: data.updated,
      heroImage: data.heroImage,
      content,
    } as Page;
  } catch {
    return null;
  }
}

export function getAllGlossaryTerms(): GlossaryTerm[] {
  const glossaryDirectory = path.join(contentDirectory, 'glossary');
  
  if (!fs.existsSync(glossaryDirectory)) {
    return [];
  }
  
  const files = fs.readdirSync(glossaryDirectory).filter(file => file.endsWith('.mdx'));
  
  return files.map((filename) => {
    const slug = filename.replace('.mdx', '');
    const filePath = path.join(glossaryDirectory, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      term: data.term || slug.replace(/-/g, ' '),
      definition: data.definition || '',
      category: data.category || 'General',
      relatedTerms: data.relatedTerms || [],
      content,
    } as GlossaryTerm;
  }).sort((a, b) => a.term.localeCompare(b.term));
}

export function getGlossaryTermBySlug(slug: string): GlossaryTerm | null {
  try {
    const filePath = path.join(contentDirectory, 'glossary', `${slug}.mdx`);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug,
      term: data.term || slug.replace(/-/g, ' '),
      definition: data.definition || '',
      category: data.category || 'General',
      relatedTerms: data.relatedTerms || [],
      content,
    } as GlossaryTerm;
  } catch {
    return null;
  }
}

export function searchContent(query: string): { posts: Post[]; glossary: GlossaryTerm[] } {
  const searchTerm = query.toLowerCase();
  const posts = getAllPosts();
  const glossary = getAllGlossaryTerms();
  
  const matchedPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm) ||
    post.description.toLowerCase().includes(searchTerm) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
  
  const matchedGlossary = glossary.filter(term =>
    term.term.toLowerCase().includes(searchTerm) ||
    term.definition.toLowerCase().includes(searchTerm)
  );
  
  return { posts: matchedPosts, glossary: matchedGlossary };
}
