import { vslCuadro, vslPortada } from '../assets/imagenes'
import { vsl } from '../config/site'
import { ReserveButton } from './ReserveButton'

const hayVideo = Boolean(vsl.video.movil || vsl.video.escritorio || vsl.video.original)
// Con video, la imagen es su primer cuadro: se ve como el video mientras empieza a cargar.
const imagen = hayVideo ? vslCuadro : vslPortada
const [[avifMovil], [avif]] = imagen.avif
const [[webpMovil], [webp]] = imagen.webp
const ESCRITORIO = '(min-width: 700px)'

const iconoPlay = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6 3.5v17l14-8.5z" />
  </svg>
)

// Todo llega pintado en el HTML y lib/vsl.js cambia data-estado:
// portada → previa (sin sonido) → reproduciendo ⇄ pausa → final.
// "detenido": el navegador no deja arrancar solo (ahorro de batería o de datos).
export function VslPlayer() {
  return (
    <div
      className="vsl"
      data-estado="portada"
      data-movil={vsl.video.movil || undefined}
      data-escritorio={vsl.video.escritorio || undefined}
      data-original={vsl.video.original || undefined}
      data-aceleracion={vsl.aceleracionBarra}
      data-resaltar-en={vsl.resaltarBotonEn || undefined}
    >
      <picture className="vsl__portada">
        <source media={ESCRITORIO} type="image/avif" srcSet={avif} />
        <source media={ESCRITORIO} srcSet={webp} />
        <source type="image/avif" srcSet={avifMovil} />
        <img src={webpMovil} width="768" height="432" alt="" fetchPriority="high" />
      </picture>

      {hayVideo ? (
        <>
          <button type="button" className="vsl__capa" aria-label="Activar el sonido del video">
            <span className="vsl__aviso" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor" />
                <path d="m22 9-6 6M16 9l6 6" />
              </svg>
              <span className="vsl__aviso-titulo">{vsl.aviso.titulo}</span>
              <span className="vsl__aviso-accion">{vsl.aviso.accion}</span>
            </span>
            <span className="vsl__inicio" aria-hidden="true">
              <span className="vsl__circulo">{iconoPlay}</span>
              {vsl.inicio}
            </span>
            <span className="vsl__pausa" aria-hidden="true">
              <span className="vsl__circulo">{iconoPlay}</span>
              {vsl.pausa}
            </span>
          </button>

          <div className="vsl__final">
            <ReserveButton ubicacion="vsl-final" haciaTickets>
              {vsl.final.boton}
            </ReserveButton>
            <button type="button" className="vsl__repetir">
              {vsl.final.repetir}
            </button>
          </div>

          <div className="vsl__barra" aria-hidden="true">
            <span />
          </div>
        </>
      ) : (
        <p className="vsl__texto">{vsl.textoSinVideo}</p>
      )}
    </div>
  )
}
