import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { Registro } from '../types/usuario'
import './Formulario.css'

interface FormRegistroProps {
  /** Aquí se conectará el hook de registro. */
  onEnviar: (datos: Registro) => void
  /** Mensaje de error que venga de la API (correo ya registrado, etc.). */
  error?: string
  cargando?: boolean
  /** Para cambiar al modal de inicio de sesión. */
  onIrALogin?: () => void
}

function FormRegistro({ onEnviar, error, cargando = false, onIrALogin }: FormRegistroProps) {
  const [datos, setDatos] = useState<Registro>({
    nombre: '',
    apellidos: '',
    correo: '',
    telefono: '',
    contrasena: '',
    confirmarContrasena: '',
  })
  const [errorLocal, setErrorLocal] = useState('')

  const alCambiar = (e: ChangeEvent<HTMLInputElement>) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
    setErrorLocal('')
  }

  const alEnviar = (e: FormEvent) => {
    e.preventDefault()

    if (datos.contrasena !== datos.confirmarContrasena) {
      setErrorLocal('Las contraseñas no coinciden')
      return
    }

    // TODO: aquí se llamará al hook de registro
    onEnviar(datos)
  }

  const mensajeError = errorLocal || error

  return (
    <form className="formulario" onSubmit={alEnviar}>
      <div className="formulario_fila">
        <div className="formulario_campo">
          <label htmlFor="registro_nombre">Nombre</label>
          <input
            id="registro_nombre"
            name="nombre"
            type="text"
            value={datos.nombre}
            onChange={alCambiar}
            autoComplete="given-name"
            required
          />
        </div>

        <div className="formulario_campo">
          <label htmlFor="registro_apellidos">Apellidos</label>
          <input
            id="registro_apellidos"
            name="apellidos"
            type="text"
            value={datos.apellidos}
            onChange={alCambiar}
            autoComplete="family-name"
            required
          />
        </div>
      </div>

      <div className="formulario_campo">
        <label htmlFor="registro_correo">Correo</label>
        <input
          id="registro_correo"
          name="correo"
          type="email"
          value={datos.correo}
          onChange={alCambiar}
          autoComplete="email"
          required
        />
      </div>

      <div className="formulario_campo">
        <label htmlFor="registro_telefono">Teléfono</label>
        <input
          id="registro_telefono"
          name="telefono"
          type="tel"
          value={datos.telefono}
          onChange={alCambiar}
          autoComplete="tel"
          required
        />
      </div>

      <div className="formulario_campo">
        <label htmlFor="registro_contrasena">Contraseña</label>
        <input
          id="registro_contrasena"
          name="contrasena"
          type="password"
          value={datos.contrasena}
          onChange={alCambiar}
          autoComplete="new-password"
          required
        />
      </div>

      <div className="formulario_campo">
        <label htmlFor="registro_confirmar">Repetir contraseña</label>
        <input
          id="registro_confirmar"
          name="confirmarContrasena"
          type="password"
          value={datos.confirmarContrasena}
          onChange={alCambiar}
          autoComplete="new-password"
          required
        />
      </div>

      {mensajeError && <p className="formulario_error">{mensajeError}</p>}

      <button type="submit" className="formulario_boton" disabled={cargando}>
        {cargando ? 'Creando cuenta...' : 'Crear cuenta'}
      </button>

      {onIrALogin && (
        <p className="formulario_pie">
          ¿Ya tienes cuenta?{' '}
          <button type="button" className="formulario_enlace" onClick={onIrALogin}>
            Iniciar sesión
          </button>
        </p>
      )}
    </form>
  )
}

export default FormRegistro
