import escritorio from '../../assets/img/hero-escritorio.webp'
import movil from '../../assets/img/hero-movil.webp'
import { ReserveButton } from '../components/ReserveButton'
import { evento } from '../config/site'

export function Hero() {
  return (
    <section className="portada" id="inicio">
      <picture>
        <source media="(min-width: 700px)" srcSet={escritorio} width="3064" height="1300" />
        <img
          className="portada__foto"
          src={movil}
          width="1080"
          height="1477"
          alt="Dra. María A. Oviedo frente a un cristal dorado con la bandera de México"
          fetchPriority="high"
        />
      </picture>
      <div className="portada__brillo" aria-hidden="true" />
      <div className="portada__texto">
        <h1>
          <span className="portada__clase">
            Master<b>class</b>
          </span>
          <span className="portada__linea portada__linea--uno">Armonización</span>
          <span className="portada__linea portada__linea--dos">Corporal &amp; Facial</span>
          <span className="portada__edicion">México 2027</span>
        </h1>
        <p className="portada__fecha">{evento.fechas}</p>
        <ReserveButton />
      </div>
    </section>
  )
}
