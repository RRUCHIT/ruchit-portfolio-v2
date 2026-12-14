import { useState } from 'react';
import toast from 'react-hot-toast';
import { Upload } from 'lucide-react';
import api from '../../lib/api';

export default function ImageUploadButton({ onUploaded, label = 'Upload Image' }) {
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    setUploading(true);
    try {
      const { data } = await api.post('/media/image', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Image uploaded');
      onUploaded(data.asset);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-border bg-bg hover:bg-slate-100 text-xs font-medium cursor-pointer">
      <Upload className="w-3.5 h-3.5 text-primary" />
      <span>{uploading ? 'Uploading...' : label}</span>
      <input type="file" accept="image/*" onChange={handleFile} className="hidden" disabled={uploading} />
    </label>
  );
}
