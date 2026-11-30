export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string;
  activa: boolean;
}

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  /** Pesos, decimal. */
  precio: number;
  stock: number;
  /** URL externa http(s). */
  imagenUrl: string;
  activo: boolean;
  categoriaId: number;
  categoriaNombre: string;
}

export interface CategoriaGuardar {
  nombre: string;
  descripcion: string;
}

export interface ProductoGuardar {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  imagenUrl: string;
  categoriaId: number;
}

/** Query de `GET /productos` y `GET /admin/productos`. */
export interface FiltroProductos {
  categoriaId?: number;
  buscar?: string;
}
