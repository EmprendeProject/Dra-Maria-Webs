import { createHash } from 'node:crypto'
import { medicion } from '../src/config/site.js'

// API de Conversiones de Meta: repite desde el servidor los eventos del formulario
// para que cuenten aunque el navegador bloquee el Pixel. Sin META_CAPI_TOKEN no hace nada.
// Meta junta el evento del navegador y el del servidor gracias al mismo event_id.
const VERSION = 'v27.0'
const CURSO = 'Masterclass México 2027'

const cifrar = (valor) => createHash('sha256').update(valor).digest('hex')

function leerGalleta(req, nombre) {
  const par = (req.headers.cookie ?? '').split(/;\s*/).find((p) => p.startsWith(`${nombre}=`))
  return par ? decodeURIComponent(par.slice(nombre.length + 1)) : undefined
}

// Correo, teléfono y nombre viajan cifrados (SHA-256), como pide Meta.
function datosDePersona(req, contacto, fbclid) {
  const nombres = contacto.nombre
    .toLowerCase()
    .replace(/[^\p{L}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
  const usuario = {
    em: [cifrar(contacto.email)],
    ph: [cifrar(contacto.telefono.replace(/\D/g, ''))],
    fn: nombres.length ? [cifrar(nombres[0])] : undefined,
    ln: nombres.length > 1 ? [cifrar(nombres.at(-1))] : undefined,
    client_ip_address: req.headers['x-forwarded-for']?.split(',')[0].trim() || undefined,
    client_user_agent: req.headers['user-agent'] || undefined,
    fbp: leerGalleta(req, '_fbp'),
    fbc: leerGalleta(req, '_fbc') ?? (fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined),
  }
  return Object.fromEntries(Object.entries(usuario).filter(([, valor]) => valor))
}

export function eventosDelFormulario(req, { id, contacto, resultado, fbclid }) {
  const comun = {
    event_time: Math.floor(Date.now() / 1000),
    event_id: id,
    action_source: 'website',
    event_source_url: req.headers.referer || undefined,
    user_data: datosDePersona(req, contacto, fbclid),
  }
  const eventos = [
    { ...comun, event_name: 'CompleteRegistration', custom_data: { content_name: CURSO, status: resultado } },
  ]
  if (resultado === 'califica') {
    eventos.push({ ...comun, event_name: 'Lead', custom_data: { content_name: CURSO } })
  }
  return eventos
}

// Nunca hace fallar el formulario: si Meta no responde, solo queda en el registro de Vercel.
export async function enviarConversiones(req, datos) {
  const { META_CAPI_TOKEN, META_TEST_EVENT_CODE } = process.env
  if (!META_CAPI_TOKEN || !medicion.metaPixelId || !datos.id) return
  const cuerpo = new URLSearchParams({
    data: JSON.stringify(eventosDelFormulario(req, datos)),
    access_token: META_CAPI_TOKEN,
  })
  if (META_TEST_EVENT_CODE) cuerpo.set('test_event_code', META_TEST_EVENT_CODE)
  try {
    const respuesta = await fetch(`https://graph.facebook.com/${VERSION}/${medicion.metaPixelId}/events`, {
      method: 'POST',
      body: cuerpo,
      signal: AbortSignal.timeout(3000),
    })
    if (!respuesta.ok) console.error('[meta]', respuesta.status, (await respuesta.text()).slice(0, 300))
  } catch (error) {
    console.error('[meta]', error.message)
  }
}
