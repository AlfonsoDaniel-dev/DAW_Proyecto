import type { CSSProperties } from 'react';
import type { Producto } from '../types/catalogo';
import './ProductoCard.css';

interface ProductoCardProps {
    producto: Producto;
    /** Posición en la lista, para escalonar la entrada. */
    indice?: number;
    onVerDetalles?: (producto: Producto) => void;
    onAgregar?: (producto: Producto) => void;
}

function ProductoCard({ producto, indice = 0, onVerDetalles, onAgregar }: ProductoCardProps) {
    const agotado = producto.stock <= 0;

    return (
        <article
            className="producto-card"
            style={{ '--i': Math.min(indice, 8) } as CSSProperties}
        >
            <button
                type="button"
                className="producto-imagen-marco"
                onClick={() => onVerDetalles?.(producto)}
                aria-label={`Ver detalles de ${producto.nombre}`}
            >
                <img className="producto-imagen" src={producto.imagenUrl} alt={producto.nombre} loading="lazy" />
            </button>

            <div className="producto-info">
                <p>{producto.categoriaNombre}</p>
                <h2>{producto.nombre}</h2>
            </div>

            <div className="producto-precio-stock">
                <p>${producto.precio.toFixed(2)}</p>
                <p className={agotado ? 'producto-stock--agotado' : undefined}>
                    {agotado ? 'Sin stock' : `Stock: ${producto.stock}`}
                </p>
            </div>

            <div className="producto-acciones">
                <button type="button" onClick={() => onVerDetalles?.(producto)}>
                    Ver detalles
                </button>
                <button type="button" disabled={agotado} onClick={() => onAgregar?.(producto)}>
                    {agotado ? 'Agotado' : 'Agregar'}
                </button>
            </div>
        </article>
    );
}

/** Tarjeta de carga con la misma forma que ProductoCard. */
export function ProductoCardSkeleton() {
    return (
        <div className="producto-card producto-card--skeleton" aria-hidden="true">
            <div className="producto-imagen-marco skeleton" />
            <div className="producto-info">
                <div className="skeleton" style={{ width: '40%', height: 12, marginBottom: 10 }} />
                <div className="skeleton" style={{ width: '75%', height: 20 }} />
            </div>
            <div className="producto-precio-stock">
                <div className="skeleton" style={{ width: 90, height: 22 }} />
                <div className="skeleton" style={{ width: 56, height: 12 }} />
            </div>
            <div className="producto-acciones">
                <div className="skeleton producto-skeleton-boton" />
                <div className="skeleton producto-skeleton-boton" />
            </div>
        </div>
    );
}

export default ProductoCard;
