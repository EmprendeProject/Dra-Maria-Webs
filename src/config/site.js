// Contenido de la landing principal, según "Brief para desarrollo web –
// Masterclass México 2027 (Borrador 1)". En los textos, **…** es negrita
// y *…* es cursiva. Los campos vacíos no se muestran en la página.

export const pendientes = {
  ciudad: '',
  // 'Médica estética' o 'Médica cirujana'.
  tituloDoctora: '',
  // Frase propia de la doctora sobre su enfoque, sin comillas.
  fraseDoctora: '',
  // Quién puede asistir y nivel requerido; va como primera línea de "Esto es para ti si…".
  quienPuedeAsistir: '',
}

// Destino de los botones de los tickets: el formulario, si hay uno; si no, WhatsApp.
// El botón de debajo del video y el del final del video bajan a los tickets.
export const destino = {
  // Código de país y número, solo dígitos: '5215512345678'.
  whatsapp: '',
  formulario: '/reserva/',
  mensaje:
    'Hola, quiero reservar mi cupo para la masterclass de armonización en México (15 y 16 de enero).',
}

export const medicion = {
  metaPixelId: '1865026934750964',
}

export const legal = {
  privacidad: '',
  terminos: '',
}

// Cinta roja sobre la cabecera. Vacío = no se muestra.
export const urgencia = '¡Solo 10 cupos disponibles!'

const lugar = pendientes.ciudad ? `${pendientes.ciudad}, México` : 'México'

export const hero = {
  etiqueta: `15 y 16 de enero · ${lugar}`,
  titulo:
    'Eleva el valor de tus servicios con la masterclass de *armonización de glúteos y facial.*',
  boton: 'Reserva tu cupo',
  subtitulo:
    'En 2 días con la Dra. María Oviedo aprendes y practicas armonización glútea y facial con paciente modelo. Domina las técnicas que te posicionan como el especialista que sí puede cobrar más.',
  cinta: ['15 y 16 de enero de 2027', lugar, 'Cupos limitados'],
}

export const vsl = {
  // Videos en Bunny. Se usa el que corresponde a la pantalla; si no carga, el siguiente
  // (computadora → celular → original). Todos vacíos = "Video próximamente".
  video: {
    // 720p, ~30 MB: celulares y pantallas pequeñas.
    movil: 'https://videos-vsl.b-cdn.net/vsl-720.mp4',
    // 1080p, ~58 MB: pantallas grandes o de alta resolución.
    escritorio: 'https://videos-vsl.b-cdn.net/vsl-1080.mp4',
    // Archivo original (291 MB): solo como respaldo.
    original: 'https://videos-vsl.b-cdn.net/IMG_3086.MP4',
  },
  // Barra de progreso: 1 = avance real; más alto = corre más al principio y frena al final.
  aceleracionBarra: 1.6,
  // Segundo en que la doctora dice "toca el botón de aquí abajo": el botón se ilumina.
  resaltarBotonEn: 134.5,
  aviso: { titulo: 'Tu video ya comenzó', accion: 'Toca para escuchar' },
  // Si el navegador no deja que arranque solo (ahorro de batería o de datos).
  inicio: 'Toca para ver el video',
  pausa: 'Continuar viendo',
  // El botón final baja a los tickets, como el de debajo del video.
  final: { boton: 'Reserva tu cupo', repetir: 'Ver de nuevo' },
  textoSinVideo: 'Video próximamente',
}

export const paraTi = {
  etiqueta: 'Identifícate',
  titulo: 'Esto es para ti *si…*',
  razones: [
    '**Sientes que tu formación vale más** de lo que hoy cobras por tus servicios.',
    '**Compites por precio** y quieres que tus pacientes perciban la diferencia.',
    '**Ya haces armonización**, pero quieres dominar glúteos y facial con más criterio y seguridad.',
    'Has tomado cursos donde **solo mirabas** y quieres aplicar con paciente modelo, bajo supervisión.',
    'Quieres **incorporar nuevos servicios** a tu consulta y hacerlo con respaldo.',
    'Buscas **conectar con colegas** que, como tú, quieren subir de nivel.',
  ],
  cierre: 'Si te identificaste con al menos uno, esta masterclass es para ti.',
}

export const doctora = {
  etiqueta: 'Conoce a tu instructora',
  nombre: 'Dra. María A. Oviedo',
  especialidad: [pendientes.tituloDoctora, 'Armonización facial y corporal']
    .filter(Boolean)
    .join(' · '),
  presentacion:
    'Dirige su clínica en **Bogotá, Colombia**, donde atiende pacientes con armonización facial, calidad de piel y armonización corporal.',
  trayectoria: [
    'Estudió Medicina en la **Universidad de La Sabana** y se formó en medicina estética y antienvejecimiento en la **Universidad Complutense de Madrid**.',
    'Cuenta con formación en **armonización corporal en Brasil** y ha realizado giras de estudio en México, Brasil, Italia y Francia.',
    'Ha sido **speaker sobre armonización facial** en Chile, España y México.',
    'Dirigió la masterclass de Cartagena junto al Dr. Jorge Vives.',
  ],
  enfoque:
    'Su enfoque se centra en la medicina estética regenerativa, con una visión integral orientada al cuidado de la piel y a realzar la belleza de forma armónica.',
}

export const programa = {
  etiqueta: 'El programa',
  titulo: 'Dos jornadas. *Una técnica que dominas.*',
  jornadas: [
    {
      numero: '01',
      fecha: 'Día 1 · 15 de enero',
      nombre: 'Armonización de glúteos',
      foto: 'gluteos',
      fundamentos: [
        'Anatomía de la región glútea',
        'Calidad de piel: fundamentos y planificación',
        'Ácido hialurónico y bioestimulación',
        'Planificación anatómica y técnicas',
      ],
      practica: [
        'Demostración de la técnica en vivo con paciente',
        'Práctica con paciente modelo bajo supervisión',
      ],
    },
    {
      numero: '02',
      fecha: 'Día 2 · 16 de enero',
      nombre: 'Armonización facial avanzada',
      foto: 'facial',
      fundamentos: [
        'Anatomía facial avanzada: estructuras vasculares, musculares y planos',
        'Medicina estética y antienvejecimiento facial',
        'Planificación del rejuvenecimiento integral',
      ],
      practica: [
        'Valoración facial y diseño del plan de tratamiento',
        'Demostración en vivo con ácido hialurónico y bioestimuladores',
        'Práctica con paciente modelo y análisis del caso clínico',
      ],
    },
  ],
  horario: 'Horario de cada jornada: 8:30 a. m. a 6:00 p. m.',
}

export const incluye = {
  etiqueta: 'Todo resuelto',
  titulo: 'Cada jornada *incluye*',
  tarjetas: [
    { icono: 'libro', texto: 'Formación teórica especializada' },
    { icono: 'envivo', texto: 'Demostraciones clínicas en vivo' },
    { icono: 'mano', texto: 'Entrenamiento práctico supervisado' },
    { icono: 'persona', texto: 'Paciente modelo para la técnica' },
    { icono: 'rostro', texto: 'Evaluación y planificación anatómica' },
    { icono: 'jeringa', texto: 'Insumos para la práctica clínica' },
    { icono: 'certificado', texto: 'Certificado de participación' },
    { icono: 'cubiertos', texto: 'Almuerzo e hidratación' },
  ],
}

export const inversion = {
  etiqueta: 'Inversión',
  titulo: 'Elige tu *experiencia*',
  planes: [
    {
      nombre: 'Una jornada',
      fechas: '15 o 16 de enero',
      precio: '$2.500',
      descripcion: 'Armonización de glúteos o armonización facial avanzada',
      reserva: '$750 USD',
    },
    {
      insignia: 'Experiencia completa',
      nombre: 'Dos jornadas',
      fechas: '15 y 16 de enero',
      precio: '$5.000',
      descripcion: 'Glúteos y facial avanzada, para dominar las dos técnicas',
      reserva: '$1.500 USD',
    },
  ],
  textoReserva: 'Reserva tu cupo con',
  boton: 'Reserva tu cupo',
  // POR CONFIRMAR: fechas del saldo (el brief propone 8 y 9 de enero).
  condiciones: [
    '**Cómo reservar:** la inscripción se confirma con el pago de la reserva. El saldo se paga a más tardar una semana antes: 8 de enero para glúteos o ambas jornadas, 9 de enero solo facial.',
    'Valores para pagos en efectivo. Pagos con tarjeta: cargo adicional por procesamiento bancario, informado antes de realizar el pago.',
  ],
}

export const pie = {
  marca: 'Dra. María A. Oviedo · Skin Quality',
  edicion: 'Masterclass México 2027',
}
