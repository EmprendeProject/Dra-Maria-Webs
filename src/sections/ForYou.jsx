import { SectionHeading } from '../components/SectionHeading'
import { Texto } from '../components/Texto'
import { paraTi, pendientes } from '../config/site'

export function ForYou() {
  return (
    <section className="seccion seccion--alterna" id="para-ti">
      <div className="contenedor">
        <SectionHeading etiqueta={paraTi.etiqueta} titulo={paraTi.titulo} />
        {pendientes.quienPuedeAsistir && (
          <p className="para-ti__requisito">{pendientes.quienPuedeAsistir}</p>
        )}
        <ul className="para-ti">
          {paraTi.razones.map((razon) => (
            <li className="tarjeta" key={razon}>
              <span className="para-ti__check" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
                  <path d="m6 12.500 4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <p>
                <Texto>{razon}</Texto>
              </p>
            </li>
          ))}
        </ul>
        <p className="para-ti__cierre">{paraTi.cierre}</p>
      </div>
    </section>
  )
}
