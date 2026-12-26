import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../CartItem/CartItem';
import CartSummary from '../CartSummary/CartSummary';
import './Cart.css';
import CheckoutSteps from '../CheckoutSteps/CheckoutSteps';

const Cart = () => {
    const {
        cart,
        removeItem,
        clear,
        totalItems,
        totalPrice,
        shipping,
        totalConEnvio,
        updateQuantity,
    } = useCart();
    return (
        <>
            {cart.length === 0 && (
                <main className='box-main'>
                    <h1 className='cart-titulo'>
                        Tu <span>carrito</span>
                    </h1>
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
                    <CheckoutSteps currentStep={1} />
                    <div className='cart-encabezado'>
                        <h1 className='cart-titulo'>
                            Tu <span>carrito</span>
                        </h1>
                        <span className='cart-unidades'>
                            ( {totalItems}{' '}
                            {totalItems === 1 ? 'producto' : 'productos'} )
                        </span>
                    </div>
                    <div className='cart-layout'>
                        <div className='cart-columna'>
                            <ul className='cart-lista'>
                                {cart.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onRemove={removeItem}
                                        onUpdate={updateQuantity}
                                    />
                                ))}
                            </ul>
                            <button
                                type='button'
                                className='btn-vaciar'
                                onClick={clear}>
                                Vaciar carrito
                            </button>
                        </div>
                        <CartSummary
                            shipping={shipping}
                            totalConEnvio={totalConEnvio}
                            totalPrice={totalPrice}
                        />
                    </div>
                </main>
            )}
        </>
    );
};

export default Cart;
