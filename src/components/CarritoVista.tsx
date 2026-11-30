import type { Carrito } from '../types/carrito'
import { MINIMO_ENVIO_GRATIS } from '../types/carrito'
import { formatoPrecio } from '../utils/formato'
import './Carrito.css'

interface CarritoVistaProps {
  carrito: Carrito
  /** Aquí se conectará PUT /api/carrito/items/{productoId} */
  onCambiarCantidad: (productoId: number, cantidad: number) => void
  /** Aquí se conectará DELETE /api/carrito/items/{productoId} */
  onQuitar: (productoId: number) => void
  /** Aquí se conectará DELETE /api/carrito */
  onVaciar: () => void
  onContinuar: () => void
}

function CarritoVista({ carrito, onCambiarCantidad, onQuitar, onVaciar, onContinuar }: CarritoVistaProps) {
  if (carrito.items.length === 0) {
    return <p className="carrito_vacio">Tu carrito está vacío.</p>
  }

  const faltaParaGratis = MINIMO_ENVIO_GRATIS - carrito.subtotal

  return (
    <div className="carrito">
      <ul className="carrito_lista">
        {carrito.items.map((item) => (
          <li key={item.productoId} className="carrito_item">
            <img className="carrito_item_imagen" src={item.imagenUrl} alt="" />

            <div className="carrito_item_info">
              <p className="carrito_item_nombre">{item.nombreProducto}</p>
              <p className="carrito_item_precio">{formatoPrecio(item.precioUnitario)} c/u</p>

              <div className="carrito_item_controles">
                <div className="carrito_cantidad">
                  <button
                    type="button"
                    onClick={() => onCambiarCantidad(item.productoId, item.cantidad - 1)}
                    disabled={item.cantidad <= 1}
                    aria-label="Quitar uno"
                  >
                    −
                  </button>
                  <span>{item.cantidad}</span>
                  <button
                    type="button"
                    onClick={() => onCambiarCantidad(item.productoId, item.cantidad + 1)}
                    disabled={item.cantidad >= item.stockDisponible}
                    aria-label="Agregar uno"
                  >
                    +
                  </button>
                </div>
                <button type="button" className="carrito_quitar" onClick={() => onQuitar(item.productoId)}>
                  Eliminar
                </button>
              </div>

              {item.cantidad >= item.stockDisponible && (
                <p className="carrito_aviso">Máximo disponible: {item.stockDisponible}</p>
              )}
            </div>

            <p className="carrito_item_subtotal">{formatoPrecio(item.subtotal)}</p>
          </li>
        ))}
      </ul>

      <button type="button" className="carrito_vaciar" onClick={onVaciar}>
        Vaciar carrito
      </button>

      <dl className="carrito_totales">
        <div>
          <dt>Subtotal</dt>
          <dd>{formatoPrecio(carrito.subtotal)}</dd>
        </div>
        <div>
          <dt>Envío</dt>
          <dd>{carrito.costoEnvio === 0 ? 'Gratis' : formatoPrecio(carrito.costoEnvio)}</dd>
        </div>
        {faltaParaGratis > 0 && (
          <p className="carrito_aviso">
            Te faltan {formatoPrecio(faltaParaGratis)} para envío gratis.
          </p>
        )}
        <div className="carrito_total">
          <dt>Total</dt>
          <dd>{formatoPrecio(carrito.total)}</dd>
        </div>
      </dl>

      <button type="button" className="carrito_boton" onClick={onContinuar}>
        Continuar al pago
      </button>
    </div>
  )
}

export default CarritoVista
