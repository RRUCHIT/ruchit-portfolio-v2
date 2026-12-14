import { Link } from 'react-router-dom';

export default function Footer({ profile, settings }) {
  return (
    <footer className="border-t border-border bg-surface py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>© {new Date().getFullYear()} {profile?.name || 'Ruchit Solanki'}. {settings?.footerText}</p>
        <div className="flex items-center gap-5">
          <a href="#about" className="hover:text-text">About</a>
          <a href="#projects" className="hover:text-text">Projects</a>
          <a href="#contact" className="hover:text-text">Contact</a>
          <Link to="/admin" className="hover:text-primary">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
