import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Eye, FileText, FolderKanban, Mail, Plus, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import { useTheme } from '../../context/ThemeContext';

export default function AdminDashboard() {
  const { accent } = useTheme();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/analytics').then((res) => setData(res.data)).catch((err) => toast.error(err.message)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-64 rounded-2xl bg-surface border border-border animate-pulse" />;

  const stats = data?.stats || {};
  const cards = [
    { label: 'Total Projects', value: stats.totalProjects ?? 0, icon: FolderKanban, color: 'text-primary bg-primary/10' },
    { label: 'Total Skills', value: stats.totalSkills ?? 0, icon: Sparkles, color: 'text-secondary bg-secondary/10' },
    { label: 'Unread Messages', value: stats.unreadMessages ?? 0, icon: Mail, color: 'text-warning bg-warning/10' },
    { label: 'Total Page Views', value: stats.totalViews ?? 0, icon: Eye, color: 'text-success bg-success/10' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold">Dashboard Overview</h1><p className="text-sm text-muted">Monitor site traffic, messages, and portfolio content.</p></div>
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:opacity-90"><Plus className="w-4 h-4" /> New Project</Link>
          <Link to="/admin/resumes" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-surface text-sm font-medium hover:bg-bg"><FileText className="w-4 h-4" /> Manage Resumes</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-surface border border-border rounded-2xl p-5 shadow-soft flex items-center justify-between">
            <div><p className="text-xs font-medium text-muted uppercase tracking-wider">{label}</p><p className="text-3xl font-bold mt-1">{value}</p></div>
            <div className={`p-3 rounded-xl ${color}`}><Icon className="w-6 h-6" /></div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-surface border border-border rounded-2xl p-6 shadow-soft">
          <h2 className="text-lg font-semibold mb-4">Visits (Last 30 Days)</h2>
          <div className="h-64">
            {data?.chartData?.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data.chartData}>
                  <defs><linearGradient id="visitGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={accent.primary} stopOpacity={0.25} /><stop offset="95%" stopColor={accent.primary} stopOpacity={0} /></linearGradient></defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: 'var(--color-muted)' }} /><YAxis allowDecimals={false} tick={{ fontSize: 12, fill: 'var(--color-muted)' }} /><Tooltip contentStyle={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="views" stroke={accent.primary} strokeWidth={2} fill="url(#visitGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : <div className="h-full flex items-center justify-center text-sm text-muted">No page views recorded yet.</div>}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4"><h2 className="text-lg font-semibold">Recent Messages</h2><Link to="/admin/messages" className="text-xs text-primary font-medium hover:underline">View All</Link></div>
          <div className="space-y-3">
            {data?.recentMessages?.length ? data.recentMessages.map((msg) => (
              <div key={msg._id} className="p-3 rounded-xl bg-bg border border-border">
                <div className="flex items-center justify-between"><p className="text-sm font-semibold truncate">{msg.name}</p>{!msg.isRead && <span className="w-2 h-2 rounded-full bg-primary" />}</div>
                <p className="text-xs text-muted truncate">{msg.subject}</p>
                <p className="text-xs text-text/80 mt-1 line-clamp-2">{msg.message}</p>
              </div>
            )) : <p className="text-sm text-muted">No messages yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
