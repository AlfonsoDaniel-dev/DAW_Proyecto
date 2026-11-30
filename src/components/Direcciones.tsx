import { useState } from 'react'
import type { Direccion, DireccionGuardar } from '../types/direccion'
import FormDireccion from './FormDireccion'
import './Carrito.css'

interface DireccionesProps {
  direcciones: Direccion[]
  /** id null = crear dirección nueva */
  onGuardar: (id: number | null, datos: DireccionGuardar) => void
  /** Aquí se conectará DELETE /api/direcciones/{id} */
  onEliminar: (id: number) => void
  /** Aquí se conectará PATCH /api/direcciones/{id}/predeterminada */
  onPredeterminada: (id: number) => void
}

/** null = viendo la lista, 'nueva' = creando, Direccion = editando esa */
type Edicion = null | 'nueva' | Direccion

export const formatoDireccion = (d: Direccion) =>
  `${d.calle} ${d.numero}, ${d.colonia}, ${d.ciudad}, ${d.estado}, C.P. ${d.codigoPostal}`

function Direcciones({ direcciones, onGuardar, onEliminar, onPredeterminada }: DireccionesProps) {
  const [edicion, setEdicion] = useState<Edicion>(null)
  const [porEliminar, setPorEliminar] = useState<Direccion | null>(null)

  if (edicion !== null) {
    const datosIniciales: DireccionGuardar | undefined =
      edicion === 'nueva'
        ? undefined
        : {
            calle: edicion.calle,
            numero: edicion.numero,
            colonia: edicion.colonia,
            ciudad: edicion.ciudad,
            estado: edicion.estado,
            codigoPostal: edicion.codigoPostal,
            referencias: edicion.referencias,
          }
    return (
      <FormDireccion
        key={edicion === 'nueva' ? 'nueva' : edicion.id}
        datosIniciales={datosIniciales}
        onEnviar={(datos) => {
          onGuardar(edicion === 'nueva' ? null : edicion.id, datos)
          setEdicion(null)
        }}
        onCancelar={() => setEdicion(null)}
      />
    )
  }

  if (porEliminar) {
    return (
      <div className="carrito">
        <p className="carrito_texto">¿Eliminar la dirección {formatoDireccion(porEliminar)}?</p>
        <div className="carrito_botones">
          <button type="button" className="carrito_secundario" onClick={() => setPorEliminar(null)}>
            Volver
          </button>
          <button
            type="button"
            className="carrito_peligro"
            onClick={() => {
              onEliminar(porEliminar.id)
              setPorEliminar(null)
            }}
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="carrito">
      {direcciones.length === 0 ? (
        <p className="carrito_vacio">Aún no tienes direcciones registradas.</p>
      ) : (
        <ul className="direcciones_lista">
          {direcciones.map((d) => (
            <li key={d.id} className="direccion">
              <div className="direccion_cabecera">
                <p className="direccion_texto">{formatoDireccion(d)}</p>
                {d.esPredeterminada && <span className="direccion_badge">Predeterminada</span>}
              </div>
              {d.referencias && <p className="direccion_referencias">Referencias: {d.referencias}</p>}
              <div className="direccion_acciones">
                <button type="button" onClick={() => setEdicion(d)}>
                  Editar
                </button>
                {!d.esPredeterminada && (
                  <button type="button" onClick={() => onPredeterminada(d.id)}>
                    Marcar como predeterminada
                  </button>
                )}
                <button type="button" className="direccion_eliminar" onClick={() => setPorEliminar(d)}>
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <button type="button" className="carrito_boton" onClick={() => setEdicion('nueva')}>
        + Agregar dirección
      </button>
    </div>
  )
}

export default Direcciones
