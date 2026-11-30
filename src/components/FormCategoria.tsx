import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { CategoriaGuardar } from '../types/catalogo'
import './Formulario.css'

interface FormCategoriaProps {
  /** Si se pasa, edita esa categoría; si no, crea una nueva. */
  datosIniciales?: CategoriaGuardar
  /** Aquí se conectará el hook de crear / editar categoría. */
  onEnviar: (datos: CategoriaGuardar) => void
  error?: string
  cargando?: boolean
}

function FormCategoria({ datosIniciales, onEnviar, error, cargando = false }: FormCategoriaProps) {
  const [datos, setDatos] = useState<CategoriaGuardar>(datosIniciales ?? { nombre: '', descripcion: '' })
  const editando = datosIniciales !== undefined

  const alCambiar = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  const alEnviar = (e: FormEvent) => {
    e.preventDefault()
    // TODO: aquí se llamará al hook de guardar categoría
    onEnviar(datos)
  }

  return (
    <form className="formulario" onSubmit={alEnviar}>
      <div className="formulario_campo">
        <label htmlFor="categoria_nombre">Nombre</label>
        <input id="categoria_nombre" name="nombre" type="text" value={datos.nombre} onChange={alCambiar} required />
      </div>

      <div className="formulario_campo">
        <label htmlFor="categoria_descripcion">Descripción</label>
        <textarea
          id="categoria_descripcion"
          name="descripcion"
          rows={3}
          value={datos.descripcion}
          onChange={alCambiar}
        />
      </div>

      {error && <p className="formulario_error">{error}</p>}

      <button type="submit" className="formulario_boton" disabled={cargando}>
        {cargando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Crear categoría'}
      </button>
    </form>
  )
}

export default FormCategoria
