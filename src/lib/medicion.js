import { medicion } from '../config/site'
import { guardarUtm, leerUtm } from './utm'

let iniciada = false
let contenidoVisto = false

function cargarPixel(id, automaticos) {
  if (window.fbq) return
  const fbq = (...args) => (fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args))
  Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] })
  window.fbq = fbq
  window._fbq = fbq
  // Sin esto, ir a #inversion cuenta como una segunda visita a la página.
  fbq.disablePushState = true
  // Los eventos automáticos envían a Meta el texto de cada botón pulsado.
  if (!automaticos) fbq('set', 'autoConfig', false, id)
  fbq('init', id)
  // Se carga de una vez: si espera a que la página termine, quien sale rápido
  // (o mientras el video carga) no queda registrado y Meta pierde la visita del anuncio.
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.append(script)
}

// id: el mismo identificador que manda el servidor por la API de Conversiones,
// para que Meta cuente una sola vez el evento que le llega por las dos vías.
export function registrar(evento, datos = {}, { propio = false, id } = {}) {
  if (!window.fbq) return
  const utm = leerUtm()
  // El fbclid ya viaja en la cookie _fbc; repetido en cada evento solo ensucia los datos.
  delete utm.fbclid
  const argumentos = [propio ? 'trackCustom' : 'track', evento, { ...utm, ...datos }]
  if (id) argumentos.push({ eventID: id })
  window.fbq(...argumentos)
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
