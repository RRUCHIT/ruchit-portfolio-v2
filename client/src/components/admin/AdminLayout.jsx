import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Award, BookOpen, Briefcase, ExternalLink, FileText, FolderKanban,
  GraduationCap, Image, LayoutDashboard, LogOut, Mail, Menu,
  MessageSquareQuote, Settings, ShieldCheck, Sparkles, User, X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/profile', label: 'Profile & Bio', icon: User },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Sparkles },
  { to: '/admin/education', label: 'Education', icon: GraduationCap },
  { to: '/admin/experience', label: 'Experience & Club', icon: Briefcase },
  { to: '/admin/achievements', label: 'Achievements', icon: Award },
  { to: '/admin/certificates', label: 'Certificates', icon: ShieldCheck },
  { to: '/admin/posts', label: 'Blog & Notes', icon: BookOpen },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/resumes', label: 'Resumes (PDF)', icon: FileText },
  { to: '/admin/media', label: 'Media Library', icon: Image },
  { to: '/admin/messages', label: 'Messages Inbox', icon: Mail },
  { to: '/admin/settings', label: 'Settings & SEO', icon: Settings },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out');
      navigate('/admin/login');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text flex">
      {sidebarOpen && <div className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-surface border-r border-border flex flex-col transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-16 px-5 border-b border-border flex items-center justify-between">
          <div>
            <p className="font-heading font-bold text-base text-text">Ruchit Admin</p>
            <p className="text-xs text-muted truncate max-w-[160px]">{admin?.email}</p>
          </div>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to} to={to} end={end} onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-primary text-white shadow-sm' : 'text-muted hover:text-text hover:bg-slate-100'}`}
            >
              <Icon className="w-4 h-4 shrink-0" /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-border space-y-1.5">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium text-primary hover:bg-primary/5">
            <span>View Live Portfolio</span><ExternalLink className="w-4 h-4" />
          </a>
          <button type="button" onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-error hover:bg-red-50">
            <LogOut className="w-4 h-4" /><span>Logout</span>
          </button>
        </div>
      </aside>
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-surface border-b border-border px-4 lg:px-8 flex items-center justify-between sticky top-0 z-20">
          <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl border border-border hover:bg-slate-50"><Menu className="w-5 h-5" /></button>
          <span className="text-sm font-medium text-muted hidden lg:inline">Portfolio Content Management System</span>
          <span className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">Light Theme Default</span>
        </header>
        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto"><Outlet /></main>
      </div>
    </div>
  );
}
