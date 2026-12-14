import { useMemo, useState } from 'react';

export default function SkillsSection({ skills = [], skills3DSlot }) {
  const groups = useMemo(() => ['All', ...new Set(skills.map((s) => s.group))], [skills]);
  const [selectedGroup, setSelectedGroup] = useState('All');
  const filtered = selectedGroup === 'All' ? skills : skills.filter((s) => s.group === selectedGroup);

  return (
    <section id="skills" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div><p className="text-xs font-semibold uppercase tracking-widest text-primary">Tech Stack</p><h2 className="text-3xl font-bold mt-1">Skills &amp; Core Competencies</h2></div>
          <div className="flex flex-wrap gap-2">
            {groups.map((g) => <button key={g} type="button" onClick={() => setSelectedGroup(g)} className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${selectedGroup === g ? 'bg-primary text-white' : 'bg-surface border border-border text-muted hover:text-text'}`}>{g}</button>)}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {skills3DSlot && <div className="lg:col-span-5">{skills3DSlot}</div>}
          <div className={`${skills3DSlot ? 'lg:col-span-7' : 'lg:col-span-12'} grid grid-cols-1 sm:grid-cols-2 gap-4`}>
            {filtered.map((skill) => (
              <div key={skill._id} className="glass-card rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <div><p className="font-semibold text-sm">{skill.name}</p><p className="text-[11px] text-muted">{skill.group}</p></div>
                  <span className="text-xs font-semibold text-primary">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-border overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${skill.level}%`, background: 'linear-gradient(90deg, var(--color-primary), var(--color-secondary))' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
