import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { Login } from '../types/usuario'
import './Formulario.css'

interface FormLoginProps {
  /** Aquí se conectará el hook de login. */
  onEnviar: (datos: Login) => void
  /** Mensaje de error que venga de la API (credenciales incorrectas, etc.). */
  error?: string
  cargando?: boolean
  /** Para cambiar al modal de registro. */
  onIrARegistro?: () => void
}

function FormLogin({ onEnviar, error, cargando = false, onIrARegistro }: FormLoginProps) {
  const [datos, setDatos] = useState<Login>({ correo: '', contrasena: '' })

  const alCambiar = (e: ChangeEvent<HTMLInputElement>) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  const alEnviar = (e: FormEvent) => {
    e.preventDefault()
    // TODO: aquí se llamará al hook de inicio de sesión
    onEnviar(datos)
  }

  return (
    <form className="formulario" onSubmit={alEnviar}>
      <div className="formulario_campo">
        <label htmlFor="login_correo">Correo</label>
        <input
          id="login_correo"
          name="correo"
          type="email"
          value={datos.correo}
          onChange={alCambiar}
          autoComplete="email"
          required
        />
      </div>

      <div className="formulario_campo">
        <label htmlFor="login_contrasena">Contraseña</label>
        <input
          id="login_contrasena"
          name="contrasena"
          type="password"
          value={datos.contrasena}
          onChange={alCambiar}
          autoComplete="current-password"
          required
        />
      </div>

      {error && <p className="formulario_error">{error}</p>}

      <button type="submit" className="formulario_boton" disabled={cargando}>
        {cargando ? 'Entrando...' : 'Iniciar sesión'}
      </button>

      {onIrARegistro && (
        <p className="formulario_pie">
          ¿No tienes cuenta?{' '}
          <button type="button" className="formulario_enlace" onClick={onIrARegistro}>
            Crear cuenta
          </button>
        </p>
      )}
    </form>
  )
}

export default FormLogin
