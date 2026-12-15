import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Cart = () => {
    const { cart } = useCart();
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
                    {cart.map((item) => (
                        <p key={item.id}>{item.name}</p>
                    ))}
                </main>
            )}
        </>
    );
};

export default Cart;
