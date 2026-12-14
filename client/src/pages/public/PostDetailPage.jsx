import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../../lib/api';

export default function PostDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/public/posts/${slug}`).then((res) => setPost(res.data.post)).catch(() => setPost(null)).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen bg-bg p-12 max-w-3xl mx-auto animate-pulse" />;
  if (!post) return <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6"><h1 className="text-2xl font-bold">Article not found</h1><Link to="/" className="mt-4 text-sm text-primary hover:underline">← Back to Portfolio</Link></div>;

  return (
    <article className="min-h-screen bg-bg py-12 px-4">
      <div className="max-w-3xl mx-auto glass-card rounded-2xl p-6 sm:p-10 space-y-6">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"><ArrowLeft className="w-4 h-4" /> Back to Portfolio</Link>
        <div><p className="text-xs text-muted">{post.readingTime}</p><h1 className="text-3xl font-bold mt-1">{post.title}</h1></div>
        {post.coverImageUrl && <img src={post.coverImageUrl} alt={post.title} className="w-full h-64 object-cover rounded-2xl" />}
        <div className="prose prose-slate max-w-none text-text/90 whitespace-pre-line leading-relaxed">{post.content}</div>
      </div>
    </article>
  );
}
