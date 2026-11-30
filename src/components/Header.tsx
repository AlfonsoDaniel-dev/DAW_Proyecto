import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const claseLink = ({ isActive }: { isActive: boolean }) =>
  `header_link ${isActive ? 'header_link--active' : ''}`

interface HeaderProps {
  sesionIniciada?: boolean
  onUsuarioClick?: () => void
  busqueda?: string
  onBuscar?: (texto: string) => void
  esAdmin?: boolean
  cantidadCarrito?: number
  onCarritoClick?: () => void
  onCerrarSesion?: () => void
}

function Header({
  sesionIniciada = false,
  onUsuarioClick,
  busqueda = '',
  onBuscar,
  esAdmin = false,
  cantidadCarrito = 0,
  onCarritoClick,
  onCerrarSesion,
}: HeaderProps) {
  return (
    <header className="header">
      <Link to="/" className="header_marca" aria-label="Aero Store, ir al catálogo">
          <span className="header_logo">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
            </svg>
          </span>
          <span className="header_titulo">Aero Store</span>
      </Link>

      <nav className="header_nav" aria-label="Secciones">
          <NavLink to="/" end className={claseLink}>
            Catálogo
          </NavLink>
          {sesionIniciada ? (
            <NavLink to="/pedidos" className={claseLink}>
              Mis pedidos
            </NavLink>
          ) : (
            <button type="button" className="header_link" onClick={onUsuarioClick}>
              Mis pedidos
            </button>
          )}
          {esAdmin && (
            <NavLink to="/admin" className={claseLink}>
              Administración
            </NavLink>
          )}
      </nav>

      <div className="header_busqueda">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          aria-label="Buscar avión por nombre"
          placeholder="Buscar avión por nombre"
          value={busqueda}
          onChange={(e) => onBuscar?.(e.target.value)}
        />
      </div>

      <div className="header_derecha">
        <button
          type="button"
          className="header_usuario"
          onClick={onUsuarioClick}
          aria-label={sesionIniciada ? 'Datos personales' : 'Identifícate'}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span className="header_etiqueta">{sesionIniciada ? 'Datos personales' : 'Identifícate'}</span>
        </button>

        <button
          type="button"
          className="header_carrito"
          onClick={onCarritoClick}
          aria-label={`Carrito, ${cantidadCarrito} artículos`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span className="header_etiqueta">Carrito</span>
          <span key={cantidadCarrito} className="header_coso">
            {cantidadCarrito}
          </span>
        </button>
        {sesionIniciada && onCerrarSesion && (
          <button
            type="button"
            className="header_salir"
            onClick={onCerrarSesion}
            aria-label="Cerrar sesión"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <path d="m16 17 5-5-5-5" />
              <path d="M21 12H9" />
            </svg>
            <span className="header_etiqueta">Salir</span>
          </button>
        )}
      </div>
    </header>
  )
}

export default Header
