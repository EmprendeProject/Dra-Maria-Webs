import * as campos from './camposPancake.js'

const ETIQUETAS = {
  califica: 'CALIFICA',
  revisar: 'POR REVISAR',
  no_califica: 'NO CALIFICA',
}

// Fuente "Form" del CRM.
const FUENTE = ['-12']

async function guardar(registro) {
  const { PANCAKE_API_KEY, PANCAKE_WORKSPACE_ID = '11613' } = process.env
  if (!PANCAKE_API_KEY) throw new Error('Falta PANCAKE_API_KEY')

  const respuesta = await fetch(
    `https://crm.pancake.vn/api/workspaces/${PANCAKE_WORKSPACE_ID}/lead/records?api_key=${PANCAKE_API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registro),
      signal: AbortSignal.timeout(8000),
    },
  )
  const cuerpo = await respuesta.json().catch(() => null)
  if (!respuesta.ok || !cuerpo?.success) {
    throw new Error(`Pancake respondió ${respuesta.status}: ${cuerpo?.message ?? 'sin detalle'}`)
  }
  return cuerpo.data
}

// Cada respuesta va a su campo del Lead (server/camposPancake.js).
export function camposDelLead({ respuestas, resultado, motivos, contacto }) {
  const valores = {
    [campos.calificacion.campo]: campos.calificacion.opciones[resultado],
    [campos.motivo]: motivos.join(', '),
    [campos.ciudad]: contacto.ciudad,
  }
  for (const [pregunta, { campo, varias, opciones }] of Object.entries(campos.preguntas)) {
    const ids = [respuestas[pregunta]].flat().map((valor) => opciones[valor]).filter(Boolean)
    if (ids.length) valores[campo] = varias ? ids : ids[0]
  }
  return valores
}

const iguales = (a, b) => JSON.stringify([a ?? ''].flat()) === JSON.stringify([b ?? ''].flat())

export async function crearLead({ contacto, respuestas, lineas, resultado, motivos, utm, origen }) {
  const nota = [
    `${ETIQUETAS[resultado]} · Masterclass México 2027 (formulario web)`,
    ...(motivos.length ? [`Motivo: ${motivos.join(', ')}`] : []),
    '',
    ...lineas,
    '',
    `Nombre: ${contacto.nombre}`,
    `Correo: ${contacto.email}`,
    `Ciudad y país: ${contacto.ciudad}`,
  ].join('\n')
  const respuestasLead = camposDelLead({ respuestas, resultado, motivos, contacto })

  const lead = await guardar({
    name: contacto.nombre,
    phone_number: contacto.telefono,
    email: contacto.email,
    source: FUENTE,
    status: resultado === 'no_califica' ? 'cancel' : 'new',
    note: nota,
    link: origen,
    ...utm,
    ...respuestasLead,
  })

  // Si el teléfono o el correo ya existían, Pancake fusiona con el lead anterior y conserva
  // sus datos viejos: se actualiza para dejar las respuestas nuevas y sumar la nota.
  const pendientes = Object.fromEntries(
    Object.entries(respuestasLead).filter(([campo, valor]) => !iguales(lead[campo], valor)),
  )
  if (lead.note !== nota || Object.keys(pendientes).length) {
    await guardar({
      id: lead.id,
      ...respuestasLead,
      note: lead.note === nota ? nota : [nota, lead.note].filter(Boolean).join('\n\n——————\n\n'),
    })
  }
  return lead.id
}
