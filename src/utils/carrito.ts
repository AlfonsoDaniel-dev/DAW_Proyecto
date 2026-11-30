import type { Carrito } from '../types/carrito'
import type { Producto } from '../types/catalogo'
import { COSTO_ENVIO, MINIMO_ENVIO_GRATIS } from '../types/carrito'

/** Lo mínimo que se guarda localmente mientras no hay API. */
export interface ItemLocal {
  productoId: number
  cantidad: number
}

/**
 * Arma un Carrito igual al que devuelve GET /api/carrito (CarritoService).
 * HOOK: este archivo completo se BORRA cuando el carrito venga de la API;
 * GET /api/carrito ya responde el Carrito calculado igual que aquí.
 */
export function construirCarrito(items: ItemLocal[], productos: Producto[]): Carrito {
  const carritoItems = items.flatMap((item) => {
    const producto = productos.find((p) => p.id === item.productoId)
    if (!producto) return []
    return [
      {
        productoId: producto.id,
        nombreProducto: producto.nombre,
        imagenUrl: producto.imagenUrl,
        precioUnitario: producto.precio,
        cantidad: item.cantidad,
        stockDisponible: producto.stock,
        subtotal: producto.precio * item.cantidad,
      },
    ]
  })

  const subtotal = carritoItems.reduce((suma, i) => suma + i.subtotal, 0)
  const costoEnvio = subtotal === 0 || subtotal >= MINIMO_ENVIO_GRATIS ? 0 : COSTO_ENVIO

  return { items: carritoItems, subtotal, costoEnvio, total: subtotal + costoEnvio }
}
