import { motion } from 'framer-motion';
import TiltCard from './fx/TiltCard';
import Scramble from './fx/Scramble';
import imgEncuadre from '../assets/portfolio/encuadre.webp';
import imgMolinete from '../assets/portfolio/molinete.webp';
import imgTurnoFacil from '../assets/portfolio/turnofacil.webp';
import imgGw from '../assets/portfolio/gw.webp';
import imgInmobiliaria from '../assets/portfolio/inmobiliaria.webp';
import imgConejo from '../assets/portfolio/conejo08.webp';
import imgSalvanoise from '../assets/portfolio/salvanoise.webp';

const PROYECTOS = [
  {
    codigo: 'PROJECT_01',
    kanji: '診療',
    propio: true,
    titulo: 'Encuadre',
    categoria: 'SaaS · Salud',
    descripcion: 'App de gestión para profesionales de la salud que atienden por su cuenta: turnos, plus pendientes, planilla para obras sociales y recordatorios automáticos por WhatsApp. Landing con demo interactiva de la app.',
    tags: ['SaaS', 'Salud', 'WhatsApp', 'Demo Interactiva'],
    linkText: 'Ver Proyecto // 診療',
    imagen: imgEncuadre,
    estado: 'Preventa',
    link: 'https://encuadre.onisolutions.com.ar/',
  },
  {
    codigo: 'PROJECT_02',
    kanji: '鍛錬',
    propio: true,
    titulo: 'Molinete',
    categoria: 'SaaS · Gimnasios',
    descripcion: 'App para gimnasios: entrada con QR, control de cuotas y morosos, link de pago por Mercado Pago, clases con cupo y asistente de WhatsApp que atiende a los socios las 24 horas.',
    tags: ['SaaS', 'Gimnasios', 'QR', 'Pagos'],
    linkText: 'Ver Proyecto // 鍛錬',
    imagen: imgMolinete,
    estado: 'Preventa',
    link: 'https://molinete.onisolutions.com.ar/',
  },
  {
    codigo: 'PROJECT_03',
    kanji: '予約',
    propio: true,
    titulo: 'TurnoFácil',
    categoria: 'SaaS · Turnos',
    descripcion: 'App de reservas online para negocios que trabajan con turnos: link de reserva propio, agenda sin superposiciones, cobro de seña y recordatorios automáticos a los clientes. Plan gratis y plan Pro.',
    tags: ['SaaS', 'Reservas', 'Agenda', 'Recordatorios'],
    linkText: 'Ver Proyecto // 予約',
    imagen: imgTurnoFacil,
    link: 'https://turnosfacil.netlify.app/',
  },
  {
    codigo: 'PROJECT_04',
    kanji: '工房',
    titulo: 'Conejo.08',
    categoria: 'Desarrollo Web & Catálogo',
    descripcion: 'Sitio para una marca de marroquinería artesanal de Salta: catálogo de productos por categoría (mochilas, riñoneras, bolsos, fundas y más), identidad visual propia, animaciones y pedidos directos por WhatsApp.',
    tags: ['Catálogo', 'Marca Propia', 'WhatsApp', 'Animaciones'],
    linkText: 'Ver Proyecto // 工房',
    link: 'https://www.conejo08.com.ar/',
    imagen: imgConejo,
  },
  {
    codigo: 'PROJECT_05',
    kanji: '映像',
    titulo: 'Salvanoise',
    categoria: 'Portfolio Web · Video',
    descripcion: 'Portfolio para un editor de video de Salta que trabaja de forma remota: galería de trabajos para YouTube y redes, cortometrajes, versión en inglés y español, y contacto directo para nuevos clientes.',
    tags: ['Portfolio', 'Video', 'Bilingüe', 'Remoto'],
    linkText: 'Ver Proyecto // 映像',
    link: 'https://salvanoise.com/',
    imagen: imgSalvanoise,
  },
  {
    codigo: 'PROJECT_06',
    kanji: '開発',
    titulo: 'GW Desarrollos / GW Del Sol',
    categoria: 'Desarrollo Web & Branding',
    descripcion: 'Plataforma institucional responsiva con experiencia multilenguaje, contenido audiovisual, dossier digital y conexión directa de solicitudes comerciales.',
    tags: ['Web Institucional', 'Multilenguaje', 'Contenido Digital', 'Integraciones'],
    linkText: 'Ver Proyecto // 公式サイト',
    link: 'https://gwdesarrollos.com.py/',
    imagen: imgGw,
  },
  {
    codigo: 'PROJECT_07',
    kanji: '不動産',
    titulo: 'Plataforma Inmobiliaria & Catalogación',
    categoria: 'Plataforma & Datos',
    descripcion: 'Sistema de catálogo inmobiliario con filtros avanzados y gestión centralizada de propiedades, contenidos multimedia e inventario.',
    tags: ['Catálogo', 'Filtros', 'Base de Datos', 'Panel de Gestión'],
    linkText: 'Ver Proyecto // 詳細',
    link: 'https://juanmags97.github.io/web-inmobiliaria/',
    imagen: imgInmobiliaria,
  },
];

export default function PortfolioOni() {
  return (
    <section id="portfolio" className="relative py-28 px-6 bg-[#0A0A0E] overflow-hidden border-t border-purple-500/10 scroll-mt-20">
      <div className="absolute top-1/2 right-10 -translate-y-1/2 text-[200px] sm:text-[320px] font-bold text-fuchsia-900/5 select-none pointer-events-none [font-family:'Noto_Sans_JP',sans-serif]">
        実績
      </div>
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-purple-400 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-purple-500/30 bg-purple-950/20">
              // 実績 Portfolio & Case Studies
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-4 [font-family:'Orbitron',sans-serif]">
              <Scramble text="Trabajos" onView /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400"><Scramble text="Recientes" onView delay={250} /></span>
            </h2>
          </div>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-md leading-relaxed">
            Una muestra de soluciones desarrolladas para clientes e iniciativas propias, combinando claridad, precisión y una ejecución digital de alto impacto.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROYECTOS.map((proyecto, index) => (
            <motion.article
              key={proyecto.codigo}
              initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: (index % 2) * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
            <TiltCard
              max={5}
              className="group bg-[#120F1D] border border-purple-500/20 rounded-2xl p-8 hover:border-purple-500/50 hover:shadow-[0_18px_50px_rgba(157,78,221,0.22)] flex flex-col justify-between"
            >
              <span className="absolute top-4 right-6 text-2xl font-bold text-purple-500/10 group-hover:text-fuchsia-400/40 group-hover:scale-125 transition-[color,transform] duration-500 [font-family:'Noto_Sans_JP',sans-serif]">
                {proyecto.kanji}
              </span>

              {proyecto.imagen && (
                <a
                  href={proyecto.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative z-10 block -mx-8 -mt-8 mb-7 rounded-t-2xl overflow-hidden border-b border-purple-500/20 bg-[#08080C]"
                >
                  <span className="flex items-center gap-1.5 px-4 h-7 bg-[#0D0B12] border-b border-purple-500/15">
                    <span className="w-2 h-2 rounded-full bg-fuchsia-400/60" />
                    <span className="w-2 h-2 rounded-full bg-purple-400/40" />
                    <span className="w-2 h-2 rounded-full bg-purple-400/20" />
                    <span className="ml-3 text-[9px] font-mono text-neutral-500 truncate">{proyecto.link.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                  </span>
                  <span className="block aspect-[16/8] overflow-hidden">
                    <img
                      src={proyecto.imagen}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width="960"
                      height="455"
                      className="w-full h-full object-cover object-top scale-100 group-hover:scale-[1.06] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                  </span>
                  <span className="absolute inset-0 top-7 bg-gradient-to-t from-[#120F1D] via-transparent to-transparent opacity-80 pointer-events-none" />
                </a>
              )}

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pr-8">
                  <span className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-purple-400/70 tracking-widest">{proyecto.codigo}</span>
                    {proyecto.propio && (
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-purple-600 to-fuchsia-600 px-2 py-0.5 rounded">
                        Producto Oni
                      </span>
                    )}
                    {proyecto.estado && (
                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-amber-300 border border-amber-300/40 bg-amber-300/10 px-2 py-0.5 rounded">
                        {proyecto.estado}
                      </span>
                    )}
                  </span>
                  <span className="text-xs font-mono text-fuchsia-400 uppercase tracking-wider">{proyecto.categoria}</span>
                </div>
                <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors [font-family:'Orbitron',sans-serif]">
                  {proyecto.titulo}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">{proyecto.descripcion}</p>
              </div>

              <div className="pt-8 mt-6 border-t border-purple-500/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {proyecto.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono text-purple-300 bg-purple-950/40 px-2.5 py-1 rounded border border-purple-500/30">
                      #{tag}
                    </span>
                  ))}
                </div>

                {proyecto.link ? (
                  <a
                    href={proyecto.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-mono font-semibold text-purple-300 bg-purple-950/40 border border-purple-500/30 hover:bg-purple-900/40 hover:border-purple-400 hover:text-white hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all duration-200"
                  >
                    <span>{proyecto.linkText || 'Ver Proyecto'}</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </a>
                ) : (
                  <span className="text-xs font-mono text-neutral-500">Caso de estudio</span>
                )}
              </div>
            </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}