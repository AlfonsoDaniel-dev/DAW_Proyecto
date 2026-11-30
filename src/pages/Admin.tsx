import { useState } from 'react'
import type { EstadoPedido, Pedido } from '../types/pedido'
import type { Categoria, CategoriaGuardar, Producto, ProductoGuardar } from '../types/catalogo'
import type { Resumen } from '../types/admin'
import AdminResumen from './AdminResumen'
import AdminPedidos from './AdminPedidos'
import AdminProductos from './AdminProductos'
import AdminCategorias from './AdminCategorias'
import './Admin.css'

type SeccionAdmin = 'resumen' | 'productos' | 'categorias' | 'pedidos'

const SECCIONES: { id: SeccionAdmin; nombre: string }[] = [
  { id: 'resumen', nombre: 'Resumen' },
  { id: 'productos', nombre: 'Productos' },
  { id: 'categorias', nombre: 'Categorías' },
  { id: 'pedidos', nombre: 'Pedidos' },
]

interface AdminProps {
  /** Todos los pedidos del sistema. */
  pedidos: Pedido[]
  productos: Producto[]
  categorias: Categoria[]
  onCambiarEstado: (id: number, estado: EstadoPedido) => void
  onGuardarProducto: (id: number | null, datos: ProductoGuardar) => void
  onCambiarActivoProducto: (id: number) => void
  onGuardarCategoria: (id: number | null, datos: CategoriaGuardar) => void
  onCambiarActivaCategoria: (id: number) => void
}

function Admin({
  pedidos,
  productos,
  categorias,
  onCambiarEstado,
  onGuardarProducto,
  onCambiarActivoProducto,
  onGuardarCategoria,
  onCambiarActivaCategoria,
}: AdminProps) {
  const [seccion, setSeccion] = useState<SeccionAdmin>('resumen')
  const actual = SECCIONES.find((s) => s.id === seccion)

  // TODO: el resumen vendrá ya calculado de la API (GET /admin/resumen)
  const resumen: Resumen = {
    totalPedidos: pedidos.length,
    ventasTotales: pedidos
      .filter((p) => p.estado !== 'Cancelado')
      .reduce((suma, p) => suma + p.total, 0),
    productosPocoStock: productos.filter((p) => p.activo && p.stock <= 5),
  }

  return (
    <div className="admin">
      <aside className="admin_menu">
        <p className="admin_menu_titulo">Administración</p>
        {SECCIONES.map((s) => (
          <button
            type="button"
            key={s.id}
            className={`admin_menu_opcion ${seccion === s.id ? 'admin_menu_opcion--activa' : ''}`}
            onClick={() => setSeccion(s.id)}
          >
            {s.nombre}
          </button>
        ))}
      </aside>

      <section className="admin_contenido">
        <h1>{actual?.nombre}</h1>

        {seccion === 'resumen' && <AdminResumen resumen={resumen} />}
        {seccion === 'pedidos' && (
          <AdminPedidos pedidos={pedidos} onCambiarEstado={onCambiarEstado} />
        )}

        {seccion === 'productos' && (
          <AdminProductos
            productos={productos}
            categorias={categorias}
            onGuardar={onGuardarProducto}
            onCambiarActivo={onCambiarActivoProducto}
          />
        )}

        {seccion === 'categorias' && (
          <AdminCategorias
            categorias={categorias}
            productos={productos}
            onGuardar={onGuardarCategoria}
            onCambiarActiva={onCambiarActivaCategoria}
          />
        )}
      </section>
    </div>
  )
}

export default Admin
