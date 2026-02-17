'use client';

import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import SearchBox from '@/components/SearchBox';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Calendar, Clock, BookOpen, Search, Loader2 } from 'lucide-react';
import { format } from 'date-fns';

interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  heroImage: { src: string; alt: string };
  readingTime?: number;
}

interface GlossaryTerm {
  slug: string;
  term: string;
  definition: string;
}

interface SearchResults {
  posts: Post[];
  glossary: GlossaryTerm[];
}

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<SearchResults>({ posts: [], glossary: [] });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (query) {
      setIsLoading(true);
      fetch(`/api/search?q=${encodeURIComponent(query)}`)
        .then((res) => res.json())
        .then((data) => {
          setResults(data);
          setIsLoading(false);
        })
        .catch(() => {
          setResults({ posts: [], glossary: [] });
          setIsLoading(false);
        });
    } else {
      setResults({ posts: [], glossary: [] });
      setIsLoading(false);
    }
  }, [query]);

  const totalResults = results.posts.length + results.glossary.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Search', href: '/search' }]} />

        {/* Header */}
        <div className="mt-8 mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Search Results
          </h1>
          <SearchBox />
        </div>

        {/* Results */}
        {query && (
          <div className="mb-4">
            <p className="text-gray-600">
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Searching...
                </span>
              ) : (
                <>
                  Found <span className="font-semibold">{totalResults}</span> results for &quot;
                  <span className="font-semibold">{query}</span>&quot;
                </>
              )}
            </p>
          </div>
        )}

        {!query && (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              Enter a search term above to find articles and glossary terms.
            </p>
          </div>
        )}

        {query && !isLoading && (
          <div className="space-y-8">
            {/* Posts Results */}
            {results.posts.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Articles ({results.posts.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.posts.map((post) => (
                    <article
                      key={post.slug}
                      className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <Link href={`/blog/${post.slug}`}>
                        <div className="relative aspect-video overflow-hidden">
                          <Image
                            src={post.heroImage.src}
                            alt={post.heroImage.alt}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform"
                            sizes="(max-width: 768px) 100vw, 33vw"
                          />
                        </div>
                        <div className="p-5">
                          <span className="text-xs font-medium text-primary-600 uppercase">
                            {post.category}
                          </span>
                          <h3 className="mt-2 text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                            {post.title}
                          </h3>
                          <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                            {post.description}
                          </p>
                          <div className="mt-4 flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {format(new Date(post.date), 'MMM d, yyyy')}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {post.readingTime} min read
                            </span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Glossary Results */}
            {results.glossary.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  Glossary Terms ({results.glossary.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {results.glossary.map((term) => (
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
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* No Results */}
            {totalResults === 0 && (
              <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No results found
                </h3>
                <p className="text-gray-500">
                  Try searching with different keywords or browse our{' '}
                  <Link href="/categories" className="text-primary-600 hover:underline">
                    categories
                  </Link>{' '}
                  or{' '}
                  <Link href="/glossary" className="text-primary-600 hover:underline">
                    glossary
                  </Link>.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
