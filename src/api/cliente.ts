import type { ErrorApi } from '../types';

export const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:5084/api';

export interface ConexionSesion {
  obtenerToken: () => string | null;
  alExpirar: () => void;
}

let sesion: ConexionSesion = { obtenerToken: () => null, alExpirar: () => {} };

export function conectarSesion(conexion: ConexionSesion): void {
  sesion = conexion;
}

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, mensaje: string) {
    super(mensaje);
    this.name = 'ApiError';
    this.status = status;
  }
}

const MENSAJES_POR_DEFECTO: Record<number, string> = {
  401: 'Tu sesión expiró. Inicia sesión de nuevo.',
  403: 'No tienes permiso para realizar esta acción.',
  404: 'No encontrado.',
};

type Metodo = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface OpcionesPeticion {
  metodo?: Metodo;
  cuerpo?: unknown;
  auth?: boolean;
  signal?: AbortSignal;
}

export async function peticion<T>(
  ruta: string,
  { metodo = 'GET', cuerpo, auth = true, signal }: OpcionesPeticion = {},
): Promise<T> {
  const headers: Record<string, string> = {};
  if (cuerpo !== undefined) headers['Content-Type'] = 'application/json';
  const token = auth ? sesion.obtenerToken() : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  let respuesta: Response;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      method: metodo,
      headers,
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
      signal,
    });
  } catch (e) {
    if (esCancelacion(e)) throw e;
    throw new ApiError(0, 'No se pudo conectar con el servidor.');
  }

  if (!respuesta.ok) {
    if (respuesta.status === 401 && token) sesion.alExpirar();
    throw new ApiError(respuesta.status, await leerMensaje(respuesta));
  }

  const texto = await respuesta.text();
  return (texto ? JSON.parse(texto) : undefined) as T;
}

export function query(params: Record<string, string | number | undefined | null>): string {
  const busqueda = new URLSearchParams();
  for (const [clave, valor] of Object.entries(params)) {
    if (valor !== undefined && valor !== null && valor !== '') busqueda.set(clave, String(valor));
  }
  const texto = busqueda.toString();
  return texto ? `?${texto}` : '';
}

export function esCancelacion(e: unknown): boolean {
  return e instanceof DOMException && e.name === 'AbortError';
}

export function aApiError(e: unknown): ApiError {
  if (e instanceof ApiError) return e;
  return new ApiError(0, e instanceof Error ? e.message : 'Ocurrió un error inesperado.');
}

async function leerMensaje(respuesta: Response): Promise<string> {
  const porDefecto = MENSAJES_POR_DEFECTO[respuesta.status] ?? 'Ocurrió un error inesperado.';
  try {
    const datos = (await respuesta.json()) as Partial<ErrorApi>;
    return datos.mensaje || porDefecto;
  } catch {
    return porDefecto;
  }
}
