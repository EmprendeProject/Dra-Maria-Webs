import { useEffect, useRef, useState } from 'react'
import { Logo } from '../components/Logo'
import { Texto } from '../components/Texto'
import { preguntas, resultados } from '../config/formulario'
import { destino } from '../config/site'
import { iniciarMedicion, registrar } from '../lib/medicion'
import { leerUtm } from '../lib/utm'
import { Footer } from '../sections/Footer'
import { Contacto } from './Contacto'
import { Pregunta } from './Pregunta'

const TOTAL = preguntas.length + 1

const EVENTOS = {
  califica: ['Lead'],
  revisar: ['LeadPorRevisar', { propio: true }],
  no_califica: ['LeadNoCalifica', { propio: true }],
}

function Resultado({ tipo }) {
  const { titulo, texto } = resultados[tipo]
  return (
    <div className="resultado">
      <h1 className="titular" tabIndex={-1} ref={(nodo) => {
          nodo?.focus({ preventScroll: true })
        }}>
        <Texto>{titulo}</Texto>
      </h1>
      <p>{texto}</p>
      {tipo !== 'no_califica' && destino.whatsapp && (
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
    const respuesta = await fetch('/api/reserva', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contacto,
        acepta,
        empresa,
        respuestas,
        utm: leerUtm(),
        origen: new URLSearchParams(window.location.search).get('origen') ?? 'principal',
      }),
    })
    const cuerpo = await respuesta.json().catch(() => ({}))
    if (cuerpo.errores) return cuerpo.errores
    // El servidor respondió pero no pudo guardar (por ejemplo, el CRM no contestó).
    if (!respuesta.ok || !resultados[cuerpo.resultado]) throw new Error('servidor')
    const [evento, opciones] = EVENTOS[cuerpo.resultado]
    registrar(evento, {}, opciones)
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
            <Resultado tipo={resultado} />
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
