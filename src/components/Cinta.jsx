import { Fragment } from 'react'

const COPIAS = 8

export function Cinta({ textos }) {
  return (
    <div className="cinta">
      <p className="oculto">{textos.join(' · ')}</p>
      <div className="cinta__pista" aria-hidden="true">
        {Array.from({ length: COPIAS }, (_, copia) => (
          <div className="cinta__grupo" key={copia}>
            {textos.map((texto) => (
              <Fragment key={texto}>
                <span>{texto}</span>
                <i />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
