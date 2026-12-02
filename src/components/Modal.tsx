import { useEffect } from 'react'
import type { ReactNode } from 'react'
import './Modal.css'

interface ModalProps {
  abierto: boolean
  titulo?: string
  onCerrar?: () => void
  children: ReactNode
}

function Modal({ abierto, titulo, onCerrar, children }: ModalProps) {
  useEffect(() => {
    if (!abierto || !onCerrar) return

    const alPresionarTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar()
    }

    document.addEventListener('keydown', alPresionarTecla)
    return () => document.removeEventListener('keydown', alPresionarTecla)
  }, [abierto, onCerrar])

  if (!abierto) return null

  return (
    <div className="modal_fondo" onClick={onCerrar}>
      <div
        className="modal_caja"
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        onClick={(e) => e.stopPropagation()}
      >
        {onCerrar && (
          <button
            type="button"
            className="modal_cerrar"
            onClick={onCerrar}
            aria-label="Cerrar"
          >
            ✕
          </button>
        )}

        {titulo && <h2 className="modal_titulo">{titulo}</h2>}

        {children}
      </div>
    </div>
  )
}

export default Modal
