import { urgencia } from '../config/site'

export function UrgencyBar() {
  if (!urgencia) return null
  return (
    <p className="urgencia">
      <span className="urgencia__punto" aria-hidden="true" />
      {urgencia}
    </p>
  )
}
