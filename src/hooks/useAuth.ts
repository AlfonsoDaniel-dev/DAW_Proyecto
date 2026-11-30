import { useShallow } from 'zustand/react/shallow'
import { useAuthStore } from '../stores/authStore'

export function useAuth() {
  const sesion = useAuthStore(
    useShallow((s) => ({
      usuario: s.usuario,
      token: s.token,
      verificando: s.verificando,
      login: s.login,
      registro: s.registro,
      logout: s.logout,
      setUsuario: s.setUsuario,
    })),
  )

  return {
    ...sesion,
    autenticado: sesion.usuario !== null,
    esAdmin: sesion.usuario?.rol === 'Administrador',
  }
}
