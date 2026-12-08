import './fuentes.css'
import './index.css'
import { iniciarPagina } from './lib/comportamiento'

// En producción el HTML ya viene pintado (vite.config.js); React solo se usa al desarrollar,
// y lo interactivo se conecta cuando React ya pintó la página.
if (import.meta.env.DEV) {
  import('./cliente.jsx').then(({ montar }) => {
    montar(document.getElementById('root'))
    iniciarPagina()
  })
} else {
  iniciarPagina()
}
