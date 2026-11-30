import type { Producto } from '../types/catalogo'
import { formatoPrecio } from '../utils/formato'
import './ProductoDetalle.css'

interface ProductoDetalleProps {
  producto: Producto
  onAgregar: (producto: Producto) => void
}

function ProductoDetalle({ producto, onAgregar }: ProductoDetalleProps) {
  const agotado = producto.stock <= 0

  return (
    <div className="producto_detalle">
      <img className="producto_detalle_imagen" src={producto.imagenUrl} alt={producto.nombre} />

      <p className="producto_detalle_categoria">{producto.categoriaNombre}</p>
      <p className="producto_detalle_descripcion">{producto.descripcion}</p>

      <div className="producto_detalle_pie">
        <span className="producto_detalle_precio">{formatoPrecio(producto.precio)}</span>
        <span className="producto_detalle_stock">{agotado ? 'Agotado' : `Stock: ${producto.stock}`}</span>
      </div>

      <button
        type="button"
        className="producto_detalle_boton"
        disabled={agotado}
        onClick={() => onAgregar(producto)}
      >
        {agotado ? 'Agotado' : 'Agregar al carrito'}
      </button>
    </div>
  )
}

export default ProductoDetalle
