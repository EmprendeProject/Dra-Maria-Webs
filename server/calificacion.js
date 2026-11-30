import { preguntas } from '../src/config/formulario.js'

// Qué respuestas no dejan avanzar ("no") y cuáles debe mirar el equipo ("revisar").
// Lo que no aparece aquí cuenta como aprobado.
const criterios = {
  profesion: { no: ['no_salud'], revisar: ['odontologo', 'otra_salud'] },
  licencia: { no: ['sin_licencia'], revisar: ['tramite'] },
  experiencia: { no: ['ninguna'], revisar: ['menos_1', 'solo_teoria'] },
  procedimientos: { no: [], revisar: ['ninguno'] },
  asistencia: { no: ['no_puede'], revisar: ['un_dia'] },
  inversion: { no: ['sin_presupuesto'], revisar: ['una_jornada', 'financiamiento'] },
  reserva: { no: ['no_podria'], revisar: ['mas_adelante'] },
}

export function respuestasValidas(respuestas) {
  return preguntas.every(({ id, opciones, multiple }) => {
    const valor = respuestas?.[id]
    const existe = (v) => opciones.some((opcion) => opcion.valor === v)
    if (!multiple) return existe(valor)
    return (
      Array.isArray(valor) &&
      valor.length > 0 &&
      valor.length <= opciones.length &&
      valor.every(existe)
    )
  })
}

export function calificar(respuestas) {
  const motivos = { no: [], revisar: [] }
  for (const { id, resumen } of preguntas) {
    for (const nivel of ['no', 'revisar']) {
      const elegidos = [respuestas[id]].flat()
      if (elegidos.some((v) => criterios[id]?.[nivel].includes(v))) motivos[nivel].push(resumen)
    }
  }
  const resultado = motivos.no.length ? 'no_califica' : motivos.revisar.length ? 'revisar' : 'califica'
  return { resultado, motivos: [...motivos.no, ...motivos.revisar] }
}

export function resumir(respuestas) {
  return preguntas.map(({ id, resumen, opciones }) => {
    const elegidos = [respuestas[id]].flat()
    const textos = opciones.filter((o) => elegidos.includes(o.valor)).map((o) => o.texto)
    return `${resumen}: ${textos.join(', ')}`
  })
}
