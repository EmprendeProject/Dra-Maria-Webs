import { destinoExterno, enlaceReserva } from '../lib/reserva'

// haciaTickets: baja a la sección de tickets (#inversion) en vez de ir al formulario.
export function ReserveButton({ children, ubicacion, alternativa, haciaTickets, variante = 'lleno' }) {
  const externo = destinoExterno && !haciaTickets
  return (
    <a
      className={`boton boton--${variante}`}
      href={haciaTickets ? '#inversion' : enlaceReserva(alternativa)}
      data-reserva={ubicacion}
      {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
