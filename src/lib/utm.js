const CLAVE = 'utm_masterclass'
const PARAMETROS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'utm_id',
  'ad_id',
  'fbclid',
]

function sitioExterno(referencia) {
  try {
    const { hostname } = new URL(referencia)
    return hostname === window.location.hostname ? '' : hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

// Guarda de dónde llegó la persona para mandarlo con el formulario y con cada evento.
// Si el enlace no trae UTM, se anota al menos el origen: un enlace de Facebook o Instagram
// (fbclid, por ejemplo un anuncio sin parámetros de URL) o la página que la trajo.
export function guardarUtm() {
  const consulta = new URLSearchParams(window.location.search)
  const encontrados = Object.fromEntries(
    PARAMETROS.filter((p) => consulta.get(p)).map((p) => [p, consulta.get(p).slice(0, 300)]),
  )
  if (!encontrados.utm_source) {
    const sitio = sitioExterno(document.referrer)
    if (encontrados.fbclid) {
      encontrados.utm_source = sitio || 'facebook-instagram'
      encontrados.utm_medium ??= 'sin-utm'
    } else if (sitio) {
      encontrados.utm_source = sitio
      encontrados.utm_medium ??= 'referencia'
    }
  }
  if (!Object.keys(encontrados).length) return
  try {
    localStorage.setItem(CLAVE, JSON.stringify(encontrados))
  } catch {
    // almacenamiento bloqueado: se sigue sin conservar los parámetros
  }
}

export function conUtm(enlace) {
  const url = new URL(enlace, window.location.href)
  Object.entries(leerUtm()).forEach(([clave, valor]) => url.searchParams.set(clave, valor))
  return url.href
}

export function leerUtm() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? {}
  } catch {
    return {}
  }
}
