import { destino } from '../config/site'

// Los UTM se agregan al pulsar el botón (lib/comportamiento.js).
export const destinoExterno = destino.formulario
  ? !destino.formulario.startsWith('/')
  : Boolean(destino.whatsapp)

export function enlaceReserva(alternativa = '#inversion') {
  if (destino.formulario) return destino.formulario
  if (destino.whatsapp) {
    return `https://wa.me/${destino.whatsapp}?text=${encodeURIComponent(destino.mensaje)}`
  }
  return alternativa
}
