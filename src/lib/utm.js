const CLAVE = 'utm_masterclass'
const PARAMETROS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid']

export function guardarUtm() {
  const consulta = new URLSearchParams(window.location.search)
  const encontrados = PARAMETROS.filter((p) => consulta.get(p)).map((p) => [p, consulta.get(p)])
  if (!encontrados.length) return
  try {
    localStorage.setItem(CLAVE, JSON.stringify(Object.fromEntries(encontrados)))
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
