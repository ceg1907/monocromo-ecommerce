import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import './CartWidget.css';
import { HiOutlineShoppingBag } from 'react-icons/hi2';
import { Link, useNavigate } from 'react-router-dom';

function CartWidget() {
    const { totalItems, cart, totalPrice } = useCart();
    const [abierto, setAbierto] = useState(false);
    const navigate = useNavigate();

    const handleClick = () => {
        if (cart.length === 0) {
            navigate('/cart');
        } else {
            setAbierto(!abierto);
        }
    };
    return (
        <div className='cart-widget'>
            <button type='button' className='box-carrito' onClick={handleClick}>
                <HiOutlineShoppingBag />
                {totalItems > 0 && (
                    <span className='contador-carrito'>{totalItems}</span>
                )}
            </button>
            {cart.length > 0 && (
                <div className={`cart-dropdown ${abierto ? 'abierto' : ''}`}>
                    <ul className='dropdown-lista'>
                        {cart.map((item) => (
                            <li className='dropdown-item' key={item.id}>
                                <span>{item.name}</span>
                                <span>
                                    {item.quantity} × $
                                    {item.price.toLocaleString('es-AR')}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className='dropdown-total'>
                        Total: ${totalPrice.toLocaleString('es-AR')}
                    </p>
                    <Link
                        to='/cart'
                        className='btn-volver'
                        onClick={() => setAbierto(false)}>
                        Ver carrito
                    </Link>
                </div>
            )}
        </div>
    );
}

export default CartWidget;
