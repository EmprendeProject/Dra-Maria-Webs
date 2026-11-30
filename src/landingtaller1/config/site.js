// Todo el contenido editable de la landing. Los textos vienen del PDF oficial
// "Masterclass armonización corporal y facial - México"; la biografía, de la clienta.

export const contacto = {
  // Número con código de país y sin signos, p. ej. '5215512345678'.
  // Mientras esté vacío, los botones llevan al formulario de reserva.
  whatsapp: '',
}

export const evento = {
  nombre: 'Masterclass de Armonización Corporal Plus',
  edicion: 'México 2027',
  fechas: '15 & 16 de enero 2027',
  lugar: 'México',
}

// Los fragmentos entre ** se muestran en negrita.
export const doctora = {
  nombre: 'Dra. María Auxiliadora',
  apellidos: 'Oviedo Otero',
  cargo: 'Médica estética',
  biografia: [
    'La Dra. María Auxiliadora Oviedo Otero nació en Córdoba, Colombia, y actualmente vive en Bogotá. Estudió Medicina en la **Universidad de La Sabana** y se formó en medicina estética y antienvejecimiento en la **Universidad Complutense de Madrid**. También cuenta con formación en **armonización corporal en Brasil**.',
    'Ha realizado giras de estudio y ampliado su formación en México, Brasil, Italia y Francia. Además, ha sido **speaker sobre armonización facial** en Chile, España y México. Su enfoque se centra en la **medicina estética regenerativa**, con una visión integral orientada al cuidado de la piel y a realzar la belleza de forma armónica.',
  ],
}

export const diaUno = {
  fecha: '15 de enero',
  descripcion:
    'Formación teórico-práctica en armonización corporal, anatomía, calidad de la piel y práctica con pacientes modelo.',
  horario: '8:30 a.m. — 6:00 p.m.',
  temas: [
    { icono: 'gluteo', titulo: 'Fundamentos anatómicos', texto: 'de la región glútea.' },
    { icono: 'jeringa', titulo: 'Ácido hialurónico y bioestimulación', texto: 'Fundamentos y aplicaciones.' },
    { icono: 'rostro', titulo: 'Planificación anatómica', texto: 'Y técnicas de planificación.' },
    { icono: 'envivo', titulo: 'Demostración de la técnica en vivo', texto: 'con paciente.' },
    { icono: 'piel', titulo: 'Calidad de piel', texto: 'Fundamentos teóricos y planificación del tratamiento.' },
    { icono: 'persona', titulo: 'Práctica con paciente modelo', texto: 'bajo supervisión.' },
  ],
}

export const diaDos = {
  fecha: '16 de enero',
  descripcion:
    'Ácido hialurónico, bioestimuladores y anatomía facial avanzada y técnicas de armonización.',
  teoria: [
    {
      icono: 'rostro2',
      titulo: 'Anatomía facial avanzada',
      texto: 'Estructuras vasculares, musculares, compartimentos grasos y planos anatómicos.',
    },
    {
      icono: 'molecula',
      titulo: 'Medicina estética y antienvejecimiento facial',
      texto: 'Fundamentos y abordaje facial.',
    },
    {
      icono: 'ondas',
      titulo: 'Proceso de envejecimiento facial',
      texto: 'Planificación del rejuvenecimiento integral.',
    },
  ],
  practica: [
    { fuerte: 'Valoración facial', texto: 'integral y diseño del tratamiento.' },
    {
      fuerte: 'Demostración en vivo',
      texto: 'de técnicas de armonización facial con ácido hialurónico y bioestimuladores.',
    },
    { fuerte: 'Identificación de planos anatómicos', texto: 'y zonas de riesgo facial.' },
    { fuerte: 'Práctica con paciente', texto: 'modelo bajo supervisión médica.' },
    { fuerte: 'Análisis del caso clínico', texto: 'y evaluación de resultados.' },
  ],
}

export const incluye = {
  descripcion:
    'Una experiencia académica que integra formación, práctica clínica y planificación anatómica especializada.',
  principales: [
    { icono: 'libro', texto: 'Formación teórica especializada' },
    { icono: 'envivo', texto: 'Demostraciones clínicas en vivo' },
    { icono: 'mano', texto: 'Entrenamiento práctico supervisado' },
    { icono: 'persona', texto: 'Paciente modelo para la realización de la técnica' },
    { icono: 'rostro', texto: 'Evaluación y planificación anatómica' },
    { icono: 'jeringa', texto: 'Insumos para la práctica clínica' },
  ],
  ademas: [
    { icono: 'certificado', texto: 'Certificado de participación' },
    { icono: 'cubiertos', texto: 'Almuerzo e hidratación' },
  ],
}

export const inversion = {
  descripcion: 'Selecciona la experiencia de formación que deseas realizar.',
  opciones: [
    {
      nombre: 'Una jornada',
      fechas: '15 o 16 de enero',
      precio: '$2.500',
      texto: 'Armonización de glúteos o armonización facial avanzada.',
    },
    {
      nombre: 'Jornada completa',
      fechas: '15 + 16 de enero',
      precio: '$5.000',
      texto: 'Dos jornadas de formación.',
    },
  ],
  condiciones:
    'Valores para pago en efectivo. Para pagos con tarjeta, el participante asumirá el cargo adicional por procesamiento bancario, informado antes de realizar el pago.',
}

export const reserva = {
  // POR CONFIRMAR: el texto del PDF dice 50%, pero el titular y los montos
  // ($750 de $2.500 y $1.500 de $5.000) corresponden al 30%.
  porcentaje: '30',
  opciones: [
    { nombre: 'Una jornada', monto: '$750' },
    { nombre: 'Ambas jornadas', monto: '$1.500' },
  ],
  saldo: 'Deberá pagarse a más tardar una semana antes del inicio.',
  // POR CONFIRMAR: el PDF dice noviembre, pero una semana antes
  // del 15 y 16 de enero son el 8 y el 9 de enero.
  fechasLimite: [
    { fecha: '08 de enero', texto: 'Armonización de glúteos o ambas jornadas.' },
    { fecha: '09 de enero', texto: 'Únicamente armonización facial.' },
  ],
}

export const cierre = {
  texto:
    'Una experiencia académica que integra conocimiento anatómico, criterio médico, y práctica clínica para',
  fuerte: 'perfeccionar las técnicas de armonización de glúteos y facial.',
  doctora: 'Dra. María A. Oviedo',
  cargo: 'Médica estética',
  especialidades: 'Armonización glútea\u00a0• Armonización facial',
}

export function enlaceReserva(opcion) {
  if (!contacto.whatsapp) return '/reserva/?origen=landingtaller1'
  const detalle = opcion ? ` (${opcion.toLowerCase()})` : ''
  const mensaje = `Hola, quiero reservar mi cupo en la ${evento.nombre}, ${evento.edicion}${detalle}.`
  return `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`
}
