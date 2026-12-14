import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const LINKS = [
  { id: 'about', label: 'About' }, { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' }, { id: 'timeline', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' }, { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ name = 'Ruchit Solanki' }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const [activeId, setActiveId] = useState('hero');
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0);
      const offsets = LINKS.map(({ id }) => {
        const el = document.getElementById(id);
        return el ? { id, top: Math.abs(el.getBoundingClientRect().top - 120) } : { id, top: Infinity };
      });
      const closest = offsets.reduce((a, b) => (a.top < b.top ? a : b));
      setActiveId(window.scrollY < 200 ? 'hero' : closest.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => { setMobileOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <header className="sticky top-0 z-40 glass-card border-x-0 border-t-0">
      <div className="h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-150" style={{ width: `${scrollPct}%` }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button type="button" onClick={() => scrollTo('hero')} className="font-heading font-bold text-lg tracking-tight text-text flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary text-white text-sm flex items-center justify-center">RS</span>
          <span>{name}</span>
        </button>
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <button key={link.id} type="button" onClick={() => scrollTo(link.id)} className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-colors ${activeId === link.id ? 'text-primary bg-primary/10' : 'text-muted hover:text-text'}`}>{link.label}</button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleDarkMode} aria-label="Toggle color theme" className="p-2 rounded-xl border border-border bg-surface hover:bg-primary/5 text-text">{darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}</button>
          <button type="button" onClick={() => scrollTo('contact')} className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:opacity-95">Hire Me</button>
          <button type="button" onClick={() => setMobileOpen((o) => !o)} aria-label="Toggle mobile menu" className="md:hidden p-2 rounded-xl border border-border bg-surface">{mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-surface px-4 py-3 space-y-1">
          {LINKS.map((link) => <button key={link.id} type="button" onClick={() => scrollTo(link.id)} className="block w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-text hover:bg-primary/5">{link.label}</button>)}
          <button type="button" onClick={() => scrollTo('contact')} className="w-full mt-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium">Hire Me</button>
        </div>
      )}
    </header>
  );
}
