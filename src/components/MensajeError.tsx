import './MensajeError.css'

interface MensajeErrorProps {
  mensaje: string
  textoBoton?: string
  onAceptar: () => void
}

function MensajeError({ mensaje, textoBoton = 'Aceptar', onAceptar }: MensajeErrorProps) {
  return (
    <div className="mensaje_error" role="alert">
      <div className="mensaje_error_icono">!</div>
      <p className="mensaje_error_texto">{mensaje}</p>
      <button type="button" className="mensaje_error_boton" onClick={onAceptar}>
        {textoBoton}
      </button>
    </div>
  )
}

export default MensajeError
