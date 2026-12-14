import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ExternalLink, Eye, EyeOff, FileText, Star, Trash2, Upload } from 'lucide-react';
import api from '../../lib/api';

export default function AdminResumes() {
  const [resumes, setResumes] = useState([]);
  const [label, setLabel] = useState('');
  const [isPrimary, setIsPrimary] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    try { const { data } = await api.get('/admin/resumes'); setResumes(data.items); }
    catch (err) { toast.error(err.message); }
  };

  useEffect(() => { load(); }, []);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    formData.append('label', label || file.name.replace(/\.pdf$/i, ''));
    formData.append('isPrimary', String(isPrimary));
    setUploading(true);
    try {
      await api.post('/media/resume', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Resume PDF uploaded'); setLabel(''); setIsPrimary(false); load();
    } catch (err) { toast.error(err.message); } finally { setUploading(false); e.target.value = ''; }
  };

  const setPrimary = async (item) => {
    await Promise.all(resumes.map((r) => api.put(`/admin/resumes/${r._id}`, { isPrimary: r._id === item._id })));
    toast.success(`"${item.label}" set as primary resume`); load();
  };

  const toggleVisible = async (id) => { await api.patch(`/admin/resumes/${id}/visibility`); load(); };
  const remove = async (id) => { if (!window.confirm('Delete this resume?')) return; await api.delete(`/admin/resumes/${id}`); toast.success('Resume deleted'); load(); };

  return (
    <div className="space-y-6 max-w-4xl">
      <div><h1 className="text-2xl font-bold">Resume Manager</h1><p className="text-sm text-muted">Upload and manage multiple PDF resumes (Full-Stack &amp; DAU Campus).</p></div>
      <div className="bg-surface border border-border rounded-2xl p-6 shadow-soft space-y-4">
        <h2 className="text-base font-semibold">Upload New Resume PDF</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="text" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label (e.g. DAU Campus Resume)" className="px-3 py-2 rounded-xl border border-border bg-bg text-sm" />
          <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={isPrimary} onChange={(e) => setIsPrimary(e.target.checked)} /> Set as Primary Download</label>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-medium cursor-pointer hover:brightness-95">
          <Upload className="w-4 h-4" /><span>{uploading ? 'Uploading PDF...' : 'Choose PDF File'}</span>
          <input type="file" accept="application/pdf" onChange={handleUpload} className="hidden" disabled={uploading} />
        </label>
      </div>
      <div className="space-y-3">
        {resumes.map((r) => (
          <div key={r._id} className="bg-surface border border-border rounded-2xl p-4 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary"><FileText className="w-5 h-5" /></div>
              <div><p className="font-semibold flex items-center gap-2">{r.label}{r.isPrimary && <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">Primary</span>}</p><p className="text-xs text-muted">{r.fileName}</p></div>
            </div>
            <div className="flex items-center gap-2">
              {!r.isPrimary && <button type="button" onClick={() => setPrimary(r)} className="px-3 py-1.5 rounded-xl border border-border text-xs font-medium hover:bg-slate-50 inline-flex items-center gap-1"><Star className="w-3.5 h-3.5" /> Make Primary</button>}
              <a href={r.fileUrl} target="_blank" rel="noreferrer" className="p-2 rounded-xl border border-border hover:bg-slate-50 text-primary"><ExternalLink className="w-4 h-4" /></a>
              <button type="button" onClick={() => toggleVisible(r._id)} className="p-2 rounded-xl border border-border hover:bg-slate-50">{r.isVisible ? <Eye className="w-4 h-4 text-success" /> : <EyeOff className="w-4 h-4 text-muted" />}</button>
              <button type="button" onClick={() => remove(r._id)} className="p-2 rounded-xl border border-border hover:bg-red-50 text-error"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
