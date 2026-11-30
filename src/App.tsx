/*
 * ─────────────────────────────────────────────────────────────────────────────
 * GUÍA PARA CONECTAR LA API
 * Busca "HOOK" en este archivo: cada comentario dice qué endpoint llamar,
 * qué body mandar, qué responde y qué código local se borra.
 * Todas las rutas empiezan con /api y las protegidas necesitan el header
 *   Authorization: Bearer <token>
 * Errores: 400/401/404/409 traen { mensaje } (ErrorApi). Los 401 del middleware
 * JWT (sin token / token vencido) y los 403 llegan vacíos.
 * Al terminar se pueden borrar datosPrueba.ts y utils/carrito.ts.
 * ─────────────────────────────────────────────────────────────────────────────
 */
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
import { categoriasPrueba, direccionesPrueba, pedidosPrueba, productosPrueba } from './datosPrueba'
import type { Checkout as DatosCheckout, EstadoPedido, Pedido } from './types/pedido'
import type { Rol } from './types/usuario'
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
  const [sesionIniciada, setSesionIniciada] = useState(true)
  // HOOK (auth): guardar el `usuario` de LoginRespuesta en un estado.
  //   - sesionIniciada  →  usuario !== null
  //   - rolUsuario      →  usuario.rol
  //   - Al recargar la página: si hay token guardado, GET /api/auth/yo para recuperar el usuario.
  const [rolUsuario] = useState<Rol>('Administrador')
  const esAdmin = sesionIniciada && rolUsuario === 'Administrador'

  const navigate = useNavigate()
  const { pathname } = useLocation()
  // HOOK (pedidos): dejar de usar pedidosPrueba.
  //   - Cliente: GET /api/pedidos                     (solo los pedidos del usuario)
  //   - Admin:   GET /api/admin/pedidos?estado=...    (todos los pedidos)
  //   Ojo: hoy ambas vistas comparten este estado; con la API conviene separarlos.
  const [pedidos, setPedidos] = useState<Pedido[]>(pedidosPrueba)
  // HOOK (catálogo): dejar de usar productosPrueba / categoriasPrueba.
  //   - Catálogo:  GET /api/productos?categoriaId=&buscar=  y  GET /api/categorias  (solo activos)
  //   - Admin:     GET /api/admin/productos  y  GET /api/admin/categorias          (incluye inactivos)
  //   Con la API, el filtro de búsqueda / categoría de `productosFiltrados` lo puede hacer el backend.
  const [productos, setProductos] = useState<Producto[]>(productosPrueba)
  const [categorias, setCategorias] = useState<Categoria[]>(categoriasPrueba)

  const guardarCategoria = (id: number | null, datos: CategoriaGuardar) => {
    // HOOK: id === null → POST /api/admin/categorias        (body: CategoriaGuardar)
    //       id !== null → PUT  /api/admin/categorias/{id}   (body: CategoriaGuardar)
    //   Responde con la Categoria guardada. Cambiar el cuerpo de esta función por la llamada
    //   y luego recargar categorías y productos (el nombre de categoría vive en cada producto).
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
    // HOOK: son DOS endpoints, no uno que alterne:
    //   PATCH /api/admin/categorias/{id}/activar   o   PATCH /api/admin/categorias/{id}/desactivar
    //   Elegir según el estado actual (`activa`) y reemplazar el setCategorias por la respuesta.
    setCategorias((actuales) => actuales.map((c) => (c.id === id ? { ...c, activa: !c.activa } : c)))
  }

  const guardarProducto = (id: number | null, datos: ProductoGuardar) => {
    // HOOK: id === null → POST /api/admin/productos       (body: ProductoGuardar)
    //       id !== null → PUT  /api/admin/productos/{id}  (body: ProductoGuardar)
    //   Responde con el Producto completo (ya trae categoriaNombre). Borrar el cálculo de
    //   categoriaNombre y del id nuevo; solo agregar / reemplazar el producto que responde la API.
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
    // HOOK: PATCH /api/admin/productos/{id}/activar  o  .../desactivar  (según `activo`).
    //   Reemplazar el producto en el estado con el que responde la API.
    setProductos((actuales) => actuales.map((p) => (p.id === id ? { ...p, activo: !p.activo } : p)))
  }

  const cancelarPedido = (id: number) => {
    // HOOK: PATCH /api/pedidos/{id}/cancelar  (sin body). Solo funciona si está Pendiente;
    //   si no, la API responde 409 con { mensaje }. Reemplazar el pedido con el que responde.
    setPedidos((actuales) =>
      actuales.map((p) => (p.id === id ? { ...p, estado: 'Cancelado' } : p))
    )
  }

  const cambiarEstadoPedido = (id: number, estado: EstadoPedido) => {
    // HOOK: PATCH /api/admin/pedidos/{id}/estado  (body: { estado }). La API valida la transición
    //   (TRANSICIONES_PEDIDO) y responde 400/409 si no es válida. Reemplazar el pedido con la respuesta.
    setPedidos((actuales) => actuales.map((p) => (p.id === id ? { ...p, estado } : p)))
  }

  const [modal, setModal] = useState<
    'login' | 'registro' | 'datos' | 'carrito' | 'checkout' | 'direcciones' | null
  >(null)
  /** A qué modal regresar al cerrar Direcciones. */
  const [volverDeDirecciones, setVolverDeDirecciones] = useState<'checkout' | 'datos' | null>(null)

  const [busqueda, setBusqueda] = useState('')
  const [categoriaId, setCategoriaId] = useState<number | null>(null)

  const cerrarModal = () => setModal(null)

  const [productoDetalle, setProductoDetalle] = useState<Producto | null>(null)

  // ---------- Carrito ----------
  // HOOK (carrito): este bloque completo cambia. El backend guarda y calcula el carrito.
  //   1. Cambiar `itemsCarrito` + `construirCarrito(...)` por:
  //        const [carrito, setCarrito] = useState<Carrito>({ items: [], subtotal: 0, costoEnvio: 0, total: 0 })
  //      y cargarlo con GET /api/carrito al iniciar sesión.
  //   2. Cada handler de abajo llama a su endpoint y hace setCarrito(respuesta):
  //      todos los endpoints del carrito responden con el Carrito completo ya calculado.
  //   3. Borrar utils/carrito.ts (ItemLocal y construirCarrito).
  const [itemsCarrito, setItemsCarrito] = useState<ItemLocal[]>([])
  const carrito = construirCarrito(itemsCarrito, productos)
  const cantidadCarrito = carrito.items.reduce((suma, i) => suma + i.cantidad, 0)

  const agregarAlCarrito = (producto: Producto) => {
    if (!sesionIniciada) {
      setModal('login')
      return
    }
    // HOOK: POST /api/carrito/items  (body: { productoId, cantidad?: 1 }) → setCarrito(respuesta)
    //   Borrar el setItemsCarrito. Si no hay stock la API responde 409 con { mensaje }.
    setItemsCarrito((actuales) => {
      const existente = actuales.find((i) => i.productoId === producto.id)
      if (!existente) return [...actuales, { productoId: producto.id, cantidad: 1 }]
      return actuales.map((i) =>
        i.productoId === producto.id ? { ...i, cantidad: Math.min(i.cantidad + 1, producto.stock) } : i
      )
    })
  }

  const cambiarCantidad = (productoId: number, cantidad: number) => {
    // HOOK: PUT /api/carrito/items/{productoId}  (body: { cantidad }) → setCarrito(respuesta)
    //   Para el límite usar item.stockDisponible (viene en la respuesta) en lugar de buscar en `productos`.
    const stock = productos.find((p) => p.id === productoId)?.stock ?? 0
    const limitada = Math.max(1, Math.min(cantidad, stock))
    setItemsCarrito((actuales) =>
      actuales.map((i) => (i.productoId === productoId ? { ...i, cantidad: limitada } : i))
    )
  }

  const quitarDelCarrito = (productoId: number) => {
    // HOOK: DELETE /api/carrito/items/{productoId} → setCarrito(respuesta)
    setItemsCarrito((actuales) => actuales.filter((i) => i.productoId !== productoId))
  }

  const vaciarCarrito = () => {
    // HOOK: DELETE /api/carrito → setCarrito(respuesta)
    setItemsCarrito([])
  }

  // ---------- Direcciones ----------
  // HOOK (direcciones): cargar con GET /api/direcciones al iniciar sesión (dejar de usar direccionesPrueba).
  //   Las reglas de predeterminada que hoy se imitan aquí las aplica el backend: después de
  //   crear / eliminar / marcar, lo más simple es volver a pedir GET /api/direcciones.
  const [direcciones, setDirecciones] = useState<Direccion[]>(direccionesPrueba)

  const guardarDireccion = (id: number | null, datos: DireccionGuardar) => {
    // HOOK: id === null → POST /api/direcciones       (body: DireccionGuardar)
    //       id !== null → PUT  /api/direcciones/{id}  (body: DireccionGuardar)
    //   Borrar el cálculo del id y de esPredeterminada; luego recargar la lista.
    const referencias = datos.referencias ?? null
    setDirecciones((actuales) => {
      if (id !== null) return actuales.map((d) => (d.id === id ? { ...d, ...datos, referencias } : d))
      const nueva: Direccion = {
        ...datos,
        referencias,
        id: Math.max(0, ...actuales.map((d) => d.id)) + 1,
        // Igual que el backend: la primera dirección queda como predeterminada
        esPredeterminada: actuales.length === 0,
      }
      return [...actuales, nueva]
    })
  }

  const eliminarDireccion = (id: number) => {
    // HOOK: DELETE /api/direcciones/{id} (responde sin cuerpo). Borrar la lógica de
    //   "pasar la predeterminada a la siguiente" (lo hace el backend) y recargar la lista.
    setDirecciones((actuales) => {
      const eliminada = actuales.find((d) => d.id === id)
      const resto = actuales.filter((d) => d.id !== id)
      // Igual que el backend: si era la predeterminada, pasa a la siguiente
      if (eliminada?.esPredeterminada && resto.length > 0) {
        return resto.map((d, i) => ({ ...d, esPredeterminada: i === 0 }))
      }
      return resto
    })
  }

  const marcarPredeterminada = (id: number) => {
    // HOOK: PATCH /api/direcciones/{id}/predeterminada → recargar la lista.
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

  // ---------- Checkout ----------
  const confirmarCheckout = (datos: DatosCheckout) => {
    // HOOK: POST /api/pedidos  (body: { direccionId, metodoPago }) → responde el Pedido creado.
    //   La API crea el pedido, descuenta el stock y vacía el carrito, así que se BORRA todo lo
    //   de abajo (armar `nuevo`, setProductos, setItemsCarrito) y queda solo:
    //     1. llamar al endpoint (mostrar el `mensaje` si responde 400/409, p. ej. sin stock)
    //     2. recargar carrito (GET /api/carrito), productos y pedidos
    //     3. setModal(null) y navigate('/pedidos')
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

  // HOOK (admin): GET /api/admin/resumen ya devuelve este objeto calculado.
  //   Cambiar este cálculo por un estado que se llene con la respuesta.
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
          setSesionIniciada(false)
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
        {/* HOOK: POST /api/auth/login (body: Login) → { token, usuario }.
            Guardar el token (p. ej. localStorage) y el usuario, y cerrar el modal.
            Si falla, pasar el `mensaje` a la prop `error` de FormLogin. */}
        <FormLogin
          onEnviar={(datos) => console.log('login', datos)}
          onIrARegistro={() => setModal('registro')}
        />
      </Modal>

      <Modal abierto={modal === 'registro'} titulo="Crear cuenta" onCerrar={cerrarModal}>
        {/* HOOK: POST /api/auth/registro (body: Registro) → 201 con el Usuario (sin token).
            Después de registrar, abrir el modal de login o hacer login automático.
            Errores 400/409 (p. ej. correo repetido) → prop `error` de FormRegistro. */}
        <FormRegistro
          onEnviar={(datos) => console.log('registro', datos)}
          onIrALogin={() => setModal('login')}
        />
      </Modal>

      <Modal abierto={modal === 'datos'} titulo="Datos personales" onCerrar={cerrarModal}>
        {/* HOOK: datosIniciales = datos del usuario (GET /api/perfil o el de login).
            Guardar con PUT /api/perfil (body: ActualizarPerfil) → responde el Usuario actualizado. */}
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
