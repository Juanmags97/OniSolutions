import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import logoOni from '../assets/OniFinal.webp';
import { whatsappUrl, MENSAJES_WSP } from '../contacto';
import Scramble from './fx/Scramble';
import CountUp from './fx/CountUp';
import Magnetic from './fx/Magnetic';
import { SelloGoogle } from './ResenasOni';

const SPRING = { stiffness: 90, damping: 18, mass: 0.6 };

export default function HeroOni() {
  const reduce = useReducedMotion();

  // Posición del mouse dentro del inicio, de -0.5 a 0.5
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, SPRING);
  const sy = useSpring(my, SPRING);

  // La máscara gira hacia el cursor; el kanji y los brillos se mueven al revés (profundidad)
  const rotateY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [14, -14]);
  const kanjiX = useTransform(sx, [-0.5, 0.5], [40, -40]);
  const kanjiY = useTransform(sy, [-0.5, 0.5], [30, -30]);
  const glowX = useTransform(sx, [-0.5, 0.5], [-70, 70]);
  const glowY = useTransform(sy, [-0.5, 0.5], [-50, 50]);

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="inicio"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative min-h-screen bg-[#0A0A0E] text-white overflow-hidden flex items-center justify-center px-6 pt-28 pb-16 scroll-mt-20"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none" aria-hidden="true">
        <motion.div
          style={{ x: kanjiX, y: kanjiY }}
          className="fx-neon-kanji text-[300px] sm:text-[520px] leading-none font-black [font-family:'Noto_Sans_JP',sans-serif]"
        >
          鬼
        </motion.div>
      </div>

      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute top-1/4 left-1/2 -ml-[250px] -mt-[250px] w-[500px] h-[500px] bg-purple-600/25 rounded-full blur-[140px] pointer-events-none"
      />
      <motion.div
        style={{ x: kanjiX, y: kanjiY }}
        className="absolute bottom-10 right-10 w-[320px] h-[320px] bg-fuchsia-600/20 rounded-full blur-[120px] pointer-events-none"
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -40, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/30 text-purple-400 text-xs font-mono uppercase tracking-widest backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <span>プロダクト & ソフトウェア // Productos Digitales</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-[2rem] sm:text-6xl font-black tracking-wider leading-[1.05] [font-family:'Orbitron',sans-serif]">
              <Scramble text="IDEAS QUE SE VUELVEN" delay={250} duration={900} />{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-purple-600 drop-shadow-[0_0_24px_rgba(192,38,211,0.35)]">
                <Scramble text="PRODUCTO DIGITAL." delay={700} duration={900} />
              </span>
            </h1>
            <div className="text-xs sm:text-sm font-mono text-purple-400/80 tracking-[0.3em] uppercase">
              鬼ソリューションズ // Software Architecture
            </div>
          </div>

          <p className="text-neutral-400 text-sm sm:text-base max-w-xl leading-relaxed mx-auto lg:mx-0">
            Creamos sitios web, aplicaciones móviles, sistemas de gestión y bots de WhatsApp con inteligencia artificial para negocios de Argentina: mejoran la experiencia de tus clientes y hacen avanzar tu negocio.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
            <Magnetic className="flex flex-col">
              <a
                href={whatsappUrl(MENSAJES_WSP.proyecto)}
                target="_blank"
                rel="noopener noreferrer"
                className="fx-shine px-6 sm:px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 font-bold text-[10px] sm:text-xs uppercase tracking-widest whitespace-nowrap text-white shadow-[0_8px_30px_rgba(157,78,221,0.45)] hover:shadow-[0_10px_45px_rgba(192,38,211,0.7)] active:scale-[0.97] transition-shadow duration-300 text-center [font-family:'Orbitron',sans-serif]"
              >
                Iniciar Proyecto // プロジェクト
              </a>
            </Magnetic>

            <Magnetic className="flex flex-col" strength={0.18}>
              <a
                href="#servicios"
                className="fx-shine px-6 sm:px-8 py-3.5 rounded-xl border border-purple-500/30 bg-[#120F1D]/80 font-bold text-[10px] sm:text-xs uppercase tracking-widest whitespace-nowrap text-purple-300 hover:border-purple-400 hover:bg-purple-950/40 active:scale-[0.97] transition-colors duration-300 text-center backdrop-blur-sm [font-family:'Orbitron',sans-serif]"
              >
                Servicios // サービス
              </a>
            </Magnetic>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-start"
          >
            <SelloGoogle />
          </motion.div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-xl mx-auto lg:mx-0 pt-2">
            {[
              [<CountUp key="a" to={4} pad={2} />, 'Líneas de servicio'],
              [<CountUp key="b" to={360} suffix="°" duration={1.8} />, 'Visión de producto'],
              ['1:1', 'Atención directa'],
            ].map(([value, label], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="min-w-0 border-t border-purple-500/20 pt-3 text-left"
              >
                <strong className="block text-lg sm:text-xl tabular-nums [font-family:'Orbitron',sans-serif]">{value}</strong>
                <span className="block mt-1 text-[7px] sm:text-[9px] leading-tight font-mono uppercase tracking-normal sm:tracking-wider text-neutral-500 break-words">{label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(12px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ rotateX, rotateY, transformPerspective: 900 }}
          className="flex justify-center relative"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-4 rounded-full border border-dashed border-purple-500/25 pointer-events-none motion-reduce:hidden"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-12 rounded-full border border-fuchsia-500/10 border-t-fuchsia-400/60 pointer-events-none motion-reduce:hidden"
          />

          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600/30 via-fuchsia-600/20 to-purple-800/30 blur-3xl pointer-events-none" />

          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center p-6 bg-[#120F1D]/60 border border-purple-500/30 rounded-3xl backdrop-blur-md shadow-[0_20px_60px_rgba(123,44,191,0.35)] group overflow-hidden motion-reduce:transform-none"
          >
            <span className="fx-scan" aria-hidden="true" />

            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-purple-500/60" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-purple-500/60" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-purple-500/60" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-purple-500/60" />

            <span className="absolute top-3 left-4 text-[10px] font-mono text-purple-400/80 tracking-widest">鬼_SYS.02</span>
            <span className="absolute bottom-3 right-4 text-[10px] font-mono text-fuchsia-400/80 tracking-widest">ソリューションズ</span>

            <img
              src={logoOni}
              alt="Máscara Oni, símbolo de Oni Solutions"
              className="w-full h-full object-contain filter drop-shadow-[0_0_20px_rgba(157,78,221,0.85)] group-hover:scale-105 group-hover:drop-shadow-[0_0_34px_rgba(232,121,249,0.95)] transition-[transform,filter] duration-500"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
