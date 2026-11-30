export function Eyebrow({ centrado = false }) {
  return (
    <p className={`cabezal${centrado ? ' cabezal--centrado' : ''}`}>
      <strong>Masterclass</strong> de{' '}
      <span>Armonización Corporal Plus</span>
      <em>México 2027</em>
    </p>
  )
}
