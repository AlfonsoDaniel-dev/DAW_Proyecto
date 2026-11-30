import { useShallow } from 'zustand/react/shallow'
import { useCarritoStore } from '../stores/carritoStore'
import { MINIMO_ENVIO_GRATIS } from '../types'

export function useCarrito() {
  const estado = useCarritoStore(
    useShallow((s) => ({
      carrito: s.carrito,
      cargando: s.cargando,
      procesando: s.procesando,
      error: s.error,
      agregar: s.agregar,
      cambiarCantidad: s.cambiarCantidad,
      quitar: s.quitar,
      vaciar: s.vaciar,
      recargar: s.cargar,
    })),
  )

  const items = estado.carrito?.items ?? []
  const subtotal = estado.carrito?.subtotal ?? 0

  return {
    ...estado,
    totalArticulos: items.reduce((suma, item) => suma + item.cantidad, 0),
    faltaParaEnvioGratis:
      items.length > 0 && subtotal < MINIMO_ENVIO_GRATIS ? MINIMO_ENVIO_GRATIS - subtotal : 0,
    cantidadDe: (productoId: number) => items.find((i) => i.productoId === productoId)?.cantidad ?? 0,
  }
}
