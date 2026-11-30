import { Glyph } from '../components/Icon'
import { ReserveButton } from '../components/ReserveButton'

const enlaces = [
  ['#doctora', 'La doctora'],
  ['#gluteos', 'Glúteos'],
  ['#facial', 'Facial'],
  ['#incluye', 'Incluye'],
  ['#inversion', 'Inversión'],
]

export function Header() {
  return (
    <header className="barra">
      <div className="contenedor barra__fila">
        <a href="#inicio" className="barra__logo">
          <Glyph name="logo" label="Dra. María A. Oviedo, Skin Quality" />
        </a>
        <nav className="barra__nav" aria-label="Secciones">
          {enlaces.map(([href, texto]) => (
            <a key={href} href={href}>
              {texto}
            </a>
          ))}
        </nav>
        <ReserveButton className="boton--chico" />
      </div>
    </header>
  )
}
