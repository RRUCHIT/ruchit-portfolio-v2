import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6 text-center">
      <p className="text-6xl font-heading font-bold text-primary">404</p>
      <h1 className="text-2xl font-bold mt-3">Page Not Found</h1>
      <p className="text-sm text-muted mt-1">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link to="/" className="mt-6 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium">Return Home</Link>
    </div>
  );
}
