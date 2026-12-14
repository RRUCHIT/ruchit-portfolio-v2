import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Copy, Trash2 } from 'lucide-react';
import api from '../../lib/api';
import ImageUploadButton from '../../components/admin/ImageUploadButton';

export default function AdminMedia() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try { const { data } = await api.get('/media'); setAssets(data.assets); }
    catch (err) { toast.error(err.message); } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const handleDelete = async (publicId) => {
    if (!window.confirm('Delete this image permanently from Cloudinary?')) return;
    await api.delete('/media', { data: { publicId, resourceType: 'image' } });
    toast.success('Deleted'); load();
  };

  const copyUrl = (url) => { navigator.clipboard.writeText(url); toast.success('URL copied'); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold">Media Library</h1><p className="text-sm text-muted">Cloudinary assets with automatic compression.</p></div>
        <ImageUploadButton label="Upload New Image" onUploaded={() => load()} />
      </div>
      {loading ? <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{[1, 2, 3, 4].map((n) => <div key={n} className="h-44 rounded-2xl bg-surface animate-pulse" />)}</div> : assets.length === 0 ? (
        <div className="bg-surface border border-border rounded-2xl p-12 text-center text-muted">No images uploaded yet.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {assets.map((asset) => (
            <div key={asset.publicId} className="bg-surface border border-border rounded-2xl overflow-hidden shadow-soft">
              <img src={asset.url} alt="" className="w-full h-36 object-cover" />
              <div className="p-3 flex items-center justify-between">
                <span className="text-xs text-muted uppercase">{asset.format} · {Math.round(asset.bytes / 1024)} KB</span>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => copyUrl(asset.url)} className="p-1.5 rounded-lg hover:bg-slate-100 text-primary"><Copy className="w-3.5 h-3.5" /></button>
                  <button type="button" onClick={() => handleDelete(asset.publicId)} className="p-1.5 rounded-lg hover:bg-red-50 text-error"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
