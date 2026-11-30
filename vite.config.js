import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const landings = ['landingtaller1']

// Sin la barra final, Vite responde con la página raíz en vez de la landing.
function barraFinal() {
  const redirigir = (req, res, next) => {
    const [ruta, consulta] = req.url.split('?')
    if (!landings.includes(ruta.slice(1))) return next()
    res.writeHead(302, { Location: `${ruta}/${consulta ? `?${consulta}` : ''}` })
    res.end()
  }
  return {
    name: 'barra-final-landings',
    configureServer: (server) => void server.middlewares.use(redirigir),
    configurePreviewServer: (server) => void server.middlewares.use(redirigir),
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), barraFinal()],
  build: {
    rolldownOptions: {
      input: ['index.html', ...landings.map((landing) => `${landing}/index.html`)],
    },
  },
})
