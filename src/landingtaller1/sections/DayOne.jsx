import foto from '../../assets/img/gluteos.webp'
import { Eyebrow } from '../components/Eyebrow'
import { Icon } from '../components/Icon'
import { diaUno } from '../config/site'

export function DayOne() {
  return (
    <section className="dia dia--uno oscuro" id="gluteos">
      <div className="dia__figura">
        <img
          src={foto}
          width="725"
          height="1280"
          loading="lazy"
          alt="Marcaje anatómico sobre la región glútea"
        />
        <span className="numeral numeral--uno" aria-hidden="true">
          01
        </span>
      </div>
      <div className="contenedor dia__contenido">
        <Eyebrow />
        <p className="fecha">{diaUno.fecha}</p>
        <h2 className="titular">
          Armonización
          <span className="titular__grande">
            de <b className="degradado">glúteos</b>
          </span>
        </h2>
        <p className="entrada">{diaUno.descripcion}</p>
        <p className="horario">
          <span>
            <b>Horario</b> de la jornada
          </span>
          {diaUno.horario}
        </p>
        <hr className="filete" />
        <ul className="temas">
          {diaUno.temas.map((tema) => (
            <li key={tema.titulo}>
              <Icon name={tema.icono} />
              <p>
                <b>{tema.titulo}</b>
                {tema.texto}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
