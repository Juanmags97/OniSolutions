import { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

// Capa global: barra de neón que avanza al bajar + halo violeta que sigue al cursor.
export default function FxLayer() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const glow = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    let raf = 0;
    let x = 0;
    let y = 0;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        if (glow.current) {
          glow.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
          glow.current.style.opacity = '1';
        }
        raf = 0;
      });
    };
    const hide = () => {
      if (glow.current) glow.current.style.opacity = '0';
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-purple-500 via-fuchsia-400 to-purple-300 shadow-[0_2px_12px_rgba(232,121,249,0.7)] pointer-events-none"
      />
      <div
        ref={glow}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[45] w-[600px] h-[600px] rounded-full opacity-0 transition-opacity duration-500 pointer-events-none mix-blend-screen bg-[radial-gradient(circle,rgba(157,78,221,0.11),transparent_60%)]"
      />
    </>
  );
}
