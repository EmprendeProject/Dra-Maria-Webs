import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build } from 'vite'

// Fuentes que se ven en la primera pantalla de cada página.
const PRECARGAS = {
  'index.html': ['lora', 'lora-cursiva', 'montserrat'],
  'landingtaller1/index.html': ['old-standard', 'montserrat'],
  'reserva/index.html': ['lora', 'lora-cursiva', 'montserrat'],
}

// Escribe el HTML de cada página ya pintado, con su CSS incluido.
export function prerenderizar(alias) {
  let salida

  async function pintar() {
    const temporal = resolve('node_modules/.prerender')
    await build({
      configFile: false,
      logLevel: 'error',
      plugins: [react()],
      resolve: { alias },
      ssr: { noExternal: true },
      build: {
        ssr: 'src/prerender.jsx',
        outDir: temporal,
        emptyOutDir: true,
        copyPublicDir: false,
        // El cliente no importa las imágenes de las landings: las emite este paso.
        ssrEmitAssets: true,
        rolldownOptions: { output: { entryFileNames: 'prerender.mjs' } },
      },
    })
    const { paginas } = await import(
      `${pathToFileURL(join(temporal, 'prerender.mjs'))}?v=${Date.now()}`
    )
    cpSync(join(temporal, 'assets'), join(salida, 'assets'), { recursive: true })
    rmSync(temporal, { recursive: true })

    for (const [archivo, render] of Object.entries(paginas)) {
      const ruta = join(salida, archivo)
      let html = readFileSync(ruta, 'utf8')

      html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (_, css) => {
        const estilos = readFileSync(join(salida, css), 'utf8').trim()
        return `<style>${estilos}</style>`
      })
      html = html.replace(/<link rel="stylesheet"/g, () => {
        throw new Error(`CSS sin incluir en ${archivo}`)
      })

      const fuentes = PRECARGAS[archivo].map((nombre) => {
        const [url] = html.match(new RegExp(`/assets/${nombre}-[\\w-]{8}\\.woff2`)) ?? []
        if (!url) throw new Error(`Falta la fuente ${nombre} en ${archivo}`)
        return `<link rel="preload" href="${url}" as="font" type="font/woff2" crossorigin>`
      })
      html = html.replace('</title>', () => `</title>\n    ${fuentes.join('\n    ')}`)
      html = html.replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)

      for (const [url] of html.matchAll(/\/assets\/[\w.-]+/g)) {
        if (!existsSync(join(salida, url))) throw new Error(`${archivo} apunta a ${url}, que no existe`)
      }
      writeFileSync(ruta, html)
    }
  }

  return {
    name: 'prerenderizar',
    apply: 'build',
    configResolved: (config) => {
      salida = resolve(config.root, config.build.outDir)
    },
    closeBundle: { order: 'post', sequential: true, handler: pintar },
  }
}
