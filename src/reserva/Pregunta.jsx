import { useEffect, useRef } from 'react'
import { Texto } from '../components/Texto'

export function Pregunta({ pregunta, valor, enfocar, alResponder, alContinuar }) {
  const titulo = useRef(null)
  const { multiple, opciones } = pregunta
  const elegidos = multiple ? (valor ?? []) : [valor]

  useEffect(() => {
    if (enfocar) titulo.current.focus({ preventScroll: true })
  }, [enfocar])

  function elegir(opcion) {
    if (!multiple) {
      alResponder(opcion.valor)
      alContinuar()
      return
    }
    if (elegidos.includes(opcion.valor)) {
      alResponder(elegidos.filter((v) => v !== opcion.valor))
      return
    }
    const excluyentes = opciones.filter((o) => o.excluyente).map((o) => o.valor)
    alResponder(
      opcion.excluyente
        ? [opcion.valor]
        : [...elegidos.filter((v) => !excluyentes.includes(v)), opcion.valor],
    )
  }

  return (
    <div className="pregunta">
      <h1 className="titular" id="pregunta" ref={titulo} tabIndex={-1}>
        <Texto>{pregunta.titulo}</Texto>
      </h1>
      {pregunta.ayuda && <p className="pregunta__ayuda">{pregunta.ayuda}</p>}
      <div className="opciones" role="group" aria-labelledby="pregunta">
        {opciones.map((opcion) => (
          <button
            key={opcion.valor}
            type="button"
            className="opcion"
            aria-pressed={elegidos.includes(opcion.valor)}
            onClick={() => elegir(opcion)}
          >
            <span className={`opcion__marca${multiple ? ' opcion__marca--cuadro' : ''}`} aria-hidden="true" />
            {opcion.texto}
          </button>
        ))}
      </div>
      {multiple && (
        <button
          type="button"
          className="boton boton--lleno"
          disabled={!elegidos.length}
          onClick={alContinuar}
        >
          Continuar
        </button>
      )}
    </div>
  )
}
