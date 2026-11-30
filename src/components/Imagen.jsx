import { srcset } from '../lib/srcset'

export function Imagen({ foto, sizes, ...resto }) {
  return (
    <picture>
      <source type="image/avif" srcSet={srcset(foto.avif)} sizes={sizes} />
      <img
        loading="lazy"
        decoding="async"
        width={foto.ancho}
        height={foto.alto}
        sizes={sizes}
        srcSet={srcset(foto.webp)}
        src={foto.webp.at(-1)[0]}
        {...resto}
      />
    </picture>
  )
}
