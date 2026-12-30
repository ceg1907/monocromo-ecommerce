import { Link, Navigate } from 'react-router-dom';
import { useCart } from '../../../cart/context/CartContext';
import { useAuth } from '../../../auth/context/AuthContext';
import { useState } from 'react';
import { createOrder } from '../../services/orderService';
import CheckoutForm from '../CheckoutForm/CheckoutForm';
import OrderSummary from '../OrderSummary/OrderSummary';
import './Checkout.css';
import { HiOutlineArrowRight, HiOutlineCheck } from 'react-icons/hi2';
import CheckoutSteps from '../CheckoutSteps/CheckoutSteps';
import PaymentStep from '../PaymentStep/PaymentStep';

const Checkout = () => {
    const { user } = useAuth();
    const { cart, clear, totalPrice, shipping, totalConEnvio, totalItems } =
        useCart();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [orderId, setOrderId] = useState(null);
    const [step, setStep] = useState(2);
    const [datosEnvio, setDatosEnvio] = useState(null);

    const handleEnvio = (datos) => {
        const hayCamposVacios = Object.values(datos).some(
            (valor) => valor.trim() === '',
        );
        const soloNumeros = datos.telefono.replace(/\D/g, '');
        if (hayCamposVacios) {
            setError('Completá todos los datos de envío.');
            return;
        }

        if (soloNumeros.length < 8) {
            setError('Ingresá un teléfono válido.');
            return;
        }
        setDatosEnvio(datos);
        setError(null);
        setStep(3);
    };

    const handleConfirm = async (paymentMethod) => {
        if (!user || cart.length === 0) {
            setError('Tu sesión expiró o el carrito está vacío.');
            return;
        }

        const order = {
            buyer: Object.fromEntries(
                Object.entries(datosEnvio).map(([clave, valor]) => [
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
            paymentMethod,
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
                <CheckoutSteps currentStep={4} />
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
            <CheckoutSteps currentStep={step} />
            <div className='cart-layout'>
                {step === 2 ? (
                    <CheckoutForm
                        nombreInicial={user.displayName ?? ''}
                        email={user.email}
                        onSubmit={handleEnvio}
                        datosIniciales={datosEnvio}
                    />
                ) : (
                    <PaymentStep
                        onBack={() => setStep(2)}
                        onConfirm={handleConfirm}
                        loading={loading}
                    />
                )}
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
