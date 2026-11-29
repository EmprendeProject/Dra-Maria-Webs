import { enlaceReserva } from '../config/site'

export function ReserveButton({ opcion, className = '' }) {
  const href = enlaceReserva(opcion)
  const externo = href.startsWith('http')
  return (
    <a
      className={`boton ${className}`}
      href={href}
      {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      Reserva tu cupo
    </a>
  )
}
