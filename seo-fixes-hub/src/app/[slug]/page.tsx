import { notFound } from 'next/navigation';
import { getAllPages, getPageBySlug } from '@/lib/content';
import { generateMetadata as generateSEOMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import { processMDX } from '@/lib/mdx';
import Breadcrumbs from '@/components/Breadcrumbs';
import JSONLD from '@/components/JSONLD';

interface Props {
  params: { slug: string };
}

const validSlugs = ['about', 'contact', 'privacy-policy', 'terms', 'cookie-policy', 'disclaimer', 'editorial-policy'];

export async function generateStaticParams() {
  const pages = getAllPages();
  return pages.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  if (!validSlugs.includes(params.slug)) {
    return generateSEOMetadata({
      title: 'Not Found',
      description: 'The requested page could not be found.',
      path: '/',
    });
  }

  const page = getPageBySlug(params.slug);

  if (!page) {
    return generateSEOMetadata({
      title: 'Not Found',
      description: 'The requested page could not be found.',
      path: '/',
    });
  }

  return generateSEOMetadata({
    title: page.title,
    description: page.description,
    path: `/${params.slug}`,
  });
}

export default async function Page({ params }: Props) {
  if (!validSlugs.includes(params.slug)) {
    notFound();
  }

  const page = getPageBySlug(params.slug);

  if (!page) {
    notFound();
  }

  const { content: mdxContent } = await processMDX(page.content);

  const breadcrumbItems = [
    { name: page.title, href: `/${params.slug}` },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <JSONLD data={generateBreadcrumbSchema(breadcrumbItems)} />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={breadcrumbItems} />

        <article className="mt-8 bg-white rounded-2xl border border-gray-200 p-8 md:p-12">
          <div className="prose prose-lg max-w-none">
            {mdxContent}
          </div>
        </article>
      </div>
    </div>
  );
}
