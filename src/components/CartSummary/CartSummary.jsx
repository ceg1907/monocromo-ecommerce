import { Link } from 'react-router-dom';
import './CartSummary.css';

const CartSummary = ({ shipping, totalPrice, totalConEnvio }) => {
    return (
        <aside className='cart-summary'>
            <h2>Resumen</h2>
            <p className='summary-row'>
                <span>Subtotal</span>
                <span>${totalPrice.toLocaleString('es-AR')}</span>
            </p>
            <p className='summary-row'>
                <span>Envio</span>
                <span>
                    {shipping === 0
                        ? 'Gratis'
                        : `$${shipping.toLocaleString('es-AR')}`}
                </span>
            </p>
            <p className='summary-total'>
                <span>Total</span>
                <span>${totalConEnvio.toLocaleString('es-AR')}</span>
            </p>
            <Link to='/checkout' className='summary-checkout'>
                Finalizar compra
            </Link>
        </aside>
    );
};

export default CartSummary;
