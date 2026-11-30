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
  cantidad: number;
}

export interface Cantidad {
  cantidad: number;
}
