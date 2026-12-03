import { motion } from 'framer-motion';
import { PLANES } from '../contenido';
import { whatsappUrl } from '../contacto';
import TiltCard from './fx/TiltCard';
import Scramble from './fx/Scramble';

export default function PreciosOni() {
  return (
    <section id="precios" className="relative py-28 px-6 bg-[#0D0B12] overflow-hidden border-t border-purple-500/10 scroll-mt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[220px] sm:text-[360px] font-bold text-purple-900/5 select-none pointer-events-none [font-family:'Noto_Sans_JP',sans-serif]" aria-hidden="true">
        料金
      </div>
      <div className="absolute -top-20 right-0 w-[480px] h-[480px] bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-purple-400 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20">
            // 料金 Precios
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white [font-family:'Orbitron',sans-serif]">
            <Scramble text="Precios claros," onView />{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
              <Scramble text="sin sorpresas" onView delay={300} />
            </span>
          </h2>
          <p className="text-neutral-400 text-sm leading-relaxed">
            Sabés cuánto sale antes de empezar. Las apps se pagan por mes y no tienen permanencia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {PLANES.map((plan, i) => (
            <motion.article
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltCard
                max={5}
                className={`group flex flex-col p-7 rounded-2xl border ${
                  plan.destacado
                    ? 'border-fuchsia-400/60 bg-gradient-to-b from-purple-900/40 to-[#120F1D] shadow-[0_20px_60px_rgba(192,38,211,0.2)]'
                    : 'border-purple-500/20 bg-[#120F1D] hover:border-purple-500/50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold leading-tight [font-family:'Orbitron',sans-serif]">{plan.nombre}</h3>
                  <span className="text-xl font-bold text-purple-500/30 group-hover:text-fuchsia-400/60 transition-colors [font-family:'Noto_Sans_JP',sans-serif]" aria-hidden="true">
                    {plan.kanji}
                  </span>
                </div>

                {plan.estado && (
                  <span className="mt-2 self-start text-[9px] font-mono uppercase tracking-widest text-amber-300 border border-amber-300/40 bg-amber-300/10 px-2 py-0.5 rounded">
                    {plan.estado}
                  </span>
                )}

                <p className="mt-4 text-sm text-neutral-400 leading-relaxed">{plan.para}</p>

                <div className="mt-6 pb-6 border-b border-purple-500/15">
                  {plan.prefijo && <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500">{plan.prefijo}</span>}
                  <span className="block text-3xl font-black tabular-nums text-white [font-family:'Orbitron',sans-serif]">{plan.precio}</span>
                  <span className="block mt-1 text-xs text-neutral-500">{plan.periodo}</span>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {plan.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-neutral-300 leading-snug">
                      <i className="fa-solid fa-check mt-0.5 text-xs text-fuchsia-400" aria-hidden="true"></i>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {plan.nota && <p className="mt-6 text-xs text-neutral-500 leading-relaxed">{plan.nota}</p>}

                <a
                  href={plan.href || whatsappUrl(plan.mensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`fx-shine mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-[box-shadow,background-color,border-color] duration-300 [font-family:'Orbitron',sans-serif] ${
                    plan.destacado
                      ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-[0_8px_30px_rgba(157,78,221,0.45)] hover:shadow-[0_10px_45px_rgba(192,38,211,0.7)]'
                      : 'border border-purple-500/40 text-purple-200 hover:bg-purple-600 hover:border-purple-600 hover:text-white'
                  }`}
                >
                  {plan.cta} <i className="fa-solid fa-arrow-right text-[10px]" aria-hidden="true"></i>
                </a>
              </TiltCard>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-neutral-500">
          ¿Necesitás otra cosa, como una app de turnos o un sistema a medida?{' '}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-purple-300 underline underline-offset-4 hover:text-fuchsia-300">
            Escribinos y lo vemos juntos
          </a>
          .
        </p>
      </div>
    </section>
  );
}
