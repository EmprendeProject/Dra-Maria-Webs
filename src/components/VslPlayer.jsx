import { useRef, useState } from 'react'
import portadaMovil from '../assets/img/vsl-portada-movil.webp'
import portada from '../assets/img/vsl-portada.webp'
import { vsl } from '../config/site'
import { registrar, registrarContenidoVisto } from '../lib/medicion'

const HITOS = [25, 50, 75, 100]

export function VslPlayer() {
  const [activo, setActivo] = useState(false)
  const video = useRef(null)
  const alcanzados = useRef(new Set())

  // play() va dentro del clic: iOS no permite iniciar con sonido fuera del gesto.
  function reproducir() {
    setActivo(true)
    video.current.play().catch(() => {})
  }

  function alAvanzar({ currentTarget: { currentTime, duration, ended } }) {
    if (!duration) return
    const porcentaje = ended ? 100 : (currentTime / duration) * 100
    HITOS.filter((hito) => porcentaje >= hito && !alcanzados.current.has(hito)).forEach((hito) => {
      alcanzados.current.add(hito)
      registrar('VSLProgreso', { porcentaje: hito }, { propio: true })
      if (hito === 50) registrarContenidoVisto('vsl')
    })
  }

  return (
    <div className="vsl">
      {vsl.video && (
        <video
          ref={video}
          className="vsl__video"
          src={vsl.video}
          preload="none"
          controls={activo}
          playsInline
          onTimeUpdate={alAvanzar}
          onEnded={alAvanzar}
        >
          {vsl.subtitulos && (
            <track kind="captions" src={vsl.subtitulos} srcLang="es" label="Español" default />
          )}
        </video>
      )}
      {!activo && (
        <button
          type="button"
          className="vsl__portada"
          disabled={!vsl.video}
          onClick={reproducir}
          aria-label={vsl.video ? 'Reproducir el video de la Dra. María Oviedo' : vsl.textoSinVideo}
        >
          <picture>
            <source media="(min-width: 700px)" srcSet={portada} />
            <img src={portadaMovil} width="768" height="432" alt="" fetchPriority="high" />
          </picture>
          <span className="vsl__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 3.5v17l14-8.5z" />
            </svg>
          </span>
          <span className="vsl__texto">{vsl.video ? vsl.texto : vsl.textoSinVideo}</span>
        </button>
      )}
    </div>
  )
}
