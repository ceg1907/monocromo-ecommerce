import { useCart } from '../../context/CartContext';
import './CartWidget.css';
import { HiOutlineShoppingBag } from 'react-icons/hi2';

function CartWidget() {
    const { totalItems } = useCart();
    return (
        <div className='box-carrito'>
            <HiOutlineShoppingBag />
            {totalItems > 0 && (
                <span className='contador-carrito'>{totalItems}</span>
            )}
        </div>
    );
}

export default CartWidget;
