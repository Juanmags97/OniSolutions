import { useEffect, useRef } from 'react';

// Texto que se "descifra" letra por letra, como una terminal.
// El HTML siempre trae el texto final (SEO y sin JavaScript se lee bien);
// el efecto corre solo en el navegador y respeta "reducir movimiento".
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@';

export default function Scramble({ text, delay = 0, duration = 900, onView = false, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let raf = 0;
    let timer = 0;
    let started = false;
    const chars = [...text];

    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const revealed = Math.floor(p * chars.length);
        el.textContent = chars
          .map((c, i) => (i < revealed || c === ' ' ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join('');
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    let io;
    if (onView) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            timer = window.setTimeout(run, delay);
            io.disconnect();
          }
        },
        { threshold: 0.6 },
      );
      io.observe(el);
    } else {
      timer = window.setTimeout(run, delay);
    }

    return () => {
      io?.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, delay, duration, onView]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
