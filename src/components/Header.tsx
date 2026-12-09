import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import resumePdf from '../assets/Faisal Resume.pdf';

const links = ['Work', 'About', 'Skills', 'Experience', 'Contact'];

const Header = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
    setDark(next);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 backdrop-blur-md" style={{ background: 'color-mix(in srgb, var(--paper) 80%, transparent)' }}>
      <div className="wrap flex items-center justify-between h-16 gap-4">
        <a href="#top" className="display text-2xl font-extrabold" aria-label="Muhammad Faisal, home">MF.</a>
        <nav aria-label="Sections" className="sans hidden md:flex gap-8 text-[0.95rem]">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="link">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button onClick={toggle} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} className="p-2 rounded-full hover:text-[var(--cobalt)]">
            {dark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn btn-solid !py-1.5 !text-sm">Resume</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
