import Link from 'next/link';
import Image from 'next/image';
import { getAllPosts } from '@/lib/content';
import { generateMetadata } from '@/lib/seo';
import PostCard from '@/components/PostCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import { 
  ArrowRight, 
  Target, 
  Zap, 
  BookOpen, 
  Search,
  BarChart3,
  Code,
  CheckCircle
} from 'lucide-react';

export const metadata = generateMetadata({
  title: 'Start Here',
  description: 'New to SEO Fixes Hub? Start here for a curated learning path to fix your Search Console and Next.js SEO issues.',
  path: '/start-here',
});

const learningPaths = [
  {
    title: 'Search Console Mastery',
    description: 'Learn to identify, diagnose, and fix all common Search Console errors.',
    icon: BarChart3,
    steps: [
      'Understanding Search Console reports',
      'Fixing crawl errors',
      'Resolving indexing issues',
      'Mobile usability fixes',
      'Core Web Vitals optimization',
    ],
    color: 'blue',
  },
  {
    title: 'Next.js SEO Optimization',
    description: 'Implement best practices for SEO in your Next.js applications.',
    icon: Code,
    steps: [
      'Setting up metadata correctly',
      'Dynamic sitemap generation',
      'Structured data implementation',
      'Image optimization',
      'Performance tuning',
    ],
    color: 'purple',
  },
  {
    title: 'Technical SEO Fundamentals',
    description: 'Master the technical aspects that impact your search rankings.',
    icon: Zap,
    steps: [
      'URL structure best practices',
      'Canonical tags explained',
      'Robots.txt and meta robots',
      'HTTPS and security',
      'Page speed optimization',
    ],
    color: 'green',
  },
];

export default function StartHerePage() {
  const posts = getAllPosts();
  const essentialPosts = posts.slice(0, 6);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: 'Start Here', href: '/start-here' }]} />
          
          <div className="mt-8 text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Welcome to SEO Fixes Hub
            </h1>
            <p className="mt-6 text-lg md:text-xl text-primary-100 leading-relaxed">
              Your step-by-step guide to fixing Search Console errors and optimizing 
              your Next.js website for better search rankings.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Learning Path</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Select the path that matches your current needs. Each path builds on the previous one 
              for a complete SEO education.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {learningPaths.map((path, index) => (
              <div 
                key={path.title}
                className="bg-white rounded-2xl border-2 border-gray-100 p-8 hover:border-primary-200 hover:shadow-xl transition-all"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                  path.color === 'blue' ? 'bg-blue-100' :
                  path.color === 'purple' ? 'bg-purple-100' : 'bg-green-100'
                }`}>
                  <path.icon className={`w-7 h-7 ${
                    path.color === 'blue' ? 'text-blue-600' :
                    path.color === 'purple' ? 'text-purple-600' : 'text-green-600'
                  }`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{path.title}</h3>
                <p className="text-gray-600 mb-6">{path.description}</p>
                <ul className="space-y-3 mb-8">
                  {path.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        path.color === 'blue' ? 'text-blue-500' :
                        path.color === 'purple' ? 'text-purple-500' : 'text-green-500'
                      }`} />
                      <span className="text-gray-700 text-sm">{step}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/blog"
                  className={`inline-flex items-center gap-2 font-semibold ${
                    path.color === 'blue' ? 'text-blue-600 hover:text-blue-700' :
                    path.color === 'purple' ? 'text-purple-600 hover:text-purple-700' : 'text-green-600 hover:text-green-700'
                  }`}
                >
                  Start Learning
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Essential Reads */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Essential Reads</h2>
              <p className="text-gray-600 mt-2">Start with these foundational articles</p>
            </div>
            <Link 
              href="/blog" 
              className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {essentialPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              href="/search"
              className="group p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors text-center"
            >
              <Search className="w-8 h-8 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900">Search</h3>
              <p className="text-sm text-gray-500 mt-1">Find specific topics</p>
            </Link>
            <Link
              href="/glossary"
              className="group p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors text-center"
            >
              <BookOpen className="w-8 h-8 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900">Glossary</h3>
              <p className="text-sm text-gray-500 mt-1">Learn SEO terms</p>
            </Link>
            <Link
              href="/categories"
              className="group p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors text-center"
            >
              <Target className="w-8 h-8 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900">Categories</h3>
              <p className="text-sm text-gray-500 mt-1">Browse by topic</p>
            </Link>
            <Link
              href="/tools"
              className="group p-6 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors text-center"
            >
              <Zap className="w-8 h-8 text-primary-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900">Tools</h3>
              <p className="text-sm text-gray-500 mt-1">Content generators</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Get Weekly SEO Tips
          </h2>
          <p className="text-primary-100 mb-8">
            Join our newsletter for the latest SEO fixes, tips, and tutorials delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-gray-900 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
