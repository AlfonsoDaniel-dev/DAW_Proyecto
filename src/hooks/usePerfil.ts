import { useCallback } from 'react';
import { perfilApi } from '../api';
import type { ActualizarPerfil } from '../types';
import { useAccion } from './useAccion';
import { useAuth } from './useAuth';
import { useConsulta } from './useConsulta';

export function usePerfil() {
  const { usuario, setUsuario } = useAuth();
  const { datos, setDatos, ...consulta } = useConsulta(
    (signal) => perfilApi.obtener(signal),
    `perfil:${usuario?.id ?? ''}`,
    usuario !== null,
  );
  const { ejecutar, procesando, error: errorAccion, limpiarError } = useAccion();

  const actualizar = useCallback(
    (cambios: ActualizarPerfil) =>
      ejecutar(async () => {
        const actualizado = await perfilApi.actualizar(cambios);
        setDatos(actualizado);
        setUsuario(actualizado);
        return actualizado;
      }),
    [ejecutar, setDatos, setUsuario],
  );

  return {
    perfil: datos,
    cargando: consulta.cargando,
    error: errorAccion ?? consulta.error,
    procesando,
    limpiarError,
    actualizar,
  };
}
