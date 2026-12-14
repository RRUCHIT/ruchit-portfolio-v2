import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, X } from 'lucide-react';
import api from '../../lib/api';
import DataTable from '../../components/admin/DataTable';
import ImageUploadButton from '../../components/admin/ImageUploadButton';

export default function AdminResourceManager({ config }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});

  const load = useCallback(async () => {
    try {
      const { data } = await api.get(`/admin/${config.endpoint}`, { params: { search, page, limit: 20 } });
      setItems(data.items);
      setTotalPages(data.pagination.pages || 1);
    } catch (err) { toast.error(err.message); }
  }, [config.endpoint, search, page]);

  useEffect(() => { setSearch(''); setPage(1); }, [config.endpoint]);
  useEffect(() => { load(); }, [load]);

  const openCreate = () => {
    const initial = {};
    config.fields.forEach((f) => { initial[f.name] = f.defaultValue ?? ''; });
    setEditingId(null); setForm(initial); setModalOpen(true);
  };

  const openEdit = (item) => {
    const populated = { ...item };
    config.fields.forEach((f) => {
      if (f.type === 'lines' && Array.isArray(item[f.name])) populated[f.name] = item[f.name].join('\n');
      else if (f.type === 'tags' && Array.isArray(item[f.name])) populated[f.name] = item[f.name].join(', ');
    });
    setEditingId(item._id); setForm(populated); setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    config.fields.forEach((f) => {
      if (f.type === 'number') payload[f.name] = Number(payload[f.name] || 0);
      if (f.type === 'lines' && typeof payload[f.name] === 'string') payload[f.name] = payload[f.name].split('\n').map((s) => s.trim()).filter(Boolean);
      if (f.type === 'tags' && typeof payload[f.name] === 'string') payload[f.name] = payload[f.name].split(',').map((s) => s.trim()).filter(Boolean);
    });
    if (config.endpoint === 'posts' && !payload.slug && payload.title) {
      payload.slug = payload.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
    try {
      if (editingId) { await api.put(`/admin/${config.endpoint}/${editingId}`, payload); toast.success(`${config.singular} updated`); }
      else { await api.post(`/admin/${config.endpoint}`, payload); toast.success(`${config.singular} created`); }
      setModalOpen(false); load();
    } catch (err) { toast.error(err.message); }
  };

  const handleDelete = async (id) => { if (!window.confirm(`Delete this ${config.singular.toLowerCase()}?`)) return; await api.delete(`/admin/${config.endpoint}/${id}`); toast.success('Deleted'); load(); };
  const handleToggleVisibility = async (id) => { await api.patch(`/admin/${config.endpoint}/${id}/visibility`); load(); };
  const handleReorder = async (orderedIds) => { await api.patch(`/admin/${config.endpoint}/reorder`, { orderedIds }); toast.success('Order updated'); load(); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold">{config.title}</h1><p className="text-sm text-muted">{config.subtitle}</p></div>
        <button type="button" onClick={openCreate} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:brightness-95"><Plus className="w-4 h-4" /> Add {config.singular}</button>
      </div>
      <DataTable items={items} columns={config.columns} search={search} onSearchChange={(val) => { setSearch(val); setPage(1); }} page={page} totalPages={totalPages} onPageChange={setPage} onEdit={openEdit} onDelete={handleDelete} onToggleVisibility={handleToggleVisibility} onReorder={handleReorder} />
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-surface border border-border rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-xl">
            <div className="flex items-center justify-between mb-5"><h2 className="text-xl font-bold">{editingId ? `Edit ${config.singular}` : `New ${config.singular}`}</h2><button type="button" onClick={() => setModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100"><X className="w-5 h-5" /></button></div>
            <form onSubmit={handleSave} className="space-y-4">
              {config.fields.map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium mb-1">{field.label} {field.required && '*'}</label>
                  {field.type === 'select' ? (
                    <select value={form[field.name] ?? ''} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm">
                      {field.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                  ) : field.type === 'textarea' || field.type === 'lines' ? (
                    <textarea rows={field.rows || 4} required={field.required} value={form[field.name] ?? ''} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" />
                  ) : field.type === 'checkbox' ? (
                    <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(form[field.name])} onChange={(e) => setForm({ ...form, [field.name]: e.target.checked })} /> {field.checkboxLabel}</label>
                  ) : field.type === 'image' ? (
                    <div className="flex items-center gap-3">
                      {form[field.name] && <img src={form[field.name]} alt="" className="w-16 h-12 rounded-xl object-cover border border-border" />}
                      <ImageUploadButton onUploaded={(asset) => setForm({ ...form, [field.name]: asset.url, ...(field.publicIdField ? { [field.publicIdField]: asset.publicId } : {}) })} />
                    </div>
                  ) : (
                    <input type={field.type || 'text'} required={field.required} min={field.min} max={field.max} value={form[field.name] ?? ''} onChange={(e) => setForm({ ...form, [field.name]: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" />
                  )}
                </div>
              ))}
              <div className="pt-4 border-t border-border flex justify-end"><button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:brightness-95">Save {config.singular}</button></div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
