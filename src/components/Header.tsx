import './Header.css'

export type Pantalla = 'catalogo' | 'pedidos' | 'admin'

interface HeaderProps {
  sesionIniciada?: boolean
  /** Se ejecuta al hacer clic en "Identifícate" / "Datos personales". */
  onUsuarioClick?: () => void
  busqueda?: string
  onBuscar?: (texto: string) => void
  pantalla?: Pantalla
  onNavegar?: (pantalla: Pantalla) => void
  /** Solo los administradores ven el enlace de Administración. */
  esAdmin?: boolean
}

function Header({
  sesionIniciada = false,
  onUsuarioClick,
  busqueda = '',
  onBuscar,
  pantalla = 'catalogo',
  onNavegar,
  esAdmin = false,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="header_izquierda">
        <a href="/" className="header_marca">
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
        </a>

        <nav className="header_nav">
          <button
            type="button"
            className={`header_link ${pantalla === 'catalogo' ? 'header_link--active' : ''}`}
            onClick={() => onNavegar?.('catalogo')}
          >
            Catálogo
          </button>
          <button
            type="button"
            className={`header_link ${pantalla === 'pedidos' ? 'header_link--active' : ''}`}
            onClick={() => onNavegar?.('pedidos')}
          >
            Mis pedidos
          </button>
          {esAdmin && (
            <button
              type="button"
              className={`header_link ${pantalla === 'admin' ? 'header_link--active' : ''}`}
              onClick={() => onNavegar?.('admin')}
            >
              Administración
            </button>
          )}
        </nav>
      </div>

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
          type="text"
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
          <span>{sesionIniciada ? 'Datos personales' : 'Identifícate'}</span>
        </button>

        <a href="/carrito" className="header_carrito">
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
          <span>Carrito</span>
          <span className="header_coso">0</span>
        </a>
      </div>
    </header>
  )
}

export default Header
