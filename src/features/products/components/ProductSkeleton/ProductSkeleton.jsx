import './ProductSkeleton.css';

const ProductSkeleton = ({ cantidad = 8 }) => {
    return (
        <div className='box-products' role='status'>
            <span className='sr-only'>Cargando productos...</span>
            {Array.from({ length: cantidad }, (_, i) => (
                <div key={i} className='skeleton-card' aria-hidden='true'>
                    <div className='skeleton-bloque skeleton-img'></div>
                    <div className='skeleton-bloque skeleton-linea-corta'></div>
                    <div className='skeleton-bloque skeleton-linea'></div>
                    <div className='skeleton-bloque skeleton-linea-corta'></div>
                </div>
            ))}
        </div>
    );
};

export default ProductSkeleton;
