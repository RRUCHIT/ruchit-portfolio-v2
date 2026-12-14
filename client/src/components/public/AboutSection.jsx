import { GraduationCap, MapPin } from 'lucide-react';

export default function AboutSection({ profile, education = [] }) {
  const stats = [
    { label: 'Projects Built', value: `${profile?.stats?.projectsCount || 3}+` },
    { label: 'Hackathons', value: `${profile?.stats?.hackathonsCount || 3}+` },
    { label: 'Technologies', value: `${profile?.stats?.technologiesCount || 20}+` },
  ];
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-widest text-primary">About Me</p><h2 className="text-3xl font-bold mt-1">Engineering with clarity &amp; purpose</h2></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              {profile?.photoUrl ? <img src={profile.photoUrl} alt={profile.name} className="w-20 h-20 rounded-2xl object-cover border border-border" /> : <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-secondary text-white font-heading font-bold text-2xl flex items-center justify-center shrink-0">RS</div>}
              <div>
                <h3 className="text-xl font-bold">{profile?.name}</h3>
                <p className="text-sm text-primary font-medium">{profile?.roleTitle}</p>
                {profile?.location && <p className="text-xs text-muted mt-1 inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {profile.location}</p>}
              </div>
            </div>
            <p className="text-sm sm:text-base text-muted leading-relaxed whitespace-pre-line">{profile?.bio}</p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
              {stats.map((s) => <div key={s.label}><p className="text-2xl sm:text-3xl font-bold font-heading text-primary">{s.value}</p><p className="text-xs text-muted mt-0.5">{s.label}</p></div>)}
            </div>
          </div>
          <div className="lg:col-span-5 space-y-4">
            {education.map((edu) => (
              <div key={edu._id} className="glass-card rounded-2xl p-5 flex gap-4">
                <div className="p-2.5 h-fit rounded-xl bg-primary/10 text-primary"><GraduationCap className="w-5 h-5" /></div>
                <div>
                  <span className="text-xs font-medium text-primary">{edu.startDate} – {edu.endDate}</span>
                  <h3 className="font-semibold text-base mt-0.5">{edu.degree}</h3>
                  <p className="text-sm text-muted">{edu.institution}</p>
                  {edu.grade && <span className="inline-block mt-2 text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{edu.grade}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
