import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';

const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </main>
    <footer className="wrap py-10 sans text-sm mute border-t" style={{ borderColor: 'var(--line)' }}>
      © {new Date().getFullYear()} Muhammad Faisal. Islamabad, Pakistan.
    </footer>
  </>
);

export default App;
