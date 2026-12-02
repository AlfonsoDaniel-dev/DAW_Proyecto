import type { Carrito } from '../types/carrito'
import type { Producto } from '../types/catalogo'
import { COSTO_ENVIO, MINIMO_ENVIO_GRATIS } from '../types/carrito'

export interface ItemLocal {
  productoId: number
  cantidad: number
}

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
