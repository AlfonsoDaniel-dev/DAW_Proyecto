import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { aApiError, authApi, conectarSesion } from '../api'
import type { Login, Registro, Usuario } from '../types'

interface AuthState {
  token: string | null
  usuario: Usuario | null
  verificando: boolean

  login: (datos: Login) => Promise<Usuario>
  registro: (datos: Registro) => Promise<Usuario>
  logout: () => void
  verificar: () => Promise<void>
  setUsuario: (usuario: Usuario) => void
}

const CLAVE_STORAGE = 'aero-store.sesion'

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      usuario: null,
      verificando: false,

      login: async (datos) => {
        const { token, usuario } = await authApi.login(datos)
        set({ token, usuario, verificando: false })
        return usuario
      },

      registro: (datos) => authApi.registro(datos),

      logout: () => set({ token: null, usuario: null, verificando: false }),

      verificar: async () => {
        if (!get().token) {
          set({ usuario: null, verificando: false })
          return
        }
        set({ verificando: true })
        try {
          const usuario = await authApi.yo()
          set({ usuario, verificando: false })
        } catch (e) {
          if (aApiError(e).status === 401) get().logout()
          else set({ verificando: false })
        }
      },

      setUsuario: (usuario) => set({ usuario }),
    }),
    {
      name: CLAVE_STORAGE,
      storage: createJSONStorage(() => localStorage),
      partialize: (estado) => ({ token: estado.token }),
    },
  ),
)

conectarSesion({
  obtenerToken: () => useAuthStore.getState().token,
  alExpirar: () => useAuthStore.getState().logout(),
})

let iniciada = false

export function iniciarSesionGuardada(): void {
  if (iniciada) return
  iniciada = true
  void useAuthStore.getState().verificar()

  window.addEventListener('storage', (e) => {
    if (e.key !== null && e.key !== CLAVE_STORAGE) return
    void useAuthStore.persist.rehydrate()?.then(() => useAuthStore.getState().verificar())
  })
}
