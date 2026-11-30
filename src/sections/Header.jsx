import { Glyph } from '../components/Icon'
import { cabecera } from '../config/site'

export function Header() {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera__fila">
        <Glyph name="logo" label="Dra. María A. Oviedo, Skin Quality" className="cabecera__logo" />
        <p className="chip">{cabecera.etiqueta}</p>
      </div>
    </header>
  )
}
