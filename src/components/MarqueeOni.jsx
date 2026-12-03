import { useEffect, useRef } from 'react';

// Dos cintas cruzadas que corren en direcciones opuestas con los servicios.
// Es decorativa (la misma información está en "Servicios"), por eso aria-hidden.
const ITEMS = [
  ['Desarrollo Web', 'ウェブ'],
  ['Apps Móviles', '携帯'],
  ['Bots de WhatsApp con IA', '知能'],
  ['Sistemas de Gestión', '基盤'],
  ['Automatizaciones', '自動化'],
];

function Fila({ variante }) {
  return (
    <div className="fx-marquee-track">
      {[0, 1].map((copia) => (
        <div key={copia} className="flex shrink-0 items-center">
          {[...ITEMS, ...ITEMS].map(([texto, kanji], i) => (
            <span key={`${copia}-${i}`} className="flex items-center gap-5 px-5">
              <span
                className={`whitespace-nowrap text-xl sm:text-3xl font-black uppercase tracking-wide [font-family:'Orbitron',sans-serif] ${
                  variante === 'solida' ? 'text-[#0A0A0E]' : 'fx-outline-text'
                }`}
              >
                {texto}
              </span>
              <span
                className={`text-base sm:text-xl font-bold [font-family:'Noto_Sans_JP',sans-serif] ${
                  variante === 'solida' ? 'text-white/90' : 'text-fuchsia-400/70'
                }`}
              >
                {kanji}
              </span>
              <span className={`text-sm [font-family:'Noto_Sans_JP',sans-serif] ${variante === 'solida' ? 'text-[#0A0A0E]/60' : 'text-purple-500/50'}`}>
                鬼
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function MarqueeOni() {
  const ref = useRef(null);

  // Pausa la animación cuando la cinta no está en pantalla.
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => {
      el.toggleAttribute('data-off', !entry.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="fx-marquee relative h-40 sm:h-52 overflow-hidden bg-[#0A0A0E] select-none">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3deg] py-3 border-y border-purple-500/30 bg-[#0D0B12]">
        <div className="fx-marquee-reverse">
          <Fila variante="contorno" />
        </div>
      </div>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[3deg] py-3 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-600 shadow-[0_10px_40px_rgba(192,38,211,0.35)]">
        <Fila variante="solida" />
      </div>
    </div>
  );
}
