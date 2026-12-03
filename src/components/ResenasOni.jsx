import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { GOOGLE, TESTIMONIOS } from '../contenido';
import { GOOGLE_RESENA_URL } from '../contacto';
import Scramble from './fx/Scramble';

export function Estrellas({ className = '' }) {
  return (
    <span className={`inline-flex gap-0.5 text-amber-400 ${className}`} role="img" aria-label="5 de 5 estrellas">
      {[0, 1, 2, 3, 4].map((i) => (
        <i key={i} className="fa-solid fa-star" aria-hidden="true"></i>
      ))}
    </span>
  );
}

// Sello chico de Google (lo usa también el inicio)
export function SelloGoogle({ className = '' }) {
  return (
    <a
      href={GOOGLE.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-purple-500/25 bg-[#120F1D]/80 backdrop-blur-sm hover:border-amber-400/50 transition-colors ${className}`}
    >
      <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-sm">
        <i className="fa-brands fa-google text-[#4285F4]" aria-hidden="true"></i>
      </span>
      <span className="text-left leading-tight">
        <span className="flex items-center gap-2">
          <strong className="text-sm text-white tabular-nums">{GOOGLE.nota}</strong>
          <Estrellas className="text-[11px]" />
        </span>
        <span className="block text-[10px] text-neutral-400 group-hover:text-neutral-200 transition-colors">
          {GOOGLE.total} opiniones en Google
        </span>
      </span>
    </a>
  );
}

function Tarjeta({ nombre, texto }) {
  return (
    <figure className="w-[300px] sm:w-[340px] shrink-0 mx-2.5 p-6 rounded-2xl border border-purple-500/20 bg-[#120F1D] hover:border-amber-400/40 transition-colors flex flex-col">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-500 flex items-center justify-center font-bold text-white" aria-hidden="true">
          {nombre.charAt(0)}
        </span>
        <span className="min-w-0">
          <strong className="block text-sm text-white truncate">{nombre}</strong>
          <Estrellas className="text-[10px]" />
        </span>
        <i className="fa-brands fa-google ml-auto text-neutral-500" aria-hidden="true"></i>
      </div>
      <blockquote className="mt-4 text-sm leading-relaxed text-neutral-300">“{texto}”</blockquote>
      <figcaption className="sr-only">Reseña de {nombre} en Google</figcaption>
    </figure>
  );
}

export default function ResenasOni() {
  const cinta = useRef(null);

  // Pausa la cinta cuando no está en pantalla
  useEffect(() => {
    const el = cinta.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-off', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="opiniones" className="relative py-28 bg-[#0D0B12] overflow-hidden border-t border-purple-500/10 scroll-mt-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-end mb-14">
        <div>
          <span className="text-purple-400 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20">
            // 評判 Opiniones
          </span>
          <h2 className="mt-5 text-3xl sm:text-5xl font-extrabold tracking-tight [font-family:'Orbitron',sans-serif]">
            <Scramble text="Lo que dicen" onView />{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
              <Scramble text="nuestros clientes" onView delay={300} />
            </span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-5 p-5 rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-400/10 to-[#120F1D] shadow-[0_16px_50px_rgba(251,191,36,0.12)]"
        >
          <span className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-2xl shrink-0">
            <i className="fa-brands fa-google text-[#4285F4]" aria-hidden="true"></i>
          </span>
          <div>
            <div className="flex items-center gap-3">
              <strong className="text-4xl font-black tabular-nums [font-family:'Orbitron',sans-serif]">{GOOGLE.nota}</strong>
              <Estrellas className="text-lg" />
            </div>
            <span className="block mt-1 text-xs text-neutral-400">
              {GOOGLE.total} opiniones en Google · todas de 5 estrellas
            </span>
          </div>
        </motion.div>
      </div>

      <div ref={cinta} className="fx-marquee relative [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="fx-marquee-track fx-marquee-slow">
          {[0, 1].map((copia) => (
            <div key={copia} className="flex shrink-0" aria-hidden={copia === 1 ? 'true' : undefined}>
              {TESTIMONIOS.map((t) => (
                <Tarjeta key={`${copia}-${t.nombre}`} {...t} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href={GOOGLE.url}
          target="_blank"
          rel="noopener noreferrer"
          className="fx-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-purple-500/40 text-xs font-bold uppercase tracking-widest text-purple-200 hover:border-purple-300 transition-colors [font-family:'Orbitron',sans-serif]"
        >
          Ver todas en Google <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" aria-hidden="true"></i>
        </a>
        <a
          href={GOOGLE_RESENA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="fx-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-xs font-bold uppercase tracking-widest text-white shadow-[0_8px_30px_rgba(157,78,221,0.4)] [font-family:'Orbitron',sans-serif]"
        >
          <i className="fa-brands fa-google" aria-hidden="true"></i> Dejar mi reseña
        </a>
      </div>
    </section>
  );
}
