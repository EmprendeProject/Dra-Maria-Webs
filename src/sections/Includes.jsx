import { Icon } from '../components/Icon'
import { SectionHeading } from '../components/SectionHeading'
import { incluye } from '../config/site'

export function Includes() {
  return (
    <section className="seccion" id="incluye">
      <div className="contenedor">
        <SectionHeading etiqueta={incluye.etiqueta} titulo={incluye.titulo} />
        <ul className="incluye">
          {incluye.tarjetas.map((tarjeta) => (
            <li className="tarjeta" key={tarjeta.texto}>
              <Icon name={tarjeta.icono} />
              <p>{tarjeta.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
