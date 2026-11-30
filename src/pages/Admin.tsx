import { NavLink, Outlet, useLocation } from 'react-router-dom'
import './Admin.css'

const SECCIONES = [
  { ruta: '/admin', nombre: 'Resumen' },
  { ruta: '/admin/productos', nombre: 'Productos' },
  { ruta: '/admin/categorias', nombre: 'Categorías' },
  { ruta: '/admin/pedidos', nombre: 'Pedidos' },
]

/** Marco del panel: menú lateral + la sección actual (<Outlet />). */
function Admin() {
  const { pathname } = useLocation()
  const actual = SECCIONES.find((s) => s.ruta === pathname.replace(/\/$/, ''))

  return (
    <div className="admin vista">
      <nav className="admin_menu" aria-label="Secciones de administración">
        <p className="admin_menu_titulo">Administración</p>
        {SECCIONES.map((s) => (
          <NavLink
            key={s.ruta}
            to={s.ruta}
            end
            className={({ isActive }) =>
              `admin_menu_opcion ${isActive ? 'admin_menu_opcion--activa' : ''}`
            }
          >
            {s.nombre}
          </NavLink>
        ))}
      </nav>

      <section className="admin_contenido">
        <h1>{actual?.nombre}</h1>
        <Outlet />
      </section>
    </div>
  )
}

export default Admin
