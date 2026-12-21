import { Navigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const Checkout = () => {
    const { cart } = useCart();
    if (cart.length === 0) {
        return <Navigate to='/cart' replace />;
    }

    return (
        <main className='box-main'>
            <h1>Finalizar compra</h1>
        </main>
    );
};

export default Checkout;
