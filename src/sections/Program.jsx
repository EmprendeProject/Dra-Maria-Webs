import facial from '../assets/img/facial.webp'
import gluteos from '../assets/img/gluteos.webp'
import { SectionHeading } from '../components/SectionHeading'
import { programa } from '../config/site'

const fotos = {
  gluteos: { src: gluteos, width: 725, height: 1280 },
  facial: { src: facial, width: 1064, height: 1280 },
}

function Lista({ titulo, puntos }) {
  return (
    <>
      <h4 className="etiqueta etiqueta--clara">{titulo}</h4>
      <ul className="guiones">
        {puntos.map((punto) => (
          <li key={punto}>
            <span>{punto}</span>
          </li>
        ))}
      </ul>
    </>
  )
}

export function Program() {
  return (
    <section className="seccion seccion--alterna" id="programa">
      <div className="contenedor">
        <SectionHeading etiqueta={programa.etiqueta} titulo={programa.titulo} />
        <ul className="jornadas">
          {programa.jornadas.map((jornada) => (
            <li className="tarjeta jornada" key={jornada.numero}>
              <div className="jornada__foto" aria-hidden="true">
                <img
                  className={`jornada__imagen jornada__imagen--${jornada.foto}`}
                  {...fotos[jornada.foto]}
                  loading="lazy"
                  alt=""
                />
                <span className="jornada__numero">{jornada.numero}</span>
              </div>
              <div className="jornada__texto">
                <p className="etiqueta">{jornada.fecha}</p>
                <h3 className="jornada__nombre">{jornada.nombre}</h3>
                <Lista titulo="Fundamentos" puntos={jornada.fundamentos} />
                <Lista titulo="Práctica" puntos={jornada.practica} />
              </div>
            </li>
          ))}
        </ul>
        <p className="programa__horario">{programa.horario}</p>
      </div>
    </section>
  )
}
