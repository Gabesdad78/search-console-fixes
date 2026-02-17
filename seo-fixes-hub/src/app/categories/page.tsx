import Link from 'next/link';
import { getAllCategories } from '@/lib/content';
import { generateMetadata } from '@/lib/seo';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Folder, ArrowRight } from 'lucide-react';

export const metadata = generateMetadata({
  title: 'Categories',
  description: 'Browse SEO guides and tutorials by category. Find articles on Search Console, Next.js, technical SEO, and more.',
  path: '/categories',
});

export default function CategoriesPage() {
  const categories = getAllCategories();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Categories', href: '/categories' }]} />

        {/* Header */}
        <div className="mt-8 mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Browse by Category
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our SEO guides organized by topic. Click on any category to see all related articles.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg hover:border-primary-200 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center group-hover:bg-primary-200 transition-colors">
                  <Folder className="w-6 h-6 text-primary-600" />
                </div>
                <span className="text-2xl font-bold text-primary-600">
                  {category.postCount}
                </span>
              </div>
              <h2 className="mt-4 text-xl font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                {category.name}
              </h2>
              <p className="mt-2 text-gray-600">
                {category.description}
              </p>
              <div className="mt-4 flex items-center text-primary-600 font-medium">
                <span>View articles</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
