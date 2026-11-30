export const formatoPrecio = (valor: number) =>
  valor.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })

export const formatoFecha = (iso: string) =>
  new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' })
