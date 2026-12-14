import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function BlogSection({ posts = [], enabled = true }) {
  if (!enabled || !posts.length) return null;
  return (
    <section id="blog" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-widest text-primary">Writing</p><h2 className="text-3xl font-bold mt-1">Notes &amp; Articles</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post._id} to={`/blog/${post.slug}`} className="glass-card rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1 transition-transform">
              {post.coverImageUrl && <img src={post.coverImageUrl} alt={post.title} className="w-full h-40 object-cover" />}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-muted mb-2"><BookOpen className="w-3.5 h-3.5 text-primary" /><span>{post.readingTime}</span></div>
                <h3 className="font-bold text-base">{post.title}</h3>
                <p className="text-sm text-muted mt-2 line-clamp-3 flex-1">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-4">Read More <ArrowRight className="w-3.5 h-3.5" /></span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
