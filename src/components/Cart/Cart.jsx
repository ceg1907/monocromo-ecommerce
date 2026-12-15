import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../CartItem/CartItem';

const Cart = () => {
    const { cart, removeItem } = useCart();
    return (
        <>
            {cart.length === 0 && (
                <main className='box-main'>
                    <h1>Tu carrito está vacío</h1>
                    <p>
                        Todavía no elegiste ninguna prenda. ¡Mirá la colección!
                    </p>
                    <Link to='/' className='btn-volver'>
                        Volver al catálogo
                    </Link>
                </main>
            )}
            {cart.length > 0 && (
                <main className='box-main'>
                    <h1>Tu carrito</h1>
                    <ul className='cart-lista'>
                        {cart.map((item) => (
                            <CartItem
                                key={item.id}
                                item={item}
                                onRemove={removeItem}
                            />
                        ))}
                    </ul>
                </main>
            )}
        </>
    );
};

export default Cart;
