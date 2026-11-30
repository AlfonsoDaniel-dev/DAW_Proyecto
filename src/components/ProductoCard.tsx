import type { Producto } from '../types/catalogo';
import './ProductoCard.css';

interface ProductoCardProps {
    producto: Producto;
    onVerDetalles?: (producto: Producto) => void;
    onAgregar?: (producto: Producto) => void;
}

function ProductoCard({ producto, onVerDetalles, onAgregar }: ProductoCardProps) {
    return (
        <article className="producto-card">
            <img className="producto-imagen" src={producto.imagenUrl} alt={producto.nombre} />

            <div className="producto-info">
                <p>{producto.categoriaNombre}</p>
                <h2>{producto.nombre}</h2>
            </div>

            <div className="producto-precio-stock">
                <p>${producto.precio.toFixed(2)}</p>
                <p>Stock: {producto.stock}</p>
            </div>

            <div className="producto-acciones">
            <button onClick={() => onVerDetalles?.(producto)}>Ver detalles</button>
            <button disabled={producto.stock <= 0} onClick={() => onAgregar?.(producto)}>
                {producto.stock > 0 ? "Agregar" : "Agotado"}
            </button>
            </div>
        </article>
    );
}

export default ProductoCard;