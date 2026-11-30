import { ReserveButton } from '../components/ReserveButton'
import { SectionHeading } from '../components/SectionHeading'
import { Texto } from '../components/Texto'
import { inversion } from '../config/site'

export function Investment() {
  return (
    <section className="seccion seccion--alterna" id="inversion">
      <div className="contenedor">
        <SectionHeading centrado etiqueta={inversion.etiqueta} titulo={inversion.titulo} />
        <ul className="planes">
          {inversion.planes.map((plan) => (
            <li
              className={`tarjeta plan${plan.insignia ? ' plan--destacado' : ''}`}
              key={plan.nombre}
            >
              {plan.insignia && <p className="plan__insignia">{plan.insignia}</p>}
              <h3 className="etiqueta">{plan.nombre}</h3>
              <p className="plan__fechas">{plan.fechas}</p>
              <p className="plan__precio">
                {plan.precio}
                <small>USD</small>
              </p>
              <p className="plan__descripcion">{plan.descripcion}</p>
              <div className="plan__reserva">
                <p>{inversion.textoReserva}</p>
                <p className="plan__monto">{plan.reserva}</p>
              </div>
              <ReserveButton
                ubicacion={`inversion: ${plan.nombre}`}
                alternativa="#como-reservar"
                variante={plan.insignia ? 'lleno' : 'linea'}
              >
                {inversion.boton}
              </ReserveButton>
            </li>
          ))}
        </ul>
        <div className="condiciones" id="como-reservar">
          {inversion.condiciones.map((parrafo) => (
            <p key={parrafo}>
              <Texto>{parrafo}</Texto>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
