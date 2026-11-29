import { Eyebrow } from '../components/Eyebrow'
import { Icon } from '../components/Icon'
import { ReserveButton } from '../components/ReserveButton'
import { contacto, inversion, reserva } from '../config/site'

export function Investment() {
  return (
    <section className="inversion claro" id="inversion">
      <div className="contenedor contenedor--medio">
        <Eyebrow />
        <h2 className="titular titular--enorme">Inversión</h2>
        <p className="entrada inversion__entrada">{inversion.descripcion}</p>

        <ul className="precios">
          {inversion.opciones.map((opcion) => (
            <li key={opcion.nombre}>
              <h3>{opcion.nombre} —</h3>
              <p className="precios__fecha">{opcion.fechas}</p>
              <p className="cifra">
                {opcion.precio} <small>USD</small>
              </p>
              <p className="precios__texto">{opcion.texto}</p>
            </li>
          ))}
        </ul>

        <div className="condiciones">
          <Icon name="tarjeta" variant="disco" />
          <div>
            <h3>Condiciones de pago</h3>
            <p>{inversion.condiciones}</p>
          </div>
        </div>

        <div className="reserva" id="reserva">
          <span className="reserva__numeral" aria-hidden="true">
            {reserva.porcentaje}
            <small>%</small>
          </span>
          <h2 className="titular">
            Reserva
            <i className="titular__cursiva">tu cupo</i>
          </h2>
          <p className="entrada">
            La inscripción se confirma con el pago del {reserva.porcentaje}% del valor de la
            formación seleccionada.
          </p>
          <ul className="precios precios--reserva">
            {reserva.opciones.map((opcion) => (
              <li key={opcion.nombre}>
                <h3>{opcion.nombre} —</h3>
                <p className="precios__texto">Reserva con el {reserva.porcentaje}%</p>
                <p className="cifra">
                  {opcion.monto} <small>USD</small>
                </p>
                {contacto.whatsapp && (
                  <ReserveButton opcion={opcion.nombre} className="boton--tinta" />
                )}
              </li>
            ))}
          </ul>
          <div className="saldo">
            <h3>Saldo restante</h3>
            <p>{reserva.saldo}</p>
            <ul>
              {reserva.fechasLimite.map((limite) => (
                <li key={limite.fecha}>
                  <b>{limite.fecha}</b>
                  {limite.texto}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
