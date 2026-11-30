import { dra } from '../assets/imagenes'
import { Glyph } from '../components/Icon'
import { Imagen } from '../components/Imagen'
import { Texto } from '../components/Texto'
import { doctora, pendientes } from '../config/site'

export function Doctor() {
  return (
    <section className="seccion" id="doctora">
      <div className="contenedor doctora">
        <div className="doctora__foto">
          <Glyph name="logo" viewBox="0 0 122.6 105.7" className="doctora__monograma" />
          <Imagen foto={dra} sizes="(min-width: 860px) 660px, 120vw" alt={doctora.nombre} />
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
