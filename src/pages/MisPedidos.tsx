import { useState } from 'react'
import type { EstadoPedido, Pedido } from '../types/pedido'
import { ESTADOS_PEDIDO } from '../types/pedido'
import PedidoCard, { PedidoCardSkeleton } from '../components/PedidoCard'
import { useCargaSimulada } from '../hooks/useCargaSimulada'
import Modal from '../components/Modal'
import './MisPedidos.css'

interface MisPedidosProps {
  pedidos: Pedido[]
  /** Aquí se conectará el hook para cancelar el pedido. */
  onCancelar: (id: number) => void
}

function MisPedidos({ pedidos, onCancelar }: MisPedidosProps) {
  const [filtro, setFiltro] = useState<EstadoPedido | null>(null)
  const [porCancelar, setPorCancelar] = useState<Pedido | null>(null)
  // Skeletons al entrar y al cambiar de filtro
  const cargando = useCargaSimulada(filtro ?? 'todos')

  // Pendientes primero, luego del más reciente al más antiguo
  const visibles = pedidos
    .filter((p) => filtro === null || p.estado === filtro)
    .sort((a, b) => {
      if (a.estado === 'Pendiente' && b.estado !== 'Pendiente') return -1
      if (b.estado === 'Pendiente' && a.estado !== 'Pendiente') return 1
      return b.fecha.localeCompare(a.fecha)
    })

  const confirmarCancelacion = () => {
    if (porCancelar) onCancelar(porCancelar.id)
    setPorCancelar(null)
  }

  return (
    <section className="mis_pedidos vista">
      <h1>Mis pedidos</h1>

      <div className="mis_pedidos_filtros" role="group" aria-label="Filtrar por estado">
        <button
          type="button"
          className={`mis_pedidos_filtro ${filtro === null ? 'mis_pedidos_filtro--activo' : ''}`}
          aria-pressed={filtro === null}
          onClick={() => setFiltro(null)}
        >
          Todos
        </button>
        {ESTADOS_PEDIDO.map((estado) => (
          <button
            type="button"
            key={estado}
            className={`mis_pedidos_filtro ${filtro === estado ? 'mis_pedidos_filtro--activo' : ''}`}
            aria-pressed={filtro === estado}
            onClick={() => setFiltro(estado)}
          >
            {estado}
          </button>
        ))}
      </div>

      {cargando ? (
        <div className="mis_pedidos_lista" aria-busy="true">
          <span className="solo_lector" role="status">Cargando pedidos…</span>
          {Array.from({ length: 3 }, (_, i) => (
            <PedidoCardSkeleton key={i} />
          ))}
        </div>
      ) : visibles.length === 0 ? (
        <p className="mis_pedidos_vacio">No tienes pedidos con este estado.</p>
      ) : (
        <div className="mis_pedidos_lista">
          {visibles.map((pedido) => (
            <PedidoCard key={pedido.id} pedido={pedido} onCancelar={setPorCancelar} />
          ))}
        </div>
      )}

      <Modal
        abierto={porCancelar !== null}
        titulo="Cancelar pedido"
        onCerrar={() => setPorCancelar(null)}
      >
        <p className="mis_pedidos_confirmar_texto">
          ¿Seguro que quieres cancelar el pedido #{porCancelar?.id}? Esta acción no se puede deshacer.
        </p>
        <div className="mis_pedidos_confirmar_botones">
          <button type="button" className="mis_pedidos_volver" onClick={() => setPorCancelar(null)}>
            Volver
          </button>
          <button type="button" className="mis_pedidos_si" onClick={confirmarCancelacion}>
            Sí, cancelar
          </button>
        </div>
      </Modal>
    </section>
  )
}

export default MisPedidos
