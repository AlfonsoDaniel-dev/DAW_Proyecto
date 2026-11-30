import { useEffect, useState } from 'react'

/** Tiempo que se muestran los skeletons mientras "carga" una lista. */
export const DEMORA_SKELETON_MS = 1200

/**
 * Devuelve `true` durante `ms` cada vez que cambia `clave` (y al montar).
 * Sirve para mostrar skeletons mientras los datos vienen de prueba; con la API
 * basta con usar el `cargando` real del hook en su lugar.
 */
export function useCargaSimulada(clave: string | number = 'inicio', ms = DEMORA_SKELETON_MS): boolean {
  const actual = String(clave)
  const [lista, setLista] = useState<string | null>(null)

  useEffect(() => {
    const temporizador = setTimeout(() => setLista(actual), ms)
    return () => clearTimeout(temporizador)
  }, [actual, ms])

  return lista !== actual
}
