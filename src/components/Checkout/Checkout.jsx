import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';
import { createOrder } from '../../services/orderService';
import CheckoutForm from '../CheckoutForm/CheckoutForm';
import OrderSummary from '../OrderSummary/OrderSummary';
import './Checkout.css';
import { HiOutlineArrowRight, HiOutlineCheck } from 'react-icons/hi2';

const Checkout = () => {
    const { user } = useAuth();
    const { cart, clear, totalPrice, shipping, totalConEnvio, totalItems } =
        useCart();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [orderId, setOrderId] = useState(null);

    const handleSubmit = async (datos) => {
        const hayCamposVacios = Object.values(datos).some(
            (valor) => valor.trim() === '',
        );
        const soloNumeros = datos.telefono.replace(/\D/g, '');

        if (!user || cart.length === 0) {
            setError('Tu sesión expiró o el carrito está vacío.');
            return;
        }

        if (hayCamposVacios) {
            setError('Completá todos los datos de envío.');
            return;
        }

        if (soloNumeros.length < 8) {
            setError('Ingresá un teléfono válido.');
            return;
        }
        const order = {
            buyer: Object.fromEntries(
                Object.entries(datos).map(([clave, valor]) => [
                    clave,
                    valor.trim(),
                ]),
            ),
            user: { uid: user.uid, email: user.email },
            items: cart.map((item) => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
            })),
            subtotal: totalPrice,
            shipping,
            total: totalConEnvio,
        };
        try {
            setLoading(true);
            setError(null);
            const orderId = await createOrder(order);
            setOrderId(orderId);
            clear();
        } catch {
            setError('No pudimos generar la orden. Intentá de nuevo');
        } finally {
            setLoading(false);
        }
    };

    if (orderId) {
        return (
            <main className='box-main'>
                <div className='checkout-ok'>
                    <span className='checkout-ok-icono' aria-hidden='true'>
                        <HiOutlineCheck />
                    </span>
                    <h1 className='cart-titulo'>
                        ¡Gracias por <span>tu compra!</span>
                    </h1>
                    <p>
                        Tu orden quedó registrada. Guardá este número para
                        cualquier consulta.
                    </p>
                    <div className='checkout-id'>
                        <span>ID de la orden</span>
                        <strong>{orderId}</strong>
                    </div>
                    <Link to='/' className='btn-circulo'>
                        Volver a la tienda
                        <span className='btn-circulo-icono' aria-hidden='true'>
                            <HiOutlineArrowRight strokeWidth={2} />
                        </span>
                    </Link>
                </div>
            </main>
        );
    }

    if (cart.length === 0) {
        return <Navigate to='/cart' replace />;
    }

    return (
        <main className='box-main'>
            <div className='cart-layout'>
                <CheckoutForm
                    nombreInicial={user.displayName ?? ''}
                    email={user.email}
                    onSubmit={handleSubmit}
                    loading={loading}
                />
                <OrderSummary
                    items={cart}
                    subtotal={totalPrice}
                    shipping={shipping}
                    total={totalConEnvio}
                    totalItems={totalItems}
                />
            </div>
            {error && <p className='auth-error'>{error}</p>}
        </main>
    );
};

export default Checkout;
