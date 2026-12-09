import { experiences } from '../data';

const Experience = () => (
  <section id="experience" className="section">
    <div className="wrap">
      <h2 className="h2">Experience</h2>
      <ol className="max-w-3xl">
        {[...experiences].sort((a, b) => b.display_order - a.display_order).map((e) => (
          <li key={e.id} className="relative pl-8 pb-12 last:pb-0" style={{ borderLeft: '2px solid var(--line)' }}>
            <span className="absolute -left-[7px] top-2 w-3 h-3 rounded-full" style={{ background: 'var(--flare)' }} />
            <p className="sans mute text-sm">{e.duration}</p>
            <h3 className="text-3xl font-extrabold mt-1">{e.role}</h3>
            <p className="sans font-semibold mb-3" style={{ color: 'var(--cobalt)' }}>{e.company}</p>
            <p>{e.description}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
