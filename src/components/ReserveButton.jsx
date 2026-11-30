import { registrar } from '../lib/medicion'
import { destinoExterno, enlaceReserva, hayDestino } from '../lib/reserva'

export function ReserveButton({ children, ubicacion, alternativa, variante = 'lleno' }) {
  return (
    <a
      className={`boton boton--${variante}`}
      href={enlaceReserva(alternativa)}
      onClick={() => hayDestino && registrar('ClicReserva', { ubicacion }, { propio: true })}
      {...(destinoExterno ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
