import { ReserveButton } from '../components/ReserveButton'
import { Texto } from '../components/Texto'
import { VslPlayer } from '../components/VslPlayer'
import { hero } from '../config/site'

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="contenedor hero__contenido">
        <p className="chip chip--fecha">{hero.etiqueta}</p>
        <h1 className="titular titular--hero">
          <Texto>{hero.titulo}</Texto>
        </h1>
        <VslPlayer />
        <ReserveButton ubicacion="hero">{hero.boton}</ReserveButton>
        <p className="hero__subtitulo">{hero.subtitulo}</p>
        <ul className="hero__chips">
          {hero.chips.map((chip) => (
            <li className="chip" key={chip}>
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
