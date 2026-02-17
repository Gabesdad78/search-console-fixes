import { NextResponse } from 'next/server';
import { getAllPosts, getAllCategories, getAllGlossaryTerms, getAllPages } from '@/lib/content';
import { siteConfig } from '@/lib/seo';

export async function GET() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const glossaryTerms = getAllGlossaryTerms();
  const pages = getAllPages();

  const currentDate = new Date().toISOString();

  // Build sitemap XML
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

  // Home page
  sitemap += `  <url>
    <loc>${siteConfig.url}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
`;

  // Static pages
  const staticPages = ['/blog', '/categories', '/glossary', '/tools', '/start-here', '/about', '/contact'];
  staticPages.forEach((page) => {
    sitemap += `  <url>
    <loc>${siteConfig.url}${page}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
`;
  });

  // Blog posts
  posts.forEach((post) => {
    sitemap += `  <url>
    <loc>${siteConfig.url}/blog/${post.slug}</loc>
    <lastmod>${post.updated || post.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
`;
  });

  // Categories
  categories.forEach((category) => {
    sitemap += `  <url>
    <loc>${siteConfig.url}/categories/${category.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
`;
  });

  // Glossary terms
  glossaryTerms.forEach((term) => {
    sitemap += `  <url>
    <loc>${siteConfig.url}/glossary/${term.slug}</loc>
    <lastmod>${currentDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
`;
  });

  // Pages
  pages.forEach((page) => {
    sitemap += `  <url>
    <loc>${siteConfig.url}/${page.slug}</loc>
    <lastmod>${page.updated || page.date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
`;
  });

  sitemap += '</urlset>';

  return new NextResponse(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
