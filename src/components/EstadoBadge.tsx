import type { EstadoPedido } from '../types/pedido'
import './EstadoBadge.css'

interface EstadoBadgeProps {
  estado: EstadoPedido
}

function EstadoBadge({ estado }: EstadoBadgeProps) {
  return <span className={`estado_badge estado_badge--${estado.toLowerCase()}`}>{estado}</span>
}

export default EstadoBadge
