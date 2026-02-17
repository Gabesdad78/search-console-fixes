import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllGlossaryTerms, getGlossaryTermBySlug } from '@/lib/content';
import { generateMetadata as generateSEOMetadata, generateGlossarySchema, generateBreadcrumbSchema } from '@/lib/seo';
import { processMDX } from '@/lib/mdx';
import Breadcrumbs from '@/components/Breadcrumbs';
import JSONLD from '@/components/JSONLD';
import { ArrowLeft, BookOpen, Tag } from 'lucide-react';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const terms = getAllGlossaryTerms();
  return terms.map((term) => ({
    slug: term.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const term = getGlossaryTermBySlug(params.slug);

  if (!term) {
    return generateSEOMetadata({
      title: 'Not Found',
      description: 'The requested term could not be found.',
      path: '/glossary',
    });
  }

  return generateSEOMetadata({
    title: `${term.term} - SEO Glossary`,
    description: term.definition,
    path: `/glossary/${params.slug}`,
  });
}

export default async function GlossaryTermPage({ params }: Props) {
  const term = getGlossaryTermBySlug(params.slug);

  if (!term) {
    notFound();
  }

  const { content: mdxContent } = term.content 
    ? await processMDX(term.content) 
    : { content: null };

  const breadcrumbItems = [
    { name: 'Glossary', href: '/glossary' },
    { name: term.term, href: `/glossary/${params.slug}` },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <JSONLD data={generateGlossarySchema(term)} />
      <JSONLD data={generateBreadcrumbSchema(breadcrumbItems)} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Glossary', href: '/glossary' }]} />

        <article className="mt-8 bg-white rounded-2xl border border-gray-200 p-8">
          <Link
            href="/glossary"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Glossary
          </Link>

          <div className="flex items-start gap-4 mb-6">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-7 h-7 text-primary-600" />
            </div>
            <div>
              <span className="text-sm text-primary-600 font-medium uppercase tracking-wide">
                {term.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                {term.term}
              </h1>
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-600 leading-relaxed">
              {term.definition}
            </p>
            {mdxContent && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                {mdxContent}
              </div>
            )}
          </div>

          {term.relatedTerms && term.relatedTerms.length > 0 && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5" />
                Related Terms
              </h2>
              <div className="flex flex-wrap gap-2">
                {term.relatedTerms.map((relatedSlug) => (
                  <Link
                    key={relatedSlug}
                    href={`/glossary/${relatedSlug}`}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-primary-100 hover:text-primary-700 transition-colors"
                  >
                    {relatedSlug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
