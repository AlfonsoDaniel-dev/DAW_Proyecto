import './Cargando.css'

interface CargandoProps {
  mensaje?: string
}

function Cargando({ mensaje = 'Cargando...' }: CargandoProps) {
  return (
    <div className="cargando" role="status" aria-live="polite">
      <div className="cargando_spinner" />
      <p className="cargando_mensaje">{mensaje}</p>
    </div>
  )
}

export default Cargando
