import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { prerenderizar } from './scripts/prerenderizar.js'
import reserva from './api/reserva.js'

const paginas = ['landingtaller1', 'reserva']

// Sin la barra final, Vite responde con la página raíz en vez de la página pedida.
function barraFinal() {
  const redirigir = (req, res, next) => {
    const [ruta, consulta] = req.url.split('?')
    if (!paginas.includes(ruta.slice(1))) return next()
    res.writeHead(302, { Location: `${ruta}/${consulta ? `?${consulta}` : ''}` })
    res.end()
  }
  return {
    name: 'barra-final-paginas',
    configureServer: (server) => void server.middlewares.use(redirigir),
    configurePreviewServer: (server) => void server.middlewares.use(redirigir),
  }
}

// En producción, Preact reemplaza a React (misma API, mucho más liviano).
const aliasPreact = {
  'react-dom/server': 'preact-render-to-string',
  'react-dom/client': 'preact/compat/client',
  'react-dom': 'preact/compat',
  'react/jsx-runtime': 'preact/jsx-runtime',
  react: 'preact/compat',
}

// En Vercel, api/reserva.js es una función; aquí la sirve el propio Vite.
function apiLocal(env) {
  Object.assign(process.env, env)
  const montar = (server) => void server.middlewares.use('/api/reserva', reserva)
  return { name: 'api-local', configureServer: montar, configurePreviewServer: montar }
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), barraFinal(), apiLocal(loadEnv(mode, process.cwd(), ['PANCAKE_', 'META_'])), prerenderizar(aliasPreact)],
  resolve: { alias: command === 'build' ? aliasPreact : {} },
  build: {
    rolldownOptions: {
      input: ['index.html', ...paginas.map((pagina) => `${pagina}/index.html`)],
    },
  },
}))
