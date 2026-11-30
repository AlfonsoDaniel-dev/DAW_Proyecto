import { create } from 'zustand'

export type TipoAviso = 'exito' | 'error'

export interface Aviso {
  id: number
  tipo: TipoAviso
  mensaje: string
}

interface AvisosState {
  avisos: Aviso[]
  mostrar: (mensaje: string, tipo?: TipoAviso) => void
  cerrar: (id: number) => void
}

const DURACION_MS = 4000
let siguienteId = 1

export const useAvisosStore = create<AvisosState>()((set, get) => ({
  avisos: [],

  mostrar: (mensaje, tipo = 'exito') => {
    const id = siguienteId++
    set((s) => ({ avisos: [...s.avisos.slice(-2), { id, tipo, mensaje }] }))
    setTimeout(() => get().cerrar(id), DURACION_MS)
  },

  cerrar: (id) => set((s) => ({ avisos: s.avisos.filter((a) => a.id !== id) })),
}))

export const avisar = {
  exito: (mensaje: string) => useAvisosStore.getState().mostrar(mensaje, 'exito'),
  error: (mensaje: string) => useAvisosStore.getState().mostrar(mensaje, 'error'),
}

export function avisarError(e: unknown): void {
  avisar.error(e instanceof Error ? e.message : 'Ocurrió un error inesperado.')
}
