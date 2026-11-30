import { iniciarMedicion, registrar } from './medicion'
import { conUtm } from './utm'
import { reproducirVsl } from './vsl'

function alPulsar({ target }) {
  const reserva = target.closest('[data-reserva]')
  if (reserva && !reserva.hash) {
    registrar('ClicReserva', { ubicacion: reserva.dataset.reserva }, { propio: true })
    if (reserva.hostname !== 'wa.me') reserva.href = conUtm(reserva.href)
  }
  if (target.closest('[data-whatsapp]')) registrar('ClicWhatsApp', {}, { propio: true })
  if (target.closest('.vsl__portada')) reproducirVsl(target.closest('.vsl'))
}

// Las landings llegan ya pintadas en el HTML; aquí solo se conecta lo interactivo.
export function iniciarPagina() {
  iniciarMedicion()
  document.addEventListener('click', alPulsar)
}
