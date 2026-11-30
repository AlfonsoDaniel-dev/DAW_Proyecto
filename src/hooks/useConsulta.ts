import { useCallback, useEffect, useRef, useState } from 'react';
import { aApiError, esCancelacion, type ApiError } from '../api';

export interface Consulta<T> {
  datos: T | undefined;
  error: ApiError | null;
  cargando: boolean;
  recargar: () => void;
  setDatos: (datos: T) => void;
}

interface Estado<T> {
  clave: string;
  version: number;
  datos: T | undefined;
  error: ApiError | null;
}

export function useConsulta<T>(
  consultar: (signal: AbortSignal) => Promise<T>,
  clave: string,
  habilitada = true,
): Consulta<T> {
  const [version, setVersion] = useState(0);
  const [estado, setEstado] = useState<Estado<T> | null>(null);
  const consultarRef = useRef(consultar);

  useEffect(() => {
    consultarRef.current = consultar;
  });

  useEffect(() => {
    if (!habilitada) return;
    const control = new AbortController();
    consultarRef.current(control.signal).then(
      (datos) => setEstado({ clave, version, datos, error: null }),
      (e: unknown) => {
        if (esCancelacion(e)) return;
        setEstado((previo) => ({
          clave,
          version,
          datos: previo?.clave === clave ? previo.datos : undefined,
          error: aApiError(e),
        }));
      },
    );
    return () => control.abort();
  }, [clave, version, habilitada]);

  const recargar = useCallback(() => setVersion((v) => v + 1), []);
  const setDatos = useCallback(
    (datos: T) => setEstado((previo) => (previo ? { ...previo, datos, error: null } : previo)),
    [],
  );

  const mismaClave = habilitada && estado !== null && estado.clave === clave;
  return {
    datos: mismaClave ? estado.datos : undefined,
    error: mismaClave ? estado.error : null,
    cargando: habilitada && !(mismaClave && estado.version === version),
    recargar,
    setDatos,
  };
}
