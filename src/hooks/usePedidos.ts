import { useCallback } from 'react';
import { pedidosApi } from '../api';
import type { Checkout } from '../types';
import { useAccion } from './useAccion';
import { useAuth } from './useAuth';
import { useCarrito } from './useCarrito';
import { useConsulta } from './useConsulta';

export function usePedidos() {
  const { usuario } = useAuth();
  const { datos, setDatos, ...consulta } = useConsulta(
    (signal) => pedidosApi.listar(signal),
    `pedidos:${usuario?.id ?? ''}`,
    usuario !== null,
  );
  const { ejecutar, procesando, error: errorAccion } = useAccion();

  const cancelar = useCallback(
    (id: number) =>
      ejecutar(async () => {
        const cancelado = await pedidosApi.cancelar(id);
        setDatos((datos ?? []).map((p) => (p.id === id ? cancelado : p)));
        return cancelado;
      }),
    [ejecutar, setDatos, datos],
  );

  return {
    pedidos: datos ?? [],
    cargando: consulta.cargando,
    error: errorAccion ?? consulta.error,
    procesando,
    recargar: consulta.recargar,
    cancelar,
  };
}

export function usePedido(id: number | undefined) {
  const { usuario } = useAuth();
  const { datos, setDatos, ...consulta } = useConsulta(
    (signal) => pedidosApi.obtener(id as number, signal),
    `pedido:${usuario?.id ?? ''}:${id}`,
    usuario !== null && id !== undefined && Number.isFinite(id),
  );
  const { ejecutar, procesando, error: errorAccion } = useAccion();

  const cancelar = useCallback(
    () =>
      ejecutar(async () => {
        const pedido = await pedidosApi.cancelar(id as number);
        setDatos(pedido);
        return pedido;
      }),
    [ejecutar, setDatos, id],
  );

  return {
    pedido: datos,
    puedeCancelar: datos?.estado === 'Pendiente',
    cargando: consulta.cargando,
    error: errorAccion ?? consulta.error,
    procesando,
    recargar: consulta.recargar,
    cancelar,
  };
}

export function useCheckout() {
  const { recargar: recargarCarrito } = useCarrito();
  const { ejecutar, procesando, error, limpiarError } = useAccion();

  const confirmar = useCallback(
    (datos: Checkout) =>
      ejecutar(async () => {
        try {
          return await pedidosApi.crear(datos);
        } finally {
          recargarCarrito();
        }
      }),
    [ejecutar, recargarCarrito],
  );

  return { confirmar, procesando, error, limpiarError };
}
