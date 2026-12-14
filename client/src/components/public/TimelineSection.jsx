import { Briefcase, GraduationCap } from 'lucide-react';

export default function TimelineSection({ experience = [], education = [] }) {
  return (
    <section id="timeline" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-widest text-primary">Journey</p><h2 className="text-3xl font-bold mt-1">Experience, Leadership &amp; Education</h2></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><Briefcase className="w-5 h-5 text-primary" /> Positions &amp; Experience</h3>
            <div className="relative pl-6 border-l-2 border-border space-y-6">
              {experience.map((exp) => (
                <div key={exp._id} className="relative glass-card rounded-2xl p-5">
                  <span className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-bg" />
                  <span className="text-xs font-semibold text-primary">{exp.startDate} – {exp.endDate} · {exp.type}</span>
                  <h4 className="text-base font-bold mt-1">{exp.role}</h4>
                  <p className="text-sm text-muted">{exp.organization}</p>
                  {exp.highlights?.length > 0 && <ul className="mt-3 space-y-1 text-sm text-muted list-disc list-inside">{exp.highlights.map((h, idx) => <li key={idx}>{h}</li>)}</ul>}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><GraduationCap className="w-5 h-5 text-primary" /> Academic Background</h3>
            <div className="relative pl-6 border-l-2 border-border space-y-6">
              {education.map((edu) => (
                <div key={edu._id} className="relative glass-card rounded-2xl p-5">
                  <span className="absolute -left-[31px] top-6 w-3.5 h-3.5 rounded-full bg-secondary ring-4 ring-bg" />
                  <span className="text-xs font-semibold text-primary">{edu.startDate} – {edu.endDate}</span>
                  <h4 className="text-base font-bold mt-1">{edu.degree}</h4>
                  <p className="text-sm text-muted">{edu.institution} {edu.location ? `· ${edu.location}` : ''}</p>
                  {edu.description && <p className="text-sm text-muted mt-2">{edu.description}</p>}
                  {edu.grade && <span className="inline-block mt-3 text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{edu.grade}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
