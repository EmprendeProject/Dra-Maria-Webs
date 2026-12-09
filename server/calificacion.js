import { preguntas } from '../src/config/formulario.js'

// Qué respuestas no dejan avanzar ("no") y cuáles debe mirar el equipo ("revisar").
// Lo que no aparece aquí cuenta como aprobado. Criterios del 9 de diciembre de 2026:
// no califica quien no es profesional de la salud, no tiene título y licencia,
// no puede ir ningún día o no tiene dinero (presupuesto o reserva); el resto aprueba.
const criterios = {
  profesion: { no: ['no_salud'], revisar: [] },
  licencia: { no: ['sin_licencia'], revisar: [] },
  asistencia: { no: ['no_puede'], revisar: [] },
  inversion: { no: ['sin_presupuesto'], revisar: [] },
  reserva: { no: ['no_podria'], revisar: [] },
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

// motivo: qué respuestas descartan o hay que revisar, con lo que eligió la persona.
// Ej.: "Descarta: Licencia (No) · Revisar: Presupuesto (Necesitaría financiamiento)".
export function calificar(respuestas) {
  const hallazgos = { no: [], revisar: [] }
  for (const { id, resumen, opciones } of preguntas) {
    const elegidos = [respuestas[id]].flat()
    for (const nivel of ['no', 'revisar']) {
      const marcadas = opciones.filter(
        (o) => elegidos.includes(o.valor) && criterios[id]?.[nivel].includes(o.valor),
      )
      if (marcadas.length) hallazgos[nivel].push(`${resumen} (${marcadas.map((o) => o.texto).join(', ')})`)
    }
  }
  const resultado = hallazgos.no.length ? 'no_califica' : hallazgos.revisar.length ? 'revisar' : 'califica'
  const motivo =
    [
      hallazgos.no.length && `Descarta: ${hallazgos.no.join('; ')}`,
      hallazgos.revisar.length && `Revisar: ${hallazgos.revisar.join('; ')}`,
    ]
      .filter(Boolean)
      .join(' · ') || 'Cumple todos los criterios'
  return { resultado, motivo }
}

export function resumir(respuestas) {
  return preguntas.map(({ id, resumen, opciones }) => {
    const elegidos = [respuestas[id]].flat()
    const textos = opciones.filter((o) => elegidos.includes(o.valor)).map((o) => o.texto)
    return `${resumen}: ${textos.join(', ')}`
  })
}
