import Link from 'next/link';
import { getAllGlossaryTerms } from '@/lib/content';
import { generateMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { BookOpen, ArrowRight } from 'lucide-react';

export const metadata = generateMetadata({
  title: 'SEO Glossary',
  description: 'Comprehensive glossary of SEO and web development terms. Learn the definitions you need to succeed.',
  path: '/glossary',
});

export default function GlossaryPage() {
  const terms = getAllGlossaryTerms();

  // Group terms by first letter
  const groupedTerms = terms.reduce((acc, term) => {
    const firstLetter = term.term.charAt(0).toUpperCase();
    if (!acc[firstLetter]) {
      acc[firstLetter] = [];
    }
    acc[firstLetter].push(term);
    return acc;
  }, {} as Record<string, typeof terms>);

  const letters = Object.keys(groupedTerms).sort();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Glossary', href: '/glossary' }]} />

        {/* Header */}
        <div className="mt-8 mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            SEO Glossary
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive definitions of SEO and web development terms. 
            Browse alphabetically or search for specific terms.
          </p>
        </div>

        {/* Alphabet Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {letters.map((letter) => (
            <a
              key={letter}
              href={`#${letter}`}
              className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-primary-50 hover:border-primary-200 hover:text-primary-700 transition-colors"
            >
              {letter}
            </a>
          ))}
        </div>

        {/* Terms by Letter */}
        <div className="space-y-12">
          {letters.map((letter) => (
            <section key={letter} id={letter} className="scroll-mt-24">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-200">
                {letter}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {groupedTerms[letter].map((term) => (
                  <Link
                    key={term.slug}
                    href={`/glossary/${term.slug}`}
                    className="group bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-primary-200 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary-200 transition-colors">
                        <BookOpen className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                          {term.term}
                        </h3>
                        <p className="mt-1 text-gray-600 line-clamp-2">
                          {term.definition}
                        </p>
                        <div className="mt-3 flex items-center text-primary-600 text-sm font-medium">
                          <span>Read more</span>
                          <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
