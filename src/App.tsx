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
import type { Checkout as DatosCheckout, EstadoPedido, Pedido } from './types/pedido'
import Modal from './components/Modal'
import FormLogin from './components/FormLogin'
import FormRegistro from './components/FormRegistro'
import FormDatos from './components/FormDatos'
import ProductoDetalle from './components/ProductoDetalle'
import CarritoVista from './components/CarritoVista'
import Checkout from './components/Checkout'
import Direcciones, { formatoDireccion } from './components/Direcciones'
import { construirCarrito } from './utils/carrito'
import type { ItemLocal } from './utils/carrito'
import type { Direccion, DireccionGuardar } from './types/direccion'
import './App.css'
import Catalogo from './components/Catalogo';
import { useAuthStore } from './stores/authStore';
import type { Categoria, CategoriaGuardar, Producto, ProductoGuardar } from './types/catalogo';

function App() {
  const usuario = useAuthStore((s) => s.usuario)
  const sesionIniciada = usuario !== null
  const esAdmin = usuario?.rol === 'Administrador'

  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [pedidos, setPedidos] = useState<Pedido[]>([])
  const [productos, setProductos] = useState<Producto[]>([])
  const [categorias, setCategorias] = useState<Categoria[]>([])

  const guardarCategoria = (id: number | null, datos: CategoriaGuardar) => {
    if (id === null) {
      setCategorias((actuales) => [
        ...actuales,
        { ...datos, id: Math.max(0, ...actuales.map((c) => c.id)) + 1, activa: true },
      ])
      return
    }
    setCategorias((actuales) => actuales.map((c) => (c.id === id ? { ...c, ...datos } : c)))
    setProductos((actuales) =>
      actuales.map((p) => (p.categoriaId === id ? { ...p, categoriaNombre: datos.nombre } : p))
    )
  }

  const cambiarActivaCategoria = (id: number) => {
    setCategorias((actuales) => actuales.map((c) => (c.id === id ? { ...c, activa: !c.activa } : c)))
  }

  const guardarProducto = (id: number | null, datos: ProductoGuardar) => {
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
    setProductos((actuales) => actuales.map((p) => (p.id === id ? { ...p, activo: !p.activo } : p)))
  }

  const cancelarPedido = (id: number) => {
    setPedidos((actuales) =>
      actuales.map((p) => (p.id === id ? { ...p, estado: 'Cancelado' } : p))
    )
  }

  const cambiarEstadoPedido = (id: number, estado: EstadoPedido) => {
    setPedidos((actuales) => actuales.map((p) => (p.id === id ? { ...p, estado } : p)))
  }

  const [modal, setModal] = useState<
    'login' | 'registro' | 'datos' | 'carrito' | 'checkout' | 'direcciones' | null
  >(null)
  const [volverDeDirecciones, setVolverDeDirecciones] = useState<'checkout' | 'datos' | null>(null)

  const [busqueda, setBusqueda] = useState('')
  const [categoriaId, setCategoriaId] = useState<number | null>(null)

  const cerrarModal = () => setModal(null)

  const [productoDetalle, setProductoDetalle] = useState<Producto | null>(null)

  const [itemsCarrito, setItemsCarrito] = useState<ItemLocal[]>([])
  const carrito = construirCarrito(itemsCarrito, productos)
  const cantidadCarrito = carrito.items.reduce((suma, i) => suma + i.cantidad, 0)

  const agregarAlCarrito = (producto: Producto) => {
    if (!sesionIniciada) {
      setModal('login')
      return
    }
    setItemsCarrito((actuales) => {
      const existente = actuales.find((i) => i.productoId === producto.id)
      if (!existente) return [...actuales, { productoId: producto.id, cantidad: 1 }]
      return actuales.map((i) =>
        i.productoId === producto.id ? { ...i, cantidad: Math.min(i.cantidad + 1, producto.stock) } : i
      )
    })
  }

  const cambiarCantidad = (productoId: number, cantidad: number) => {
    const stock = productos.find((p) => p.id === productoId)?.stock ?? 0
    const limitada = Math.max(1, Math.min(cantidad, stock))
    setItemsCarrito((actuales) =>
      actuales.map((i) => (i.productoId === productoId ? { ...i, cantidad: limitada } : i))
    )
  }

  const quitarDelCarrito = (productoId: number) => {
    setItemsCarrito((actuales) => actuales.filter((i) => i.productoId !== productoId))
  }

  const vaciarCarrito = () => {
    setItemsCarrito([])
  }

  const [direcciones, setDirecciones] = useState<Direccion[]>([])

  const guardarDireccion = (id: number | null, datos: DireccionGuardar) => {
    const referencias = datos.referencias ?? null
    setDirecciones((actuales) => {
      if (id !== null) return actuales.map((d) => (d.id === id ? { ...d, ...datos, referencias } : d))
      const nueva: Direccion = {
        ...datos,
        referencias,
        id: Math.max(0, ...actuales.map((d) => d.id)) + 1,
        esPredeterminada: actuales.length === 0,
      }
      return [...actuales, nueva]
    })
  }

  const eliminarDireccion = (id: number) => {
    setDirecciones((actuales) => {
      const eliminada = actuales.find((d) => d.id === id)
      const resto = actuales.filter((d) => d.id !== id)
      if (eliminada?.esPredeterminada && resto.length > 0) {
        return resto.map((d, i) => ({ ...d, esPredeterminada: i === 0 }))
      }
      return resto
    })
  }

  const marcarPredeterminada = (id: number) => {
    setDirecciones((actuales) => actuales.map((d) => ({ ...d, esPredeterminada: d.id === id })))
  }

  const abrirDirecciones = (desde: 'checkout' | 'datos') => {
    setVolverDeDirecciones(desde)
    setModal('direcciones')
  }

  const cerrarDirecciones = () => {
    setModal(volverDeDirecciones)
    setVolverDeDirecciones(null)
  }

  const confirmarCheckout = (datos: DatosCheckout) => {
    const direccion = direcciones.find((d) => d.id === datos.direccionId)
    if (!direccion) return

    const textoDireccion = direccion.referencias
      ? `${formatoDireccion(direccion)}. Referencias: ${direccion.referencias}`
      : formatoDireccion(direccion)

    const nuevo: Pedido = {
      id: Math.max(0, ...pedidos.map((p) => p.id)) + 1,
      usuarioId: 1,
      fecha: new Date().toISOString(),
      estado: 'Pendiente',
      metodoPago: datos.metodoPago,
      direccionEnvio: textoDireccion,
      subtotal: carrito.subtotal,
      costoEnvio: carrito.costoEnvio,
      total: carrito.total,
      detalles: carrito.items.map((i) => ({
        productoId: i.productoId,
        nombreProducto: i.nombreProducto,
        precioUnitario: i.precioUnitario,
        cantidad: i.cantidad,
        subtotal: i.subtotal,
      })),
    }

    setPedidos((actuales) => [nuevo, ...actuales])
    setProductos((actuales) =>
      actuales.map((p) => {
        const item = carrito.items.find((i) => i.productoId === p.id)
        return item ? { ...p, stock: p.stock - item.cantidad } : p
      })
    )
    setItemsCarrito([])
    setModal(null)
    navigate('/pedidos')
  }


  const textoBuscado = busqueda.trim().toLowerCase()
  const productosFiltrados = productos.filter(
    (p) =>
      p.activo &&
      (categoriaId === null || p.categoriaId === categoriaId) &&
      p.nombre.toLowerCase().includes(textoBuscado)
  )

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
        cantidadCarrito={cantidadCarrito}
        onCarritoClick={() => setModal(sesionIniciada ? 'carrito' : 'login')}
        busqueda={busqueda}
        onBuscar={(texto) => {
          setBusqueda(texto)
          if (pathname !== '/') navigate('/')
        }}
        esAdmin={esAdmin}
        onCerrarSesion={() => {
          useAuthStore.getState().logout()
          setModal(null)
          navigate('/')
        }}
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
        <FormLogin
          onEnviar={(datos) => console.log('login', datos)}
          onIrARegistro={() => setModal('registro')}
        />
      </Modal>

      <Modal abierto={modal === 'registro'} titulo="Crear cuenta" onCerrar={cerrarModal}>
        <FormRegistro
          onEnviar={(datos) => console.log('registro', datos)}
          onIrALogin={() => setModal('login')}
        />
      </Modal>

      <Modal abierto={modal === 'datos'} titulo="Datos personales" onCerrar={cerrarModal}>
        <FormDatos
          datosIniciales={{ nombre: '', apellidos: '', correo: '', telefono: '' }}
          onEnviar={(datos) => console.log('datos', datos)}
          onAdministrarDirecciones={() => abrirDirecciones('datos')}
        />
      </Modal>

      <Modal abierto={modal === 'carrito'} titulo="Tu carrito" onCerrar={cerrarModal}>
        <CarritoVista
          carrito={carrito}
          onCambiarCantidad={cambiarCantidad}
          onQuitar={quitarDelCarrito}
          onVaciar={vaciarCarrito}
          onContinuar={() => setModal('checkout')}
        />
      </Modal>

      <Modal abierto={modal === 'checkout'} titulo="Finalizar compra" onCerrar={cerrarModal}>
        <Checkout
          carrito={carrito}
          direcciones={direcciones}
          onAdministrarDirecciones={() => abrirDirecciones('checkout')}
          onConfirmar={confirmarCheckout}
          onVolver={() => setModal('carrito')}
        />
      </Modal>

      <Modal abierto={modal === 'direcciones'} titulo="Mis direcciones" onCerrar={cerrarDirecciones}>
        <Direcciones
          direcciones={direcciones}
          onGuardar={guardarDireccion}
          onEliminar={eliminarDireccion}
          onPredeterminada={marcarPredeterminada}
        />
      </Modal>
    </>

    
  )
}

export default App
