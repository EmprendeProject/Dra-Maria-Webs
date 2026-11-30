import { medicion } from '../config/site'
import { guardarUtm, leerUtm } from './utm'

let iniciada = false
let contenidoVisto = false

function alDesocuparse(tarea) {
  let hecha = false
  const correr = () => {
    if (hecha) return
    hecha = true
    tarea()
  }
  const esperar = () =>
    window.requestIdleCallback
      ? window.requestIdleCallback(correr, { timeout: 2000 })
      : setTimeout(correr, 600)
  if (document.readyState === 'complete') esperar()
  else window.addEventListener('load', esperar, { once: true })
  for (const evento of ['pointerdown', 'keydown', 'scroll']) {
    window.addEventListener(evento, correr, { once: true, passive: true })
  }
}

function cargarPixel(id, automaticos) {
  if (window.fbq) return
  const fbq = (...args) => (fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args))
  Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] })
  window.fbq = fbq
  window._fbq = fbq
  // Los eventos automáticos envían a Meta el texto de cada botón pulsado.
  if (!automaticos) fbq('set', 'autoConfig', false, id)
  fbq('init', id)
  // Los eventos esperan en la cola; el script pesa 200 KB y entra cuando la página ya cargó.
  alDesocuparse(() => {
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://connect.facebook.net/en_US/fbevents.js'
    document.head.append(script)
  })
}

export function registrar(evento, datos = {}, { propio = false } = {}) {
  if (!window.fbq) return
  window.fbq(propio ? 'trackCustom' : 'track', evento, { ...leerUtm(), ...datos })
}

export function registrarContenidoVisto(origen) {
  if (contenidoVisto) return
  contenidoVisto = true
  registrar('ViewContent', { origen })
}

export function iniciarMedicion({ contenido = true, automaticos = true } = {}) {
  if (iniciada) return
  iniciada = true
  guardarUtm()
  // Solo en el sitio compilado: las visitas de desarrollo no cuentan en Meta.
  if (!medicion.metaPixelId || !import.meta.env.PROD) return
  cargarPixel(medicion.metaPixelId, automaticos)
  registrar('PageView')
  if (!contenido) return

  const alDesplazar = () => {
    const visto = window.scrollY + window.innerHeight
    if (visto < document.documentElement.scrollHeight / 2) return
    window.removeEventListener('scroll', alDesplazar)
    registrarContenidoVisto('pagina')
  }
  window.addEventListener('scroll', alDesplazar, { passive: true })
}
