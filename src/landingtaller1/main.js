import './fuentes.css'
import './index.css'
import { iniciarPagina } from '../lib/comportamiento'

if (import.meta.env.DEV) {
  import('./cliente.jsx').then(({ montar }) => montar(document.getElementById('root')))
}
iniciarPagina()

const marcarBarra = () =>
  document.querySelector('.barra')?.classList.toggle('barra--solida', window.scrollY > 40)
window.addEventListener('scroll', marcarBarra, { passive: true })
marcarBarra()
