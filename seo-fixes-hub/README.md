# SEO Fixes Hub

A production-ready content site built with Next.js 14+, TypeScript, and Tailwind CSS. Features Decap CMS for content management, comprehensive SEO optimization, and AdSense-ready ad placements.

## Features

- **Next.js 14+ App Router** - Modern React framework with server components
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **MDX Content** - Markdown with JSX support
- **Decap CMS** - Git-based content management
- **SEO Optimized** - JSON-LD, sitemaps, metadata, Open Graph
- **AdSense Ready** - Configurable ad slots with cookie consent
- **Performance Focused** - Core Web Vitals optimization
- **RSS Feed** - Automatic feed generation
- **Search Functionality** - Built-in content search

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/seo-fixes-hub.git
cd seo-fixes-hub

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
seo-fixes-hub/
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── api/          # API routes (sitemap, RSS, etc.)
│   │   ├── blog/         # Blog pages
│   │   ├── categories/   # Category pages
│   │   ├── glossary/     # Glossary pages
│   │   ├── [slug]/       # Dynamic pages (about, contact, etc.)
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Homepage
│   ├── components/       # React components
│   ├── lib/              # Utility functions
│   │   ├── content.ts    # Content processing
│   │   ├── mdx.ts        # MDX utilities
│   │   └── seo.ts        # SEO utilities
│   └── types/            # TypeScript types
├── content/
│   ├── posts/            # Blog posts (MDX)
│   ├── pages/            # Static pages (MDX)
│   └── glossary/         # Glossary terms (MDX)
├── public/
│   ├── admin/            # Decap CMS files
│   └── images/           # Static images
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind configuration
└── package.json          # Dependencies
```

## Content Management

### Using Decap CMS

1. **Setup GitHub Authentication**
   - Go to GitHub Settings → Developer Settings → OAuth Apps
   - Create a new OAuth App
   - Set Authorization callback URL to your domain
   - Note the Client ID and Secret

2. **Enable Netlify Identity (or Git Gateway)**
   - Deploy to Netlify or use Git Gateway
   - Enable Identity service
   - Configure Git Gateway

3. **Configure Environment Variables**
   ```
   NEXT_PUBLIC_CMS_BACKEND=github
   ```

4. **Access the CMS**
   - Navigate to `/admin`
   - Log in with GitHub
   - Create and edit content

### Manual Content Creation

You can also create content directly in the `content/` folder:

```mdx
---
title: "Your Article Title"
description: "Article description for SEO"
date: "2024-01-15"
category: "Category Name"
tags: ["tag1", "tag2"]
author: "Your Name"
heroImage:
  src: "/images/posts/your-post/hero.webp"
  alt: "Descriptive alt text"
faq:
  - question: "Common question?"
    answer: "Answer to the question"
---

# Your Article Title

Article content here...
```

## SEO Configuration

### Metadata

Edit metadata in `src/lib/seo.ts`:

```typescript
export const siteConfig = {
  name: 'Your Site Name',
  description: 'Your site description',
  url: 'https://yoursite.com',
  // ...
};
```

### Environment Variables

Create a `.env.local` file:

```
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://yoursite.com

# Google AdSense (optional)
NEXT_PUBLIC_ADS_ENABLED=false
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxx

# Google Site Verification
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=your-verification-code

# Image Generation (optional)
IMAGE_GENERATION_API_KEY=your-api-key
IMAGE_GENERATION_API_ENDPOINT=https://api.provider.com/v1/images
```

## Image Workflow

### Mode 1: Manual Images (Default)

1. Create images and save to `/public/images/posts/<slug>/`
2. Use WebP format for best compression
3. Include width/height attributes
4. Write descriptive alt text

**Recommended sizes:**
- Hero images: 1200x630px
- Inline images: 800px width
- Thumbnails: 400x300px

### Mode 2: Stock Images (Optional)

Configure Unsplash/Pexels in environment variables:
```
UNSPLASH_ACCESS_KEY=your-key
PEXELS_API_KEY=your-key
```

### Mode 3: AI Image Generation (Optional)

Use the `/api/generate-image` endpoint with your AI service API key.

### Image Optimization Checklist

- [ ] Use WebP format
- [ ] Compress images (aim for <100KB)
- [ ] Include descriptive alt text
- [ ] Set width/height attributes
- [ ] Use responsive images with srcset
- [ ] Lazy load below-fold images

## AdSense Setup

### Enable Ads

1. Set environment variables:
   ```
   NEXT_PUBLIC_ADS_ENABLED=true
   NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-xxxxxxxxxxxxxxxx
   ```

2. Place ad slots in components:
   ```tsx
   <AdSlot slot="header-ad" format="horizontal" />
   ```

3. Create `ads.txt`:
   - Visit `/ads.txt` to verify
   - Submit to AdSense

### Ad Placements

Available placements:
- `header` - Top of page
- `in-article` - Within article content
- `sidebar` - Side column
- `footer` - Bottom of page

### Cookie Consent

The cookie consent banner automatically appears when ads are enabled. Users must accept before ads load.

## Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables
4. Deploy

### Build Commands

```bash
# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## AdSense Readiness Checklist

Before applying to AdSense:

### Content Requirements
- [ ] 35+ high-quality articles
- [ ] 5+ pillar guides
- [ ] 6+ category pages
- [ ] 25+ glossary terms
- [ ] All legal pages (privacy, terms, etc.)
- [ ] No thin or duplicate content
- [ ] No "coming soon" pages

### Technical Requirements
- [ ] Custom domain (not subdomain)
- [ ] SSL certificate (HTTPS)
- [ ] Fast loading times
- [ ] Mobile-friendly design
- [ ] Clear navigation
- [ ] Working search functionality

### Policy Requirements
- [ ] Original content only
- [ ] No copyrighted material
- [ ] No adult/gambling content
- [ ] Contact page with valid info
- [ ] About page
- [ ] Privacy policy
- [ ] Terms of service

## Publishing Workflow

### Creating New Content

1. **Plan the article**
   - Choose target keyword
   - Research search intent
   - Outline key points

2. **Write the content**
   - Use the `/tools` page for image prompts
   - Generate YouTube outlines if needed
   - Include FAQ section
   - Add internal links

3. **Optimize for SEO**
   - Write compelling title (50-60 chars)
   - Create meta description (150-160 chars)
   - Use heading hierarchy (H1, H2, H3)
   - Add alt text to images
   - Include schema markup

4. **Publish**
   - Save to `content/posts/`
   - Build and test locally
   - Commit and push
   - Verify on production

5. **Promote**
   - Submit to Search Console
   - Share on social media
   - Add to newsletter

### Content Update Process

1. Review analytics for underperforming content
2. Update statistics and information
3. Refresh examples and screenshots
4. Add new internal links
5. Update publish date if major changes
6. Request re-indexing in Search Console

## Tools Page

The `/tools` page helps generate:

- **Image Prompts** - 3 variants (photographic, illustration, infographic)
- **Alt Text Suggestions** - SEO-friendly descriptions
- **File Name Recommendations** - URL-friendly names
- **YouTube Shorts Scripts** - 60-90 second outlines
- **YouTube Video Outlines** - 3-5 minute structures
- **Title Options** - 5 variations for videos
- **Description Templates** - Optimized for YouTube SEO
- **Tag Suggestions** - Relevant keywords

## Troubleshooting

### Common Issues

**Build fails**
- Check for TypeScript errors
- Verify all imports
- Check MDX syntax

**Images not loading**
- Verify image paths
- Check next.config.js remotePatterns
- Ensure images are in public folder

**Ads not showing**
- Verify environment variables
- Check cookie consent acceptance
- Confirm AdSense approval

**CMS not working**
- Verify OAuth app settings
- Check Git Gateway configuration
- Ensure correct branch name

### Getting Help

- Check the [Next.js documentation](https://nextjs.org/docs)
- Review [Decap CMS docs](https://decapcms.org/docs/)
- Search existing issues on GitHub
- Create a new issue with details

## License

MIT License - feel free to use this project as a starting point for your own content sites.

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

Built with Next.js, TypeScript, and Tailwind CSS. Deployed on Vercel.
