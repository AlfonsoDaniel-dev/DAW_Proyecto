import { useEffect, useState } from 'react'

export const DEMORA_SKELETON_MS = 1200

export function useCargaSimulada(clave: string | number = 'inicio', ms = DEMORA_SKELETON_MS): boolean {
  const actual = String(clave)
  const [lista, setLista] = useState<string | null>(null)

  useEffect(() => {
    const temporizador = setTimeout(() => setLista(actual), ms)
    return () => clearTimeout(temporizador)
  }, [actual, ms])

  return lista !== actual
}
