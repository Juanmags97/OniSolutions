import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQ_ITEMS } from '../contenido';
import { whatsappUrl } from '../contacto';
import Scramble from './fx/Scramble';

function Pregunta({ pregunta, respuesta, abierta, onToggle }) {
  const id = useId();
  return (
    <div className={`rounded-2xl border transition-colors duration-300 ${abierta ? 'border-fuchsia-400/50 bg-purple-950/30' : 'border-purple-500/20 bg-[#120F1D] hover:border-purple-500/40'}`}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={abierta}
          aria-controls={id}
          className="w-full flex items-center justify-between gap-6 text-left px-6 py-5 rounded-2xl"
        >
          <span className="text-sm sm:text-base font-semibold text-white">{pregunta}</span>
          <motion.span
            animate={{ rotate: abierta ? 45 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center text-xs ${abierta ? 'border-fuchsia-400 text-fuchsia-300' : 'border-purple-500/40 text-purple-300'}`}
            aria-hidden="true"
          >
            <i className="fa-solid fa-plus"></i>
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {abierta && (
          <motion.div
            id={id}
            key="r"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-neutral-300 max-w-3xl">{respuesta}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FaqOni() {
  const [abierta, setAbierta] = useState(0);

  return (
    <section id="preguntas" className="relative py-28 px-6 bg-[#0D0B12] overflow-hidden border-t border-purple-500/10 scroll-mt-20">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-14 space-y-4">
          <span className="text-purple-400 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20">
            // 質問 Preguntas frecuentes
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight [font-family:'Orbitron',sans-serif]">
            <Scramble text="Lo que siempre" onView />{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">
              <Scramble text="nos preguntan" onView delay={300} />
            </span>
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <Pregunta
              key={item.pregunta}
              pregunta={item.pregunta}
              respuesta={item.respuesta}
              abierta={abierta === i}
              onToggle={() => setAbierta(abierta === i ? -1 : i)}
            />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-neutral-400">
          ¿Tenés otra duda?{' '}
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="text-purple-300 underline underline-offset-4 hover:text-fuchsia-300">
            Preguntanos por WhatsApp
          </a>
          .
        </p>
      </div>
    </section>
  );
}
