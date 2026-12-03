import { motion } from 'framer-motion';
import { whatsappUrl, MENSAJES_WSP } from '../contacto';
import Magnetic from './fx/Magnetic';
import Scramble from './fx/Scramble';

export default function CtaFinalOni() {
  return (
    <section id="contacto" className="relative py-32 px-6 bg-[#0A0A0E] overflow-hidden border-t border-purple-500/10 scroll-mt-20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(157,78,221,0.25),transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none" aria-hidden="true">
        <span className="fx-neon-kanji block text-[260px] sm:text-[420px] leading-none font-black [font-family:'Noto_Sans_JP',sans-serif]">鬼</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-4xl sm:text-6xl font-black leading-[1.05] tracking-wide [font-family:'Orbitron',sans-serif]">
          <Scramble text="¿TENÉS UNA IDEA?" onView />
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-600">
            <Scramble text="HAGÁMOSLA REAL." onView delay={350} />
          </span>
        </h2>
        <p className="mt-6 text-neutral-300 text-base leading-relaxed">
          Contanos qué necesita tu negocio. Te respondemos por WhatsApp y, si querés, lo charlamos en una videollamada de 15 minutos.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Magnetic className="flex flex-col">
            <a
              href={whatsappUrl(MENSAJES_WSP.proyecto)}
              target="_blank"
              rel="noopener noreferrer"
              className="fx-shine inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 font-bold text-xs uppercase tracking-widest text-white shadow-[0_10px_40px_rgba(157,78,221,0.5)] hover:shadow-[0_12px_55px_rgba(192,38,211,0.8)] transition-shadow [font-family:'Orbitron',sans-serif]"
            >
              <i className="fa-brands fa-whatsapp text-base" aria-hidden="true"></i> Escribinos por WhatsApp
            </a>
          </Magnetic>
          <Magnetic className="flex flex-col" strength={0.18}>
            <a
              href="mailto:ventas@onisolutions.com.ar"
              className="fx-shine inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl border border-purple-500/40 bg-[#120F1D]/80 font-bold text-xs uppercase tracking-widest text-purple-200 hover:border-purple-300 transition-colors [font-family:'Orbitron',sans-serif]"
            >
              <i className="fa-solid fa-envelope" aria-hidden="true"></i> ventas@onisolutions.com.ar
            </a>
          </Magnetic>
        </div>
      </motion.div>
    </section>
  );
}
