import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { DireccionGuardar } from '../types/direccion'
import './Formulario.css'

interface FormDireccionProps {
  /** Si se pasa, edita esa dirección; si no, crea una nueva. */
  datosIniciales?: DireccionGuardar
  /** Aquí se conectará POST / PUT /api/direcciones */
  onEnviar: (datos: DireccionGuardar) => void
  onCancelar: () => void
  error?: string
  cargando?: boolean
}

const VACIO: DireccionGuardar = {
  calle: '',
  numero: '',
  colonia: '',
  ciudad: '',
  estado: '',
  codigoPostal: '',
  referencias: '',
}

function FormDireccion({ datosIniciales, onEnviar, onCancelar, error, cargando = false }: FormDireccionProps) {
  const [datos, setDatos] = useState<DireccionGuardar>(datosIniciales ?? VACIO)

  const alCambiar = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  const alEnviar = (e: FormEvent) => {
    e.preventDefault()
    // TODO: aquí se llamará al hook de guardar dirección
    onEnviar({ ...datos, referencias: datos.referencias?.trim() || null })
  }

  return (
    <form className="formulario" onSubmit={alEnviar}>
      <div className="formulario_fila">
        <div className="formulario_campo formulario_campo--ancho">
          <label htmlFor="dir_calle">Calle</label>
          <input id="dir_calle" name="calle" value={datos.calle} onChange={alCambiar} maxLength={150} required />
        </div>
        <div className="formulario_campo">
          <label htmlFor="dir_numero">Número</label>
          <input id="dir_numero" name="numero" value={datos.numero} onChange={alCambiar} maxLength={20} required />
        </div>
      </div>

      <div className="formulario_campo">
        <label htmlFor="dir_colonia">Colonia</label>
        <input id="dir_colonia" name="colonia" value={datos.colonia} onChange={alCambiar} maxLength={100} required />
      </div>

      <div className="formulario_fila">
        <div className="formulario_campo">
          <label htmlFor="dir_ciudad">Ciudad</label>
          <input id="dir_ciudad" name="ciudad" value={datos.ciudad} onChange={alCambiar} maxLength={100} required />
        </div>
        <div className="formulario_campo">
          <label htmlFor="dir_estado">Estado</label>
          <input id="dir_estado" name="estado" value={datos.estado} onChange={alCambiar} maxLength={100} required />
        </div>
      </div>

      <div className="formulario_campo">
        <label htmlFor="dir_cp">Código postal</label>
        <input
          id="dir_cp"
          name="codigoPostal"
          value={datos.codigoPostal}
          onChange={alCambiar}
          inputMode="numeric"
          pattern="[0-9]{5}"
          maxLength={5}
          title="5 dígitos"
          required
        />
      </div>

      <div className="formulario_campo">
        <label htmlFor="dir_referencias">Referencias (opcional)</label>
        <textarea
          id="dir_referencias"
          name="referencias"
          rows={2}
          value={datos.referencias ?? ''}
          onChange={alCambiar}
          maxLength={300}
        />
      </div>

      {error && <p className="formulario_error">{error}</p>}

      <button type="submit" className="formulario_boton" disabled={cargando}>
        {cargando ? 'Guardando...' : datosIniciales ? 'Guardar cambios' : 'Agregar dirección'}
      </button>
      <p className="formulario_pie">
        <button type="button" className="formulario_enlace" onClick={onCancelar}>
          Volver
        </button>
      </p>
    </form>
  )
}

export default FormDireccion
