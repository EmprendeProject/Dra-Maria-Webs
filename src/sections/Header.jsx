import { Logo } from '../components/Logo'

export function Header() {
  return (
    <header className="cabecera">
      <div className="contenedor cabecera__fila">
        <Logo label="Dra. María A. Oviedo, Skin Quality" className="cabecera__logo" />
      </div>
    </header>
  )
}
