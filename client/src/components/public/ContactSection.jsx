import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import api from '../../lib/api';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(2, 'Please add a short subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export default function ContactSection({ profile }) {
  const [sending, setSending] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (values) => {
    setSending(true);
    try {
      await api.post('/messages', values);
      toast.success('Message sent! I will get back to you soon.');
      reset();
    } catch (err) { toast.error(err.message); } finally { setSending(false); }
  };

  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-widest text-primary">Get In Touch</p><h2 className="text-3xl font-bold mt-1">Let&apos;s Work Together</h2></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 glass-card rounded-2xl p-6 sm:p-8 space-y-5">
            <h3 className="text-xl font-bold">Direct Contact</h3>
            <p className="text-sm text-muted">Have an internship, full-stack project, or hackathon collaboration in mind? Send a message or reach out directly.</p>
            <div className="space-y-3 text-sm">
              {profile?.email && <a href={`mailto:${profile.email}`} className="flex items-center gap-3 p-3 rounded-xl bg-bg border border-border hover:border-primary/40"><Mail className="w-4 h-4 text-primary" /><span>{profile.email}</span></a>}
              {profile?.phone && <a href={`tel:${profile.phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 p-3 rounded-xl bg-bg border border-border hover:border-primary/40"><Phone className="w-4 h-4 text-primary" /><span>{profile.phone}</span></a>}
              {profile?.socialLinks?.linkedin && <a href={profile.socialLinks.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-bg border border-border hover:border-primary/40"><Linkedin className="w-4 h-4 text-primary" /><span>LinkedIn Profile</span></a>}
              {profile?.socialLinks?.github && <a href={profile.socialLinks.github} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-3 rounded-xl bg-bg border border-border hover:border-primary/40"><Github className="w-4 h-4 text-primary" /><span>GitHub Repositories</span></a>}
            </div>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium mb-1">Your Name</label><input {...register('name')} placeholder="Jane Doe" className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-bg text-sm" />{errors.name && <p className="text-xs text-error mt-1">{errors.name.message}</p>}</div>
              <div><label className="block text-sm font-medium mb-1">Your Email</label><input type="email" {...register('email')} placeholder="jane@example.com" className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-bg text-sm" />{errors.email && <p className="text-xs text-error mt-1">{errors.email.message}</p>}</div>
            </div>
            <div><label className="block text-sm font-medium mb-1">Subject</label><input {...register('subject')} placeholder="Internship / Project Collaboration" className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-bg text-sm" />{errors.subject && <p className="text-xs text-error mt-1">{errors.subject.message}</p>}</div>
            <div><label className="block text-sm font-medium mb-1">Message</label><textarea rows={4} {...register('message')} placeholder="Tell me about your project or opportunity..." className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-bg text-sm" />{errors.message && <p className="text-xs text-error mt-1">{errors.message.message}</p>}</div>
            <button type="submit" disabled={sending} className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary text-white text-sm font-medium hover:opacity-95 disabled:opacity-50"><Send className="w-4 h-4" />{sending ? 'Sending...' : 'Send Message'}</button>
          </form>
        </div>
      </div>
    </section>
  );
}
