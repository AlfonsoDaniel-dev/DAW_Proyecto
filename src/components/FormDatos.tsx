import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { ActualizarPerfil } from '../types/usuario'
import './Formulario.css'

interface FormDatosProps {
  /** Datos actuales del usuario. Se muestran como referencia. */
  datosIniciales: ActualizarPerfil
  /** Aquí se conectará el hook de actualizar perfil. */
  onEnviar: (datos: ActualizarPerfil) => void
  /** Mensaje de error que venga de la API. */
  error?: string
  cargando?: boolean
  /** Abre el modal de direcciones. */
  onAdministrarDirecciones?: () => void
}

type Campo = {
  nombre: keyof ActualizarPerfil
  etiqueta: string
  tipo: string
  autoComplete: string
}

const CAMPOS: Campo[] = [
  { nombre: 'nombre', etiqueta: 'Nombre', tipo: 'text', autoComplete: 'given-name' },
  { nombre: 'apellidos', etiqueta: 'Apellidos', tipo: 'text', autoComplete: 'family-name' },
  { nombre: 'correo', etiqueta: 'Correo', tipo: 'email', autoComplete: 'email' },
  { nombre: 'telefono', etiqueta: 'Teléfono', tipo: 'tel', autoComplete: 'tel' },
]

const VACIO: ActualizarPerfil = { nombre: '', apellidos: '', correo: '', telefono: '' }

function FormDatos({
  datosIniciales,
  onEnviar,
  error,
  cargando = false,
  onAdministrarDirecciones,
}: FormDatosProps) {
  // Solo guarda lo que el usuario quiere cambiar. Vacío = no cambiar.
  const [nuevos, setNuevos] = useState<ActualizarPerfil>(VACIO)

  const alCambiar = (e: ChangeEvent<HTMLInputElement>) => {
    setNuevos({ ...nuevos, [e.target.name]: e.target.value })
  }

  const hayCambios = CAMPOS.some(({ nombre }) => nuevos[nombre].trim() !== '')

  const alEnviar = (e: FormEvent) => {
    e.preventDefault()

    // Los campos vacíos conservan el valor actual
    const datos: ActualizarPerfil = {
      nombre: nuevos.nombre.trim() || datosIniciales.nombre,
      apellidos: nuevos.apellidos.trim() || datosIniciales.apellidos,
      correo: nuevos.correo.trim() || datosIniciales.correo,
      telefono: nuevos.telefono.trim() || datosIniciales.telefono,
    }

    // TODO: aquí se llamará al hook de actualización de datos personales
    onEnviar(datos)
  }

  return (
    <form className="formulario" onSubmit={alEnviar}>
      {CAMPOS.map(({ nombre, etiqueta, tipo, autoComplete }) => (
        <div className="formulario_campo" key={nombre}>
          <label htmlFor={`datos_${nombre}`}>{etiqueta}</label>

          <p className="formulario_actual">
            <span>Actual:</span> {datosIniciales[nombre] || '—'}
          </p>

          <input
            id={`datos_${nombre}`}
            name={nombre}
            type={tipo}
            value={nuevos[nombre]}
            onChange={alCambiar}
            placeholder={datosIniciales[nombre]}
            autoComplete={autoComplete}
          />
        </div>
      ))}

      {error && <p className="formulario_error">{error}</p>}

      <button
        type="submit"
        className="formulario_boton"
        disabled={cargando || !hayCambios}
      >
        {cargando ? 'Guardando...' : 'Guardar cambios'}
      </button>

      {onAdministrarDirecciones && (
        <p className="formulario_pie">
          <button type="button" className="formulario_enlace" onClick={onAdministrarDirecciones}>
            Administrar mis direcciones
          </button>
        </p>
      )}
    </form>
  )
}

export default FormDatos
