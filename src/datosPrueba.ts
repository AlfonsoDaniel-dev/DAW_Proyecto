import type { Pedido } from './types/pedido'
import type { Categoria, Producto } from './types/catalogo'
import type { Direccion } from './types/direccion'

// TODO: borrar cuando los datos vengan de la API
export const pedidosPrueba: Pedido[] = [
  {
    id: 101,
    usuarioId: 1,
    fecha: '2026-11-28T18:30:00Z',
    estado: 'Pendiente',
    metodoPago: 'Tarjeta',
    direccionEnvio: 'Av. Reforma 123, Col. Centro, CDMX, 06000',
    subtotal: 1220,
    costoEnvio: 0,
    total: 1220,
    detalles: [
      { productoId: 1, nombreProducto: 'ZuñiFly 777', precioUnitario: 420, cantidad: 1, subtotal: 420 },
      { productoId: 2, nombreProducto: 'LuisMi Flyer', precioUnitario: 800, cantidad: 1, subtotal: 800 },
    ],
  },
  {
    id: 98,
    usuarioId: 1,
    fecha: '2026-11-20T15:10:00Z',
    estado: 'Enviado',
    metodoPago: 'Transferencia',
    direccionEnvio: 'Calle Hidalgo 45, Guadalajara, Jal., 44100',
    subtotal: 840,
    costoEnvio: 99,
    total: 939,
    detalles: [
      { productoId: 3, nombreProducto: 'TurboPlane 3000', precioUnitario: 420, cantidad: 2, subtotal: 840 },
    ],
  },
  {
    id: 85,
    usuarioId: 1,
    fecha: '2026-10-02T12:00:00Z',
    estado: 'Entregado',
    metodoPago: 'ContraEntrega',
    direccionEnvio: 'Av. Reforma 123, Col. Centro, CDMX, 06000',
    subtotal: 420,
    costoEnvio: 99,
    total: 519,
    detalles: [
      { productoId: 1, nombreProducto: 'ZuñiFly 777', precioUnitario: 420, cantidad: 1, subtotal: 420 },
    ],
  },
]

// TODO: reemplazar por las categorías de la API
export const categoriasPrueba: Categoria[] = [
  { id: 5, nombre: 'Aviones de Carga', descripcion: '', activa: true },
  { id: 6, nombre: 'Aviones Comerciales', descripcion: '', activa: true },
  { id: 7, nombre: 'Avionetas', descripcion: '', activa: true },
  { id: 8, nombre: 'Helicópteros', descripcion: '', activa: true },
]
export const productosPrueba: Producto[] = [{
  id: 1,
  nombre: "ZuñiFly 777",
  descripcion: "Avioneta anfibia bla bla bla",
  precio: 420,
  stock: 10,
  imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
  activo: true,
  categoriaId: 7,
  categoriaNombre: "Avionetas"
},
{
  id: 2,
  nombre: "LuisMi Flyer",
  descripcion: "Avion Comercial de Pasajeros",
  precio: 800,
  stock: 0,
  imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
  activo: true,
  categoriaId: 6,
  categoriaNombre: "Aviones Comerciales"
},
{
  id: 3,
  nombre: "TurboPlane 3000",
  descripcion: "Avion de carga de alta velocidad",
  precio: 420,
  stock: 5,
  imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
  activo: true,
  categoriaId: 5,
  categoriaNombre: "Aviones de Carga"
},
{
  id: 4,
  nombre: "TurboPlane 3000",
  descripcion: "Avion de carga de alta velocidad",
  precio: 420,
  stock: 5,
  imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
  activo: true,
  categoriaId: 5,
  categoriaNombre: "Aviones de Carga"
},
{
  id: 4,
  nombre: "TurboPlane 3000",
  descripcion: "Avion de carga de alta velocidad",
  precio: 420,
  stock: 5,
  imagenUrl: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Air_india_b747-400_vt-esn_arp.jpg?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original",
  activo: true,
  categoriaId: 5,
  categoriaNombre: "Aviones de Carga"
}
];

// TODO: borrar cuando las direcciones vengan de la API
export const direccionesPrueba: Direccion[] = [
  {
    id: 1,
    calle: 'Av. Reforma',
    numero: '123',
    colonia: 'Centro',
    ciudad: 'Ciudad de México',
    estado: 'CDMX',
    codigoPostal: '06000',
    referencias: 'Edificio gris, timbre 4B',
    esPredeterminada: true,
  },
  {
    id: 2,
    calle: 'Calle Hidalgo',
    numero: '45',
    colonia: 'Americana',
    ciudad: 'Guadalajara',
    estado: 'Jalisco',
    codigoPostal: '44100',
    referencias: null,
    esPredeterminada: false,
  },
]
