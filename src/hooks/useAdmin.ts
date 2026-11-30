import { useCallback } from 'react';
import { adminApi } from '../api';
import { TRANSICIONES_PEDIDO } from '../types';
import type {
  CategoriaGuardar,
  EstadoPedido,
  FiltroProductos,
  ProductoGuardar,
} from '../types';
import { useAccion } from './useAccion';
import { useAuth } from './useAuth';
import { useConsulta } from './useConsulta';

function useMutacionConRecarga(recargar: () => void) {
  const { ejecutar, procesando, error, limpiarError } = useAccion();
  const mutar = useCallback(
    <R>(operacion: () => Promise<R>) =>
      ejecutar(async () => {
        const resultado = await operacion();
        recargar();
        return resultado;
      }),
    [ejecutar, recargar],
  );
  return { mutar, procesando, error, limpiarError };
}

export function useAdminProductos(filtro: FiltroProductos = {}) {
  const { esAdmin } = useAuth();
  const { categoriaId, buscar } = filtro;
  const { datos, recargar, ...consulta } = useConsulta(
    (signal) => adminApi.productos({ categoriaId, buscar }, signal),
    `admin-productos:${categoriaId ?? ''}:${buscar ?? ''}`,
    esAdmin,
  );
  const { mutar, procesando, error, limpiarError } = useMutacionConRecarga(recargar);

  const crear = useCallback(
    (datos: ProductoGuardar) => mutar(() => adminApi.crearProducto(datos)),
    [mutar],
  );
  const actualizar = useCallback(
    (id: number, datos: ProductoGuardar) => mutar(() => adminApi.actualizarProducto(id, datos)),
    [mutar],
  );
  const activar = useCallback((id: number) => mutar(() => adminApi.activarProducto(id)), [mutar]);
  const desactivar = useCallback(
    (id: number) => mutar(() => adminApi.desactivarProducto(id)),
    [mutar],
  );

  return {
    productos: datos ?? [],
    cargando: consulta.cargando,
    error: error ?? consulta.error,
    procesando,
    limpiarError,
    recargar,
    crear,
    actualizar,
    activar,
    desactivar,
  };
}

export function useAdminCategorias() {
  const { esAdmin } = useAuth();
  const { datos, recargar, ...consulta } = useConsulta(
    (signal) => adminApi.categorias(signal),
    'admin-categorias',
    esAdmin,
  );
  const { mutar, procesando, error, limpiarError } = useMutacionConRecarga(recargar);

  const crear = useCallback(
    (datos: CategoriaGuardar) => mutar(() => adminApi.crearCategoria(datos)),
    [mutar],
  );
  const actualizar = useCallback(
    (id: number, datos: CategoriaGuardar) => mutar(() => adminApi.actualizarCategoria(id, datos)),
    [mutar],
  );
  const activar = useCallback((id: number) => mutar(() => adminApi.activarCategoria(id)), [mutar]);
  const desactivar = useCallback(
    (id: number) => mutar(() => adminApi.desactivarCategoria(id)),
    [mutar],
  );

  return {
    categorias: datos ?? [],
    cargando: consulta.cargando,
    error: error ?? consulta.error,
    procesando,
    limpiarError,
    recargar,
    crear,
    actualizar,
    activar,
    desactivar,
  };
}

export function useAdminPedidos(estado?: EstadoPedido) {
  const { esAdmin } = useAuth();
  const { datos, recargar, ...consulta } = useConsulta(
    (signal) => adminApi.pedidos(estado, signal),
    `admin-pedidos:${estado ?? ''}`,
    esAdmin,
  );
  const { mutar, procesando, error, limpiarError } = useMutacionConRecarga(recargar);

  const cambiarEstado = useCallback(
    (id: number, nuevo: EstadoPedido) => mutar(() => adminApi.cambiarEstado(id, nuevo)),
    [mutar],
  );

  return {
    pedidos: datos ?? [],
    cargando: consulta.cargando,
    error: error ?? consulta.error,
    procesando,
    limpiarError,
    recargar,
    cambiarEstado,
  };
}

export function useAdminPedido(id: number | undefined) {
  const { esAdmin } = useAuth();
  const { datos, setDatos, ...consulta } = useConsulta(
    (signal) => adminApi.pedido(id as number, signal),
    `admin-pedido:${id}`,
    esAdmin && id !== undefined && Number.isFinite(id),
  );
  const { ejecutar, procesando, error: errorAccion, limpiarError } = useAccion();

  const cambiarEstado = useCallback(
    (nuevo: EstadoPedido) =>
      ejecutar(async () => {
        const pedido = await adminApi.cambiarEstado(id as number, nuevo);
        setDatos(pedido);
        return pedido;
      }),
    [ejecutar, setDatos, id],
  );

  return {
    pedido: datos,
    estadosPermitidos: datos ? TRANSICIONES_PEDIDO[datos.estado] : [],
    cargando: consulta.cargando,
    error: errorAccion ?? consulta.error,
    procesando,
    limpiarError,
    recargar: consulta.recargar,
    cambiarEstado,
  };
}

export function useResumen() {
  const { esAdmin } = useAuth();
  const { datos, ...resto } = useConsulta(
    (signal) => adminApi.resumen(signal),
    'admin-resumen',
    esAdmin,
  );
  return { resumen: datos, ...resto };
}
