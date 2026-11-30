import { useCallback, useState } from 'react';
import { aApiError, type ApiError } from '../api';

export interface Accion {
  ejecutar: <R>(operacion: () => Promise<R>) => Promise<R>;
  procesando: boolean;
  error: ApiError | null;
  limpiarError: () => void;
}

export function useAccion(): Accion {
  const [pendientes, setPendientes] = useState(0);
  const [error, setError] = useState<ApiError | null>(null);

  const ejecutar = useCallback(async <R>(operacion: () => Promise<R>): Promise<R> => {
    setPendientes((n) => n + 1);
    setError(null);
    try {
      return await operacion();
    } catch (e) {
      const apiError = aApiError(e);
      setError(apiError);
      throw apiError;
    } finally {
      setPendientes((n) => n - 1);
    }
  }, []);

  const limpiarError = useCallback(() => setError(null), []);

  return { ejecutar, procesando: pendientes > 0, error, limpiarError };
}
