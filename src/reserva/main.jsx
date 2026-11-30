import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/lora/wght.css'
import '@fontsource-variable/lora/wght-italic.css'
import '@fontsource-variable/montserrat/wght.css'
import '../index.css'
import './reserva.css'
import { Reserva } from './Reserva.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Reserva />
  </StrictMode>,
)
