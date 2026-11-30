import { vslPortada } from '../assets/imagenes'
import { vsl } from '../config/site'

const [[avifMovil], [avif]] = vslPortada.avif
const [[webpMovil], [webp]] = vslPortada.webp
const ESCRITORIO = '(min-width: 700px)'

// La reproducción está en lib/vsl.js.
export function VslPlayer() {
  return (
    <div className="vsl" data-video={vsl.video || undefined} data-subtitulos={vsl.subtitulos || undefined}>
      <button
        type="button"
        className="vsl__portada"
        disabled={!vsl.video}
        aria-label={vsl.video ? 'Reproducir el video de la Dra. María Oviedo' : vsl.textoSinVideo}
      >
        <picture>
          <source media={ESCRITORIO} type="image/avif" srcSet={avif} />
          <source media={ESCRITORIO} srcSet={webp} />
          <source type="image/avif" srcSet={avifMovil} />
          <img src={webpMovil} width="768" height="432" alt="" fetchPriority="high" />
        </picture>
        <span className="vsl__play" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 3.5v17l14-8.5z" />
          </svg>
        </span>
        <span className="vsl__texto">{vsl.video ? vsl.texto : vsl.textoSinVideo}</span>
      </button>
    </div>
  )
}
