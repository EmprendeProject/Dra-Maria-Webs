import { Glyph } from '../components/Icon'

export function Header() {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera__fila">
        <Glyph name="logo" label="Dra. María A. Oviedo, Skin Quality" className="cabecera__logo" />
      </div>
    </header>
  )
}
