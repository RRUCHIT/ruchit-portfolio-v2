import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Star, X } from 'lucide-react';
import api from '../../lib/api';
import DataTable from '../../components/admin/DataTable';
import ImageUploadButton from '../../components/admin/ImageUploadButton';

const emptyForm = {
  title: '', slug: '', shortDescription: '', problem: '', solution: '',
  featuresText: '', result: '', techStackText: '', category: 'Full-Stack',
  period: '', liveUrl: '', githubUrl: '', featured: false, status: 'published', images: [],
};

export default function AdminProjects() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/admin/projects', { params: { search, page, limit: 15 } });
      setItems(data.items);
      setTotalPages(data.pagination.pages || 1);
    } catch (err) { toast.error(err.message); }
  }, [search, page]);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => { setEditingId(null); setForm(emptyForm); setModalOpen(true); };
  const openEdit = (item) => {
    setEditingId(item._id);
    setForm({ ...item, featuresText: (item.features || []).join('\n'), techStackText: (item.techStack || []).join(', '), images: item.images || [] });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title,
      slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      shortDescription: form.shortDescription, problem: form.problem, solution: form.solution,
      features: form.featuresText.split('\n').map((s) => s.trim()).filter(Boolean),
      result: form.result,
      techStack: form.techStackText.split(',').map((s) => s.trim()).filter(Boolean),
      category: form.category, period: form.period, liveUrl: form.liveUrl, githubUrl: form.githubUrl,
      featured: form.featured, status: form.status, images: form.images,
    };
    try {
      if (editingId) { await api.put(`/admin/projects/${editingId}`, payload); toast.success('Project updated'); }
      else { await api.post('/admin/projects', payload); toast.success('Project created'); }
      setModalOpen(false); load();
    } catch (err) { toast.error(err.message); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await api.delete(`/admin/projects/${id}`); toast.success('Deleted'); load();
  };

  const handleToggleVisibility = async (id) => { await api.patch(`/admin/projects/${id}/visibility`); load(); };
  const handleReorder = async (orderedIds) => { await api.patch('/admin/projects/reorder', { orderedIds }); toast.success('Order saved'); load(); };

  const columns = [
    { key: 'title', label: 'Project', render: (item) => <div><p className="font-semibold flex items-center gap-1.5">{item.title}{item.featured && <Star className="w-3.5 h-3.5 text-warning fill-warning" />}</p><p className="text-xs text-muted">{item.period}</p></div> },
    { key: 'category', label: 'Category' },
    { key: 'status', label: 'Status', render: (item) => <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${item.status === 'published' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'}`}>{item.status}</span> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold">Projects</h1><p className="text-sm text-muted">Manage case studies, screenshots, and featured order.</p></div>
        <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:brightness-95"><Plus className="w-4 h-4" /> Add Project</button>
      </div>
      <DataTable items={items} columns={columns} search={search} onSearchChange={(val) => { setSearch(val); setPage(1); }} page={page} totalPages={totalPages} onPageChange={setPage} onEdit={openEdit} onDelete={handleDelete} onToggleVisibility={handleToggleVisibility} onReorder={handleReorder} />
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5"><h2 className="text-xl font-bold">{editingId ? 'Edit Project' : 'New Project'}</h2><button type="button" onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100"><X className="w-5 h-5" /></button></div>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Title *</label><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Slug</label><input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Category</label><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm">{['Full-Stack', 'Desktop', 'AI / ML', 'Frontend', 'Backend', 'Cyber Security', 'Other'].map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
                <div><label className="block text-sm font-medium mb-1">Period</label><input value={form.period} onChange={(e) => setForm({ ...form, period: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Short Description *</label><textarea required rows={2} value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Problem</label><textarea rows={3} value={form.problem} onChange={(e) => setForm({ ...form, problem: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Solution</label><textarea rows={3} value={form.solution} onChange={(e) => setForm({ ...form, solution: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Key Features (one per line)</label><textarea rows={3} value={form.featuresText} onChange={(e) => setForm({ ...form, featuresText: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Result</label><input value={form.result} onChange={(e) => setForm({ ...form, result: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Tech Stack (comma-separated)</label><input value={form.techStackText} onChange={(e) => setForm({ ...form, techStackText: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">GitHub URL</label><input value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
                <div><label className="block text-sm font-medium mb-1">Live Demo URL</label><input value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between"><label className="text-sm font-medium">Screenshots Gallery</label><ImageUploadButton label="Add Screenshot" onUploaded={(asset) => setForm((prev) => ({ ...prev, images: [...prev.images, { url: asset.url, publicId: asset.publicId, alt: prev.title }] }))} /></div>
                <div className="flex flex-wrap gap-3">{form.images.map((img, i) => <div key={i} className="relative"><img src={img.url} alt="" className="w-24 h-16 object-cover rounded-xl border border-border" /><button type="button" onClick={() => setForm((prev) => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }))} className="absolute -top-1.5 -right-1.5 bg-error text-white rounded-full p-0.5"><X className="w-3 h-3" /></button></div>)}</div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="flex items-center gap-6">
                  <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="px-3 py-1.5 rounded-xl border border-border bg-bg text-sm"><option value="published">Published</option><option value="draft">Draft</option></select>
                </div>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:brightness-95">Save Project</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
