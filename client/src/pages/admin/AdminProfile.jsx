import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import ImageUploadButton from '../../components/admin/ImageUploadButton';

export default function AdminProfile() {
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset, setValue, watch } = useForm();
  const photoUrl = watch('photoUrl');

  useEffect(() => {
    api.get('/admin/profile').then((res) => {
      const p = res.data.profile;
      reset({ ...p, typingRolesText: (p.typingRoles || []).join(', ') });
    }).catch((err) => toast.error(err.message)).finally(() => setLoading(false));
  }, [reset]);

  const onSubmit = async (values) => {
    try {
      const payload = {
        ...values,
        typingRoles: values.typingRolesText.split(',').map((s) => s.trim()).filter(Boolean),
        stats: {
          projectsCount: Number(values.stats?.projectsCount || 0),
          hackathonsCount: Number(values.stats?.hackathonsCount || 0),
          technologiesCount: Number(values.stats?.technologiesCount || 0),
        },
      };
      delete payload.typingRolesText;
      await api.put('/admin/profile', payload);
      toast.success('Profile updated');
    } catch (err) { toast.error(err.message); }
  };

  if (loading) return <div className="h-64 rounded-2xl bg-surface animate-pulse" />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold">Profile &amp; About</h1><p className="text-sm text-muted">Edit your hero intro, bio, photo, and social links.</p></div>
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:brightness-95">Save Changes</button>
      </div>
      <div className="bg-surface border border-border rounded-2xl p-6 shadow-soft space-y-5">
        <div className="flex items-center gap-5">
          {photoUrl ? <img src={photoUrl} alt="Profile" className="w-20 h-20 rounded-2xl object-cover border border-border" /> : <div className="w-20 h-20 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold text-xl">RS</div>}
          <div className="space-y-2">
            <ImageUploadButton label="Upload Profile Photo" onUploaded={(asset) => { setValue('photoUrl', asset.url); setValue('photoPublicId', asset.publicId); }} />
            <p className="text-xs text-muted">Recommended: square portrait (JPG/PNG/WEBP)</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Full Name</label><input {...register('name')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">Primary Role Title</label><input {...register('roleTitle')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Typing Roles (comma-separated)</label><input {...register('typingRolesText')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">Hero One-Line Pitch</label><textarea rows={2} {...register('shortPitch')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div className="md:col-span-2"><label className="block text-sm font-medium mb-1">About Bio</label><textarea rows={4} {...register('bio')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
        </div>
      </div>
      <div className="bg-surface border border-border rounded-2xl p-6 shadow-soft space-y-4">
        <h2 className="text-lg font-semibold">Contact, Socials &amp; Counters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium mb-1">Email</label><input {...register('email')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">Phone</label><input {...register('phone')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">Location</label><input {...register('location')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">Availability Badge</label><input {...register('availabilityText')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">LinkedIn URL</label><input {...register('socialLinks.linkedin')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">GitHub URL</label><input {...register('socialLinks.github')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">Website URL</label><input {...register('socialLinks.website')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">TryHackMe URL</label><input {...register('socialLinks.tryhackme')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">Projects Counter</label><input type="number" {...register('stats.projectsCount')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
          <div><label className="block text-sm font-medium mb-1">Hackathons Counter</label><input type="number" {...register('stats.hackathonsCount')} className="w-full px-3 py-2 rounded-xl border border-border bg-bg text-sm" /></div>
        </div>
      </div>
    </form>
  );
}
