import { destino } from '../config/site'
import { leerUtm } from './utm'

// Sin destino configurado, los botones llevan a la sección de inversión.
export const hayDestino = Boolean(destino.formulario || destino.whatsapp)

export const destinoExterno =
  hayDestino && !destino.formulario.startsWith('/')

export function enlaceReserva(alternativa = '#inversion') {
  if (destino.formulario) {
    const url = new URL(destino.formulario, window.location.origin)
    Object.entries(leerUtm()).forEach(([clave, valor]) => url.searchParams.set(clave, valor))
    return destino.formulario.startsWith('/') ? url.pathname + url.search : url.href
  }
  if (destino.whatsapp) {
    return `https://wa.me/${destino.whatsapp}?text=${encodeURIComponent(destino.mensaje)}`
  }
  return alternativa
}
