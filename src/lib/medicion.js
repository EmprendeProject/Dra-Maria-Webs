import { medicion } from '../config/site'
import { guardarUtm, leerUtm } from './utm'

let iniciada = false
let contenidoVisto = false

function cargarPixel(id) {
  if (window.fbq) return
  const fbq = (...args) => (fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args))
  Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] })
  window.fbq = fbq
  window._fbq = fbq
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.append(script)
  fbq('init', id)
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

export function iniciarMedicion() {
  if (iniciada) return
  iniciada = true
  guardarUtm()
  // Solo en el sitio compilado: las visitas de desarrollo no cuentan en Meta.
  if (!medicion.metaPixelId || !import.meta.env.PROD) return
  cargarPixel(medicion.metaPixelId)
  registrar('PageView')

  const alDesplazar = () => {
    const visto = window.scrollY + window.innerHeight
    if (visto < document.documentElement.scrollHeight / 2) return
    window.removeEventListener('scroll', alDesplazar)
    registrarContenidoVisto('pagina')
  }
  window.addEventListener('scroll', alDesplazar, { passive: true })
}
