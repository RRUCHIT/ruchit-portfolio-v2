import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectDetailModal({ project, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-surface border border-border rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <div><span className="text-xs font-semibold text-primary uppercase tracking-wider">{project.category} · {project.period}</span><h2 className="text-2xl font-bold mt-1">{project.title}</h2></div>
          <button type="button" onClick={onClose} aria-label="Close modal" className="p-2 rounded-xl border border-border hover:bg-primary/5"><X className="w-5 h-5" /></button>
        </div>
        {project.images?.[0]?.url && <img src={project.images[0].url} alt={project.title} className="w-full h-64 object-cover rounded-2xl border border-border" />}
        <p className="text-sm sm:text-base text-muted">{project.shortDescription}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.problem && <div className="p-4 rounded-2xl bg-bg border border-border"><h3 className="font-semibold text-sm text-text mb-1">Problem</h3><p className="text-sm text-muted">{project.problem}</p></div>}
          {project.solution && <div className="p-4 rounded-2xl bg-bg border border-border"><h3 className="font-semibold text-sm text-text mb-1">Solution</h3><p className="text-sm text-muted">{project.solution}</p></div>}
        </div>
        {project.features?.length > 0 && (
          <div><h3 className="font-semibold text-sm mb-2">Key Features</h3><ul className="space-y-1.5">{project.features.map((feat, i) => <li key={i} className="flex items-start gap-2 text-sm text-muted"><CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" /><span>{feat}</span></li>)}</ul></div>
        )}
        {project.result && <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20"><h3 className="font-semibold text-sm text-primary mb-1">Result &amp; Impact</h3><p className="text-sm text-text">{project.result}</p></div>}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border">
          <div className="flex flex-wrap gap-1.5">{(project.techStack || []).map((t) => <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-bg border border-border">{t}</span>)}</div>
          <div className="flex items-center gap-3">
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border text-sm font-medium hover:border-primary"><Github className="w-4 h-4" /> Code</a>}
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium"><ExternalLink className="w-4 h-4" /> Live Demo</a>}
          </div>
        </div>
      </div>
    </div>
  );
}
