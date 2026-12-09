import { skills } from '../data';

const groups = ['Frontend', 'Backend', 'AI & Automation', 'Tools'];

const Skills = () => (
  <section id="skills" className="section">
    <div className="wrap">
      <h2 className="h2">Skills</h2>
      <div className="grid md:grid-cols-4 gap-12">
        {groups.map((g) => (
          <div key={g}>
            <h3 className="text-2xl font-extrabold mb-4">{g}</h3>
            <ul className="space-y-1">
              {skills.filter((s) => s.category === g).map((s) => <li key={s.id}>{s.name}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
