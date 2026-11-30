import type { Categoria, Producto } from '../types/catalogo';
import ProductoCard from './ProductoCard';
import './Catalogo.css';

interface CatalogoProps {
    productos: Producto[];
    categorias: Categoria[];
    /** null = todas las categorías */
    categoriaId: number | null;
    onCategoria: (id: number | null) => void;
    onVerDetalles?: (producto: Producto) => void;
    onAgregar?: (producto: Producto) => void;
}

function Catalogo({ productos, categorias, categoriaId, onCategoria, onVerDetalles, onAgregar }: CatalogoProps) {
    return (
        <section className="catalogo">
            <h1>Catálogo de aviones</h1>

            <div className="catalogo-filtros">
                <button
                    type="button"
                    className={`catalogo-filtro ${categoriaId === null ? 'catalogo-filtro--activo' : ''}`}
                    onClick={() => onCategoria(null)}
                >
                    Todas
                </button>
                {categorias.map((categoria) => (
                    <button
                        type="button"
                        key={categoria.id}
                        className={`catalogo-filtro ${categoriaId === categoria.id ? 'catalogo-filtro--activo' : ''}`}
                        onClick={() => onCategoria(categoria.id)}
                    >
                        {categoria.nombre}
                    </button>
                ))}
            </div>

            {productos.length === 0 ? (
                <p className="catalogo-vacio">No se encontraron aviones.</p>
            ) : (
                <div className="catalogo-grid">
                    {productos.map((producto) => (
                        <ProductoCard
                            key={producto.id}
                            producto={producto}
                            onVerDetalles={onVerDetalles}
                            onAgregar={onAgregar}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Catalogo;
