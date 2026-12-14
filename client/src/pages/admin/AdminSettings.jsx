import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import { ACCENT_PRESETS, getAccentTheme, normalizeAccentSettings, useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import ImageUploadButton from '../../components/admin/ImageUploadButton';

export default function AdminSettings() {
  const { setAccent } = useTheme();
  const { admin, checkSession } = useAuth();
  const [settings, setSettings] = useState(null);
  const [security, setSecurity] = useState({ currentPassword: '', newPassword: '', twoFactorEnabled: false });

  useEffect(() => { api.get('/admin/settings').then((res) => setSettings(normalizeAccentSettings(res.data.settings))); }, []);
  useEffect(() => { if (admin) setSecurity((prev) => ({ ...prev, twoFactorEnabled: admin.twoFactorEnabled })); }, [admin]);

  const saveSettings = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put('/admin/settings', settings);
      const normalized = normalizeAccentSettings(data.settings);
      setSettings(normalized);
      setAccent(getAccentTheme(normalized));
      toast.success('Site settings saved');
    } catch (err) { toast.error(err.message); }
  };

  const saveSecurity = async (e) => {
    e.preventDefault();
    try {
      await api.patch('/auth/security', security);
      toast.success('Security settings updated');
      setSecurity((prev) => ({ ...prev, currentPassword: '', newPassword: '' }));
      checkSession();
    } catch (err) { toast.error(err.message); }
  };

  if (!settings) return <div className="h-64 rounded-2xl bg-surface animate-pulse" />;

  return (
    <div className="space-y-8 max-w-4xl">
      <form onSubmit={saveSettings} className="bg-surface border border-border rounded-2xl p-6 shadow-soft space-y-5">
        <div className="flex items-center justify-between">
          <div><h1 className="text-xl font-bold">Theme, 3D &amp; SEO Settings</h1><p className="text-sm text-muted">Customize accent palette, 3D canvas, and Open Graph metadata.</p></div>
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium">Save Settings</button>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Accent Color Preset</label>
          <div className="flex flex-wrap gap-3">
            {Object.entries(ACCENT_PRESETS).map(([key, preset]) => (
              <button key={key} type="button" onClick={() => setSettings({ ...settings, accentPreset: key, primaryColor: preset.primary, secondaryColor: preset.secondary })} className={`px-3 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 ${settings.accentPreset === key ? 'border-primary ring-2 ring-primary/20' : 'border-border'}`}>
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: preset.primary }} />{preset.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {[['defaultDarkMode', 'Enable Dark Mode as Default'], ['enable3D', 'Enable 3D Scenes (R3F)'], ['enableCustomCursor', 'Enable Custom Follower Cursor'], ['showBlogSection', 'Show Blog / Notes Section'], ['showTestimonialsSection', 'Show Testimonials Section']].map(([key, label]) => (
            <label key={key} className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={Boolean(settings[key])} onChange={(e) => setSettings({ ...settings, [key]: e.target.checked })} /> {label}</label>
          ))}
        </div>
        <div className="space-y-3 pt-2">
          <div><label className="block text-sm font-medium mb-1">SEO Title</label><input value={settings.seoTitle || ''} onChange={(e) => setSettings({ ...settings, seoTitle: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">SEO Description</label><textarea rows={2} value={settings.seoDescription || ''} onChange={(e) => setSettings({ ...settings, seoDescription: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div className="flex items-center gap-4">{settings.ogImageUrl && <img src={settings.ogImageUrl} alt="OG" className="w-24 h-14 object-cover rounded-xl border border-border" />}<ImageUploadButton label="Upload OG Social Image" onUploaded={(asset) => setSettings({ ...settings, ogImageUrl: asset.url })} /></div>
          <div><label className="block text-sm font-medium mb-1">Footer Text</label><input value={settings.footerText || ''} onChange={(e) => setSettings({ ...settings, footerText: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
        </div>
      </form>
      <form onSubmit={saveSecurity} className="bg-surface border border-border rounded-2xl p-6 shadow-soft space-y-4">
        <h2 className="text-lg font-bold">Admin Security &amp; 2FA</h2>
        <label className="inline-flex items-center gap-2 text-sm"><input type="checkbox" checked={security.twoFactorEnabled} onChange={(e) => setSecurity({ ...security, twoFactorEnabled: e.target.checked })} /> Require Email OTP (2FA) on Admin Login</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input type="password" placeholder="Current Password (only if changing)" value={security.currentPassword} onChange={(e) => setSecurity({ ...security, currentPassword: e.target.value })} className="px-3 py-2 rounded-xl border border-border bg-bg text-sm" />
          <input type="password" placeholder="New Password (min 8 chars)" value={security.newPassword} onChange={(e) => setSecurity({ ...security, newPassword: e.target.value })} className="px-3 py-2 rounded-xl border border-border bg-bg text-sm" />
        </div>
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-text text-bg text-sm font-medium">Update Security</button>
      </form>
    </div>
  );
}
