import { registrar, registrarContenidoVisto } from './medicion'

const HITOS = [25, 50, 75, 100]

// play() va dentro del clic: iOS no permite iniciar con sonido fuera del gesto.
export function reproducirVsl(contenedor) {
  const video = document.createElement('video')
  Object.assign(video, {
    className: 'vsl__video',
    src: contenedor.dataset.video,
    controls: true,
    playsInline: true,
  })
  if (contenedor.dataset.subtitulos) {
    const pista = document.createElement('track')
    Object.assign(pista, {
      kind: 'captions',
      src: contenedor.dataset.subtitulos,
      srclang: 'es',
      label: 'Español',
      default: true,
    })
    video.append(pista)
  }

  const pendientes = new Set(HITOS)
  const alAvanzar = () => {
    if (!video.duration) return
    const porcentaje = video.ended ? 100 : (video.currentTime / video.duration) * 100
    for (const hito of pendientes) {
      if (porcentaje < hito) continue
      pendientes.delete(hito)
      registrar('VSLProgreso', { porcentaje: hito }, { propio: true })
      if (hito === 50) registrarContenidoVisto('vsl')
    }
  }
  video.addEventListener('timeupdate', alAvanzar)
  video.addEventListener('ended', alAvanzar)

  contenedor.replaceChildren(video)
  video.play().catch(() => {})
}
