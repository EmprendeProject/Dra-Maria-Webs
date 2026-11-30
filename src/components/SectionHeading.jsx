import { Texto } from './Texto'

export function SectionHeading({ etiqueta, titulo, centrado = false }) {
  return (
    <div className={`encabezado${centrado ? ' encabezado--centrado' : ''}`}>
      <p className="etiqueta">{etiqueta}</p>
      <h2 className="titular">
        <Texto>{titulo}</Texto>
      </h2>
    </div>
  )
}
