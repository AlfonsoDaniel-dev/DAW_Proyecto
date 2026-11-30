import { useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import MisPedidos from './pages/MisPedidos'
import Admin from './pages/Admin'
import AdminResumen from './pages/AdminResumen'
import AdminProductos from './pages/AdminProductos'
import AdminCategorias from './pages/AdminCategorias'
import AdminPedidos from './pages/AdminPedidos'
import type { Resumen } from './types/admin'
import { categoriasPrueba, pedidosPrueba, productosPrueba } from './datosPrueba'
import type { EstadoPedido, Pedido } from './types/pedido'
import type { Rol } from './types/usuario'
import Modal from './components/Modal'
import FormLogin from './components/FormLogin'
import FormRegistro from './components/FormRegistro'
import FormDatos from './components/FormDatos'
import ProductoDetalle from './components/ProductoDetalle'
import './App.css'
import Catalogo from './components/Catalogo';
import type { Categoria, CategoriaGuardar, Producto, ProductoGuardar } from './types/catalogo';

function App() {
  const [sesionIniciada, setSesionIniciada] = useState(true)
  // TODO: el rol vendrá del usuario que devuelva el login
  const [rolUsuario] = useState<Rol>('Administrador')
  const esAdmin = sesionIniciada && rolUsuario === 'Administrador'

  const navigate = useNavigate()
  const { pathname } = useLocation()
  // TODO: reemplazar por los pedidos del usuario que devuelva la API
  const [pedidos, setPedidos] = useState<Pedido[]>(pedidosPrueba)
  // TODO: reemplazar por los productos y categorías de la API
  const [productos, setProductos] = useState<Producto[]>(productosPrueba)
  const [categorias, setCategorias] = useState<Categoria[]>(categoriasPrueba)

  const guardarCategoria = (id: number | null, datos: CategoriaGuardar) => {
    // TODO: llamar al hook que crea (POST) o edita (PUT) la categoría
    if (id === null) {
      setCategorias((actuales) => [
        ...actuales,
        { ...datos, id: Math.max(0, ...actuales.map((c) => c.id)) + 1, activa: true },
      ])
      return
    }
    setCategorias((actuales) => actuales.map((c) => (c.id === id ? { ...c, ...datos } : c)))
    // Mantener el nombre de la categoría al día en los productos
    setProductos((actuales) =>
      actuales.map((p) => (p.categoriaId === id ? { ...p, categoriaNombre: datos.nombre } : p))
    )
  }

  const cambiarActivaCategoria = (id: number) => {
    // TODO: llamar al hook que activa / desactiva la categoría
    setCategorias((actuales) => actuales.map((c) => (c.id === id ? { ...c, activa: !c.activa } : c)))
  }

  const guardarProducto = (id: number | null, datos: ProductoGuardar) => {
    // TODO: llamar al hook que crea (POST) o edita (PUT) el producto
    const categoriaNombre = categorias.find((c) => c.id === datos.categoriaId)?.nombre ?? ''
    setProductos((actuales) =>
      id === null
        ? [
            ...actuales,
            { ...datos, id: Math.max(0, ...actuales.map((p) => p.id)) + 1, activo: true, categoriaNombre },
          ]
        : actuales.map((p) => (p.id === id ? { ...p, ...datos, categoriaNombre } : p))
    )
  }

  const cambiarActivoProducto = (id: number) => {
    // TODO: llamar al hook que activa / desactiva el producto
    setProductos((actuales) => actuales.map((p) => (p.id === id ? { ...p, activo: !p.activo } : p)))
  }

  const cancelarPedido = (id: number) => {
    // TODO: llamar al hook que cambia el estado del pedido a Cancelado
    setPedidos((actuales) =>
      actuales.map((p) => (p.id === id ? { ...p, estado: 'Cancelado' } : p))
    )
  }

  const cambiarEstadoPedido = (id: number, estado: EstadoPedido) => {
    // TODO: llamar al hook que cambia el estado del pedido (admin)
    setPedidos((actuales) => actuales.map((p) => (p.id === id ? { ...p, estado } : p)))
  }

  const [modal, setModal] = useState<'login' | 'registro' | 'datos' | null>(null)

  const [busqueda, setBusqueda] = useState('')
  const [categoriaId, setCategoriaId] = useState<number | null>(null)

  const cerrarModal = () => setModal(null)

  const [productoDetalle, setProductoDetalle] = useState<Producto | null>(null)

  const agregarAlCarrito = (producto: Producto) => {
    // TODO: llamar al hook que agrega al carrito (POST /carrito)
    console.log('agregar al carrito', producto.id)
  }


  const textoBuscado = busqueda.trim().toLowerCase()
  const productosFiltrados = productos.filter(
    (p) =>
      p.activo &&
      (categoriaId === null || p.categoriaId === categoriaId) &&
      p.nombre.toLowerCase().includes(textoBuscado)
  )

  // TODO: el resumen vendrá ya calculado de la API (GET /admin/resumen)
  const resumen: Resumen = {
    totalPedidos: pedidos.length,
    ventasTotales: pedidos
      .filter((p) => p.estado !== 'Cancelado')
      .reduce((suma, p) => suma + p.total, 0),
    productosPocoStock: productos.filter((p) => p.activo && p.stock <= 5),
  }

  return (
    <>
      <Header
        sesionIniciada={sesionIniciada}
        onUsuarioClick={() => setModal(sesionIniciada ? 'datos' : 'login')}
        busqueda={busqueda}
        onBuscar={(texto) => {
          setBusqueda(texto)
          if (pathname !== '/') navigate('/')
        }}
        esAdmin={esAdmin}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Catalogo
              productos={productosFiltrados}
              categorias={categorias.filter((c) => c.activa)}
              categoriaId={categoriaId}
              onCategoria={setCategoriaId}
              onVerDetalles={setProductoDetalle}
              onAgregar={agregarAlCarrito}
            />
          }
        />

        <Route
          path="/pedidos"
          element={
            sesionIniciada ? (
              <MisPedidos pedidos={pedidos} onCancelar={cancelarPedido} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        {/* Si no es administrador, cualquier ruta /admin regresa al catálogo */}
        <Route path="/admin" element={esAdmin ? <Admin /> : <Navigate to="/" replace />}>
          <Route index element={<AdminResumen resumen={resumen} />} />
          <Route
            path="productos"
            element={
              <AdminProductos
                productos={productos}
                categorias={categorias}
                onGuardar={guardarProducto}
                onCambiarActivo={cambiarActivoProducto}
              />
            }
          />
          <Route
            path="categorias"
            element={
              <AdminCategorias
                categorias={categorias}
                productos={productos}
                onGuardar={guardarCategoria}
                onCambiarActiva={cambiarActivaCategoria}
              />
            }
          />
          <Route
            path="pedidos"
            element={<AdminPedidos pedidos={pedidos} onCambiarEstado={cambiarEstadoPedido} />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Modal
        abierto={productoDetalle !== null}
        titulo={productoDetalle?.nombre}
        onCerrar={() => setProductoDetalle(null)}
      >
        {productoDetalle && (
          <ProductoDetalle
            producto={productoDetalle}
            onAgregar={(producto) => {
              agregarAlCarrito(producto)
              setProductoDetalle(null)
            }}
          />
        )}
      </Modal>

      <Modal abierto={modal === 'login'} titulo="Identifícate" onCerrar={cerrarModal}>
        {/* TODO: conectar el hook de login */}
        <FormLogin
          onEnviar={(datos) => console.log('login', datos)}
          onIrARegistro={() => setModal('registro')}
        />
      </Modal>

      <Modal abierto={modal === 'registro'} titulo="Crear cuenta" onCerrar={cerrarModal}>
        {/* TODO: conectar el hook de registro */}
        <FormRegistro
          onEnviar={(datos) => console.log('registro', datos)}
          onIrALogin={() => setModal('login')}
        />
      </Modal>

      <Modal abierto={modal === 'datos'} titulo="Datos personales" onCerrar={cerrarModal}>
        {/* TODO: precargar con los datos reales del usuario y conectar el hook */}
        <FormDatos
          datosIniciales={{ nombre: '', apellidos: '', correo: '', telefono: '' }}
          onEnviar={(datos) => console.log('datos', datos)}
        />
      </Modal>
    </>

    
  )
}

export default App
