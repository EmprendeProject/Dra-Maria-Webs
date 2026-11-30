import { registrar } from '../lib/medicion'
import { enlaceReserva, hayDestino } from '../lib/reserva'

export function ReserveButton({ children, ubicacion, alternativa, variante = 'lleno' }) {
  return (
    <a
      className={`boton boton--${variante}`}
      href={enlaceReserva(alternativa)}
      onClick={() => hayDestino && registrar('Lead', { ubicacion })}
      {...(hayDestino ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
