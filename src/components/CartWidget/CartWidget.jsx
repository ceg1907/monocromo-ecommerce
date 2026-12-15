import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import './CartWidget.css';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import { Link } from 'react-router-dom';

function CartWidget() {
    const { totalItems } = useCart();
    const [abierto, setAbierto] = useState(false);
    return (
        <div className='cart-widget'>
            <button
                type='button'
                className='box-carrito'
                onClick={() => setAbierto(!abierto)}>
                <HiOutlineShoppingBag />
                {totalItems > 0 && (
                    <span className='contador-carrito'>{totalItems}</span>
                )}
            </button>
            <div className={`cart-dropdown ${abierto ? 'abierto' : ''}`}>
                <Link
                    to='/cart'
                    className='btn-volver'
                    onClick={() => setAbierto(false)}>
                    Ver carrito
                </Link>
            </div>
        </div>
    );
}

export default CartWidget;
