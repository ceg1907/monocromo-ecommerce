import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../CartItem/CartItem';
import CartSummary from '../CartSummary/CartSummary';
import './Cart.css';
import CheckoutSteps from '../../../checkout/components/CheckoutSteps/CheckoutSteps';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import EstadoVacio from '../../../../components/EstadoVacio/EstadoVacio';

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
                <EstadoVacio
                    visual={
                        <span className='estado-vacio-icono' aria-hidden='true'>
                            <HiOutlineShoppingBag strokeWidth={1.5} />
                        </span>
                    }
                    etiqueta='( 0 productos )'
                    titulo={
                        <>
                            Tu carrito está <span>vacío</span>
                        </>
                    }
                    texto='Todavía no elegiste ninguna prenda. Mirá la colección o empezá por un look completo.'
                    linkTo='/coleccion'
                    linkTexto='Ver la colección'
                    secundarioTo='/looks'
                    secundarioTexto='o armá un look'
                />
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
