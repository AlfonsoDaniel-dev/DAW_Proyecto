/**
 * Cuerpo de los errores 400, 401, 404 y 409 que devuelven los controladores.
 * Los 401 del middleware JWT (sin token o token vencido) y los 403 llegan vacíos.
 */
export interface ErrorApi {
  mensaje: string;
}
