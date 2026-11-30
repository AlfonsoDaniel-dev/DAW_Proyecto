import type { Producto } from '../types/catalogo';
import ProductoCard from './ProductoCard';
import './Catalogo.css';

interface CatalogoProps {
    productos: Producto[];
}

function Catalogo({ productos }: CatalogoProps) {
    return (
        <section className="catalogo">
            <h1>Catálogo de aviones</h1>

            <div className="catalogo-grid">
                {productos.map((producto) => (
                    <ProductoCard key={producto.id} producto={producto} />
                ))}
            </div>

        </section>
    );
}

export default Catalogo;