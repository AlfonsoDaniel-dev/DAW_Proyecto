export interface Direccion {
  id: number;
  calle: string;
  numero: string;
  colonia: string;
  ciudad: string;
  estado: string;
  codigoPostal: string;
  referencias: string | null;
  esPredeterminada: boolean;
}

export interface DireccionGuardar {
  calle: string;
  numero: string;
  colonia: string;
  ciudad: string;
  estado: string;
  codigoPostal: string;
  referencias?: string | null;
}
