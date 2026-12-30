import { useCart } from '../../../cart/context/CartContext';
import ItemCount from '../ItemCount/ItemCount';
import './ItemDetail.css';

const ItemDetail = ({ product }) => {
    const { addItem } = useCart();

    const handleAdd = (count) => {
        addItem(product, count);
    };
    return (
        <article className='detail-product row g-5 align-items-start'>
            <div className='col-md-6 reveal'>
                <img
                    src={product.img}
                    alt={product.name}
                    className='detail-img'
                />
            </div>

            <div className='detail-info col-md-6 reveal'>
                <span className='detail-category'>{product.category}</span>
                <h2 className='detail-title'>{product.name}</h2>
                <p className='detail-price'>
                    ${product.price.toLocaleString('es-AR')}
                </p>
                <p className='detail-description'>{product.description}</p>
                {product.stock > 0 ? (
                    <>
                        <ItemCount stock={product.stock} onAdd={handleAdd} />
                        <p className='detail-stock'>
                            Stock disponible: {product.stock} unidades
                        </p>
                    </>
                ) : (
                    <p className='detail-sin-stock'>
                        Este producto no tiene stock por ahora.
                    </p>
                )}
            </div>
        </article>
    );
};

export default ItemDetail;
