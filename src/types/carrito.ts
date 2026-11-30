export interface CarritoItem {
  productoId: number;
  nombreProducto: string;
  imagenUrl: string;
  precioUnitario: number;
  cantidad: number;
  stockDisponible: number;
  subtotal: number;
}

export interface Carrito {
  items: CarritoItem[];
  subtotal: number;
  costoEnvio: number;
  total: number;
}

export interface AgregarCarrito {
  productoId: number;
  /** Si se omite, el backend usa 1. */
  cantidad?: number;
}

/** Constantes de CarritoService: envío de $99, gratis desde $999 de subtotal. */
export const COSTO_ENVIO = 99;
export const MINIMO_ENVIO_GRATIS = 999;

export interface Cantidad {
  cantidad: number;
}
