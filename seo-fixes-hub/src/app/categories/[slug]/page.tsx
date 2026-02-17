import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAllCategories, getPostsByCategory } from '@/lib/content';
import { generateMetadata as generateSEOMetadata } from '@/lib/seo';
import PostCard from '@/components/PostCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import { ArrowLeft } from 'lucide-react';

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const categories = getAllCategories();
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    return generateSEOMetadata({
      title: 'Not Found',
      description: 'The requested category could not be found.',
      path: '/categories',
    });
  }

  return generateSEOMetadata({
    title: `${category.name} Articles`,
    description: `Browse all articles about ${category.name}. ${category.description}`,
    path: `/categories/${params.slug}`,
  });
}

export default function CategoryPage({ params }: Props) {
  const categories = getAllCategories();
  const category = categories.find((c) => c.slug === params.slug);

  if (!category) {
    notFound();
  }

  const posts = getPostsByCategory(category.name);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[
          { name: 'Categories', href: '/categories' },
          { name: category.name, href: `/categories/${params.slug}` },
        ]} />

        {/* Header */}
        <div className="mt-8 mb-12">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            All Categories
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {category.name}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            {category.description}. Browse all {category.postCount} articles in this category.
          </p>
        </div>

        {/* Posts Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500">No articles found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
