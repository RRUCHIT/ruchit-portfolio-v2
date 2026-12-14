import { useMemo, useState } from 'react';
import { ExternalLink, Github, Info, Star } from 'lucide-react';
import ProjectDetailModal from './ProjectDetailModal';
import TiltCard from './TiltCard';

export default function ProjectsSection({ projects = [], tiltEnabled = true }) {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [projects]);
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const visibleProjects = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div><p className="text-xs font-semibold uppercase tracking-widest text-primary">Portfolio</p><h2 className="text-3xl font-bold mt-1">Featured Projects</h2></div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => <button key={cat} type="button" onClick={() => setFilter(cat)} className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${filter === cat ? 'bg-primary text-white' : 'bg-surface border border-border text-muted hover:text-text'}`}>{cat}</button>)}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <TiltCard key={project._id} enabled={tiltEnabled} className="h-full">
              <article className="glass-card rounded-2xl overflow-hidden flex flex-col h-full">
                <div className="h-44 bg-primary/10 relative overflow-hidden">
                  {project.images?.[0]?.url ? <img src={project.images[0].url} alt={project.title} loading="lazy" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center p-6 text-center"><span className="font-heading font-bold text-lg text-primary/80">{project.title}</span></div>}
                  {project.featured && <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-surface/90 text-warning border border-border"><Star className="w-3 h-3 fill-warning" /> Featured</span>}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-muted mb-1"><span>{project.category}</span><span>{project.period}</span></div>
                  <h3 className="text-lg font-bold text-text">{project.title}</h3>
                  <p className="text-sm text-muted mt-2 line-clamp-3 flex-1">{project.shortDescription}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">{(project.techStack || []).slice(0, 5).map((tech) => <span key={tech} className="text-[11px] px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{tech}</span>)}</div>
                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-border">
                    <button type="button" onClick={() => setSelectedProject(project)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"><Info className="w-3.5 h-3.5" /> Case Study</button>
                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`} className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-border text-[11px] font-semibold text-muted hover:text-primary"><Github className="w-3.5 h-3.5" /> GitHub</a>}
                      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${project.title} Live Demo`} className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg border border-border text-[11px] font-semibold text-muted hover:text-primary">Live Demo <ExternalLink className="w-3.5 h-3.5" /></a>}
                    </div>
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
      {selectedProject && <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
}
