import { logo } from '../assets/logo'

export function Logo({ className, label }) {
  return (
    <svg
      viewBox={logo.viewBox}
      className={className}
      fill="currentColor"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={logo.d} />
    </svg>
  )
}
