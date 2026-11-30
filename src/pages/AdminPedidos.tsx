import { useState } from 'react'
import type { EstadoPedido, Pedido } from '../types/pedido'
import { ESTADOS_PEDIDO } from '../types/pedido'
import EstadoBadge from '../components/EstadoBadge'
import { formatoFecha, formatoPrecio } from '../utils/formato'

/** Estados a los que se puede pasar desde cada estado. */
const SIGUIENTES: Record<EstadoPedido, EstadoPedido[]> = {
  Pendiente: ['Pagado', 'Cancelado'],
  Pagado: ['Enviado', 'Cancelado'],
  Enviado: ['Entregado', 'Cancelado'],
  Entregado: [],
  Cancelado: [],
}

interface AdminPedidosProps {
  pedidos: Pedido[]
  /** Aquí se conectará el hook que cambia el estado del pedido. */
  onCambiarEstado: (id: number, estado: EstadoPedido) => void
}

function AdminPedidos({ pedidos, onCambiarEstado }: AdminPedidosProps) {
  const [filtro, setFiltro] = useState<EstadoPedido | null>(null)

  const visibles = pedidos
    .filter((p) => filtro === null || p.estado === filtro)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))

  return (
    <>
      <div className="admin_filtros">
        <button
          type="button"
          className={`admin_filtro ${filtro === null ? 'admin_filtro--activo' : ''}`}
          onClick={() => setFiltro(null)}
        >
          Todos
        </button>
        {ESTADOS_PEDIDO.map((estado) => (
          <button
            type="button"
            key={estado}
            className={`admin_filtro ${filtro === estado ? 'admin_filtro--activo' : ''}`}
            onClick={() => setFiltro(estado)}
          >
            {estado}
          </button>
        ))}
      </div>

      {visibles.length === 0 ? (
        <p className="admin_pendiente">No hay pedidos con este estado.</p>
      ) : (
        <table className="admin_tabla">
          <thead>
            <tr>
              <th>Pedido</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Cambiar a</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((p) => {
              const opciones = SIGUIENTES[p.estado]
              return (
                <tr key={p.id}>
                  <td>#{p.id}</td>
                  <td>{formatoFecha(p.fecha)}</td>
                  <td>Usuario {p.usuarioId}</td>
                  <td>{formatoPrecio(p.total)}</td>
                  <td>
                    <EstadoBadge estado={p.estado} />
                  </td>
                  <td>
                    {opciones.length === 0 ? (
                      <span className="admin_tabla_final">—</span>
                    ) : (
                      <select
                        className="admin_select"
                        value=""
                        onChange={(e) => onCambiarEstado(p.id, e.target.value as EstadoPedido)}
                      >
                        <option value="" disabled>
                          Elegir...
                        </option>
                        {opciones.map((estado) => (
                          <option key={estado} value={estado}>
                            {estado}
                          </option>
                        ))}
                      </select>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </>
  )
}

export default AdminPedidos
