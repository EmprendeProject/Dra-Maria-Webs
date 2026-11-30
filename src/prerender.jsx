import { StrictMode } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import Principal from './App.jsx'
import Taller1 from './landingtaller1/App.jsx'
import { Reserva } from './reserva/Reserva.jsx'

export const paginas = {
  'index.html': () => renderToStaticMarkup(<Principal />),
  'landingtaller1/index.html': () => renderToStaticMarkup(<Taller1 />),
  'reserva/index.html': () =>
    renderToString(
      <StrictMode>
        <Reserva />
      </StrictMode>,
    ),
}
