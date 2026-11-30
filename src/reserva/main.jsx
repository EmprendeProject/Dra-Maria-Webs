import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '../fuentes.css'
import '../index.css'
import './reserva.css'
import { Reserva } from './Reserva.jsx'

const raiz = document.getElementById('root')
const formulario = (
  <StrictMode>
    <Reserva />
  </StrictMode>
)

if (raiz.firstElementChild) hydrateRoot(raiz, formulario)
else createRoot(raiz).render(formulario)
