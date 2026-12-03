// Contenido comercial de la página: precios, proceso, preguntas frecuentes y testimonios.
// Fuente de verdad: E:\OniSolutions\cerebro-oni\memoria\empresa.md
// Reglas: no inventar precios, clientes, cifras ni testimonios. Encuadre y Molinete están en PREVENTA.

export const PLANES = [
  {
    id: 'web',
    kanji: 'ウェブ',
    nombre: 'Página web',
    para: 'Tu negocio en internet, hecho a medida.',
    precio: 'USD 350',
    prefijo: 'Desde',
    periodo: 'pago único',
    items: [
      'Landing, sitio institucional o tienda online',
      'Entrega en 15 a 25 días',
      'Precio cerrado antes de empezar',
      'Mantenimiento opcional: USD 100 por mes',
    ],
    nota: 'El precio final lo cerramos antes de empezar, según lo que necesite tu negocio.',
    cta: 'Pedí tu presupuesto',
    mensaje: '¡Hola! Quiero un presupuesto para una página web.',
    destacado: true,
  },
  {
    id: 'bots',
    kanji: '知能',
    nombre: 'Bots de WhatsApp e Instagram',
    para: 'Un asistente con IA que atiende a tus clientes las 24 horas.',
    precio: 'A cotizar',
    periodo: 'según tu negocio',
    items: [
      'Responde con la información de tu negocio',
      'Te pasa la charla cuando hace falta una persona',
      'Se calla mientras vos respondés',
      'Te avisa de cada consulta importante',
      'Probalo ahora: es el que atiende nuestro WhatsApp',
    ],
    cta: 'Probar el bot',
    mensaje: '¡Hola! Quiero un bot de WhatsApp para mi negocio.',
  },
  {
    id: 'encuadre',
    kanji: '診療',
    nombre: 'Encuadre',
    para: 'Para profesionales de la salud que atienden por su cuenta.',
    precio: '$30.000',
    periodo: 'por mes · sin permanencia',
    estado: 'Preventa',
    items: [
      'Agenda de turnos, también los que se repiten',
      'Recordatorios por WhatsApp',
      'Plus pendientes y planilla de la obra social',
      'Solo administrativo: nada de historia clínica',
    ],
    nota: 'La estamos armando con los primeros consultorios que se suman.',
    cta: 'Conocer Encuadre',
    href: 'https://encuadre.onisolutions.com.ar/',
  },
  {
    id: 'molinete',
    kanji: '鍛錬',
    nombre: 'Molinete',
    para: 'Para gimnasios y boxes de crossfit.',
    precio: '$70.000',
    periodo: 'por mes · sin permanencia',
    estado: 'Preventa',
    items: [
      'Cuotas y morosos con link de Mercado Pago',
      'Entrada con QR o DNI',
      'Clases con cupo y lista de espera',
      'Incluye asistente de WhatsApp',
    ],
    nota: 'La estamos armando con los primeros gimnasios que se suman.',
    cta: 'Conocer Molinete',
    href: 'https://molinete.onisolutions.com.ar/',
  },
];

export const PASOS = [
  ['会話', 'Charlamos', 'Por WhatsApp o en una videollamada de 15 minutos nos contás cómo trabajás hoy y qué necesitás.'],
  ['提案', 'Propuesta con precio cerrado', 'Te pasamos qué vamos a hacer, en cuánto tiempo y cuánto sale. Sin sorpresas después.'],
  ['開発', 'Diseño y desarrollo', 'Te mostramos avances y ajustamos con vos. Una página web se entrega en 15 a 25 días.'],
  ['公開', 'Publicación y acompañamiento', 'La dejamos online y seguimos disponibles por WhatsApp para lo que necesites.'],
];

export const GARANTIAS = [
  ['fa-handshake', 'Trato directo', 'Hablás con los dueños, no con un call center ni con un vendedor.'],
  ['fa-tag', 'Precio claro', 'Te decimos cuánto sale antes de empezar. Las apps no tienen permanencia.'],
  ['fa-location-dot', 'Somos de Salta', 'Emprendedores del NOA trabajando con negocios de todo el país.'],
  ['fa-robot', 'Lo usamos nosotros', 'El bot que te atiende en nuestro WhatsApp es el mismo que te vendemos.'],
];

// Testimonios reales de clientes. Agregar solo con permiso del cliente.
// Formato: { nombre: 'Nombre Apellido', rubro: 'Negocio · Ciudad', texto: 'Lo que dijo.' }
// Mientras esté vacío, la sección muestra la invitación a dejar una reseña en Google.
export const TESTIMONIOS = [];

export const FAQ_ITEMS = [
  {
    pregunta: '¿Cuánto cuesta una página web?',
    respuesta: 'Arranca desde USD 350. El precio final depende de lo que necesite tu negocio (landing, sitio institucional o tienda online) y te lo pasamos cerrado antes de empezar.',
  },
  {
    pregunta: '¿Cuánto tardan en entregarla?',
    respuesta: 'Una página web se entrega en 15 a 25 días, según el tamaño del proyecto. Te mostramos avances durante el proceso.',
  },
  {
    pregunta: '¿Tengo que pagar algo todos los meses?',
    respuesta: 'La página web es un pago único. Si querés que nos encarguemos de mantenerla, el mantenimiento es opcional y cuesta USD 100 por mes.',
  },
  {
    pregunta: '¿Encuadre y Molinete ya se pueden usar?',
    respuesta: 'Todavía no: están en preventa. Las estamos armando junto con los primeros consultorios y gimnasios que se suman. En una videollamada de 15 minutos te mostramos cómo van a funcionar.',
  },
  {
    pregunta: '¿Las apps tienen permanencia?',
    respuesta: 'No. Encuadre ($30.000 por mes) y Molinete ($70.000 por mes) no tienen permanencia: podés darte de baja cuando quieras.',
  },
  {
    pregunta: '¿Cómo funciona el bot de WhatsApp?',
    respuesta: 'Responde las 24 horas con la información de tu negocio, te pasa la conversación cuando hace falta una persona y se queda callado mientras vos respondés. Podés probarlo escribiéndole a nuestro WhatsApp: es el mismo bot.',
  },
  {
    pregunta: '¿Cómo se paga?',
    respuesta: 'Por transferencia bancaria o con un link de pago de Mercado Pago.',
  },
  {
    pregunta: '¿Trabajan solo en Salta?',
    respuesta: 'Somos de Salta, pero trabajamos con negocios de todo el país por WhatsApp y videollamada.',
  },
];
