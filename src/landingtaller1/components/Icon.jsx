import { glyphs } from '../../assets/glyphs'

export function Glyph({ name, label, className, viewBox }) {
  const { viewBox: vistaCompleta, transform, d } = glyphs[name]
  return (
    <svg
      viewBox={viewBox ?? vistaCompleta}
      className={className}
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path transform={transform} d={d} />
    </svg>
  )
}

export function Icon({ name, variant = 'linea' }) {
  return (
    <span className={`icono icono--${variant}`}>
      <Glyph name={name} className={`icono__trazo icono__trazo--${name}`} />
    </span>
  )
}
