import { Cinta } from '../components/Cinta'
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
        <ReserveButton ubicacion="hero" haciaTickets>
          {hero.boton}
        </ReserveButton>
        <p className="hero__subtitulo">{hero.subtitulo}</p>
      </div>
      <Cinta textos={hero.cinta} />
    </section>
  )
}
