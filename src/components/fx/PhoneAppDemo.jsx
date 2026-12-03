import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';

// Mini app que "se usa sola" dentro del celular de la sección Apps.
// Todo es ilustrativo (datos de ejemplo). Se pausa fuera de pantalla y,
// con "reducir movimiento", queda quieta en la pantalla de inicio.

const PASOS = [2600, 800, 2200, 2800, 800, 3400]; // duración de cada paso en ms
const EASE = [0.16, 1, 0.3, 1];

const TURNOS = [
  ['09:00', 'Consulta inicial', 'Confirmado'],
  ['10:30', 'Clase funcional', '12/15 cupos'],
  ['12:00', 'Sesión de seguimiento', 'Seña pagada'],
  ['16:00', 'Horario disponible', 'Libre'],
];

function Toque({ x, y }) {
  return (
    <motion.span
      className="absolute z-40 pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 1.6 }}
      animate={{ opacity: [0, 1, 1, 0], scale: [1.6, 1, 0.85, 1] }}
      transition={{ duration: 0.8, times: [0, 0.3, 0.6, 1] }}
    >
      <span className="block -ml-5 -mt-5 w-10 h-10 rounded-full bg-white/25 border border-white/60 shadow-[0_0_20px_rgba(255,255,255,0.35)]" />
      <motion.span
        className="absolute -left-5 -top-5 w-10 h-10 rounded-full border border-fuchsia-300"
        initial={{ scale: 1, opacity: 0 }}
        animate={{ scale: 2.2, opacity: [0, 0.9, 0] }}
        transition={{ duration: 0.7, delay: 0.25 }}
      />
    </motion.span>
  );
}

function PantallaInicio() {
  return (
    <div className="h-full p-7 pt-12 flex flex-col">
      <div className="flex items-center justify-between">
        <span className="font-bold text-xs tracking-wider [font-family:'Orbitron',sans-serif]">ONI<span className="text-purple-400">//APP</span></span>
        <span className="w-2 h-2 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#e879f9]" />
      </div>

      <div className="mt-14">
        <span className="text-[8px] font-mono uppercase tracking-widest text-purple-400">Mobile Product // 04</span>
        <h3 className="mt-4 text-3xl font-black leading-[1.05] [font-family:'Orbitron',sans-serif]">TODO LO QUE IMPORTA, MÁS CERCA.</h3>
        <p className="mt-4 text-xs leading-relaxed text-neutral-500">Experiencias simples para decisiones rápidas.</p>
      </div>

      <div className="mt-auto grid grid-cols-2 gap-2">
        <div className="p-3 rounded-xl border border-purple-500/40 bg-purple-600/25">
          <i className="fa-solid fa-calendar-check text-fuchsia-300" aria-hidden="true"></i>
          <span className="block mt-2 text-[7px] font-mono uppercase tracking-wider text-neutral-300">Agenda de hoy</span>
        </div>
        <div className="p-3 rounded-xl border border-purple-500/20 bg-purple-950/20">
          <i className="fa-solid fa-rocket text-purple-400" aria-hidden="true"></i>
          <span className="block mt-2 text-[7px] font-mono uppercase tracking-wider text-neutral-400">Lista para crecer</span>
        </div>
      </div>
    </div>
  );
}

function PantallaAgenda({ reservado }) {
  return (
    <div className="h-full px-5 pt-12 pb-6 flex flex-col">
      <div className="flex items-center gap-3">
        <i className="fa-solid fa-chevron-left text-[10px] text-purple-400" aria-hidden="true"></i>
        <span className="text-sm font-bold [font-family:'Orbitron',sans-serif]">Agenda de hoy</span>
      </div>
      <span className="mt-1 ml-5 text-[8px] font-mono uppercase tracking-widest text-neutral-500">
        {reservado ? '4 turnos · agenda completa' : '4 turnos · 1 libre'}
      </span>

      <div className="mt-5 space-y-2">
        {TURNOS.map(([hora, titulo, estado], i) => {
          const libre = i === 3 && !reservado;
          const recien = i === 3 && reservado;
          return (
            <motion.div
              key={hora}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.25 + i * 0.12, ease: EASE }}
              className={`flex items-center gap-3 p-2.5 rounded-xl border transition-colors duration-500 ${
                recien ? 'border-fuchsia-400/70 bg-fuchsia-500/15' : 'border-purple-500/20 bg-[#120F1D]'
              }`}
            >
              <span className="text-[10px] font-bold tabular-nums text-purple-300 [font-family:'Orbitron',sans-serif]">{hora}</span>
              <span className="flex-1 min-w-0">
                <span className="block truncate text-[10px] text-white">{recien ? 'Nuevo turno' : titulo}</span>
                <span className={`block text-[7px] font-mono uppercase tracking-wider ${libre ? 'text-neutral-500' : recien ? 'text-fuchsia-300' : 'text-emerald-400/80'}`}>
                  {recien ? 'Reservado' : estado}
                </span>
              </span>
              <span className={`w-1.5 h-1.5 rounded-full ${libre ? 'bg-neutral-600' : recien ? 'bg-fuchsia-400 shadow-[0_0_8px_#e879f9]' : 'bg-emerald-400'}`} />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-auto flex items-center justify-around pt-3 border-t border-purple-500/15 text-[11px]">
        <i className="fa-solid fa-house text-neutral-500" aria-hidden="true"></i>
        <i className="fa-solid fa-calendar-days text-fuchsia-300" aria-hidden="true"></i>
        <i className="fa-solid fa-wallet text-neutral-500" aria-hidden="true"></i>
        <i className="fa-solid fa-user text-neutral-500" aria-hidden="true"></i>
      </div>
    </div>
  );
}

function PantallaPago() {
  return (
    <div className="h-full px-6 pt-14 pb-6 flex flex-col items-center text-center">
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
        className="mt-6 w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-fuchsia-500 flex items-center justify-center shadow-[0_12px_40px_rgba(192,38,211,0.5)]"
      >
        <svg viewBox="0 0 24 24" className="w-10 h-10" aria-hidden="true">
          <motion.path
            d="M5 12.5l4.5 4.5L19 7.5"
            fill="none"
            stroke="white"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.55, ease: 'easeOut' }}
          />
        </svg>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.4 }}>
        <span className="block mt-6 text-lg font-black [font-family:'Orbitron',sans-serif]">¡Seña recibida!</span>
        <span className="block mt-2 text-[10px] text-neutral-400">Sesión de seguimiento · 12:00</span>
        <span className="block mt-1 text-[8px] font-mono uppercase tracking-widest text-emerald-400/80">Recordatorio enviado por WhatsApp</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.4 }}
        className="mt-auto w-full p-3 rounded-xl border border-purple-500/20 bg-[#120F1D] text-left"
      >
        <div className="flex justify-between text-[8px] font-mono uppercase tracking-wider text-neutral-400">
          <span>Agenda de la semana</span>
          <span className="text-fuchsia-300">Ejemplo</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-purple-950 overflow-hidden">
          <motion.div
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 0.86 }}
            transition={{ delay: 1.3, duration: 1.2, ease: EASE }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export default function PhoneAppDemo() {
  const ref = useRef(null);
  const visible = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [paso, setPaso] = useState(0);

  useEffect(() => {
    if (!visible || reduce) return undefined;
    const t = window.setTimeout(() => setPaso((p) => (p + 1) % PASOS.length), PASOS[paso]);
    return () => window.clearTimeout(t);
  }, [paso, visible, reduce]);

  const pantalla = paso <= 1 ? 0 : paso <= 4 ? 1 : 2;

  return (
    <div ref={ref} className="absolute inset-0 z-10 overflow-hidden rounded-[inherit]">
      {/* Pantallas que entran deslizándose como en un celular */}
      <AnimatePresence initial={false}>
        <motion.div
          key={pantalla}
          className="absolute inset-0 bg-[#0A0A0E] bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:2rem_2rem]"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-30%', opacity: 0.3 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="absolute -top-16 -right-20 w-64 h-64 rounded-full bg-purple-600/20 blur-[70px] pointer-events-none" />
          <div className="relative h-full">
            {pantalla === 0 && <PantallaInicio />}
            {pantalla === 1 && <PantallaAgenda reservado={paso >= 3} />}
            {pantalla === 2 && <PantallaPago />}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Barra de estado */}
      <div className="absolute top-0 inset-x-0 z-30 h-10 px-6 flex items-center justify-between text-[9px] font-semibold text-white/80">
        <span className="tabular-nums">9:41</span>
        <span className="flex items-center gap-1 text-[8px]">
          <i className="fa-solid fa-signal" aria-hidden="true"></i>
          <i className="fa-solid fa-wifi" aria-hidden="true"></i>
          <i className="fa-solid fa-battery-three-quarters" aria-hidden="true"></i>
        </span>
      </div>

      {/* Notificación que cae desde arriba */}
      <AnimatePresence>
        {paso === 3 && (
          <motion.div
            key="notif"
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -70, opacity: 0, transition: { duration: 0.3 } }}
            transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.3 }}
            className="absolute top-9 inset-x-3 z-40 p-2.5 rounded-2xl bg-[#1d1730]/95 border border-purple-400/30 shadow-[0_12px_30px_rgba(0,0,0,0.6)] flex items-center gap-2.5"
          >
            <span className="w-7 h-7 shrink-0 rounded-lg bg-gradient-to-br from-purple-600 to-fuchsia-500 flex items-center justify-center text-[11px]">
              <i className="fa-solid fa-bell" aria-hidden="true"></i>
            </span>
            <span className="min-w-0 text-left">
              <span className="block text-[9px] font-bold text-white">Nuevo turno reservado</span>
              <span className="block text-[8px] text-neutral-400 truncate">Hoy 16:00 · confirmado automáticamente</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dedo que toca la pantalla */}
      <AnimatePresence>
        {paso === 1 && <Toque key="t1" x="28%" y="86%" />}
        {paso === 4 && <Toque key="t2" x="55%" y="49%" />}
      </AnimatePresence>

      {/* Barra de inicio del celular */}
      <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-30 w-24 h-1 rounded-full bg-white/40" />
    </div>
  );
}
