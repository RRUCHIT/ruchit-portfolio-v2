import { useEffect, useState } from 'react';
import { ArrowDownRight, ChevronDown, Download, Github, Globe, Linkedin } from 'lucide-react';
import HeroSceneDetails from './HeroSceneDetails';

export default function HeroSection({ profile, resumes = [], hero3DSlot }) {
  const roles = profile?.typingRoles?.length ? profile.typingRoles : [profile?.roleTitle || 'Full-Stack Developer'];
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx % roles.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(current.slice(0, displayed.length + 1));
        if (displayed.length + 1 === current.length) setTimeout(() => setDeleting(true), 1400);
      } else {
        setDisplayed(current.slice(0, displayed.length - 1));
        if (displayed.length === 0) { setDeleting(false); setRoleIdx((i) => (i + 1) % roles.length); }
      }
    }, deleting ? 40 : 75);
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx, roles]);

  const primaryResume = resumes.find((r) => r.isPrimary) || resumes[0];

  return (
    <section id="hero" className="relative overflow-hidden py-16 lg:py-24">
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-secondary/15 blur-3xl" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          {profile?.availabilityText && (
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />{profile.availabilityText}
            </span>
          )}
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text leading-tight">
              Hi, I&apos;m <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{profile?.name || 'Ruchit Solanki'}</span>
            </h1>
            <p className="mt-3 text-xl sm:text-2xl font-heading font-semibold text-text/90 min-h-[2rem]">
              {displayed}<span className="inline-block w-0.5 h-6 bg-primary ml-1 align-middle animate-pulse" />
            </p>
          </div>
          <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">{profile?.shortPitch}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href="#projects" className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-medium text-sm shadow-soft hover:opacity-95">
              View Projects <ArrowDownRight className="w-4 h-4" />
            </a>
            {primaryResume && (
              <div className="relative">
                <div className="inline-flex rounded-2xl border border-border bg-surface shadow-soft overflow-hidden">
                  <a href={primaryResume.fileUrl} target="_blank" rel="noreferrer" download className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-text hover:bg-primary/5">
                    <Download className="w-4 h-4 text-primary" /> Download Resume
                  </a>
                  {resumes.length > 1 && (
                    <button type="button" onClick={() => setResumeMenuOpen((o) => !o)} aria-label="Choose resume version" className="px-2.5 border-l border-border hover:bg-primary/5 text-muted">
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  )}
                </div>
                {resumeMenuOpen && resumes.length > 1 && (
                  <div className="absolute left-0 mt-2 w-64 bg-surface border border-border rounded-2xl shadow-xl p-1.5 z-30">
                    {resumes.map((r) => (
                      <a key={r._id} href={r.fileUrl} target="_blank" rel="noreferrer" download onClick={() => setResumeMenuOpen(false)} className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium hover:bg-primary/5 text-text">
                        <span>{r.label}</span><Download className="w-3.5 h-3.5 text-primary" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3 pt-2">
            {profile?.socialLinks?.github && <a href={profile.socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2.5 rounded-xl border border-border bg-surface text-muted hover:text-primary"><Github className="w-5 h-5" /></a>}
            {profile?.socialLinks?.linkedin && <a href={profile.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-xl border border-border bg-surface text-muted hover:text-primary"><Linkedin className="w-5 h-5" /></a>}
            {profile?.socialLinks?.website && <a href={profile.socialLinks.website} target="_blank" rel="noreferrer" aria-label="Website" className="p-2.5 rounded-xl border border-border bg-surface text-muted hover:text-primary"><Globe className="w-5 h-5" /></a>}
          </div>
        </div>
        <div className="lg:col-span-5">
          {hero3DSlot || (
            <div className="hero-scene hero-scene-fallback relative w-full aspect-square max-w-md mx-auto">
              <div className="hero-scene-fallback-device" aria-hidden="true">
                <div className="hero-scene-fallback-screen">
                  <div className="hero-scene-fallback-titlebar">
                    <span><i /><i /><i /></span>
                    <span>ruchit / portfolio</span>
                  </div>
                  <div className="hero-scene-fallback-code">
                    <p><span className="hero-code-purple">const</span> developer = {'{'}</p>
                    <p className="hero-code-indent">name: <strong>{profile?.name || 'Ruchit Solanki'}</strong>,</p>
                    <p className="hero-code-indent">role: <strong>M.Sc. IT + MERN</strong>,</p>
                    <p className="hero-code-indent">focus: <strong>Electron, ML, and security</strong></p>
                    <p>{'}'}</p>
                  </div>
                </div>
                <div className="hero-scene-fallback-base" />
              </div>
              <HeroSceneDetails name={profile?.name} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
