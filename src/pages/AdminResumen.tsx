import type { Resumen } from '../types/admin'
import { formatoPrecio } from '../utils/formato'

interface AdminResumenProps {
  resumen: Resumen
}

function AdminResumen({ resumen }: AdminResumenProps) {
  return (
    <>
      <div className="admin_tarjetas">
        <div className="admin_tarjeta">
          <p className="admin_tarjeta_etiqueta">Total de pedidos</p>
          <p className="admin_tarjeta_valor">{resumen.totalPedidos}</p>
        </div>
        <div className="admin_tarjeta">
          <p className="admin_tarjeta_etiqueta">Ventas totales</p>
          <p className="admin_tarjeta_valor">{formatoPrecio(resumen.ventasTotales)}</p>
        </div>
        <div className="admin_tarjeta">
          <p className="admin_tarjeta_etiqueta">Productos con stock bajo</p>
          <p className="admin_tarjeta_valor admin_tarjeta_valor--alerta">
            {resumen.productosPocoStock.length}
          </p>
        </div>
      </div>

      <h2 className="admin_subtitulo">Stock bajo (5 o menos)</h2>

      {resumen.productosPocoStock.length === 0 ? (
        <p className="admin_pendiente">Todos los productos tienen stock suficiente.</p>
      ) : (
        <table className="admin_tabla">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {resumen.productosPocoStock.map((p) => (
              <tr key={p.id}>
                <td>{p.nombre}</td>
                <td>{p.categoriaNombre}</td>
                <td className={p.stock === 0 ? 'admin_tabla_agotado' : ''}>
                  {p.stock === 0 ? 'Agotado' : p.stock}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  )
}

export default AdminResumen
