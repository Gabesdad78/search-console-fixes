import Link from 'next/link';
import { getAllPosts, getAllCategories } from '@/lib/content';
import { generateMetadata } from '@/lib/seo';
import PostCard from '@/components/PostCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Tag } from 'lucide-react';

export const metadata = generateMetadata({
  title: 'All Articles',
  description: 'Browse all our SEO guides, tutorials, and fixes for Search Console and Next.js.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  // Get all unique tags
  const allTags = Array.from(
    new Set(posts.flatMap((post) => post.tags))
  ).slice(0, 20);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Blog', href: '/blog' }]} />
        
        {/* Header */}
        <div className="mt-8 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            All Articles
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Browse our complete collection of SEO guides, tutorials, and fixes. 
            From Search Console issues to Next.js optimizations, find the help you need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Categories */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={`/categories/${category.slug}`}
                      className="flex items-center justify-between text-gray-600 hover:text-primary-600 transition-colors"
                    >
                      <span>{category.name}</span>
                      <span className="text-sm text-gray-400">({category.postCount})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Popular Tags</h2>
              <div className="flex flex-wrap gap-2">
                {allTags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-primary-100 hover:text-primary-700 transition-colors"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
