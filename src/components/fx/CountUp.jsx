import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';

// Número que cuenta desde 0 cuando aparece en pantalla.
export default function CountUp({ to, pad = 0, suffix = '', duration = 1.4, className }) {
  const ref = useRef(null);
  const final = `${String(to).padStart(pad, '0')}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let controls;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        controls = animate(0, to, {
          duration,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => {
            el.textContent = `${String(Math.round(v)).padStart(pad, '0')}${suffix}`;
          },
        });
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      controls?.stop();
      el.textContent = final;
    };
  }, [to, pad, suffix, duration, final]);

  return (
    <span ref={ref} className={className}>
      {final}
    </span>
  );
}
