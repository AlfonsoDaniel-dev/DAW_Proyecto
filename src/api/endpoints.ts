import type {
  ActualizarPerfil,
  AgregarCarrito,
  Carrito,
  Categoria,
  CategoriaGuardar,
  Checkout,
  Direccion,
  DireccionGuardar,
  EstadoPedido,
  FiltroProductos,
  Login,
  LoginRespuesta,
  Pedido,
  Producto,
  ProductoGuardar,
  Registro,
  Resumen,
  Usuario,
} from '../types';
import { peticion, query } from './cliente';

export const authApi = {
  login: (datos: Login) =>
    peticion<LoginRespuesta>('/auth/login', { metodo: 'POST', cuerpo: datos, auth: false }),
  registro: (datos: Registro) =>
    peticion<Usuario>('/auth/registro', { metodo: 'POST', cuerpo: datos, auth: false }),
  yo: (signal?: AbortSignal) => peticion<Usuario>('/auth/yo', { signal }),
};

export const catalogoApi = {
  categorias: (signal?: AbortSignal) =>
    peticion<Categoria[]>('/categorias', { auth: false, signal }),
  productos: (filtro: FiltroProductos = {}, signal?: AbortSignal) =>
    peticion<Producto[]>(`/productos${query({ ...filtro })}`, { auth: false, signal }),
  producto: (id: number, signal?: AbortSignal) =>
    peticion<Producto>(`/productos/${id}`, { auth: false, signal }),
};

export const carritoApi = {
  obtener: (signal?: AbortSignal) => peticion<Carrito>('/carrito', { signal }),
  agregar: (datos: AgregarCarrito) =>
    peticion<Carrito>('/carrito/items', { metodo: 'POST', cuerpo: datos }),
  cambiarCantidad: (productoId: number, cantidad: number) =>
    peticion<Carrito>(`/carrito/items/${productoId}`, { metodo: 'PUT', cuerpo: { cantidad } }),
  quitar: (productoId: number) =>
    peticion<Carrito>(`/carrito/items/${productoId}`, { metodo: 'DELETE' }),
  vaciar: () => peticion<void>('/carrito', { metodo: 'DELETE' }),
};

export const direccionesApi = {
  listar: (signal?: AbortSignal) => peticion<Direccion[]>('/direcciones', { signal }),
  crear: (datos: DireccionGuardar) =>
    peticion<Direccion>('/direcciones', { metodo: 'POST', cuerpo: datos }),
  actualizar: (id: number, datos: DireccionGuardar) =>
    peticion<Direccion>(`/direcciones/${id}`, { metodo: 'PUT', cuerpo: datos }),
  eliminar: (id: number) => peticion<void>(`/direcciones/${id}`, { metodo: 'DELETE' }),
  hacerPredeterminada: (id: number) =>
    peticion<Direccion>(`/direcciones/${id}/predeterminada`, { metodo: 'PATCH' }),
};

export const pedidosApi = {
  listar: (signal?: AbortSignal) => peticion<Pedido[]>('/pedidos', { signal }),
  obtener: (id: number, signal?: AbortSignal) => peticion<Pedido>(`/pedidos/${id}`, { signal }),
  crear: (datos: Checkout) => peticion<Pedido>('/pedidos', { metodo: 'POST', cuerpo: datos }),
  cancelar: (id: number) => peticion<Pedido>(`/pedidos/${id}/cancelar`, { metodo: 'PATCH' }),
};

export const perfilApi = {
  obtener: (signal?: AbortSignal) => peticion<Usuario>('/perfil', { signal }),
  actualizar: (datos: ActualizarPerfil) =>
    peticion<Usuario>('/perfil', { metodo: 'PUT', cuerpo: datos }),
};

export const adminApi = {
  productos: (filtro: FiltroProductos = {}, signal?: AbortSignal) =>
    peticion<Producto[]>(`/admin/productos${query({ ...filtro })}`, { signal }),
  crearProducto: (datos: ProductoGuardar) =>
    peticion<Producto>('/admin/productos', { metodo: 'POST', cuerpo: datos }),
  actualizarProducto: (id: number, datos: ProductoGuardar) =>
    peticion<Producto>(`/admin/productos/${id}`, { metodo: 'PUT', cuerpo: datos }),
  activarProducto: (id: number) =>
    peticion<Producto>(`/admin/productos/${id}/activar`, { metodo: 'PATCH' }),
  desactivarProducto: (id: number) =>
    peticion<Producto>(`/admin/productos/${id}/desactivar`, { metodo: 'PATCH' }),

  categorias: (signal?: AbortSignal) => peticion<Categoria[]>('/admin/categorias', { signal }),
  crearCategoria: (datos: CategoriaGuardar) =>
    peticion<Categoria>('/admin/categorias', { metodo: 'POST', cuerpo: datos }),
  actualizarCategoria: (id: number, datos: CategoriaGuardar) =>
    peticion<Categoria>(`/admin/categorias/${id}`, { metodo: 'PUT', cuerpo: datos }),
  activarCategoria: (id: number) =>
    peticion<Categoria>(`/admin/categorias/${id}/activar`, { metodo: 'PATCH' }),
  desactivarCategoria: (id: number) =>
    peticion<Categoria>(`/admin/categorias/${id}/desactivar`, { metodo: 'PATCH' }),

  pedidos: (estado?: EstadoPedido, signal?: AbortSignal) =>
    peticion<Pedido[]>(`/admin/pedidos${query({ estado })}`, { signal }),
  pedido: (id: number, signal?: AbortSignal) =>
    peticion<Pedido>(`/admin/pedidos/${id}`, { signal }),
  cambiarEstado: (id: number, estado: EstadoPedido) =>
    peticion<Pedido>(`/admin/pedidos/${id}/estado`, { metodo: 'PATCH', cuerpo: { estado } }),

  resumen: (signal?: AbortSignal) => peticion<Resumen>('/admin/resumen', { signal }),
};
