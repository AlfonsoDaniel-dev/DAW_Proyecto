import { useState } from 'react'
import type { Carrito } from '../types/carrito'
import type { Direccion } from '../types/direccion'
import type { Checkout as DatosCheckout, MetodoPago } from '../types/pedido'
import { formatoPrecio } from '../utils/formato'
import { formatoDireccion } from './Direcciones'
import './Carrito.css'

const METODOS: { valor: MetodoPago; nombre: string; detalle: string }[] = [
  { valor: 'Tarjeta', nombre: 'Tarjeta', detalle: 'Crédito o débito (simulado)' },
  { valor: 'Transferencia', nombre: 'Transferencia', detalle: 'SPEI (simulado)' },
  { valor: 'ContraEntrega', nombre: 'Pago contra entrega', detalle: 'Pagas al recibir' },
]

interface CheckoutProps {
  carrito: Carrito
  direcciones: Direccion[]
  /** Abre el modal de direcciones para agregar o editar. */
  onAdministrarDirecciones: () => void
  /** Aquí se conectará POST /api/pedidos */
  onConfirmar: (datos: DatosCheckout) => void
  onVolver: () => void
  error?: string
  cargando?: boolean
}

function Checkout({
  carrito,
  direcciones,
  onAdministrarDirecciones,
  onConfirmar,
  onVolver,
  error,
  cargando = false,
}: CheckoutProps) {
  const predeterminada = direcciones.find((d) => d.esPredeterminada) ?? direcciones[0]
  const [direccionId, setDireccionId] = useState<number | null>(predeterminada?.id ?? null)
  const [metodoPago, setMetodoPago] = useState<MetodoPago>('Tarjeta')

  // Si la dirección elegida se borró, usar la predeterminada
  const seleccionada = direcciones.some((d) => d.id === direccionId) ? direccionId : predeterminada?.id ?? null

  const confirmar = () => {
    if (seleccionada === null) return
    // TODO: aquí se llamará al hook de checkout
    onConfirmar({ direccionId: seleccionada, metodoPago })
  }

  return (
    <div className="carrito">
      <section>
        <div className="checkout_titulo">
          <h3>Dirección de envío</h3>
          <button type="button" className="formulario_enlace" onClick={onAdministrarDirecciones}>
            {direcciones.length === 0 ? 'Agregar' : 'Administrar'}
          </button>
        </div>

        {direcciones.length === 0 ? (
          <p className="carrito_aviso">Agrega una dirección para continuar.</p>
        ) : (
          <div className="checkout_opciones">
            {direcciones.map((d) => (
              <label key={d.id} className={`checkout_opcion ${seleccionada === d.id ? 'checkout_opcion--activa' : ''}`}>
                <input
                  type="radio"
                  name="direccion"
                  checked={seleccionada === d.id}
                  onChange={() => setDireccionId(d.id)}
                />
                <span>
                  {formatoDireccion(d)}
                  {d.esPredeterminada && <span className="direccion_badge">Predeterminada</span>}
                </span>
              </label>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="checkout_titulo">
          <h3>Método de pago</h3>
        </div>
        <div className="checkout_opciones">
          {METODOS.map((m) => (
            <label key={m.valor} className={`checkout_opcion ${metodoPago === m.valor ? 'checkout_opcion--activa' : ''}`}>
              <input
                type="radio"
                name="metodoPago"
                checked={metodoPago === m.valor}
                onChange={() => setMetodoPago(m.valor)}
              />
              <span>
                <strong>{m.nombre}</strong>
                <small>{m.detalle}</small>
              </span>
            </label>
          ))}
        </div>
      </section>

      <dl className="carrito_totales">
        <div>
          <dt>Productos ({carrito.items.reduce((s, i) => s + i.cantidad, 0)})</dt>
          <dd>{formatoPrecio(carrito.subtotal)}</dd>
        </div>
        <div>
          <dt>Envío</dt>
          <dd>{carrito.costoEnvio === 0 ? 'Gratis' : formatoPrecio(carrito.costoEnvio)}</dd>
        </div>
        <div className="carrito_total">
          <dt>Total</dt>
          <dd>{formatoPrecio(carrito.total)}</dd>
        </div>
      </dl>

      {error && <p className="formulario_error">{error}</p>}

      <button
        type="button"
        className="carrito_boton"
        onClick={confirmar}
        disabled={seleccionada === null || carrito.items.length === 0 || cargando}
      >
        {cargando ? 'Procesando...' : 'Confirmar pedido'}
      </button>
      <p className="formulario_pie">
        <button type="button" className="formulario_enlace" onClick={onVolver}>
          Volver al carrito
        </button>
      </p>
    </div>
  )
}

export default Checkout
