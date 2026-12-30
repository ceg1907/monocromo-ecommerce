import './CartItem.css';
import '../../../products/components/ItemCount/ItemCount.css';

const CartItem = ({ item, onRemove, onUpdate }) => {
    const subtotal = item.price * item.quantity;
    return (
        <li className='cart-item'>
            <img src={item.img} alt={item.name} className='cart-item-img' />
            <div className='cart-item-info'>
                <h3>{item.name}</h3>
                <p>${item.price.toLocaleString('es-AR')} c/u</p>
                <div className='item-count'>
                    <button
                        type='button'
                        className='count-btn'
                        disabled={item.quantity <= 1}
                        aria-label='Restar una unidad'
                        onClick={() => onUpdate(item.id, item.quantity - 1)}>
                        −
                    </button>
                    <span className='count-number'>{item.quantity}</span>
                    <button
                        type='button'
                        className='count-btn'
                        disabled={item.quantity >= item.stock}
                        aria-label='Sumar una unidad'
                        onClick={() => onUpdate(item.id, item.quantity + 1)}>
                        +
                    </button>
                </div>
            </div>

            <p className='cart-item-subtotal'>
                ${subtotal.toLocaleString('es-AR')}
            </p>
            <button
                type='button'
                className='cart-item-remove'
                onClick={() => onRemove(item.id)}>
                Eliminar
            </button>
        </li>
    );
};

export default CartItem;
