import { Award, ExternalLink, Shield, Trophy } from 'lucide-react';

export default function AchievementsSection({ achievements = [] }) {
  if (!achievements.length) return null;
  return (
    <section id="achievements" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-widest text-primary">Milestones</p><h2 className="text-3xl font-bold mt-1">Achievements &amp; Hackathons</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item) => {
            const Icon = item.category === 'Competition' ? Trophy : item.category === 'Badge' ? Shield : Award;
            return (
              <div key={item._id} className="glass-card rounded-2xl p-6 flex flex-col">
                <div className="flex items-center justify-between mb-4"><div className="p-2.5 rounded-xl bg-primary/10 text-primary"><Icon className="w-5 h-5" /></div><span className="text-xs font-medium text-muted">{item.date}</span></div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">{item.category}</span>
                <h3 className="text-base font-bold mt-1">{item.title}</h3>
                {item.issuer && <p className="text-xs text-muted mt-0.5">{item.issuer}</p>}
                <p className="text-sm text-muted mt-3 flex-1">{item.description}</p>
                {item.link && <a href={item.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-4 hover:underline">Verify <ExternalLink className="w-3.5 h-3.5" /></a>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
