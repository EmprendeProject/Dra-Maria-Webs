import { destino } from '../config/site'
import { registrar } from '../lib/medicion'

export function WhatsAppFloat() {
  if (!destino.whatsapp) return null
  return (
    <a
      className="flotante"
      href={`https://wa.me/${destino.whatsapp}?text=${encodeURIComponent(destino.mensaje)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      onClick={() => registrar('Lead', { ubicacion: 'flotante' })}
    >
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.700-1.300a.5.5 0 0 0 0-.4l-.8-1.900c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 2.900 2.900 0 0 0-.9 2.200 5.100 5.100 0 0 0 1.100 2.700 11.600 11.600 0 0 0 4.400 3.900c1.600.7 2.300.8 3.100.6a2.600 2.600 0 0 0 1.700-1.200 2.100 2.100 0 0 0 .2-1.200c-.1-.1-.3-.2-.8-.4Z" />
      </svg>
    </a>
  )
}
