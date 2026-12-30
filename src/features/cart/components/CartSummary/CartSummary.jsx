import { Link } from 'react-router-dom';
import './CartSummary.css';
import { HiOutlineArrowRight } from 'react-icons/hi2';

const CartSummary = ({ shipping, totalPrice, totalConEnvio }) => {
    return (
        <aside className='cart-summary'>
            <h2>Resumen</h2>
            <p className='summary-row'>
                <span>Subtotal</span>
                <span>${totalPrice.toLocaleString('es-AR')}</span>
            </p>
            <p className='summary-row'>
                <span>Envío</span>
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
            <Link to='/checkout' className='btn-circulo btn-claro'>
                Iniciar compra
                <span className='btn-circulo-icono' aria-hidden='true'>
                    <HiOutlineArrowRight strokeWidth={2} />
                </span>
            </Link>
        </aside>
    );
};

export default CartSummary;
