import { useEffect, useRef, useState } from 'react'
import { Logo } from '../components/Logo'
import { Texto } from '../components/Texto'
import { preguntas, resultados, whatsappInscripcion } from '../config/formulario'
import { destino } from '../config/site'
import { iniciarMedicion, registrar } from '../lib/medicion'
import { leerUtm } from '../lib/utm'
import { Footer } from '../sections/Footer'
import { Contacto } from './Contacto'
import { Pregunta } from './Pregunta'

const TOTAL = preguntas.length + 1

const CURSO = 'Masterclass México 2027'

// CompleteRegistration (Completar registro): toda persona que termina el formulario.
// Lead (Cliente potencial): solo quien califica. Los otros dos resultados van aparte.
function registrarEnvio(resultado, id) {
  registrar('CompleteRegistration', { content_name: CURSO, status: resultado }, { id })
  if (resultado === 'califica') registrar('Lead', { content_name: CURSO }, { id })
  else registrar(resultado === 'revisar' ? 'LeadPorRevisar' : 'LeadNoCalifica', {}, { propio: true })
}

const nuevoId = () =>
  window.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`

function enlaceInscripcion(nombre) {
  const { numero, mensaje } = whatsappInscripcion
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje.replace('{nombre}', nombre))}`
}

function Resultado({ tipo, nombre }) {
  const { titulo, texto } = resultados[tipo]
  return (
    <div className="resultado">
      <h1 className="titular" tabIndex={-1} ref={(nodo) => {
          nodo?.focus({ preventScroll: true })
        }}>
        <Texto>{titulo}</Texto>
      </h1>
      <p>{texto}</p>
      {tipo === 'califica' && whatsappInscripcion.numero && (
        <a
          className="boton boton--lleno boton--whatsapp"
          href={enlaceInscripcion(nombre)}
          target="_blank"
          rel="noreferrer"
          onClick={() => registrar('Contact', { origen: 'formulario', content_name: CURSO })}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.3-.2-.8-.4Z" />
          </svg>
          {whatsappInscripcion.boton}
        </a>
      )}
      {tipo === 'revisar' && destino.whatsapp && (
        <a
          className="boton boton--lleno"
          href={`https://wa.me/${destino.whatsapp}?text=${encodeURIComponent(destino.mensaje)}`}
          target="_blank"
          rel="noreferrer"
        >
          Continuar por WhatsApp
        </a>
      )}
      <a className="resultado__volver" href="/">
        Volver a la masterclass
      </a>
    </div>
  )
}

export function Reserva() {
  const [paso, setPaso] = useState(0)
  const [respuestas, setRespuestas] = useState({})
  const [datos, setDatos] = useState({ nombre: '', pais: 'México', numero: '', email: '', ciudad: '' })
  const [resultado, setResultado] = useState(null)
  const iniciado = useRef(false)
  // Un solo id por persona: si reintenta el envío, Meta no cuenta dos registros.
  const idEvento = useRef(null)

  useEffect(() => {
    iniciarMedicion({ contenido: false, automaticos: false })
  }, [])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [paso, resultado])

  function responder(id, valor) {
    if (!iniciado.current) {
      iniciado.current = true
      registrar('FormularioIniciado', {}, { propio: true })
    }
    setRespuestas((previas) => ({ ...previas, [id]: valor }))
  }

  async function enviar({ contacto, acepta, empresa }) {
    idEvento.current ??= nuevoId()
    const respuesta = await fetch('/api/reserva', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contacto,
        acepta,
        empresa,
        respuestas,
        utm: leerUtm(),
        evento: idEvento.current,
        origen: new URLSearchParams(window.location.search).get('origen') ?? 'principal',
      }),
    })
    const cuerpo = await respuesta.json().catch(() => ({}))
    if (cuerpo.errores) return cuerpo.errores
    // El servidor respondió pero no pudo guardar (por ejemplo, el CRM no contestó).
    if (!respuesta.ok || !resultados[cuerpo.resultado]) throw new Error('servidor')
    registrarEnvio(cuerpo.resultado, idEvento.current)
    setResultado(cuerpo.resultado)
    return null
  }

  const pregunta = preguntas[paso]

  return (
    <div className="reserva">
      <header className="cabecera">
        <div className="contenedor cabecera__fila">
          <a href="/" aria-label="Volver a la masterclass">
            <Logo className="cabecera__logo" />
          </a>
        </div>
      </header>
      <main className="reserva__cuerpo">
        <div className="reserva__panel">
          {resultado ? (
            <Resultado tipo={resultado} nombre={datos.nombre.trim()} />
          ) : (
            <>
              <div className="progreso">
                <p className="etiqueta">
                  Paso {paso + 1} de {TOTAL}
                </p>
                <progress value={paso + 1} max={TOTAL} aria-label="Avance del formulario" />
              </div>
              {pregunta ? (
                <Pregunta
                  key={pregunta.id}
                  pregunta={pregunta}
                  valor={respuestas[pregunta.id]}
                  enfocar={paso > 0}
                  alResponder={(valor) => responder(pregunta.id, valor)}
                  alContinuar={() => setPaso(paso + 1)}
                />
              ) : (
                <Contacto datos={datos} alCambiar={setDatos} alEnviar={enviar} />
              )}
              {paso > 0 && (
                <button type="button" className="reserva__atras" onClick={() => setPaso(paso - 1)}>
                  Volver
                </button>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
