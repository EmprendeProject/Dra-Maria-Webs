import { heroEscritorio, heroMovil } from '../../assets/imagenes'
import { srcset } from '../../lib/srcset'
import { ReserveButton } from '../components/ReserveButton'
import { evento } from '../config/site'

export function Hero() {
  return (
    <section className="portada" id="inicio">
      <picture>
        <source
          media="(min-width: 700px)"
          type="image/avif"
          srcSet={srcset(heroEscritorio.avif)}
          sizes="140vw"
        />
        <source media="(min-width: 700px)" srcSet={srcset(heroEscritorio.webp)} sizes="140vw" />
        <source type="image/avif" srcSet={heroMovil.avif[0][0]} />
        <img
          className="portada__foto"
          src={heroMovil.webp[0][0]}
          width={heroMovil.ancho}
          height={heroMovil.alto}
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
