import { create } from 'zustand'
import { aApiError, carritoApi, type ApiError } from '../api'
import type { Carrito } from '../types'
import { useAuthStore } from './authStore'

export const CARRITO_VACIO: Carrito = { items: [], subtotal: 0, costoEnvio: 0, total: 0 }

interface CarritoState {
  carrito: Carrito | null
  cargando: boolean
  procesando: boolean
  error: ApiError | null

  cargar: () => Promise<void>
  agregar: (productoId: number, cantidad?: number) => Promise<Carrito>
  cambiarCantidad: (productoId: number, cantidad: number) => Promise<Carrito>
  quitar: (productoId: number) => Promise<Carrito>
  vaciar: () => Promise<void>
  limpiar: () => void
}

export const useCarritoStore = create<CarritoState>()((set, get) => {
  const mutar = async (operacion: () => Promise<Carrito>): Promise<Carrito> => {
    set({ procesando: true, error: null })
    try {
      const carrito = await operacion()
      set({ carrito, procesando: false })
      return carrito
    } catch (e) {
      const error = aApiError(e)
      set({ procesando: false, error })
      if (error.status === 409) void get().cargar()
      throw error
    }
  }

  return {
    carrito: null,
    cargando: false,
    procesando: false,
    error: null,

    cargar: async () => {
      set({ cargando: true })
      try {
        const carrito = await carritoApi.obtener()
        set({ carrito, cargando: false, error: null })
      } catch (e) {
        set({ cargando: false, error: aApiError(e) })
      }
    },

    agregar: (productoId, cantidad = 1) => mutar(() => carritoApi.agregar({ productoId, cantidad })),
    cambiarCantidad: (productoId, cantidad) =>
      mutar(() => carritoApi.cambiarCantidad(productoId, cantidad)),
    quitar: (productoId) => mutar(() => carritoApi.quitar(productoId)),

    vaciar: async () => {
      await mutar(async () => {
        const respuesta = (await carritoApi.vaciar()) as Carrito | undefined
        return respuesta ?? CARRITO_VACIO
      })
    },

    limpiar: () => set({ carrito: null, cargando: false, procesando: false, error: null }),
  }
})

useAuthStore.subscribe((estado, anterior) => {
  if (estado.usuario?.id === anterior.usuario?.id) return
  if (estado.usuario) void useCarritoStore.getState().cargar()
  else useCarritoStore.getState().limpiar()
})
