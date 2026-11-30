import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { Categoria, ProductoGuardar } from '../types/catalogo'
import './Formulario.css'

interface FormProductoProps {
  /** Si se pasa, el formulario edita ese producto; si no, crea uno nuevo. */
  datosIniciales?: ProductoGuardar
  categorias: Categoria[]
  /** Aquí se conectará el hook de crear / editar producto. */
  onEnviar: (datos: ProductoGuardar) => void
  error?: string
  cargando?: boolean
}

const VACIO: ProductoGuardar = {
  nombre: '',
  descripcion: '',
  precio: 0,
  stock: 0,
  imagenUrl: '',
  categoriaId: 0,
}

function FormProducto({ datosIniciales, categorias, onEnviar, error, cargando = false }: FormProductoProps) {
  const [datos, setDatos] = useState<ProductoGuardar>(datosIniciales ?? VACIO)
  const editando = datosIniciales !== undefined

  const alCambiar = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    const numerico = name === 'precio' || name === 'stock' || name === 'categoriaId'
    setDatos({ ...datos, [name]: numerico ? Number(value) : value })
  }

  const alEnviar = (e: FormEvent) => {
    e.preventDefault()
    // TODO: aquí se llamará al hook de guardar producto
    onEnviar(datos)
  }

  return (
    <form className="formulario" onSubmit={alEnviar}>
      <div className="formulario_campo">
        <label htmlFor="producto_nombre">Nombre</label>
        <input id="producto_nombre" name="nombre" type="text" value={datos.nombre} onChange={alCambiar} required />
      </div>

      <div className="formulario_campo">
        <label htmlFor="producto_descripcion">Descripción</label>
        <textarea
          id="producto_descripcion"
          name="descripcion"
          rows={3}
          value={datos.descripcion}
          onChange={alCambiar}
          required
        />
      </div>

      <div className="formulario_fila">
        <div className="formulario_campo">
          <label htmlFor="producto_precio">Precio (MXN)</label>
          <input
            id="producto_precio"
            name="precio"
            type="number"
            min="0"
            step="0.01"
            value={datos.precio}
            onChange={alCambiar}
            required
          />
        </div>

        <div className="formulario_campo">
          <label htmlFor="producto_stock">Stock</label>
          <input
            id="producto_stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            value={datos.stock}
            onChange={alCambiar}
            required
          />
        </div>
      </div>

      <div className="formulario_campo">
        <label htmlFor="producto_categoria">Categoría</label>
        <select
          id="producto_categoria"
          name="categoriaId"
          value={datos.categoriaId || ''}
          onChange={alCambiar}
          required
        >
          <option value="" disabled>
            Elige una categoría
          </option>
          {categorias.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
              {c.activa ? '' : ' (inactiva)'}
            </option>
          ))}
        </select>
      </div>

      <div className="formulario_campo">
        <label htmlFor="producto_imagen">URL de la imagen</label>
        <input
          id="producto_imagen"
          name="imagenUrl"
          type="url"
          placeholder="https://..."
          value={datos.imagenUrl}
          onChange={alCambiar}
          required
        />
      </div>

      {datos.imagenUrl && <img className="formulario_imagen" src={datos.imagenUrl} alt="Vista previa" />}

      {error && <p className="formulario_error">{error}</p>}

      <button type="submit" className="formulario_boton" disabled={cargando}>
        {cargando ? 'Guardando...' : editando ? 'Guardar cambios' : 'Crear producto'}
      </button>
    </form>
  )
}

export default FormProducto
