// Preguntas del formulario de reserva. Los criterios que deciden quién califica
// están en server/calificacion.js: si cambias un "valor", cámbialo también ahí.

export const preguntas = [
  {
    id: 'profesion',
    resumen: 'Profesión',
    titulo: '¿Cuál es tu *profesión*?',
    opciones: [
      { valor: 'medico_estetico', texto: 'Médico con práctica en medicina estética' },
      { valor: 'especialista', texto: 'Médico especialista (dermatología, cirugía plástica u otra)' },
      { valor: 'medico_general', texto: 'Médico general' },
      { valor: 'odontologo', texto: 'Odontólogo' },
      { valor: 'otra_salud', texto: 'Enfermería u otra profesión de la salud' },
      { valor: 'no_salud', texto: 'No soy profesional de la salud' },
    ],
  },
  {
    id: 'licencia',
    resumen: 'Licencia',
    titulo: '¿Tienes título y *licencia vigente* para ejercer?',
    opciones: [
      { valor: 'vigente', texto: 'Sí, vigente' },
      { valor: 'tramite', texto: 'Está en trámite' },
      { valor: 'sin_licencia', texto: 'No' },
    ],
  },
  {
    id: 'experiencia',
    resumen: 'Experiencia con inyectables',
    titulo: '¿Cuánta *experiencia* tienes aplicando inyectables?',
    ayuda: 'Ácido hialurónico, bioestimuladores o toxina botulínica.',
    opciones: [
      { valor: 'mas_3', texto: 'Más de 3 años' },
      { valor: '1_a_3', texto: 'Entre 1 y 3 años' },
      { valor: 'menos_1', texto: 'Menos de 1 año' },
      { valor: 'solo_teoria', texto: 'Conozco la teoría, pero aún no aplico' },
      { valor: 'ninguna', texto: 'Ninguna' },
    ],
  },
  {
    id: 'procedimientos',
    resumen: 'Procedimientos actuales',
    titulo: '¿Qué *procedimientos* realizas hoy?',
    ayuda: 'Puedes elegir varios.',
    multiple: true,
    opciones: [
      { valor: 'facial', texto: 'Armonización facial con ácido hialurónico' },
      { valor: 'bioestimuladores', texto: 'Bioestimuladores' },
      { valor: 'toxina', texto: 'Toxina botulínica' },
      { valor: 'gluteos', texto: 'Armonización de glúteos o corporal' },
      { valor: 'ninguno', texto: 'Ninguno por ahora', excluyente: true },
    ],
  },
  {
    id: 'asistencia',
    resumen: 'Asistencia',
    titulo: '¿Puedes asistir *presencialmente* en México?',
    ayuda: '15 y 16 de enero de 2027, de 8:30 a. m. a 6:00 p. m.',
    opciones: [
      { valor: 'ambos', texto: 'Sí, los dos días' },
      { valor: 'un_dia', texto: 'Solo uno de los dos días' },
      { valor: 'no_puede', texto: 'No puedo en esas fechas' },
    ],
  },
  {
    id: 'inversion',
    resumen: 'Presupuesto',
    titulo: 'La experiencia completa tiene un valor de *$5.000 USD*. ¿Cuentas con ese presupuesto?',
    opciones: [
      { valor: 'completa', texto: 'Sí, para la experiencia completa ($5.000 USD)' },
      { valor: 'una_jornada', texto: 'Solo para una jornada ($2.500 USD)' },
      { valor: 'financiamiento', texto: 'Necesitaría financiamiento' },
      { valor: 'sin_presupuesto', texto: 'No por ahora' },
    ],
  },
  {
    id: 'reserva',
    resumen: 'Pago de la reserva',
    titulo: '¿Cuándo podrías pagar la *reserva* de tu cupo?',
    ayuda: '$1.500 USD por la experiencia completa o $750 USD por una jornada. El saldo se paga una semana antes.',
    opciones: [
      { valor: 'esta_semana', texto: 'Esta semana' },
      { valor: 'dos_semanas', texto: 'En las próximas dos semanas' },
      { valor: 'mas_adelante', texto: 'Más adelante' },
      { valor: 'no_podria', texto: 'No podría pagarla' },
    ],
  },
]

export const contacto = {
  titulo: '¿Cómo te *contactamos*?',
  ayuda: 'Te escribiremos por WhatsApp para continuar con tu reserva.',
  consentimiento:
    'Acepto que el equipo de la Dra. María Oviedo use mis datos para contactarme sobre esta masterclass y próximas ediciones.',
  boton: 'Enviar mi solicitud',
}

export const paises = [
  ['52', 'México'],
  ['57', 'Colombia'],
  ['1', 'Estados Unidos / Canadá'],
  ['54', 'Argentina'],
  ['591', 'Bolivia'],
  ['55', 'Brasil'],
  ['56', 'Chile'],
  ['506', 'Costa Rica'],
  ['593', 'Ecuador'],
  ['503', 'El Salvador'],
  ['34', 'España'],
  ['502', 'Guatemala'],
  ['504', 'Honduras'],
  ['505', 'Nicaragua'],
  ['507', 'Panamá'],
  ['595', 'Paraguay'],
  ['51', 'Perú'],
  ['1', 'Puerto Rico / Rep. Dominicana'],
  ['598', 'Uruguay'],
  ['58', 'Venezuela'],
]

// Botón de WhatsApp en la página de gracias, solo para quien califica.
export const whatsappInscripcion = {
  // +57 320 5846261: código de país y número, solo dígitos.
  numero: '573205846261',
  boton: 'Formalizar mi inscripción',
  // Mensaje que llega escrito al chat; {nombre} es el nombre que puso en el formulario.
  mensaje:
    'Hola, vengo del formulario de la web. Soy {nombre} y mi perfil califica para la Masterclass de Armonización de Glúteos y Facial en México (15 y 16 de enero de 2027). Quiero formalizar mi inscripción y pagar la reserva de mi cupo.',
}

export const resultados = {
  califica: {
    titulo: 'Tu perfil *califica*',
    texto:
      'Recibimos tu solicitud. Escríbenos por WhatsApp para formalizar tu inscripción: tu cupo queda confirmado con el pago de la reserva.',
  },
  revisar: {
    titulo: 'Recibimos tu *solicitud*',
    texto:
      'El equipo de la Dra. María Oviedo revisará tu perfil y te escribirá por WhatsApp para contarte si esta masterclass es para ti y cómo continuar.',
  },
  no_califica: {
    titulo: 'Gracias por tu *interés*',
    texto:
      'Por tus respuestas, esta edición no se ajusta a tu momento actual: es una formación presencial para profesionales de la salud con licencia y experiencia en inyectables. Guardamos tus datos para avisarte de próximas ediciones.',
  },
}
