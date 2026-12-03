import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { PASOS, GARANTIAS, TESTIMONIOS } from '../contenido';
import { GOOGLE_RESENA_URL } from '../contacto';
import Scramble from './fx/Scramble';

export default function ProcesoOni() {
  // La línea de neón de la izquierda se "dibuja" a medida que bajás
  const lista = useRef(null);
  const { scrollYProgress } = useScroll({ target: lista, offset: ['start 75%', 'end 55%'] });
  const linea = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="como-trabajamos" className="relative py-28 px-6 bg-[#0A0A0E] overflow-x-clip border-t border-purple-500/10 scroll-mt-20">
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[.9fr_1.1fr] gap-16">
        <div className="lg:sticky lg:top-32 self-start">
          <span className="text-purple-400 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20">
            // 工程 Cómo trabajamos
          </span>
          <h2 className="mt-6 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight [font-family:'Orbitron',sans-serif]">
            <Scramble text="De la charla" onView />{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
              <Scramble text="a tu negocio online." onView delay={300} />
            </span>
          </h2>
          <p className="mt-5 text-neutral-400 text-sm sm:text-base leading-relaxed max-w-md">
            Un proceso simple, con precio cerrado y trato directo de principio a fin.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GARANTIAS.map(([icono, titulo, texto], i) => (
              <motion.div
                key={titulo}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group p-4 rounded-xl border border-purple-500/20 bg-[#120F1D] hover:border-purple-500/50 transition-colors"
              >
                <i className={`fa-solid ${icono} text-purple-400 group-hover:text-fuchsia-300 transition-colors`} aria-hidden="true"></i>
                <strong className="block mt-3 text-sm font-bold [font-family:'Orbitron',sans-serif]">{titulo}</strong>
                <span className="block mt-1 text-xs leading-relaxed text-neutral-400">{texto}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <ol ref={lista} className="relative pl-10 sm:pl-14 space-y-12">
            <span className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-px bg-purple-500/15" aria-hidden="true" />
            <motion.span
              style={{ scaleY: linea }}
              className="absolute left-[15px] sm:left-[23px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-purple-400 via-fuchsia-400 to-purple-500 shadow-[0_0_12px_rgba(232,121,249,0.8)]"
              aria-hidden="true"
            />
            {PASOS.map(([kanji, titulo, texto], i) => (
              <motion.li
                key={titulo}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <span className="absolute -left-10 sm:-left-14 top-0 w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-fuchsia-400/60 bg-[#0A0A0E] flex items-center justify-center text-[10px] sm:text-sm font-bold text-fuchsia-300 shadow-[0_0_20px_rgba(192,38,211,0.35)] [font-family:'Noto_Sans_JP',sans-serif]">
                  {kanji}
                </span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400">Paso {i + 1}</span>
                <h3 className="mt-2 text-xl sm:text-2xl font-bold [font-family:'Orbitron',sans-serif]">{titulo}</h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-400 max-w-lg">{texto}</p>
              </motion.li>
            ))}
          </ol>

          {TESTIMONIOS.length > 0 ? (
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TESTIMONIOS.map((t) => (
                <figure key={t.nombre} className="p-6 rounded-2xl border border-purple-500/20 bg-[#120F1D]">
                  <blockquote className="text-sm leading-relaxed text-neutral-200">“{t.texto}”</blockquote>
                  <figcaption className="mt-4 text-xs text-neutral-400">
                    <strong className="text-white">{t.nombre}</strong> · {t.rubro}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-16 p-6 sm:p-8 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-950/40 to-[#120F1D] flex flex-col sm:flex-row sm:items-center gap-5 justify-between"
            >
              <div>
                <strong className="block text-base font-bold [font-family:'Orbitron',sans-serif]">¿Ya trabajaste con nosotros?</strong>
                <p className="mt-2 text-sm text-neutral-400">Tu opinión ayuda a otros negocios a conocernos. Te lleva un minuto.</p>
              </div>
              <a
                href={GOOGLE_RESENA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="fx-shine shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-purple-400/50 text-xs font-bold uppercase tracking-widest text-purple-200 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-colors [font-family:'Orbitron',sans-serif]"
              >
                <i className="fa-brands fa-google" aria-hidden="true"></i> Dejar reseña
              </a>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
