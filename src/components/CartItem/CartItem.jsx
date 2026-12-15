import './CartItem.css';

const CartItem = ({ item, onRemove }) => {
    const subtotal = item.price * item.quantity;
    return (
        <li className='cart-item'>
            <img src={item.img} alt={item.name} className='cart-item-img' />
            <div className='cart-item-info'>
                <h3>{item.name}</h3>
                <p>
                    {item.quantity} × ${item.price.toLocaleString('es-AR')}
                </p>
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
