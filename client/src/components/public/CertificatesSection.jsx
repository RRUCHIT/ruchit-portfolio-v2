import { ExternalLink, ShieldCheck } from 'lucide-react';

export default function CertificatesSection({ certificates = [] }) {
  if (!certificates.length) return null;
  return (
    <section id="certificates" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10"><p className="text-xs font-semibold uppercase tracking-widest text-primary">Credentials</p><h2 className="text-3xl font-bold mt-1">Certificates</h2></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div key={cert._id} className="glass-card rounded-2xl overflow-hidden flex flex-col">
              {cert.imageUrl && <img src={cert.imageUrl} alt={cert.title} loading="lazy" className="w-full h-44 object-cover border-b border-border" />}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-primary text-xs font-semibold"><ShieldCheck className="w-4 h-4" /><span>{cert.issuer}</span></div>
                <h3 className="font-bold text-base mt-1">{cert.title}</h3>
                {cert.issueDate && <p className="text-xs text-muted mt-1">{cert.issueDate}</p>}
                {cert.credentialUrl && <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-primary mt-4 hover:underline">View Credential <ExternalLink className="w-3.5 h-3.5" /></a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
