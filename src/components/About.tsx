const journey = [
  ['2023', 'Started programming and got hooked.'],
  ['2024', 'Built and launched my first major web application.'],
  ['2025', 'Led my team through the final-year project and defended it.'],
  ['2026', 'AI Intern at Mobilink Bank, automating banking processes with Python. Open to full-time roles.'],
];

const About = () => (
  <section id="about" className="section">
    <div className="wrap grid md:grid-cols-2 gap-16">
      <div>
        <h2 className="h2">About</h2>
        <div className="prose space-y-5">
          <p>
            I'm a full-stack developer. I build both the frontend and the backend, so a feature
            ships from database to screen without a handoff in the middle.
          </p>
          <p>
            I also train machine learning models and wire them into products: recommendation
            systems, image and speech classifiers, and chatbots.
          </p>
          <p>I'm looking for a job where I can contribute and keep growing.</p>
        </div>
      </div>
      <ol className="md:pt-28 space-y-6">
        {journey.map(([year, text]) => (
          <li key={year} className="flex gap-6 items-baseline pb-6" style={{ borderBottom: '1px solid var(--line)' }}>
            <span className="display text-4xl font-extrabold w-24 shrink-0" style={{ color: 'var(--cobalt)' }}>{year}</span>
            <span>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default About;
