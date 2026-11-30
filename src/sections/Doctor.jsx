import foto from '../assets/img/dra.webp'
import { Glyph } from '../components/Icon'
import { Texto } from '../components/Texto'
import { doctora, pendientes } from '../config/site'

export function Doctor() {
  return (
    <section className="seccion" id="doctora">
      <div className="contenedor doctora">
        <div className="doctora__foto">
          <Glyph name="logo" viewBox="0 0 450 388" className="doctora__monograma" />
          <img src={foto} width="1102" height="1280" loading="lazy" alt={doctora.nombre} />
        </div>
        <div className="doctora__texto">
          <p className="etiqueta">{doctora.etiqueta}</p>
          <h2 className="titular">{doctora.nombre}</h2>
          <p className="doctora__especialidad">{doctora.especialidad}</p>
          <p className="doctora__presentacion">
            <Texto>{doctora.presentacion}</Texto>
          </p>
          <ul className="guiones guiones--lineas">
            {doctora.trayectoria.map((dato) => (
              <li key={dato}>
                <span>
                  <Texto>{dato}</Texto>
                </span>
              </li>
            ))}
          </ul>
          {pendientes.fraseDoctora ? (
            <blockquote className="doctora__frase">“{pendientes.fraseDoctora}”</blockquote>
          ) : (
            <p className="doctora__frase">{doctora.enfoque}</p>
          )}
        </div>
      </div>
    </section>
  )
}
