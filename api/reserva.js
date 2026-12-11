import { calificar, respuestasValidas, resumir } from '../server/calificacion.js'
import { enviarConversiones } from '../server/meta.js'
import { crearLead } from '../server/pancake.js'

const TAMANO_MAXIMO = 10_000
const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'ad_id']

function responder(res, estado, cuerpo) {
  res.statusCode = estado
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(cuerpo))
}

async function leerCuerpo(req) {
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body
  let texto = ''
  for await (const trozo of req) {
    texto += trozo
    if (texto.length > TAMANO_MAXIMO) throw new Error('Cuerpo demasiado grande')
  }
  return JSON.parse(texto)
}

const limpiar = (valor, maximo) =>
  typeof valor === 'string'
    ? valor.replace(/\p{Cc}+/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, maximo)
    : ''

function mismoOrigen(req) {
  const { origin, host } = req.headers
  if (!origin) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export default async function manejador(req, res) {
  if (req.method !== 'POST') return responder(res, 405, { error: 'Método no permitido' })
  if (!mismoOrigen(req)) return responder(res, 403, { error: 'Origen no permitido' })

  let datos
  try {
    datos = await leerCuerpo(req)
  } catch {
    return responder(res, 400, { error: 'Solicitud no válida' })
  }

  // Campo trampa: las personas no lo ven; si llega lleno, es un bot.
  if (datos?.empresa) return responder(res, 200, { resultado: 'revisar' })

  const contacto = {
    nombre: limpiar(datos?.contacto?.nombre, 80),
    telefono: limpiar(datos?.contacto?.telefono, 20).replace(/[^\d+]/g, ''),
    email: limpiar(datos?.contacto?.email, 120).toLowerCase(),
    ciudad: limpiar(datos?.contacto?.ciudad, 80),
  }
  const errores = {}
  if (contacto.nombre.length < 3) errores.nombre = 'Escribe tu nombre completo.'
  if (!/^\+\d{8,15}$/.test(contacto.telefono)) errores.telefono = 'Revisa tu número de WhatsApp.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contacto.email)) errores.email = 'Revisa tu correo.'
  if (contacto.ciudad.length < 2) errores.ciudad = 'Escribe tu ciudad y país.'
  if (datos?.acepta !== true) errores.acepta = 'Necesitamos tu autorización para contactarte.'
  if (Object.keys(errores).length) return responder(res, 422, { errores })
  if (!respuestasValidas(datos.respuestas)) {
    return responder(res, 400, { error: 'Faltan respuestas por completar' })
  }

  const { resultado, motivo } = calificar(datos.respuestas)
  const utm = Object.fromEntries(
    UTM.map((clave) => [clave, limpiar(datos.utm?.[clave], 200)]).filter(([, valor]) => valor),
  )

  try {
    await crearLead({
      contacto,
      respuestas: datos.respuestas,
      lineas: resumir(datos.respuestas),
      resultado,
      motivo,
      utm,
      origen: limpiar(datos.origen, 200),
    })
  } catch (error) {
    console.error('[reserva]', error.message)
    return responder(res, 502, { error: 'No pudimos registrar tu solicitud' })
  }
  await enviarConversiones(req, {
    id: limpiar(datos.evento, 64).replace(/[^\w-]/g, ''),
    contacto,
    resultado,
    fbclid: limpiar(datos.utm?.fbclid, 300),
  })
  return responder(res, 200, { resultado })
}
