export const srcset = (variantes) =>
  variantes.map(([url, ancho]) => `${url} ${ancho}w`).join(', ')
