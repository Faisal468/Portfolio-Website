import { useState } from 'react';
import { ArrowUpRight, Github, Plus } from 'lucide-react';
import { projects } from '../data';

const Projects = () => {
  const [open, setOpen] = useState<string | null>(projects[0].id);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2 className="h2">Selected work</h2>
        <div style={{ borderTop: '1px solid var(--line)' }}>
          {projects.map((p) => {
            const isOpen = open === p.id;
            return (
              <div key={p.id} className="row">
                <button
                  className="row-head"
                  aria-expanded={isOpen}
                  aria-controls={`p-${p.id}`}
                  onClick={() => setOpen(isOpen ? null : p.id)}
                >
                  <span className="row-title">{p.title}</span>
                  <Plus className="shrink-0 transition-transform" style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }} />
                </button>
                <div id={`p-${p.id}`} className="row-body" data-open={isOpen} role="region">
                  <div>
                    <div className="grid md:grid-cols-[1fr_20rem] gap-8 pb-10">
                      <div>
                        <p className="prose">{p.description}</p>
                        <ul className="flex flex-wrap gap-2 mt-5">
                          {p.tech_stack.map((t) => <li key={t} className="tag">{t}</li>)}
                        </ul>
                        <div className="sans flex gap-6 mt-6">
                          {p.live_url && (
                            <a href={p.live_url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                              Live site <ArrowUpRight size={16} />
                            </a>
                          )}
                          {p.github_url && (
                            <a href={p.github_url.replace(/\.git$/, '')} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                              <Github size={16} /> Source
                            </a>
                          )}
                        </div>
                      </div>
                      {p.image_url && (
                        <img src={p.image_url} alt={`${p.title} screenshot`} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-xl" style={{ border: '1px solid var(--line)' }} />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
