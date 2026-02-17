import { NextResponse } from 'next/server';
import { siteConfig } from '@/lib/seo';

export async function GET() {
  const robotsTxt = `# robots.txt for ${siteConfig.name}
# ${siteConfig.url}

User-agent: *
Allow: /

# Sitemap
Sitemap: ${siteConfig.url}/api/sitemap

# Disallow admin and tools pages
Disallow: /admin/
Disallow: /tools/

# Crawl delay for bots
Crawl-delay: 1
`;

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
