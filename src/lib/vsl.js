import { registrar, registrarContenidoVisto } from './medicion'

const HITOS = [25, 50, 75, 100]
// Segundos de vista previa silenciada (con el video en pantalla) para contarla como vista.
const SEGUNDOS_PREVIA = 3
const reproductores = new WeakMap()

const ahorroDatos = () => Boolean(navigator.connection?.saveData)
const hayVideo = (contenedor) => {
  const { movil, escritorio, original } = contenedor.dataset
  return Boolean(movil || escritorio || original)
}

// Primero la versión que corresponde a la pantalla; las demás son respaldo si una no carga.
function elegirFuentes(contenedor) {
  const { movil, escritorio, original } = contenedor.dataset
  const pixeles = contenedor.clientWidth * (window.devicePixelRatio || 1)
  const grande = pixeles > 1400 && !ahorroDatos()
  return [...new Set([grande && escritorio, movil, escritorio, original].filter(Boolean))]
}

function crearReproductor(contenedor) {
  const fuentes = elegirFuentes(contenedor)
  const video = document.createElement('video')
  video.className = 'vsl__video'
  video.playsInline = true
  video.preload = 'auto'

  const r = {
    contenedor,
    video,
    fuentes,
    indice: 0,
    // conSonido: la persona ya tocó el video. activo: debería estar sonando o en vista previa.
    conSonido: false,
    activo: false,
    hitos: new Set(HITOS),
    previaContada: false,
    resaltado: false,
    curva: Number(contenedor.dataset.aceleracion) || 1,
    resaltarEn: Number(contenedor.dataset.resaltarEn) || 0,
    barra: contenedor.querySelector('.vsl__barra span'),
    capa: contenedor.querySelector('.vsl__capa'),
    cuadro: 0,
  }
  reproductores.set(contenedor, r)

  video.addEventListener('error', () => probarSiguiente(r))
  video.addEventListener('playing', () => {
    if (r.conSonido) cambiarEstado(r, 'reproduciendo')
    else if (!['previa', 'final'].includes(contenedor.dataset.estado)) cambiarEstado(r, 'previa')
  })
  video.addEventListener('pause', () => {
    if (r.conSonido && !video.ended) cambiarEstado(r, 'pausa')
  })
  video.addEventListener('ended', () => {
    if (!r.conSonido) return
    r.activo = false
    cambiarEstado(r, 'final')
    medirAvance(r)
  })
  video.addEventListener('timeupdate', () => medirAvance(r))

  video.src = fuentes[0]
  contenedor.prepend(video)
  return r
}

function reproducir(r) {
  r.activo = true
  r.video.play().catch((error) => {
    // NotAllowedError: el navegador no deja arrancar (ahorro de batería, o sonido fuera de un toque).
    // Los demás errores vienen de cambiar de archivo y los resuelve probarSiguiente.
    if (error?.name !== 'NotAllowedError') return
    r.activo = false
    cambiarEstado(r, r.conSonido ? 'pausa' : 'detenido')
  })
}

// Si una versión no carga (por ejemplo, todavía no se subió), se usa la siguiente.
function probarSiguiente(r) {
  if (r.indice >= r.fuentes.length - 1) {
    cancelAnimationFrame(r.cuadro)
    r.video.remove()
    reproductores.delete(r.contenedor)
    r.contenedor.dataset.estado = 'error'
    r.capa.setAttribute('aria-label', ETIQUETAS.detenido)
    return
  }
  const { currentTime } = r.video
  r.indice += 1
  r.video.src = r.fuentes[r.indice]
  if (r.conSonido && currentTime) r.video.currentTime = currentTime
  if (r.activo) reproducir(r)
}

const ETIQUETAS = {
  previa: 'Activar el sonido del video',
  detenido: 'Reproducir el video',
  reproduciendo: 'Pausar el video',
  pausa: 'Continuar el video',
}

function cambiarEstado(r, estado) {
  // Un reproductor descartado (ningún archivo cargó) ya no cambia la pantalla.
  if (reproductores.get(r.contenedor) !== r) return
  r.contenedor.dataset.estado = estado
  if (ETIQUETAS[estado]) r.capa.setAttribute('aria-label', ETIQUETAS[estado])
  cancelAnimationFrame(r.cuadro)
  if (estado === 'reproduciendo') animarBarra(r)
  else pintarBarra(r)
}

// La barra no muestra el tiempo real: avanza rápido al principio y frena al final.
function pintarBarra(r) {
  const { duration, currentTime, ended } = r.video
  const real = ended ? 1 : duration ? Math.min(currentTime / duration, 1) : 0
  const visible = r.conSonido ? 1 - (1 - real) ** r.curva : 0
  r.barra.style.clipPath = `inset(0 ${((1 - visible) * 100).toFixed(2)}% 0 0 round 99px)`
}

function animarBarra(r) {
  pintarBarra(r)
  r.cuadro = requestAnimationFrame(() => animarBarra(r))
}

// La vista previa silenciada cuenta una sola vez (VSLVistaPrevia);
// los porcentajes (VSL25…VSL100) solo cuentan lo que se ve con sonido, desde el inicio.
function medirAvance(r) {
  const { video } = r
  if (!r.conSonido) {
    if (!r.previaContada && video.currentTime >= SEGUNDOS_PREVIA) {
      r.previaContada = true
      registrar('VSLVistaPrevia', {}, { propio: true })
    }
    return
  }
  if (!video.duration) return
  if (!r.resaltado && r.resaltarEn && video.currentTime >= r.resaltarEn) {
    r.resaltado = true
    const boton = r.contenedor.nextElementSibling
    if (boton?.matches('[data-reserva]')) boton.classList.add('boton--resaltado')
  }
  const porcentaje = video.ended ? 100 : (video.currentTime / video.duration) * 100
  for (const hito of r.hitos) {
    if (porcentaje < hito) continue
    r.hitos.delete(hito)
    registrar(`VSL${hito}`, {}, { propio: true })
    if (hito === 50) registrarContenidoVisto('vsl')
  }
}

// Desde el inicio y con sonido. play() va dentro del toque: iOS no deja sonar fuera de un gesto.
function empezarConSonido(r) {
  const primeraVez = !r.conSonido
  r.conSonido = true
  r.video.loop = false
  r.video.muted = false
  r.video.currentTime = 0
  reproducir(r)
  cambiarEstado(r, 'reproduciendo')
  if (primeraVez) registrar('VSLReproducido', {}, { propio: true })
}

export function alPulsarVsl(target) {
  const contenedor = target.closest('.vsl')
  if (!contenedor || target.closest('[data-reserva]') || !hayVideo(contenedor)) return
  const { estado } = contenedor.dataset
  if (estado === 'final' && !target.closest('.vsl__repetir')) return
  const r = reproductores.get(contenedor) ?? crearReproductor(contenedor)

  if (estado === 'reproduciendo') {
    r.activo = false
    r.video.pause()
  } else if (estado === 'pausa') {
    reproducir(r)
    cambiarEstado(r, 'reproduciendo')
  } else {
    empezarConSonido(r)
  }
}

// Vista previa sin sonido: arranca apenas se abre la página si el video está a la vista,
// y se detiene al salir de pantalla para no gastar datos.
function iniciarPrevia(contenedor) {
  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (sinMovimiento || ahorroDatos() || !('IntersectionObserver' in window)) {
    contenedor.dataset.estado = 'detenido'
    contenedor.querySelector('.vsl__capa').setAttribute('aria-label', ETIQUETAS.detenido)
    return
  }

  const observador = new IntersectionObserver(
    ([entrada]) => {
      let r = reproductores.get(contenedor)
      if (r?.conSonido) {
        observador.disconnect()
        return
      }
      if (!entrada.isIntersecting) {
        if (r) {
          r.activo = false
          r.video.pause()
        }
        return
      }
      if (contenedor.dataset.estado === 'detenido') return
      if (!r) {
        r = crearReproductor(contenedor)
        r.video.muted = true
        r.video.loop = true
      }
      reproducir(r)
    },
    { threshold: 0.25 },
  )
  observador.observe(contenedor)
}

export function prepararVsl() {
  const contenedor = document.querySelector('.vsl[data-estado="portada"]')
  if (contenedor && hayVideo(contenedor)) iniciarPrevia(contenedor)
}
