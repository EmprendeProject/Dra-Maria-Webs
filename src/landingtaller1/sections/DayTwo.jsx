import foto from '../../assets/img/facial.webp'
import { Eyebrow } from '../components/Eyebrow'
import { Icon } from '../components/Icon'
import { diaDos } from '../config/site'

export function DayTwo() {
  return (
    <>
      <section className="dia dia--dos claro" id="facial">
        <div className="dia__figura">
          <img
            src={foto}
            width="1064"
            height="1280"
            loading="lazy"
            alt="Perfil de una paciente con piel luminosa"
          />
          <span className="numeral numeral--dos" aria-hidden="true">
            02
          </span>
        </div>
        <div className="contenedor dia__contenido">
          <Eyebrow />
          <p className="fecha">{diaDos.fecha}</p>
          <h2 className="titular">
            Armonización
            <i className="titular__cursiva">facial avanzada</i>
          </h2>
          <p className="entrada">{diaDos.descripcion}</p>
          <hr className="filete" />
          <h3 className="rotulo rotulo--corto">Fundamentos teóricos</h3>
          <ul className="teoria">
            {diaDos.teoria.map((tema) => (
              <li key={tema.titulo}>
                <Icon name={tema.icono} variant="disco" />
                <p>
                  <b>{tema.titulo}</b>
                  {tema.texto}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="practica">
        <div className="contenedor">
          <h3 className="rotulo">Formación práctica</h3>
          <ol className="pasos">
            {diaDos.practica.map((paso, i) => (
              <li key={paso.fuerte}>
                <span aria-hidden="true">{`0${i + 1}`}</span>
                <p>
                  <b>{paso.fuerte}</b> {paso.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
