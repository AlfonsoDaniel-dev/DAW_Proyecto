export const ROLES = ['Cliente', 'Administrador'] as const;
export type Rol = (typeof ROLES)[number];

export interface Usuario {
  id: number;
  nombre: string;
  apellidos: string;
  correo: string;
  telefono: string;
  rol: Rol;
  /** ISO 8601 en UTC. */
  fechaRegistro: string;
}

export interface LoginRespuesta {
  token: string;
  usuario: Usuario;
}

export interface Registro {
  nombre: string;
  apellidos: string;
  correo: string;
  telefono: string;
  contrasena: string;
  confirmarContrasena: string;
}

export interface Login {
  correo: string;
  contrasena: string;
}

export interface ActualizarPerfil {
  nombre: string;
  apellidos: string;
  correo: string;
  telefono: string;
}
