import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ item }) => {
    const etiqueta =
        item.stock === 0
            ? 'Sin stock'
            : item.stock <= 3
              ? 'Últimas unidades'
              : null;
    return (
        <article
            className={`product-card reveal ${item.stock === 0 ? 'product-card-agotado' : ''}`}>
            <Link to={`/item/${item.id}`} className='card-link'>
                <div className='card-imagen'>
                    {etiqueta && (
                        <span className='card-etiqueta'>{etiqueta}</span>
                    )}
                    <img src={item.img} alt={item.name} className='img-card' />
                    <span className='card-ver' aria-hidden='true'>
                        Ver detalle
                    </span>
                </div>
                <div className='box-description-item'>
                    <p className='text-category'>{item.category}</p>

                    <h3 className='card-tittle'>{item.name}</h3>
                    <span className='card-price'>
                        ${item.price.toLocaleString('es-AR')}
                    </span>
                </div>
            </Link>
        </article>
    );
};

export default ProductCard;
