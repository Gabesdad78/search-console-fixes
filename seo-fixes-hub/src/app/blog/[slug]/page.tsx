import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPostBySlug, getAllPosts, getRelatedPosts } from '@/lib/content';
import { generateMetadata as generateSEOMetadata, generateArticleSchema, generateFAQSchema, generateVideoSchema, generateBreadcrumbSchema } from '@/lib/seo';
import { processMDX } from '@/lib/mdx';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedPosts from '@/components/RelatedPosts';
import FAQSection from '@/components/FAQSection';
import YouTubeEmbed from '@/components/YouTubeEmbed';
import JSONLD from '@/components/JSONLD';
import AdSlot from '@/components/AdSlot';
import { Calendar, Clock, User, Tag, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const post = getPostBySlug(params.slug);
  
  if (!post) {
    return generateSEOMetadata({
      title: 'Not Found',
      description: 'The requested article could not be found.',
      path: '/blog',
    });
  }

  return generateSEOMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.heroImage.src.startsWith('http') ? post.heroImage.src : undefined,
    type: 'article',
    publishedTime: post.date,
    modifiedTime: post.updated,
    authors: [post.author],
    tags: post.tags,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug, post.category, 3);
  const { content: mdxContent } = await processMDX(post.content);

  // Build schemas
  const schemas = [generateArticleSchema(post)];
  if (post.faq && post.faq.length > 0) {
    schemas.push(generateFAQSchema(post.faq));
  }
  if (post.youtube) {
    schemas.push(generateVideoSchema(post.youtube, post));
  }

  const breadcrumbItems = [
    { name: 'Blog', href: '/blog' },
    { name: post.category, href: `/categories/${post.category.toLowerCase().replace(/\s+/g, '-')}` },
    { name: post.title, href: `/blog/${post.slug}` },
  ];

  return (
    <div className="min-h-screen bg-white">
      <JSONLD data={schemas} />
      <JSONLD data={generateBreadcrumbSchema(breadcrumbItems)} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={breadcrumbItems.slice(0, -1)} />

        {/* Ad Slot: Header */}
        <div className="my-6">
          <AdSlot slot="header-ad" format="horizontal" />
        </div>

        {/* Article Header */}
        <header className="mt-8 mb-12">
          <Link
            href={`/categories/${post.category.toLowerCase().replace(/\s+/g, '-')}`}
            className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full mb-4 hover:bg-primary-200 transition-colors"
          >
            {post.category}
          </Link>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 leading-relaxed">
            {post.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {format(new Date(post.date), 'MMMM d, yyyy')}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readingTime} min read
            </span>
            {post.updated && (
              <span className="text-gray-400">
                (Updated: {format(new Date(post.updated), 'MMM d, yyyy')})
              </span>
            )}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded hover:bg-gray-200 transition-colors"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </Link>
            ))}
          </div>
        </header>

        {/* Hero Image */}
        <div className="relative aspect-video rounded-2xl overflow-hidden mb-12">
          <Image
            src={post.heroImage.src}
            alt={post.heroImage.alt}
            fill
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
            priority
          />
          {(post.heroImage.creditName || post.heroImage.license) && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <p className="text-white text-sm">
                {post.heroImage.creditName && (
                  <>Image by {post.heroImage.creditUrl ? (
                    <a href={post.heroImage.creditUrl} target="_blank" rel="noopener noreferrer" className="underline">
                      {post.heroImage.creditName}
                    </a>
                  ) : post.heroImage.creditName}
                  </>
                )}
                {post.heroImage.license && ` • ${post.heroImage.license}`}
              </p>
            </div>
          )}
        </div>

        {/* Ad Slot: In-Article */}
        <div className="my-8">
          <AdSlot slot="in-article-ad" format="rectangle" />
        </div>

        {/* YouTube Embed */}
        {post.youtube && <YouTubeEmbed youtube={post.youtube} />}

        {/* Article Content */}
        <article className="prose prose-lg max-w-none">
          {mdxContent}
        </article>

        {/* FAQ Section */}
        {post.faq && post.faq.length > 0 && <FAQSection faq={post.faq} />}

        {/* Ad Slot: Footer */}
        <div className="my-8">
          <AdSlot slot="footer-ad" format="horizontal" />
        </div>

        {/* Related Posts */}
        <RelatedPosts posts={relatedPosts} />

        {/* Back to Blog */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all articles
          </Link>
        </div>
      </div>
    </div>
  );
}
