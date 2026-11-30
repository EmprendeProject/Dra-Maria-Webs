import foto from '../../assets/img/dra.webp'
import { Eyebrow } from '../components/Eyebrow'
import { Glyph } from '../components/Icon'
import { doctora } from '../config/site'

function conNegritas(texto) {
  return texto.split('**').map((tramo, i) => (i % 2 ? <b key={tramo}>{tramo}</b> : tramo))
}

export function Doctor() {
  return (
    <section className="doctora claro" id="doctora">
      <div className="contenedor doctora__fila">
        <div className="doctora__texto">
          <Eyebrow />
          <h2 className="titular">
            {doctora.nombre}
            <i className="titular__cursiva">{doctora.apellidos}</i>
          </h2>
          <p className="doctora__cargo">{doctora.cargo}</p>
          <hr className="filete" />
          {doctora.biografia.map((parrafo) => (
            <p className="doctora__parrafo" key={parrafo}>
              {conNegritas(parrafo)}
            </p>
          ))}
        </div>
        <div className="doctora__figura">
          <Glyph name="logo" viewBox="0 0 450 388" className="doctora__monograma" />
          <img
            src={foto}
            width="1102"
            height="1280"
            loading="lazy"
            alt="Dra. María Auxiliadora Oviedo Otero"
          />
        </div>
      </div>
    </section>
  )
}
