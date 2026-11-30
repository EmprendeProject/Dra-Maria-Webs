import { destinoExterno, enlaceReserva } from '../lib/reserva'

export function ReserveButton({ children, ubicacion, alternativa, variante = 'lleno' }) {
  return (
    <a
      className={`boton boton--${variante}`}
      href={enlaceReserva(alternativa)}
      data-reserva={ubicacion}
      {...(destinoExterno ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
