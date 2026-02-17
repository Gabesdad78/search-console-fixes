import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/types';
import { Calendar, Clock, Tag } from 'lucide-react';
import { format } from 'date-fns';

interface PostCardProps {
  post: Post;
  variant?: 'default' | 'compact' | 'featured';
}

export default function PostCard({ post, variant = 'default' }: PostCardProps) {
  if (variant === 'compact') {
    return (
      <article className="group flex gap-4">
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={post.heroImage.src}
            alt={post.heroImage.alt}
            fill
            className="object-cover group-hover:scale-105 transition-transform"
            sizes="96px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-xs font-medium text-primary-600 uppercase">
            {post.category}
          </span>
          <h3 className="mt-1 text-sm font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>
          <span className="mt-1 text-xs text-gray-500 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {format(new Date(post.date), 'MMM d, yyyy')}
          </span>
        </div>
      </article>
    );
  }

  if (variant === 'featured') {
    return (
      <article className="group relative bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow">
        <Link href={`/blog/${post.slug}`}>
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              src={post.heroImage.src}
              alt={post.heroImage.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="inline-block px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full mb-3">
                {post.category}
              </span>
              <h2 className="text-2xl font-bold text-white group-hover:text-primary-200 transition-colors">
                {post.title}
              </h2>
            </div>
          </div>
          <div className="p-6">
            <p className="text-gray-600 line-clamp-2">{post.description}</p>
            <div className="mt-4 flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {format(new Date(post.date), 'MMM d, yyyy')}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readingTime} min read
              </span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/blog/${post.slug}`}>
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={post.heroImage.src}
            alt={post.heroImage.alt}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-medium text-primary-600 uppercase tracking-wide">
              {post.category}
            </span>
            {post.tags.slice(0, 2).map(tag => (
              <span key={tag} className="flex items-center gap-1 text-xs text-gray-500">
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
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
  );
}
