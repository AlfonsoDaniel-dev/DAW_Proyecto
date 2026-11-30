import { catalogoApi } from '../api';
import type { FiltroProductos } from '../types';
import { useConsulta } from './useConsulta';

export function useCategorias() {
  const { datos, ...resto } = useConsulta((signal) => catalogoApi.categorias(signal), 'categorias');
  return { categorias: datos ?? [], ...resto };
}

export function useProductos(filtro: FiltroProductos = {}) {
  const { categoriaId, buscar } = filtro;
  const { datos, ...resto } = useConsulta(
    (signal) => catalogoApi.productos({ categoriaId, buscar }, signal),
    `productos:${categoriaId ?? ''}:${buscar ?? ''}`,
  );
  return { productos: datos ?? [], ...resto };
}

export function useProducto(id: number | undefined) {
  const { datos, ...resto } = useConsulta(
    (signal) => catalogoApi.producto(id as number, signal),
    `producto:${id}`,
    id !== undefined && Number.isFinite(id),
  );
  return { producto: datos, ...resto };
}
