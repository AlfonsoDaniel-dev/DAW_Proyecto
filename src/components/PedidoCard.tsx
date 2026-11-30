import type { Pedido } from '../types/pedido'
import EstadoBadge from './EstadoBadge'
import './PedidoCard.css'

interface PedidoCardProps {
  pedido: Pedido
  /** Si se pasa, aparece el botón Cancelar (solo en pedidos Pendiente). */
  onCancelar?: (pedido: Pedido) => void
}

const formatoPrecio = (valor: number) =>
  valor.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })

const formatoFecha = (iso: string) =>
  new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })

function PedidoCard({ pedido, onCancelar }: PedidoCardProps) {
  return (
    <article className="pedido_card">
      <div className="pedido_card_cabecera">
        <div>
          <h3 className="pedido_card_titulo">Pedido #{pedido.id}</h3>
          <p className="pedido_card_fecha">{formatoFecha(pedido.fecha)}</p>
        </div>
        <EstadoBadge estado={pedido.estado} />
      </div>

      <ul className="pedido_card_productos">
        {pedido.detalles.map((d) => (
          <li key={d.productoId}>
            <span>
              {d.cantidad} × {d.nombreProducto}
            </span>
            <span>{formatoPrecio(d.subtotal)}</span>
          </li>
        ))}
      </ul>

      <p className="pedido_card_direccion">
        <span>Envío a:</span> {pedido.direccionEnvio}
      </p>

      <div className="pedido_card_pie">
        <div className="pedido_card_total">
          <span>Total</span> {formatoPrecio(pedido.total)}
        </div>

        {onCancelar && pedido.estado === 'Pendiente' && (
          <button type="button" className="pedido_card_cancelar" onClick={() => onCancelar(pedido)}>
            Cancelar pedido
          </button>
        )}
      </div>
    </article>
  )
}

/** Tarjeta de carga con la misma forma que PedidoCard. */
export function PedidoCardSkeleton() {
  return (
    <div className="pedido_card pedido_card--skeleton" aria-hidden="true">
      <div className="pedido_card_cabecera">
        <div>
          <div className="skeleton" style={{ width: 130, height: 20 }} />
          <div className="skeleton" style={{ width: 170, height: 14, marginTop: 8 }} />
        </div>
        <div className="skeleton" style={{ width: 84, height: 26, borderRadius: 999 }} />
      </div>
      <div className="pedido_card_productos">
        <div className="skeleton" style={{ width: '70%', height: 14 }} />
        <div className="skeleton" style={{ width: '55%', height: 14 }} />
      </div>
      <div className="skeleton" style={{ width: '85%', height: 14 }} />
      <div className="pedido_card_pie">
        <div className="skeleton" style={{ width: 140, height: 22 }} />
      </div>
    </div>
  )
}

export default PedidoCard
