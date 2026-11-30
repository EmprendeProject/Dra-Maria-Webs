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

export async function crearLead({ contacto, lineas, resultado, motivos, utm, origen }) {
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

  const lead = await guardar({
    name: contacto.nombre,
    phone_number: contacto.telefono,
    email: contacto.email,
    source: FUENTE,
    status: resultado === 'no_califica' ? 'cancel' : 'new',
    note: nota,
    link: origen,
    ...utm,
  })

  // Si el teléfono ya existía, Pancake fusiona los datos pero conserva la nota
  // anterior: se actualiza para sumar las respuestas sin borrar lo que había.
  if (lead.note !== nota) {
    await guardar({ id: lead.id, note: [nota, lead.note].filter(Boolean).join('\n\n——————\n\n') })
  }
}
