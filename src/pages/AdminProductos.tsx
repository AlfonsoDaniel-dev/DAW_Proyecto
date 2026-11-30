import { useState } from 'react'
import type { Categoria, Producto, ProductoGuardar } from '../types/catalogo'
import Modal from '../components/Modal'
import FormProducto from '../components/FormProducto'
import { formatoPrecio } from '../utils/formato'

interface AdminProductosProps {
  productos: Producto[]
  categorias: Categoria[]
  /** id null = crear producto nuevo */
  onGuardar: (id: number | null, datos: ProductoGuardar) => void
  onCambiarActivo: (id: number) => void
}

/** null = modal cerrado, 'nuevo' = crear, Producto = editar ese producto */
type Edicion = null | 'nuevo' | Producto

function AdminProductos({ productos, categorias, onGuardar, onCambiarActivo }: AdminProductosProps) {
  const [buscar, setBuscar] = useState('')
  const [categoriaId, setCategoriaId] = useState<number | null>(null)
  const [edicion, setEdicion] = useState<Edicion>(null)

  const texto = buscar.trim().toLowerCase()
  const visibles = productos.filter(
    (p) =>
      (categoriaId === null || p.categoriaId === categoriaId) &&
      p.nombre.toLowerCase().includes(texto)
  )

  const alGuardar = (datos: ProductoGuardar) => {
    onGuardar(edicion === 'nuevo' || edicion === null ? null : edicion.id, datos)
    setEdicion(null)
  }

  const datosIniciales: ProductoGuardar | undefined =
    edicion && edicion !== 'nuevo'
      ? {
          nombre: edicion.nombre,
          descripcion: edicion.descripcion,
          precio: edicion.precio,
          stock: edicion.stock,
          imagenUrl: edicion.imagenUrl,
          categoriaId: edicion.categoriaId,
        }
      : undefined

  return (
    <>
      <div className="admin_barra">
        <input
          className="admin_buscar"
          type="text"
          placeholder="Buscar producto"
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
        />
        <select
          className="admin_select"
          value={categoriaId ?? ''}
          onChange={(e) => setCategoriaId(e.target.value === '' ? null : Number(e.target.value))}
        >
          <option value="">Todas las categorías</option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
        <button type="button" className="admin_boton" onClick={() => setEdicion('nuevo')}>
          + Crear producto
        </button>
      </div>

      {visibles.length === 0 ? (
        <p className="admin_pendiente">No se encontraron productos.</p>
      ) : (
        <table className="admin_tabla">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((p) => (
              <tr key={p.id} className={p.activo ? '' : 'admin_tabla_inactiva'}>
                <td>
                  <div className="admin_tabla_producto">
                    <img src={p.imagenUrl} alt="" />
                    {p.nombre}
                  </div>
                </td>
                <td>{p.categoriaNombre}</td>
                <td>{formatoPrecio(p.precio)}</td>
                <td className={p.stock <= 5 ? 'admin_tabla_agotado' : ''}>{p.stock}</td>
                <td>{p.activo ? 'Activo' : 'Inactivo'}</td>
                <td>
                  <div className="admin_acciones">
                    <button type="button" className="admin_accion" onClick={() => setEdicion(p)}>
                      Editar
                    </button>
                    <button
                      type="button"
                      className={`admin_accion ${p.activo ? 'admin_accion--peligro' : ''}`}
                      onClick={() => onCambiarActivo(p.id)}
                    >
                      {p.activo ? 'Desactivar' : 'Activar'}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <Modal
        abierto={edicion !== null}
        titulo={edicion === 'nuevo' ? 'Crear producto' : 'Editar producto'}
        onCerrar={() => setEdicion(null)}
      >
        {/* key hace que el formulario se reinicie al cambiar de producto */}
        <FormProducto
          key={edicion === 'nuevo' ? 'nuevo' : edicion?.id}
          datosIniciales={datosIniciales}
          categorias={categorias}
          onEnviar={alGuardar}
        />
      </Modal>
    </>
  )
}

export default AdminProductos
