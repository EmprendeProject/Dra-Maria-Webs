import { useEffect, useRef, useState } from 'react'
import { Texto } from '../components/Texto'
import { contacto as textos, paises } from '../config/formulario'
import { legal } from '../config/site'

function Campo({ id, etiqueta, error, children }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      {children}
      {error && (
        <p className="campo__error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  )
}

export function Contacto({ datos, alCambiar, alEnviar }) {
  const titulo = useRef(null)
  const [errores, setErrores] = useState({})
  const [estado, setEstado] = useState('listo')

  useEffect(() => {
    titulo.current.focus({ preventScroll: true })
  }, [])

  const entrada = (id, campoError = id) => ({
    id,
    name: id,
    value: datos[id],
    onChange: (e) => {
      alCambiar({ ...datos, [id]: e.target.value })
      setErrores({ ...errores, [campoError]: undefined })
    },
    'aria-invalid': Boolean(errores[campoError]),
    'aria-describedby': errores[campoError] ? `${campoError}-error` : undefined,
  })

  async function enviar(evento) {
    evento.preventDefault()
    if (estado === 'enviando') return
    const formulario = new FormData(evento.currentTarget)
    const codigo = paises.find(([, nombre]) => nombre === datos.pais)[0]
    const numero = datos.numero.replace(/\D/g, '')
    setEstado('enviando')
    setErrores({})
    try {
      const fallos = await alEnviar({
        contacto: {
          nombre: datos.nombre,
          telefono: datos.numero.trim().startsWith('+') ? `+${numero}` : `+${codigo}${numero}`,
          email: datos.email,
          ciudad: datos.ciudad,
        },
        acepta: formulario.get('acepta') === 'on',
        empresa: formulario.get('empresa'),
      })
      if (fallos) {
        setErrores(fallos)
        setEstado('listo')
      }
    } catch (error) {
      setEstado(error?.message === 'servidor' ? 'error-servidor' : 'error')
    }
  }

  return (
    <form className="pregunta" onSubmit={enviar} noValidate>
      <h1 className="titular" ref={titulo} tabIndex={-1}>
        <Texto>{textos.titulo}</Texto>
      </h1>
      <p className="pregunta__ayuda">{textos.ayuda}</p>
      <div className="campos">
        <Campo id="nombre" etiqueta="Nombre completo" error={errores.nombre}>
          <input type="text" autoComplete="name" maxLength={80} {...entrada('nombre')} />
        </Campo>
        <Campo id="telefono" etiqueta="WhatsApp" error={errores.telefono}>
          <div className="campo__telefono">
            <select aria-label="País del número" {...entrada('pais', 'telefono')}>
              {paises.map(([codigo, nombre]) => (
                <option key={nombre} value={nombre}>
                  +{codigo} {nombre}
                </option>
              ))}
            </select>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              maxLength={20}
              {...entrada('numero', 'telefono')}
              id="telefono"
            />
          </div>
        </Campo>
        <Campo id="email" etiqueta="Correo" error={errores.email}>
          <input type="email" autoComplete="email" maxLength={120} {...entrada('email')} />
        </Campo>
        <Campo id="ciudad" etiqueta="Ciudad y país" error={errores.ciudad}>
          <input type="text" maxLength={80} {...entrada('ciudad')} />
        </Campo>
        <div className="campo__trampa" aria-hidden="true">
          <label htmlFor="empresa">Empresa</label>
          <input id="empresa" name="empresa" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="campo">
          <label className="campo__acepta">
            <input type="checkbox" name="acepta" />
            <span>
              {textos.consentimiento}{' '}
              {legal.privacidad && <a href={legal.privacidad}>Política de privacidad</a>}
            </span>
          </label>
          {errores.acepta && <p className="campo__error">{errores.acepta}</p>}
        </div>
      </div>
      <button type="submit" className="boton boton--lleno" disabled={estado === 'enviando'}>
        {estado === 'enviando' ? 'Enviando…' : textos.boton}
      </button>
      <p className="pregunta__fallo" role="alert">
        {estado === 'error' && 'No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo.'}
        {estado === 'error-servidor' &&
          'No pudimos registrar tu solicitud en este momento. Inténtalo de nuevo en unos minutos.'}
      </p>
    </form>
  )
}
