export function Texto({ children }) {
  return children.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/).map((tramo, i) => {
    if (tramo.startsWith('**')) return <b key={i}>{tramo.slice(2, -2)}</b>
    if (tramo.startsWith('*')) return <i key={i}>{tramo.slice(1, -1)}</i>
    return tramo
  })
}
