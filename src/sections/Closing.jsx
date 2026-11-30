import { ReserveButton } from '../components/ReserveButton'
import { Texto } from '../components/Texto'
import { cierre, destino, pendientes } from '../config/site'

export function Closing() {
  return (
    <section className="cierre" id="reserva">
      <div className="contenedor cierre__contenido">
        {pendientes.urgencia && <p className="chip chip--urgencia">{pendientes.urgencia}</p>}
        <h2 className="titular titular--cierre">
          <Texto>{cierre.titulo}</Texto>
        </h2>
        <p className="cierre__texto">{cierre.texto}</p>
        <ReserveButton ubicacion="cierre">{cierre.boton}</ReserveButton>
        {destino.whatsapp && (
          <a
            className="cierre__dudas"
            href={`https://wa.me/${destino.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            {cierre.dudas}
          </a>
        )}
      </div>
    </section>
  )
}
