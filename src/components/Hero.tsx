import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import FaisalImg from '../assets/Faisal.jpeg';

// A dot grid that "classifies" the points nearest the cursor, a nod to the ML half of the work.
const DotField = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gap = 30, reach = 170;
    let w = 0, h = 0, raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw();
    };
    const draw = () => {
      const css = getComputedStyle(document.documentElement);
      const base = css.getPropertyValue('--cobalt').trim(), hot = css.getPropertyValue('--flare').trim();
      ctx.clearRect(0, 0, w, h);
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const t = Math.max(0, 1 - Math.hypot(x - mouse.x, y - mouse.y) / reach);
          ctx.globalAlpha = 0.22 + t * 0.78;
          ctx.fillStyle = t > 0.45 ? hot : base;
          ctx.beginPath();
          ctx.arc(x, y, 1.4 + t * t * 5, 0, 7);
          ctx.fill();
        }
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };

    resize();
    window.addEventListener('resize', resize);
    if (!still) { window.addEventListener('pointermove', move); draw(); }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 w-full h-full" />;
};

const Hero = () => (
  <section id="top" className="relative min-h-screen flex items-end overflow-hidden pt-28 pb-16">
    <DotField />
    <div className="wrap relative w-full">
      <div className="grid md:grid-cols-[1fr_auto] gap-10 items-end">
        <div>
          <h1 className="rise font-extrabold text-[clamp(3.5rem,13vw,10.5rem)]">
            Muhammad<br />Faisal
          </h1>
          <p className="rise prose mt-8 text-[1.35rem] leading-snug" style={{ animationDelay: '.15s' }}>
            I build full-stack web apps and the AI inside them: machine learning models,
            agentic workflows and Python automation that takes repetitive work off people's plates.
            React and Node for the product, TensorFlow and PyTorch for the intelligence.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: '.3s' }}>
            <a href="#work" className="btn btn-solid">See my work <ArrowUpRight size={18} /></a>
            <a href="#contact" className="btn">Hire me</a>
          </div>
        </div>
        <img
          src={FaisalImg}
          alt="Portrait of Muhammad Faisal"
          className="rise hidden md:block w-64 h-80 object-cover rounded-[2rem] rotate-3 shadow-[0.75rem_0.75rem_0_var(--cobalt)]"
          style={{ animationDelay: '.2s' }}
        />
      </div>
    </div>
  </section>
);

export default Hero;
