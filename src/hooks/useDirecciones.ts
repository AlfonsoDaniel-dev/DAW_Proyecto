import { useCallback } from 'react';
import { direccionesApi } from '../api';
import type { DireccionGuardar } from '../types';
import { useAccion } from './useAccion';
import { useAuth } from './useAuth';
import { useConsulta } from './useConsulta';

export function useDirecciones() {
  const { usuario } = useAuth();
  const { datos, recargar, ...consulta } = useConsulta(
    (signal) => direccionesApi.listar(signal),
    `direcciones:${usuario?.id ?? ''}`,
    usuario !== null,
  );
  const { ejecutar, procesando, error: errorAccion, limpiarError } = useAccion();

  const conRecarga = useCallback(
    <R>(operacion: () => Promise<R>) =>
      ejecutar(async () => {
        const resultado = await operacion();
        recargar();
        return resultado;
      }),
    [ejecutar, recargar],
  );

  const crear = useCallback(
    (datos: DireccionGuardar) => conRecarga(() => direccionesApi.crear(datos)),
    [conRecarga],
  );
  const actualizar = useCallback(
    (id: number, datos: DireccionGuardar) => conRecarga(() => direccionesApi.actualizar(id, datos)),
    [conRecarga],
  );
  const eliminar = useCallback(
    (id: number) => conRecarga(() => direccionesApi.eliminar(id)),
    [conRecarga],
  );
  const hacerPredeterminada = useCallback(
    (id: number) => conRecarga(() => direccionesApi.hacerPredeterminada(id)),
    [conRecarga],
  );

  const direcciones = datos ?? [];
  return {
    direcciones,
    predeterminada: direcciones.find((d) => d.esPredeterminada),
    cargando: consulta.cargando,
    error: errorAccion ?? consulta.error,
    procesando,
    limpiarError,
    recargar,
    crear,
    actualizar,
    eliminar,
    hacerPredeterminada,
  };
}
