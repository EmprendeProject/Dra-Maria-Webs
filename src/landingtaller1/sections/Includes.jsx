import { ecografia } from '../../assets/imagenes'
import { Imagen } from '../../components/Imagen'
import { Eyebrow } from '../components/Eyebrow'
import { Icon } from '../components/Icon'
import { incluye } from '../config/site'

export function Includes() {
  return (
    <section className="incluye oscuro" id="incluye">
      <Imagen className="incluye__textura" foto={ecografia} sizes="100vw" alt="" />
      <div className="contenedor incluye__contenido">
        <Eyebrow centrado />
        <h2 className="titular titular--centrado">
          Cada jornada
          <i className="titular__cursiva degradado">incluye</i>
        </h2>
        <hr className="filete filete--oro" />
        <p className="entrada">{incluye.descripcion}</p>
        <ul className="cruz">
          {incluye.principales.map((item) => (
            <li key={item.texto}>
              <Icon name={item.icono} />
              <p>{item.texto}</p>
            </li>
          ))}
        </ul>
        <h3 className="ademas__titulo">Incluye además</h3>
        <ul className="ademas">
          {incluye.ademas.map((item) => (
            <li key={item.texto}>
              <Icon name={item.icono} />
              <p>{item.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
