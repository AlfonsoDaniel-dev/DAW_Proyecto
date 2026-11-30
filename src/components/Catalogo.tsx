import type { Categoria, Producto } from '../types/catalogo';
import { useCargaSimulada } from '../hooks/useCargaSimulada';
import ProductoCard, { ProductoCardSkeleton } from './ProductoCard';
import './Catalogo.css';

const TARJETAS_SKELETON = 8;

interface CatalogoProps {
    productos: Producto[];
    categorias: Categoria[];
    /** null = todas las categorías */
    categoriaId: number | null;
    onCategoria: (id: number | null) => void;
    onVerDetalles?: (producto: Producto) => void;
    onAgregar?: (producto: Producto) => void;
    /** Carga real (con la API). Mientras tanto se simula una de 1200 ms. */
    cargando?: boolean;
}

function Catalogo({ productos, categorias, categoriaId, onCategoria, onVerDetalles, onAgregar, cargando = false }: CatalogoProps) {
    // Skeletons al entrar y al cambiar de categoría
    const cargandoSimulado = useCargaSimulada(categoriaId ?? 'todas');
    const mostrarSkeleton = cargando || cargandoSimulado;

    return (
        <section className="catalogo vista">
            <h1>Catálogo de aviones</h1>

            <div className="catalogo-filtros" role="group" aria-label="Filtrar por categoría">
                <button
                    type="button"
                    className={`catalogo-filtro ${categoriaId === null ? 'catalogo-filtro--activo' : ''}`}
                    aria-pressed={categoriaId === null}
                    onClick={() => onCategoria(null)}
                >
                    Todas
                </button>
                {categorias.map((categoria) => (
                    <button
                        type="button"
                        key={categoria.id}
                        className={`catalogo-filtro ${categoriaId === categoria.id ? 'catalogo-filtro--activo' : ''}`}
                        aria-pressed={categoriaId === categoria.id}
                        onClick={() => onCategoria(categoria.id)}
                    >
                        {categoria.nombre}
                    </button>
                ))}
            </div>

            {mostrarSkeleton ? (
                <div className="catalogo-grid" aria-busy="true">
                    <span className="solo_lector" role="status">Cargando aviones…</span>
                    {Array.from({ length: TARJETAS_SKELETON }, (_, i) => (
                        <ProductoCardSkeleton key={i} />
                    ))}
                </div>
            ) : productos.length === 0 ? (
                <p className="catalogo-vacio">No se encontraron aviones.</p>
            ) : (
                <div className="catalogo-grid">
                    {productos.map((producto, i) => (
                        <ProductoCard
                            key={producto.id}
                            indice={i}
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
