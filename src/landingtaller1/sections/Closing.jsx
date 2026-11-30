import foto from '../../assets/img/dra.webp'
import { Eyebrow } from '../components/Eyebrow'
import { ReserveButton } from '../components/ReserveButton'
import { cierre, evento } from '../config/site'

export function Closing() {
  return (
    <section className="cierre oscuro" id="cupos">
      <div className="contenedor cierre__intro">
        <Eyebrow centrado />
        <h2 className="titular titular--centrado">
          Cupos
          <i className="titular__cursiva degradado">limitados</i>
        </h2>
        <hr className="filete" />
        <p className="entrada">
          {cierre.texto} <b>{cierre.fuerte}</b>
        </p>
      </div>
      <div className="cierre__escena">
        <span className="cierre__numeral" aria-hidden="true">
          15/16
        </span>
        <img
          src={foto}
          width="1102"
          height="1280"
          loading="lazy"
          alt="Dra. María A. Oviedo, médica estética"
        />
        <div className="cierre__ficha">
          <p className="cierre__nombre">{cierre.doctora}</p>
          <p className="cierre__cargo">{cierre.cargo}</p>
          <p className="cierre__fecha">{evento.fechas}</p>
          <p className="cierre__lugar">{evento.lugar}</p>
          <p className="cierre__esp">{cierre.especialidades}</p>
          <div className="cierre__cta">
            <ReserveButton />
          </div>
        </div>
      </div>
    </section>
  )
}
