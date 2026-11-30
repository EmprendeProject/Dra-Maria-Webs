import { legal, pie } from '../config/site'

const enlaces = [
  ['Política de privacidad', legal.privacidad],
  ['Términos y condiciones', legal.terminos],
]

export function Footer() {
  return (
    <footer className="pie">
      <div className="contenedor pie__fila">
        <p>{pie.marca}</p>
        <ul className="pie__legal">
          {enlaces.map(([texto, url]) => (
            <li key={texto}>{url ? <a href={url}>{texto}</a> : texto}</li>
          ))}
        </ul>
        <p>{pie.edicion}</p>
      </div>
    </footer>
  )
}
