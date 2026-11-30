import { useState } from 'react'
import type { Categoria, CategoriaGuardar, Producto } from '../types/catalogo'
import Modal from '../components/Modal'
import FormCategoria from '../components/FormCategoria'

interface AdminCategoriasProps {
  categorias: Categoria[]
  /** Para mostrar cuántos productos tiene cada categoría. */
  productos: Producto[]
  /** id null = crear categoría nueva */
  onGuardar: (id: number | null, datos: CategoriaGuardar) => void
  onCambiarActiva: (id: number) => void
}

/** null = modal cerrado, 'nueva' = crear, Categoria = editar esa categoría */
type Edicion = null | 'nueva' | Categoria

function AdminCategorias({ categorias, productos, onGuardar, onCambiarActiva }: AdminCategoriasProps) {
  const [buscar, setBuscar] = useState('')
  const [edicion, setEdicion] = useState<Edicion>(null)

  const texto = buscar.trim().toLowerCase()
  const visibles = categorias.filter((c) => c.nombre.toLowerCase().includes(texto))

  const alGuardar = (datos: CategoriaGuardar) => {
    onGuardar(edicion === 'nueva' || edicion === null ? null : edicion.id, datos)
    setEdicion(null)
  }

  return (
    <>
      <div className="admin_barra">
        <input
          className="admin_buscar"
          type="text"
          placeholder="Buscar categoría"
          value={buscar}
          onChange={(e) => setBuscar(e.target.value)}
        />
        <button type="button" className="admin_boton" onClick={() => setEdicion('nueva')}>
          + Crear categoría
        </button>
      </div>

      {visibles.length === 0 ? (
        <p className="admin_pendiente">No se encontraron categorías.</p>
      ) : (
        <table className="admin_tabla">
          <thead>
            <tr>
              <th>Categoría</th>
              <th>Descripción</th>
              <th>Productos</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {visibles.map((c) => (
              <tr key={c.id} className={c.activa ? '' : 'admin_tabla_inactiva'}>
                <td className="admin_tabla_nombre">{c.nombre}</td>
                <td>{c.descripcion || '—'}</td>
                <td>{productos.filter((p) => p.categoriaId === c.id).length}</td>
                <td>{c.activa ? 'Activa' : 'Inactiva'}</td>
                <td>
                  <div className="admin_acciones">
                    <button type="button" className="admin_accion" onClick={() => setEdicion(c)}>
                      Editar
                    </button>
                    <button
                      type="button"
                      className={`admin_accion ${c.activa ? 'admin_accion--peligro' : ''}`}
                      onClick={() => onCambiarActiva(c.id)}
                    >
                      {c.activa ? 'Desactivar' : 'Activar'}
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
        titulo={edicion === 'nueva' ? 'Crear categoría' : 'Editar categoría'}
        onCerrar={() => setEdicion(null)}
      >
        <FormCategoria
          key={edicion === 'nueva' ? 'nueva' : edicion?.id}
          datosIniciales={
            edicion && edicion !== 'nueva'
              ? { nombre: edicion.nombre, descripcion: edicion.descripcion }
              : undefined
          }
          onEnviar={alGuardar}
        />
      </Modal>
    </>
  )
}

export default AdminCategorias
