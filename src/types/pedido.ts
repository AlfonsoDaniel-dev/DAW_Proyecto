export const ESTADOS_PEDIDO = ['Pendiente', 'Pagado', 'Enviado', 'Entregado', 'Cancelado'] as const;
export type EstadoPedido = (typeof ESTADOS_PEDIDO)[number];

/** Transiciones válidas que acepta PATCH /admin/pedidos/{id}/estado (PedidoService). */
export const TRANSICIONES_PEDIDO: Record<EstadoPedido, readonly EstadoPedido[]> = {
  Pendiente: ['Pagado', 'Cancelado'],
  Pagado: ['Enviado', 'Cancelado'],
  Enviado: ['Entregado', 'Cancelado'],
  Entregado: [],
  Cancelado: [],
};

export const METODOS_PAGO = ['Tarjeta', 'Transferencia', 'ContraEntrega'] as const;
export type MetodoPago = (typeof METODOS_PAGO)[number];

/** Nombre y precio congelados al momento de la compra. */
export interface PedidoDetalle {
  productoId: number;
  nombreProducto: string;
  precioUnitario: number;
  cantidad: number;
  subtotal: number;
}

export interface Pedido {
  id: number;
  usuarioId: number;
  /** ISO 8601 en UTC. */
  fecha: string;
  estado: EstadoPedido;
  metodoPago: MetodoPago;
  /** Copia de texto ya formateada; no cambia si se edita la dirección. */
  direccionEnvio: string;
  subtotal: number;
  costoEnvio: number;
  total: number;
  detalles: PedidoDetalle[];
}

export interface Checkout {
  direccionId: number;
  metodoPago: MetodoPago;
}

export interface CambiarEstado {
  estado: EstadoPedido;
}
