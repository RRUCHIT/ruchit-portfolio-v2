import { Quote } from 'lucide-react';

export default function TestimonialsSection({ testimonials = [], enabled = true }) {
  if (!enabled || !testimonials.length) return null;
  return (
    <section id="testimonials" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-widest text-primary">Endorsements</p><h2 className="text-3xl font-bold mt-1">What People Say</h2></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t._id} className="glass-card rounded-2xl p-6 flex flex-col">
              <Quote className="w-6 h-6 text-primary/40 mb-3" />
              <p className="text-sm text-text/90 italic flex-1">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-border">
                {t.avatarUrl ? <img src={t.avatarUrl} alt={t.name} className="w-10 h-10 rounded-full object-cover" /> : <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">{t.name[0]}</div>}
                <div><p className="text-sm font-semibold">{t.name}</p><p className="text-xs text-muted">{t.role}{t.organization ? `, ${t.organization}` : ''}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
