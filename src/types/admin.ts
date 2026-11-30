import type { Producto } from './catalogo';

export interface Resumen {
  totalPedidos: number;
  ventasTotales: number;
  productosPocoStock: Producto[];
}
